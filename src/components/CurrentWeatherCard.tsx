import { Droplets, MapPin, Sunrise, Sunset, Umbrella, Wind } from 'lucide-react';
import { convertTemp, formatWind } from '../services/openMeteo';
import type { GeocodingResult, TemperatureUnit, WeatherDashboardData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  data: WeatherDashboardData;
  unit: TemperatureUnit;
  onSelectLocation: (location: GeocodingResult) => void;
}

export function CurrentWeatherCard({
  data,
  unit,
  onSelectLocation,
}: CurrentWeatherCardProps) {
  const { location, alternateLocations, current, daily, timezoneAbbreviation } = data;
  const today = daily[0];

  const currentTemp = convertTemp(current.temperatureC, unit);
  const feelsLike = convertTemp(current.apparentTemperatureC, unit);
  const todayHigh = today ? convertTemp(today.tempMaxC, unit) : currentTemp;
  const todayLow = today ? convertTemp(today.tempMinC, unit) : currentTemp;
  const todayRainProb = today?.precipitationProbability ?? 0;

  const latLabel = `${Math.abs(location.latitude).toFixed(2)}°${location.latitude >= 0 ? 'N' : 'S'}`;
  const lonLabel = `${Math.abs(location.longitude).toFixed(2)}°${location.longitude >= 0 ? 'E' : 'W'}`;

  return (
    <section
      aria-label="Current weather conditions"
      className="bg-white border border-[#E2ECF5] rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-slate-900">
              <MapPin className="w-4 h-4 text-[#1D63ED] shrink-0" aria-hidden="true" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {location.name}, {location.country}
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              {location.admin1 && (
                <>
                  <span>{location.admin1}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="font-mono tabular-nums">
                {latLabel}, {lonLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{timezoneAbbreviation}</span>
            </p>
          </div>

          {today && (
            <div className="text-left sm:text-right">
              <p className="text-xs font-medium text-slate-500">Today&apos;s Range</p>
              <p className="mt-0.5 text-sm font-mono font-medium tabular-nums text-slate-800">
                High {todayHigh}°{unit} <span className="text-slate-300 mx-1">/</span> Low{' '}
                {todayLow}°{unit}
              </p>
            </div>
          )}
        </div>

        {alternateLocations.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>Did you mean:</span>
            {alternateLocations.slice(0, 3).map((alt) => (
              <button
                key={alt.id}
                type="button"
                onClick={() => onSelectLocation(alt)}
                className="text-[#1D63ED] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                {alt.name}
                {alt.admin1 ? `, ${alt.admin1}` : ''}, {alt.country}
              </button>
            ))}
          </div>
        )}

        <div className="my-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-6xl sm:text-7xl font-bold tracking-tight text-slate-900 tabular-nums leading-none">
              {currentTemp}°
            </span>
            <div className="space-y-1">
              <p className="text-lg sm:text-xl font-semibold text-slate-800">
                {current.condition.label}
              </p>
              <p className="text-sm text-slate-500 tabular-nums">
                Feels like {feelsLike}°{unit}
              </p>
            </div>
          </div>

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F2F7FD] flex items-center justify-center shrink-0">
            <WeatherIcon
              category={current.condition.category}
              isDay={current.isDay}
              className="w-10 h-10 sm:w-12 sm:h-12"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-[#EBF2F9]">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Droplets className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
            <span>Humidity</span>
          </div>
          <p className="mt-1.5 font-mono text-lg font-medium text-slate-900 tabular-nums">
            {Math.round(current.humidity)}%
          </p>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Wind className="w-3.5 h-3.5 text-[#1D63ED]" aria-hidden="true" />
            <span>Wind Speed</span>
          </div>
          <p className="mt-1.5 font-mono text-lg font-medium text-slate-900 tabular-nums">
            {formatWind(current.windSpeedKmh, unit)}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Umbrella className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
            <span>Precipitation</span>
          </div>
          <p className="mt-1.5 font-mono text-lg font-medium text-slate-900 tabular-nums">
            {todayRainProb}%
          </p>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Sunrise className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            <span>Sun Cycle</span>
          </div>
          <div className="mt-1.5 font-mono text-sm font-medium text-slate-900 tabular-nums flex items-center gap-2">
            <span>{today?.sunrise ?? '--:--'}</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <Sunset className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {today?.sunset ?? '--:--'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
