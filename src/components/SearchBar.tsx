import { useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
  activeCity?: string;
}

const FEATURED_CITIES = ['Chennai', 'London', 'New York', 'Tokyo', 'Sydney'];

export function SearchBar({ onSearch, isLoading, activeCity }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setValidationError('Please enter a city name before searching.');
      return;
    }

    setValidationError(null);
    onSearch(trimmed);
  };

  const handlePresetClick = (city: string) => {
    setQuery(city);
    setValidationError(null);
    onSearch(city);
  };

  const handleClear = () => {
    setQuery('');
    setValidationError(null);
  };

  return (
    <section aria-label="City search" className="w-full">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder="Search city (e.g., Chennai, London, Tokyo)..."
            aria-label="City name"
            aria-invalid={Boolean(validationError)}
            className={`w-full h-11 pl-10 pr-10 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/20 ${
              validationError
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#DCE7F3] focus:border-[#1D63ED]'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search input"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="h-11 px-6 rounded-xl bg-[#1D63ED] hover:bg-[#1552CC] active:bg-[#1246B0] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D63ED]"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {validationError && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-600">
          {validationError}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
        <span>Quick cities:</span>
        {FEATURED_CITIES.map((city) => {
          const isActive = activeCity?.toLowerCase() === city.toLowerCase();
          return (
            <button
              key={city}
              type="button"
              disabled={isLoading}
              onClick={() => handlePresetClick(city)}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline ${
                isActive
                  ? 'text-[#1D63ED] font-semibold underline underline-offset-4'
                  : 'text-slate-600 hover:text-[#1D63ED] hover:underline underline-offset-4'
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>
    </section>
  );
}
