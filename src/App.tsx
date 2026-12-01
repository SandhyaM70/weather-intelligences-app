import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, CloudSun, RefreshCw } from 'lucide-react';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastGrid } from './components/ForecastGrid';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { RecommendationsPanel } from './components/RecommendationsPanel';
import { SearchBar } from './components/SearchBar';
import { TemperatureChart } from './components/TemperatureChart';
import {
  CityNotFoundError,
  fetchForecastForLocation,
  fetchWeatherByCityName,
} from './services/openMeteo';
import type { GeocodingResult, TemperatureUnit, WeatherDashboardData } from './types/weather';

const DEFAULT_CITY = 'Chennai';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherDashboardData | null>(null);
  const [lastQuery, setLastQuery] = useState<string>(DEFAULT_CITY);
  const [unit, setUnit] = useState<TemperatureUnit>('C');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCityError, setIsCityError] = useState<boolean>(false);

  const loadCityWeather = useCallback(async (city: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    setIsCityError(false);
    setLastQuery(city);

    try {
      const data = await fetchWeatherByCityName(city);
      setWeatherData(data);
      setSelectedDayIndex(0);
    } catch (err) {
      if (err instanceof CityNotFoundError) {
        setIsCityError(true);
      }
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while loading weather data.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSelectAlternateLocation = useCallback(
    async (location: GeocodingResult) => {
      if (!weatherData) return;
      setIsLoading(true);
      setErrorMessage(null);
      setIsCityError(false);

      try {
        const allCandidates = [weatherData.location, ...weatherData.alternateLocations];
        const remainingAlternates = allCandidates.filter((item) => item.id !== location.id);
        const updated = await fetchForecastForLocation(location, remainingAlternates);
        setWeatherData(updated);
        setSelectedDayIndex(0);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Unable to fetch forecast for that location.'
        );
      } finally {
        setIsLoading(false);
      }
    },
    [weatherData]
  );

  const handleRefresh = useCallback(() => {
    if (weatherData) {
      handleSelectAlternateLocation(weatherData.location);
    } else {
      loadCityWeather(lastQuery);
    }
  }, [weatherData, handleSelectAlternateLocation, loadCityWeather, lastQuery]);

  useEffect(() => {
    loadCityWeather(DEFAULT_CITY);
  }, [loadCityWeather]);

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-[#E2ECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <CloudSun className="w-6 h-6 text-[#1D63ED]" aria-hidden="true" />
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900">
              Weather Intelligence
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Temperature unit"
              className="flex items-center p-1 bg-[#F1F6FB] border border-[#DCE7F3] rounded-lg"
            >
              <button
                type="button"
                onClick={() => setUnit('C')}
                aria-pressed={unit === 'C'}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  unit === 'C'
                    ? 'bg-white text-[#1D63ED] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                °C
              </button>
              <button
                type="button"
                onClick={() => setUnit('F')}
                aria-pressed={unit === 'F'}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  unit === 'F'
                    ? 'bg-white text-[#1D63ED] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                °F
              </button>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              aria-label="Refresh weather data"
              className="h-9 px-3.5 rounded-lg border border-[#DCE7F3] bg-white hover:bg-[#F6F9FC] text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#1D63ED] ${isLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <SearchBar
          onSearch={loadCityWeather}
          isLoading={isLoading}
          activeCity={weatherData?.location.name}
        />

        {errorMessage && (
          <div
            role="alert"
            className="bg-white border border-red-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {isCityError ? 'City not found' : 'Unable to fetch weather data'}
                </p>
                <p className="mt-0.5 text-sm text-slate-600">{errorMessage}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {!isCityError && (
                <button
                  type="button"
                  onClick={() => loadCityWeather(lastQuery)}
                  className="px-4 py-2 text-xs font-medium rounded-lg bg-[#1D63ED] text-white hover:bg-[#1552CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Try again
                </button>
              )}
              {weatherData && (
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              )}
            </div>
          </div>
        )}

        {isLoading && !weatherData ? (
          <LoadingSkeleton />
        ) : weatherData ? (
          <div
            className={`space-y-6 transition-opacity duration-200 ${
              isLoading ? 'opacity-65 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7">
                <CurrentWeatherCard
                  data={weatherData}
                  unit={unit}
                  onSelectLocation={handleSelectAlternateLocation}
                />
              </div>
              <div className="lg:col-span-5">
                <RecommendationsPanel
                  recommendations={weatherData.recommendations}
                  cityName={weatherData.location.name}
                />
              </div>
            </div>

            <TemperatureChart
              daily={weatherData.daily}
              unit={unit}
              selectedIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
            />

            <ForecastGrid
              daily={weatherData.daily}
              unit={unit}
              selectedIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
            />
          </div>
        ) : null}
      </main>

      <footer className="border-t border-[#E2ECF5] bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Weather Intelligence</span>
          <span>Live geocoding and 7-day forecast data provided by Open-Meteo</span>
        </div>
      </footer>
    </div>
  );
}
