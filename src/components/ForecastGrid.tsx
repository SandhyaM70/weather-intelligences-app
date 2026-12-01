import { Droplets, Sunrise, Sunset } from 'lucide-react';
import { convertTemp } from '../services/openMeteo';
import type { DailyForecastItem, TemperatureUnit } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface ForecastGridProps {
  daily: DailyForecastItem[];
  unit: TemperatureUnit;
  selectedIndex: number;
  onSelectDay: (index: number) => void;
}

export function ForecastGrid({
  daily,
  unit,
  selectedIndex,
  onSelectDay,
}: ForecastGridProps) {
  return (
    <section aria-label="7-day forecast cards" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">7-Day Forecast</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Select any day to inspect its temperature trend and daylight window
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {daily.map((day, index) => {
          const isSelected = index === selectedIndex;
          const high = convertTemp(day.tempMaxC, unit);
          const low = convertTemp(day.tempMinC, unit);

          return (
            <button
              key={day.date}
              type="button"
              onClick={() => onSelectDay(index)}
              aria-pressed={isSelected}
              className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED] ${
                isSelected
                  ? 'bg-[#F3F8FF] border-[#1D63ED] shadow-xs'
                  : 'bg-white border-[#E2ECF5] hover:border-[#B6D0EE]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-[#1D63ED]' : 'text-slate-900'
                    }`}
                  >
                    {day.dayShort}
                  </span>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    {day.dateLabel}
                  </span>
                </div>

                <div className="my-4 flex items-center justify-between gap-2">
                  <WeatherIcon category={day.condition.category} className="w-8 h-8 shrink-0" />
                  <div className="text-right font-mono tabular-nums">
                    <span className="text-base font-semibold text-slate-900">
                      {high}°
                    </span>
                    <span className="text-slate-300 mx-1">/</span>
                    <span className="text-sm text-slate-500">{low}°</span>
                  </div>
                </div>

                <p className="text-xs font-medium text-slate-700 line-clamp-1">
                  {day.condition.label}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#EBF2F9] space-y-1.5 text-xs text-slate-500 font-mono tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 font-sans text-slate-500">
                    <Droplets className="w-3 h-3 text-[#0284C7]" aria-hidden="true" />
                    Rain
                  </span>
                  <span className="text-slate-700 font-medium">
                    {day.precipitationProbability}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Sunrise className="w-3 h-3 text-amber-500" aria-hidden="true" />
                    {day.sunrise}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sunset className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    {day.sunset}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
