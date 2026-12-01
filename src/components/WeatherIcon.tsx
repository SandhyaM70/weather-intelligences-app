import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import type { WeatherCategory } from '../types/weather';

interface WeatherIconProps {
  category: WeatherCategory;
  isDay?: boolean;
  className?: string;
}

export function WeatherIcon({ category, isDay = true, className = 'w-6 h-6' }: WeatherIconProps) {
  switch (category) {
    case 'clear':
      return isDay ? (
        <Sun className={`${className} text-amber-500`} aria-hidden="true" />
      ) : (
        <Moon className={`${className} text-indigo-500`} aria-hidden="true" />
      );
    case 'partly-cloudy':
      return isDay ? (
        <CloudSun className={`${className} text-sky-600`} aria-hidden="true" />
      ) : (
        <CloudMoon className={`${className} text-slate-500`} aria-hidden="true" />
      );
    case 'cloudy':
      return <Cloud className={`${className} text-slate-500`} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={`${className} text-slate-400`} aria-hidden="true" />;
    case 'drizzle':
      return <CloudDrizzle className={`${className} text-sky-500`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-[#1D63ED]`} aria-hidden="true" />;
    case 'snow':
      return <CloudSnow className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'thunderstorm':
      return <CloudLightning className={`${className} text-indigo-600`} aria-hidden="true" />;
    default:
      return <CloudSun className={`${className} text-sky-600`} aria-hidden="true" />;
  }
}
