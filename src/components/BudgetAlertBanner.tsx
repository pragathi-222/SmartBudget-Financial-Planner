import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language } from '../types/budget';
import { formatINR } from '../utils/formatters';

interface BudgetAlertBannerProps {
  status: 'ok' | 'warning' | 'exceeded';
  spent: number;
  limit: number;
  usagePercent: number;
  language: Language;
  onReviewBudget: () => void;
  onAdjustLimit: () => void;
}

export const BudgetAlertBanner: React.FC<BudgetAlertBannerProps> = ({
  status,
  spent,
  limit,
  usagePercent,
  language,
  onReviewBudget,
  onAdjustLimit,
}) => {
  if (status === 'ok') return null;

  const t = UI_TEXT[language].alerts;
  const isExceeded = status === 'exceeded';

  return (
    <div
      role="alert"
      className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
        isExceeded
          ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#7F1D1D]'
          : 'border-[#FCD34D] bg-[#FFFBEB] text-[#78350F]'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
            isExceeded ? 'bg-[#FEE2E2] text-[#B91C1C]' : 'bg-[#FEF3C7] text-[#B45309]'
          }`}
        >
          {isExceeded ? (
            <ShieldAlert className="h-4 w-4" />
          ) : (
            <AlertTriangle className="h-4 w-4" />
          )}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold">
              {isExceeded ? t.exceededTitle : t.warningTitle}
            </h3>
            <span className="text-xs font-mono font-semibold tabular-nums">
              · {Math.round(usagePercent)}% ({formatINR(spent)} / {formatINR(limit)})
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed opacity-90">
            {isExceeded ? t.exceededDesc : t.warningDesc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onReviewBudget}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            isExceeded
              ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
              : 'bg-[#B45309] text-white hover:bg-[#92400E]'
          }`}
        >
          {t.reviewBudget}
        </button>
        <button
          type="button"
          onClick={onAdjustLimit}
          className="rounded-lg border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
        >
          {t.adjustLimit}
        </button>
      </div>
    </div>
  );
};
