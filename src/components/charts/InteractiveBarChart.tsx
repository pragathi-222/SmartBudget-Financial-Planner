import React, { useState } from 'react';
import { Language } from '../../types/budget';
import { formatINR, formatINRCompact, formatMonthLabel } from '../../utils/formatters';

interface MonthlyBarPoint {
  monthKey: string;
  income: number;
  expenses: number;
  balance: number;
}

interface InteractiveBarChartProps {
  data: MonthlyBarPoint[];
  selectedMonth: string;
  onSelectMonth: (monthKey: string) => void;
  language: Language;
}

export const InteractiveBarChart: React.FC<InteractiveBarChartProps> = ({
  data,
  selectedMonth,
  onSelectMonth,
  language,
}) => {
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const visibleData = data.slice(-6);
  const maxVal = Math.max(
    10000,
    ...visibleData.flatMap((d) => [d.income, d.expenses])
  );
  // Round up maxVal cleanly
  const niceMax = Math.ceil(maxVal / 10000) * 10000;

  const activePoint =
    visibleData.find((d) => d.monthKey === (hoveredMonth ?? selectedMonth)) ??
    visibleData[visibleData.length - 1];

  const incomeLabel = language === 'kn' ? 'ಆದಾಯ' : 'Income';
  const expenseLabel = language === 'kn' ? 'ಖರ್ಚು' : 'Expenses';
  const balanceLabel = language === 'kn' ? 'ಶಿಲ್ಕು' : 'Balance';

  if (visibleData.length === 0) {
    return null;
  }

  const chartHeight = 185;
  const topPad = 14;
  const usableHeight = chartHeight - topPad;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs font-medium text-[#47584E]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#15803D]" aria-hidden="true" />
            {incomeLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#D97706]" aria-hidden="true" />
            {expenseLabel}
          </span>
        </div>

        {activePoint && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#47584E] font-mono tabular-nums">
            <span className="font-sans font-semibold text-[#17231C]">
              {formatMonthLabel(activePoint.monthKey, language, true)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#15803D]">
              {incomeLabel}: {formatINR(activePoint.income)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#B45309]">
              {expenseLabel}: {formatINR(activePoint.expenses)}
            </span>
            <span aria-hidden="true">·</span>
            <span className={activePoint.balance >= 0 ? 'text-[#14532D]' : 'text-[#B91C1C]'}>
              {balanceLabel}: {formatINR(activePoint.balance)}
            </span>
          </div>
        )}
      </div>

      <div className="relative w-full overflow-x-auto">
        <div className="min-w-[360px]">
          <div className="relative h-[220px] flex">
            {/* Y-axis labels */}
            <div className="flex w-14 shrink-0 flex-col justify-between pb-8 pr-2 text-right font-mono text-[11px] text-[#64746A] tabular-nums">
              <span>{formatINRCompact(niceMax)}</span>
              <span>{formatINRCompact(niceMax * 0.5)}</span>
              <span>₹0</span>
            </div>

            {/* Plot area */}
            <div className="relative flex-1 flex flex-col">
              <div className="relative flex-1 border-b border-[#E2DDD0]">
                {/* Gridlines */}
                <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-[#EAE5D9]" />
                <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[#EAE5D9]" />

                <div className="relative z-10 flex h-full items-end justify-around gap-2 px-2">
                  {visibleData.map((point) => {
                    const incomeH = Math.max(4, Math.round((point.income / niceMax) * usableHeight));
                    const expenseH = Math.max(4, Math.round((point.expenses / niceMax) * usableHeight));
                    const isSelected = point.monthKey === selectedMonth;
                    const isHovered = point.monthKey === hoveredMonth;

                    return (
                      <button
                        key={point.monthKey}
                        type="button"
                        onClick={() => onSelectMonth(point.monthKey)}
                        onMouseEnter={() => setHoveredMonth(point.monthKey)}
                        onMouseLeave={() => setHoveredMonth(null)}
                        className={`group flex h-full flex-1 flex-col items-center justify-end rounded-t-lg px-1.5 pt-2 transition-colors ${
                          isSelected
                            ? 'bg-[#F0FDF4]'
                            : isHovered
                              ? 'bg-[#FAF8F3]'
                              : 'hover:bg-[#FAF8F3]'
                        }`}
                        aria-label={`${formatMonthLabel(point.monthKey, language)} ${incomeLabel} ${formatINR(point.income)}, ${expenseLabel} ${formatINR(point.expenses)}`}
                      >
                        <div className="flex items-end justify-center gap-1.5 w-full">
                          <div
                            className="w-4 sm:w-5 rounded-t-sm bg-[#15803D] transition-all duration-150 group-hover:bg-[#166534]"
                            style={{ height: `${incomeH}px` }}
                          />
                          <div
                            className="w-4 sm:w-5 rounded-t-sm bg-[#D97706] transition-all duration-150 group-hover:bg-[#B45309]"
                            style={{ height: `${expenseH}px` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* X-axis labels */}
              <div className="flex h-8 items-center justify-around gap-2 px-2">
                {visibleData.map((point) => {
                  const isSelected = point.monthKey === selectedMonth;
                  return (
                    <button
                      key={point.monthKey}
                      type="button"
                      onClick={() => onSelectMonth(point.monthKey)}
                      className={`flex-1 truncate text-center text-xs transition-colors ${
                        isSelected
                          ? 'font-semibold text-[#14532D]'
                          : 'font-medium text-[#5A6B60] hover:text-[#17231C]'
                      }`}
                    >
                      {formatMonthLabel(point.monthKey, language, true)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
