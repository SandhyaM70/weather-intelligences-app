export type TemperatureUnit = 'C' | 'F';

export type WeatherCategory =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm';

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

export interface WeatherConditionInfo {
  label: string;
  category: WeatherCategory;
}

export interface CurrentWeatherData {
  temperatureC: number;
  apparentTemperatureC: number;
  humidity: number;
  windSpeedKmh: number;
  precipitationMm: number;
  weatherCode: number;
  condition: WeatherConditionInfo;
  isDay: boolean;
  time: string;
}

export interface DailyForecastItem {
  date: string;
  dayShort: string;
  dayFull: string;
  dateLabel: string;
  weatherCode: number;
  condition: WeatherConditionInfo;
  tempMaxC: number;
  tempMinC: number;
  precipitationProbability: number;
  sunrise: string;
  sunset: string;
}

export interface RecommendationItem {
  id: string;
  title: string;
  advice: string;
  tone: 'advisory' | 'caution' | 'positive';
  kind: 'rain' | 'heat' | 'cold' | 'wind' | 'storm' | 'pleasant' | 'outlook';
}

export interface WeatherDashboardData {
  location: GeocodingResult;
  alternateLocations: GeocodingResult[];
  timezone: string;
  timezoneAbbreviation: string;
  current: CurrentWeatherData;
  daily: DailyForecastItem[];
  recommendations: RecommendationItem[];
  fetchedAt: string;
}
