import {
  CalendarCheck,
  CheckCircle2,
  CloudLightning,
  Snowflake,
  ThermometerSun,
  Umbrella,
  Wind,
} from 'lucide-react';
import type { RecommendationItem } from '../types/weather';

interface RecommendationsPanelProps {
  recommendations: RecommendationItem[];
  cityName: string;
}

function getRecommendationIcon(kind: RecommendationItem['kind']) {
  switch (kind) {
    case 'rain':
      return <Umbrella className="w-4 h-4 text-[#1D63ED]" aria-hidden="true" />;
    case 'heat':
      return <ThermometerSun className="w-4 h-4 text-amber-600" aria-hidden="true" />;
    case 'cold':
      return <Snowflake className="w-4 h-4 text-sky-600" aria-hidden="true" />;
    case 'wind':
      return <Wind className="w-4 h-4 text-slate-700" aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className="w-4 h-4 text-indigo-600" aria-hidden="true" />;
    case 'pleasant':
      return <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />;
    case 'outlook':
      return <CalendarCheck className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />;
  }
}

function getToneStyles(tone: RecommendationItem['tone']) {
  switch (tone) {
    case 'caution':
      return {
        iconBg: 'bg-amber-50',
        labelText: 'text-amber-800',
        label: 'Caution',
      };
    case 'positive':
      return {
        iconBg: 'bg-emerald-50',
        labelText: 'text-emerald-800',
        label: 'Favorable',
      };
    case 'advisory':
    default:
      return {
        iconBg: 'bg-[#EEF5FF]',
        labelText: 'text-[#1D63ED]',
        label: 'Advisory',
      };
  }
}

export function RecommendationsPanel({
  recommendations,
  cityName,
}: RecommendationsPanelProps) {
  return (
    <section
      aria-label="Weather planning recommendations"
      className="bg-white border border-[#E2ECF5] rounded-2xl p-6 sm:p-8 flex flex-col h-full"
    >
      <div className="pb-4 border-b border-[#EBF2F9]">
        <h2 className="text-lg font-semibold text-slate-900">Planning Recommendations</h2>
        <p className="mt-1 text-xs text-slate-500">
          Daily guidance derived from live conditions in {cityName}
        </p>
      </div>

      <ul className="divide-y divide-[#EBF2F9] flex-1">
        {recommendations.map((item) => {
          const styles = getToneStyles(item.tone);
          return (
            <li key={item.id} className="py-4 first:pt-5 last:pb-0 flex items-start gap-3.5">
              <div
                className={`w-9 h-9 rounded-xl ${styles.iconBg} flex items-center justify-center shrink-0 mt-0.5`}
              >
                {getRecommendationIcon(item.kind)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <span className={`text-xs font-medium shrink-0 ${styles.labelText}`}>
                    {styles.label}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.advice}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
