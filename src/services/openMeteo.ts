import type {
  DailyForecastItem,
  GeocodingResult,
  RecommendationItem,
  TemperatureUnit,
  WeatherConditionInfo,
  WeatherDashboardData,
} from '../types/weather';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

export class CityNotFoundError extends Error {
  constructor(cityQuery: string) {
    super(
      `We couldn't find "${cityQuery}". Check the spelling or try searching a nearby major city.`
    );
    this.name = 'CityNotFoundError';
  }
}

export class WeatherApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

export function getWeatherCondition(code: number): WeatherConditionInfo {
  if (code === 0) {
    return { label: 'Clear sky', category: 'clear' };
  }
  if (code === 1) {
    return { label: 'Mainly clear', category: 'clear' };
  }
  if (code === 2) {
    return { label: 'Partly cloudy', category: 'partly-cloudy' };
  }
  if (code === 3) {
    return { label: 'Overcast', category: 'cloudy' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Foggy', category: 'fog' };
  }
  if (code === 51 || code === 53 || code === 55 || code === 56 || code === 57) {
    return { label: 'Drizzle', category: 'drizzle' };
  }
  if (code === 61 || code === 63 || code === 65 || code === 66 || code === 67) {
    return { label: code === 65 ? 'Heavy rain' : 'Rain', category: 'rain' };
  }
  if (code === 71 || code === 73 || code === 75 || code === 77 || code === 85 || code === 86) {
    return { label: 'Snow', category: 'snow' };
  }
  if (code === 80 || code === 81 || code === 82) {
    return { label: code === 82 ? 'Heavy showers' : 'Rain showers', category: 'rain' };
  }
  if (code === 95 || code === 96 || code === 99) {
    return { label: 'Thunderstorm', category: 'thunderstorm' };
  }
  return { label: 'Variable conditions', category: 'partly-cloudy' };
}

export function convertTemp(celsius: number, unit: TemperatureUnit): number {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

export function formatWind(kmh: number, unit: TemperatureUnit): string {
  if (unit === 'F') {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function formatIsoClock(isoDateTime: string): string {
  const timePart = isoDateTime.split('T')[1];
  if (!timePart) return '--:--';
  return timePart.slice(0, 5);
}

function parseForecastDateLabels(
  dateStr: string,
  index: number
): Pick<DailyForecastItem, 'dayShort' | 'dayFull' | 'dateLabel'> {
  const [year, month, day] = dateStr.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));

  const dayShort =
    index === 0
      ? 'Today'
      : new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(utcDate);

  const dayFull =
    index === 0
      ? 'Today'
      : new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' }).format(utcDate);

  const dateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);

  return { dayShort, dayFull, dateLabel };
}

export function generateRecommendations(
  currentTempC: number,
  apparentTempC: number,
  windSpeedKmh: number,
  currentCode: number,
  daily: DailyForecastItem[]
): RecommendationItem[] {
  const recommendations: RecommendationItem[] = [];
  const today = daily[0];
  const todayRainProb = today?.precipitationProbability ?? 0;
  const todayMaxC = today?.tempMaxC ?? currentTempC;
  const todayMinC = today?.tempMinC ?? currentTempC;
  const currentCategory = getWeatherCondition(currentCode).category;

  const isStorm = currentCategory === 'thunderstorm' || today?.condition.category === 'thunderstorm';
  const isRainingOrExpected =
    currentCategory === 'rain' ||
    currentCategory === 'drizzle' ||
    today?.condition.category === 'rain' ||
    todayRainProb >= 45;
  const isHot = currentTempC >= 31 || apparentTempC >= 33 || todayMaxC >= 33;
  const isCold = currentTempC <= 10 || todayMinC <= 6;
  const isWindy = windSpeedKmh >= 28;

  if (isStorm) {
    recommendations.push({
      id: 'storm-shelter',
      title: 'Thunderstorms in forecast',
      advice: 'Postpone open-air plans and remain indoors during lightning or heavy squalls.',
      tone: 'caution',
      kind: 'storm',
    });
  } else if (isRainingOrExpected) {
    recommendations.push({
      id: 'rain-umbrella',
      title: 'Rain expected',
      advice: `Carry an umbrella (${todayRainProb}% precipitation chance) and allow extra commute time.`,
      tone: 'advisory',
      kind: 'rain',
    });
  }

  if (isHot) {
    recommendations.push({
      id: 'high-temp',
      title: 'High temperature',
      advice: 'Stay hydrated, wear breathable fabrics, and avoid direct midday sun when possible.',
      tone: 'caution',
      kind: 'heat',
    });
  } else if (isCold) {
    recommendations.push({
      id: 'cold-temp',
      title: 'Chilly conditions',
      advice: 'Layer up with an insulated jacket or coat, especially during early morning and evening hours.',
      tone: 'advisory',
      kind: 'cold',
    });
  }

  if (isWindy) {
    recommendations.push({
      id: 'strong-wind',
      title: 'Strong wind',
      advice: 'Avoid exposed outdoor activities and secure lightweight patio or balcony items.',
      tone: 'caution',
      kind: 'wind',
    });
  }

  if (!isStorm && !isRainingOrExpected && !isHot && !isCold && !isWindy) {
    recommendations.push({
      id: 'pleasant-day',
      title: 'Pleasant weather',
      advice: 'Good day for outdoor activities, brisk walks, errands, or open-air dining.',
      tone: 'positive',
      kind: 'pleasant',
    });
  }

  // Add a 7-day planning outlook summarizing the best or wettest upcoming day
  const upcomingDays = daily.slice(1);
  if (upcomingDays.length > 0) {
    const wettestDay = [...upcomingDays].sort(
      (a, b) => b.precipitationProbability - a.precipitationProbability
    )[0];
    const driestMildDay = [...upcomingDays]
      .filter((d) => d.precipitationProbability < 30 && d.tempMaxC < 33)
      .sort((a, b) => a.precipitationProbability - b.precipitationProbability)[0];

    if (wettestDay && wettestDay.precipitationProbability >= 60) {
      recommendations.push({
        id: 'weekly-rain-outlook',
        title: `Plan ahead for ${wettestDay.dayFull}`,
        advice: `${wettestDay.dayFull} (${wettestDay.dateLabel}) shows the highest rain risk this week at ${wettestDay.precipitationProbability}%.`,
        tone: 'advisory',
        kind: 'outlook',
      });
    } else if (driestMildDay) {
      recommendations.push({
        id: 'weekly-clear-outlook',
        title: `Best outdoor window: ${driestMildDay.dayFull}`,
        advice: `${driestMildDay.dayFull} (${driestMildDay.dateLabel}) looks mild and clear with only a ${driestMildDay.precipitationProbability}% chance of rain.`,
        tone: 'positive',
        kind: 'outlook',
      });
    }
  }

  return recommendations;
}

interface RawGeocodingResponse {
  results?: GeocodingResult[];
}

interface RawForecastResponse {
  timezone: string;
  timezone_abbreviation: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    precipitation_probability_max: number[];
  };
}

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    throw new WeatherApiError('Please enter a city name to search.');
  }

  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(trimmed)}&count=5&language=en&format=json`;
  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    throw new WeatherApiError(
      'Unable to reach the weather geocoding service. Please check your internet connection and try again.'
    );
  }

  if (!response.ok) {
    throw new WeatherApiError(
      `Geocoding service returned an error (HTTP ${response.status}). Please try again shortly.`
    );
  }

  const data = (await response.json()) as RawGeocodingResponse;
  if (!data.results || data.results.length === 0) {
    throw new CityNotFoundError(trimmed);
  }

  return data.results;
}

export async function fetchForecastForLocation(
  location: GeocodingResult,
  alternateLocations: GeocodingResult[] = []
): Promise<WeatherDashboardData> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
  });

  const url = `${FORECAST_API_URL}?${params.toString()}`;
  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    throw new WeatherApiError(
      'Unable to reach the Open-Meteo forecast service. Please check your network connection and retry.'
    );
  }

  if (!response.ok) {
    throw new WeatherApiError(
      `Forecast service returned an error (HTTP ${response.status}). Please try again.`
    );
  }

  const raw = (await response.json()) as RawForecastResponse;

  if (!raw.current || !raw.daily || !raw.daily.time?.length) {
    throw new WeatherApiError('Received incomplete forecast data from Open-Meteo.');
  }

  const daily: DailyForecastItem[] = raw.daily.time.map((dateStr, idx) => {
    const code = raw.daily.weather_code[idx] ?? 0;
    const labels = parseForecastDateLabels(dateStr, idx);

    return {
      date: dateStr,
      ...labels,
      weatherCode: code,
      condition: getWeatherCondition(code),
      tempMaxC: raw.daily.temperature_2m_max[idx] ?? 0,
      tempMinC: raw.daily.temperature_2m_min[idx] ?? 0,
      precipitationProbability: raw.daily.precipitation_probability_max[idx] ?? 0,
      sunrise: formatIsoClock(raw.daily.sunrise[idx] ?? ''),
      sunset: formatIsoClock(raw.daily.sunset[idx] ?? ''),
    };
  });

  const currentCode = raw.current.weather_code ?? 0;
  const recommendations = generateRecommendations(
    raw.current.temperature_2m,
    raw.current.apparent_temperature,
    raw.current.wind_speed_10m,
    currentCode,
    daily
  );

  return {
    location,
    alternateLocations,
    timezone: raw.timezone,
    timezoneAbbreviation: raw.timezone_abbreviation,
    current: {
      temperatureC: raw.current.temperature_2m,
      apparentTemperatureC: raw.current.apparent_temperature,
      humidity: raw.current.relative_humidity_2m,
      windSpeedKmh: raw.current.wind_speed_10m,
      precipitationMm: raw.current.precipitation,
      weatherCode: currentCode,
      condition: getWeatherCondition(currentCode),
      isDay: raw.current.is_day === 1,
      time: raw.current.time,
    },
    daily,
    recommendations,
    fetchedAt: new Date().toISOString(),
  };
}

export async function fetchWeatherByCityName(cityName: string): Promise<WeatherDashboardData> {
  const results = await searchCities(cityName);
  const [primary, ...alternates] = results;
  return fetchForecastForLocation(primary, alternates);
}
