import { convertTemp } from '../services/openMeteo';
import type { DailyForecastItem, TemperatureUnit } from '../types/weather';

interface TemperatureChartProps {
  daily: DailyForecastItem[];
  unit: TemperatureUnit;
  selectedIndex: number;
  onSelectDay: (index: number) => void;
}

export function TemperatureChart({
  daily,
  unit,
  selectedIndex,
  onSelectDay,
}: TemperatureChartProps) {
  if (!daily.length) return null;

  const highs = daily.map((d) => convertTemp(d.tempMaxC, unit));
  const lows = daily.map((d) => convertTemp(d.tempMinC, unit));

  const rawMin = Math.min(...lows);
  const rawMax = Math.max(...highs);
  const padding = Math.max(3, Math.ceil((rawMax - rawMin) * 0.22));
  const yMin = rawMin - padding;
  const yMax = rawMax + padding;
  const ySpan = Math.max(1, yMax - yMin);

  const width = 760;
  const height = 248;
  const padLeft = 44;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 38;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;

  const getX = (idx: number) =>
    daily.length === 1
      ? padLeft + plotWidth / 2
      : padLeft + (idx / (daily.length - 1)) * plotWidth;

  const getY = (temp: number) => padTop + ((yMax - temp) / ySpan) * plotHeight;

  const highPoints = highs.map((t, idx) => ({ x: getX(idx), y: getY(t), value: t }));
  const lowPoints = lows.map((t, idx) => ({ x: getX(idx), y: getY(t), value: t }));

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const midX = (p0.x + p1.x) / 2;
      d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const buildReverseSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length <= 1) return '';
    let d = '';
    for (let i = pts.length - 1; i > 0; i--) {
      const p0 = pts[i];
      const p1 = pts[i - 1];
      const midX = (p0.x + p1.x) / 2;
      d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const highPath = buildSmoothPath(highPoints);
  const lowPath = buildSmoothPath(lowPoints);
  const areaPath = `${highPath} L ${lowPoints[lowPoints.length - 1].x} ${lowPoints[lowPoints.length - 1].y}${buildReverseSmoothPath(lowPoints)} Z`;

  const gridTicks = [0, 0.33, 0.66, 1].map((ratio) => {
    const val = Math.round(yMax - ratio * ySpan);
    const y = padTop + ratio * plotHeight;
    return { val, y };
  });

  const activeDay = daily[selectedIndex] ?? daily[0];
  const activeHigh = highs[selectedIndex] ?? highs[0];
  const activeLow = lows[selectedIndex] ?? lows[0];

  return (
    <section
      aria-label="7-day temperature forecast chart"
      className="bg-white border border-[#E2ECF5] rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#EBF2F9]">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">7-Day Temperature Trend</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Daily maximum and minimum temperature outlook in °{unit}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="w-3 h-0.5 bg-[#1D63ED] inline-block rounded-full" aria-hidden="true" />
            <span>Daily High</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <span className="w-3 h-0.5 bg-[#60A5FA] inline-block rounded-full" aria-hidden="true" />
            <span>Daily Low</span>
          </div>
          <div className="font-mono tabular-nums text-slate-800 bg-[#F4F8FD] px-3 py-1.5 rounded-lg">
            {activeDay.dayFull} ({activeDay.dateLabel}):{' '}
            <span className="font-semibold text-[#1D63ED]">{activeHigh}°</span> /{' '}
            <span className="text-sky-700">{activeLow}°</span>
            <span className="text-slate-400 mx-1.5">·</span>
            <span>{activeDay.precipitationProbability}% rain</span>
          </div>
        </div>
      </div>

      <div className="mt-5 w-full overflow-x-auto">
        <div className="min-w-[540px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label={`7-day temperature line chart ranging from ${rawMin} to ${rawMax} degrees ${unit}`}
          >
            <defs>
              <linearGradient id="tempBandGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1D63ED" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {gridTicks.map((tick, idx) => (
              <g key={`${tick.val}-${idx}`}>
                <line
                  x1={padLeft}
                  y1={tick.y}
                  x2={width - padRight}
                  y2={tick.y}
                  stroke="#EBF2F9"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padLeft - 10}
                  y={tick.y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[11px] font-mono tabular-nums"
                >
                  {tick.val}°
                </text>
              </g>
            ))}

            <path d={areaPath} fill="url(#tempBandGradient)" />

            <path
              d={lowPath}
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.25"
              strokeLinecap="round"
            />
            <path
              d={highPath}
              fill="none"
              stroke="#1D63ED"
              strokeWidth="2.75"
              strokeLinecap="round"
            />

            {daily.map((day, idx) => {
              const x = getX(idx);
              const highPt = highPoints[idx];
              const lowPt = lowPoints[idx];
              const isSelected = idx === selectedIndex;

              return (
                <g
                  key={day.date}
                  onMouseEnter={() => onSelectDay(idx)}
                  onClick={() => onSelectDay(idx)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x - plotWidth / (daily.length * 2)}
                    y={padTop - 10}
                    width={plotWidth / daily.length}
                    height={plotHeight + 44}
                    fill="transparent"
                  />

                  {isSelected && (
                    <line
                      x1={x}
                      y1={padTop}
                      x2={x}
                      y2={padTop + plotHeight}
                      stroke="#BFDBFE"
                      strokeWidth="1.5"
                    />
                  )}

                  <circle
                    cx={highPt.x}
                    cy={highPt.y}
                    r={isSelected ? 5.5 : 3.5}
                    fill={isSelected ? '#1D63ED' : '#FFFFFF'}
                    stroke="#1D63ED"
                    strokeWidth="2.25"
                  />
                  <text
                    x={highPt.x}
                    y={highPt.y - 10}
                    textAnchor="middle"
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'fill-[#1D63ED] font-semibold' : 'fill-slate-700'
                    }`}
                  >
                    {highPt.value}°
                  </text>

                  <circle
                    cx={lowPt.x}
                    cy={lowPt.y}
                    r={isSelected ? 5 : 3.25}
                    fill={isSelected ? '#60A5FA' : '#FFFFFF'}
                    stroke="#60A5FA"
                    strokeWidth="2"
                  />
                  <text
                    x={lowPt.x}
                    y={lowPt.y + 17}
                    textAnchor="middle"
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'fill-sky-700 font-semibold' : 'fill-slate-500'
                    }`}
                  >
                    {lowPt.value}°
                  </text>

                  <text
                    x={x}
                    y={height - 8}
                    textAnchor="middle"
                    className={`text-[12px] ${
                      isSelected ? 'fill-[#1D63ED] font-semibold' : 'fill-slate-500 font-medium'
                    }`}
                  >
                    {day.dayShort}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
