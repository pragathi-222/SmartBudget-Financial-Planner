import React, { useState } from 'react';
import { CATEGORY_LABELS } from '../../data/translations';
import { ExpenseCategory, Language } from '../../types/budget';
import { CATEGORY_COLORS, formatINR } from '../../utils/formatters';

interface SliceData {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
}

interface InteractivePieChartProps {
  data: SliceData[];
  total: number;
  language: Language;
  emptyText: string;
}

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
) {
  const clampedEnd = Math.min(endAngle, startAngle + 359.999);
  const startOuter = polarToCartesian(cx, cy, outerR, clampedEnd);
  const endOuter = polarToCartesian(cx, cy, outerR, startAngle);
  const startInner = polarToCartesian(cx, cy, innerR, clampedEnd);
  const endInner = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = clampedEnd - startAngle <= 180 ? '0' : '1';

  return [
    'M', startOuter.x, startOuter.y,
    'A', outerR, outerR, 0, largeArc, 0, endOuter.x, endOuter.y,
    'L', endInner.x, endInner.y,
    'A', innerR, innerR, 0, largeArc, 1, startInner.x, startInner.y,
    'Z',
  ].join(' ');
}

export const InteractivePieChart: React.FC<InteractivePieChartProps> = ({
  data,
  total,
  language,
  emptyText,
}) => {
  const [activeCategory, setActiveCategory] = useState<ExpenseCategory | null>(null);

  const nonZero = data.filter((d) => d.amount > 0);
  const activeItem = nonZero.find((d) => d.category === activeCategory) ?? null;

  if (total <= 0 || nonZero.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-[#DFDAD0] bg-[#FAF8F3] p-6 text-center text-sm text-[#5A6B60]">
        {emptyText}
      </div>
    );
  }

  let currentAngle = 0;
  const slices = nonZero.map((slice) => {
    const sweep = (slice.amount / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    currentAngle = endAngle;
    return {
      ...slice,
      startAngle,
      endAngle,
      color: CATEGORY_COLORS[slice.category],
    };
  });

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <div className="relative flex shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 220 220"
          className="h-52 w-52 select-none"
          role="img"
          aria-label="Category expense breakdown chart"
        >
          {slices.map((slice) => {
            const isActive = activeCategory === slice.category;
            const isDimmed = activeCategory !== null && !isActive;
            const outerR = isActive ? 98 : 92;
            const innerR = 58;
            return (
              <path
                key={slice.category}
                d={describeDonutArc(110, 110, outerR, innerR, slice.startAngle, slice.endAngle)}
                fill={slice.color}
                opacity={isDimmed ? 0.35 : 1}
                stroke="#FFFFFF"
                strokeWidth="2"
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setActiveCategory(slice.category)}
                onMouseLeave={() => setActiveCategory(null)}
                onClick={() =>
                  setActiveCategory((prev) => (prev === slice.category ? null : slice.category))
                }
              />
            );
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-[11px] font-medium text-[#5A6B60]">
            {activeItem
              ? CATEGORY_LABELS[activeItem.category][language]
              : language === 'kn'
                ? 'ಒಟ್ಟು ಖರ್ಚು'
                : 'Total Spent'}
          </span>
          <span className="mt-0.5 font-mono text-base font-bold tracking-tight text-[#17231C] tabular-nums">
            {formatINR(activeItem ? activeItem.amount : total)}
          </span>
          {activeItem && (
            <span className="mt-0.5 text-[11px] font-semibold text-[#15803D] tabular-nums">
              {activeItem.percentage.toFixed(1)}%
            </span>
          )}
        </div>
      </div>

      <div className="w-full flex-1 space-y-2">
        {data.map((item) => {
          const isActive = activeCategory === item.category;
          const color = CATEGORY_COLORS[item.category];
          return (
            <button
              key={item.category}
              type="button"
              onMouseEnter={() => item.amount > 0 && setActiveCategory(item.category)}
              onMouseLeave={() => setActiveCategory(null)}
              onClick={() =>
                item.amount > 0 &&
                setActiveCategory((prev) => (prev === item.category ? null : item.category))
              }
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                isActive
                  ? 'bg-[#F0FDF4] ring-1 ring-[#16A34A]/30'
                  : 'hover:bg-[#FAF8F3]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-3 w-3 shrink-0 rounded-sm"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <span className="truncate font-medium text-[#17231C]">
                  {CATEGORY_LABELS[item.category][language]}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                <span className="text-xs text-[#5A6B60] w-11 text-right">
                  {item.percentage.toFixed(0)}%
                </span>
                <span className="font-semibold text-[#17231C] min-w-[76px] text-right">
                  {formatINR(item.amount)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
