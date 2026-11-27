import React, { useState } from 'react';
import {
  ArrowRight,
  IndianRupee,
  Pencil,
  PiggyBank,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { BudgetAlertBanner } from '../components/BudgetAlertBanner';
import { InteractiveBarChart } from '../components/charts/InteractiveBarChart';
import { InteractivePieChart } from '../components/charts/InteractivePieChart';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { Expense, ExpenseCategory, Language, NavSection, SavingsGoal } from '../types/budget';
import { formatDateReadable, formatINR, formatMonthLabel } from '../utils/formatters';

interface DashboardPageProps {
  language: Language;
  selectedMonth: string;
  availableMonths: string[];
  onSelectMonth: (m: string) => void;
  income: number;
  totalExpenses: number;
  remainingBalance: number;
  totalSavings: number;
  budgetLimit: number;
  budgetUsagePercent: number;
  alertStatus: 'ok' | 'warning' | 'exceeded';
  categoryBreakdown: { category: ExpenseCategory; amount: number; percentage: number }[];
  monthlyHistory: { monthKey: string; income: number; expenses: number; balance: number }[];
  recentExpenses: Expense[];
  savingsGoals: SavingsGoal[];
  onNavigate: (section: NavSection) => void;
  onOpenAddExpense: () => void;
  onUpdateMonthlyIncome: (monthKey: string, amount: number) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  language,
  selectedMonth,
  availableMonths,
  onSelectMonth,
  income,
  totalExpenses,
  remainingBalance,
  totalSavings,
  budgetLimit,
  budgetUsagePercent,
  alertStatus,
  categoryBreakdown,
  monthlyHistory,
  recentExpenses,
  savingsGoals,
  onNavigate,
  onOpenAddExpense,
  onUpdateMonthlyIncome,
}) => {
  const t = UI_TEXT[language];
  const [editingIncome, setEditingIncome] = useState(false);
  const [incomeDraft, setIncomeDraft] = useState(String(income));

  const handleSaveIncome = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(incomeDraft);
    if (Number.isFinite(val) && val >= 0) {
      onUpdateMonthlyIncome(selectedMonth, val);
    }
    setEditingIncome(false);
  };

  const clampedMeter = Math.min(100, Math.max(0, budgetUsagePercent));

  return (
    <div className="space-y-6">
      {/* Page Intro + Mobile Month Picker */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#5A6B60]">
            {formatMonthLabel(selectedMonth, language)} · {t.appSubtitle}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#17231C]">
            {t.dashboard.welcomeBack}
          </h2>
          <p className="mt-1 text-sm text-[#47584E] max-w-2xl">
            {t.dashboard.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <label htmlFor="mobile-dash-month" className="text-xs font-semibold text-[#394A40]">
            {t.common.month}:
          </label>
          <select
            id="mobile-dash-month"
            value={selectedMonth}
            onChange={(e) => onSelectMonth(e.target.value)}
            className="rounded-lg border border-[#DFDAD0] bg-white px-3 py-1.5 text-xs font-medium text-[#17231C]"
          >
            {availableMonths.map((m) => (
              <option key={m} value={m}>
                {formatMonthLabel(m, language)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Budget Limit Alert Banner */}
      <BudgetAlertBanner
        status={alertStatus}
        spent={totalExpenses}
        limit={budgetLimit}
        usagePercent={budgetUsagePercent}
        language={language}
        onReviewBudget={() => onNavigate('budget')}
        onAdjustLimit={() => onNavigate('profile')}
      />

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Monthly Income */}
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5A6B60]">
              {t.dashboard.monthlyIncome}
            </span>
            <button
              type="button"
              onClick={() => {
                setIncomeDraft(String(income));
                setEditingIncome((v) => !v);
              }}
              className="rounded-md p-1.5 text-[#5A6B60] hover:bg-[#FAF8F3] hover:text-[#14532D]"
              title={t.dashboard.quickEditIncome}
              aria-label={t.dashboard.quickEditIncome}
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
          {editingIncome ? (
            <form onSubmit={handleSaveIncome} className="mt-2 flex items-center gap-2">
              <input
                type="number"
                min="0"
                value={incomeDraft}
                onChange={(e) => setIncomeDraft(e.target.value)}
                className="w-full rounded-lg border border-[#15803D] bg-[#FAF8F3] px-2.5 py-1.5 font-mono text-sm font-bold text-[#17231C] tabular-nums focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-lg bg-[#14532D] px-2.5 py-1.5 text-xs font-semibold text-white shrink-0"
              >
                {t.common.save}
              </button>
            </form>
          ) : (
            <div className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#14532D] tabular-nums">
              {formatINR(income)}
            </div>
          )}
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#5A6B60]">
            <IndianRupee className="h-3.5 w-3.5 text-[#15803D]" />
            <span>{t.dashboard.incomeSub}</span>
          </div>
        </div>

        {/* Total Monthly Expenses */}
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5A6B60]">
              {t.dashboard.totalExpenses}
            </span>
            <TrendingDown className="h-4 w-4 text-[#B45309]" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#17231C] tabular-nums">
            {formatINR(totalExpenses)}
          </div>
          <div className="mt-2 text-xs text-[#5A6B60]">
            {income > 0
              ? `${Math.round((totalExpenses / income) * 100)}% ${t.common.of} ${t.dashboard.monthlyIncome}`
              : t.dashboard.expenseSub}
          </div>
        </div>

        {/* Remaining Balance */}
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5A6B60]">
              {t.dashboard.remainingBalance}
            </span>
            <Wallet
              className={`h-4 w-4 ${remainingBalance >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}
            />
          </div>
          <div
            className={`mt-2 font-mono text-2xl font-bold tracking-tight tabular-nums ${
              remainingBalance >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
            }`}
          >
            {formatINR(remainingBalance)}
          </div>
          <div className="mt-2 text-xs text-[#5A6B60]">
            {remainingBalance >= 0 ? t.dashboard.balancePositive : t.dashboard.balanceNegative}
          </div>
        </div>

        {/* Total Savings */}
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5A6B60]">
              {t.dashboard.totalSavings}
            </span>
            <PiggyBank className="h-4 w-4 text-[#14532D]" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#14532D] tabular-nums">
            {formatINR(totalSavings)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#5A6B60]">
            <TrendingUp className="h-3.5 w-3.5 text-[#15803D]" />
            <span>{t.dashboard.savingsSub}</span>
          </div>
        </div>
      </div>

      {/* Budget Limit Progress Meter */}
      <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-bold text-[#17231C]">
              {t.dashboard.budgetMeterTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[#5A6B60] font-mono tabular-nums">
              {t.dashboard.spentSoFar}: {formatINR(totalExpenses)} · {t.dashboard.budgetLimitLabel}:{' '}
              {formatINR(budgetLimit)}
            </p>
          </div>
          <div className="font-mono text-sm font-bold tabular-nums text-[#17231C]">
            {Math.round(budgetUsagePercent)}% {t.common.used}
          </div>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#EFECE2]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              alertStatus === 'exceeded'
                ? 'bg-[#DC2626]'
                : alertStatus === 'warning'
                  ? 'bg-[#D97706]'
                  : 'bg-[#15803D]'
            }`}
            style={{ width: `${clampedMeter}%` }}
          />
        </div>
      </div>

      {/* Interactive Charts Row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="font-display text-base font-bold text-[#17231C]">
              {t.dashboard.categoryBreakdown}
            </h3>
            <p className="mt-0.5 text-xs text-[#5A6B60]">
              {t.dashboard.categoryBreakdownDesc}
            </p>
          </div>
          <InteractivePieChart
            data={categoryBreakdown}
            total={totalExpenses}
            language={language}
            emptyText={t.budget.emptyExpensesDesc}
          />
        </section>

        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="font-display text-base font-bold text-[#17231C]">
              {t.dashboard.monthlyTrendTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[#5A6B60]">
              {t.dashboard.monthlyTrendDesc}
            </p>
          </div>
          <InteractiveBarChart
            data={monthlyHistory}
            selectedMonth={selectedMonth}
            onSelectMonth={onSelectMonth}
            language={language}
          />
        </section>
      </div>

      {/* Recent Expenses & Savings Snapshot */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Expenses */}
        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h3 className="font-display text-base font-bold text-[#17231C]">
              {t.dashboard.recentExpenses}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('budget')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#14532D] whitespace-nowrap"
            >
              <span>{t.dashboard.viewAllExpenses}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {recentExpenses.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#DFDAD0] bg-[#FAF8F3] p-6 text-center">
              <p className="text-sm text-[#5A6B60]">{t.budget.emptyExpensesTitle}</p>
              <button
                type="button"
                onClick={onOpenAddExpense}
                className="mt-3 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                {t.common.addExpense}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#EFECE2]">
              {recentExpenses.slice(0, 5).map((exp) => (
                <div key={exp.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[#17231C]">
                      {exp.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#5A6B60]">
                      {CATEGORY_LABELS[exp.category][language]} ·{' '}
                      {formatDateReadable(exp.date, language)} · {exp.paymentMethod}
                    </div>
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#17231C] tabular-nums shrink-0">
                    {formatINR(exp.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Active Savings Goals Snapshot */}
        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h3 className="font-display text-base font-bold text-[#17231C]">
              {t.dashboard.savingsSnapshot}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('savings')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#14532D] whitespace-nowrap"
            >
              <span>{t.dashboard.manageSavings}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {savingsGoals.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#DFDAD0] bg-[#FAF8F3] p-6 text-center">
              <p className="text-sm text-[#5A6B60]">{t.savings.emptyGoalsTitle}</p>
              <button
                type="button"
                onClick={() => onNavigate('savings')}
                className="mt-3 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                {t.savings.createGoalBtn}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {savingsGoals.slice(0, 3).map((goal) => {
                const pct = Math.min(100, Math.round((goal.currentSavings / goal.targetAmount) * 100));
                const remaining = Math.max(0, goal.targetAmount - goal.currentSavings);
                return (
                  <div key={goal.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-[#17231C]">
                        {goal.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#15803D] tabular-nums shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFECE2]">
                      <div
                        className="h-full rounded-full bg-[#15803D]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#5A6B60] font-mono tabular-nums">
                      <span>
                        {formatINR(goal.currentSavings)} / {formatINR(goal.targetAmount)}
                      </span>
                      <span>
                        {remaining === 0
                          ? t.savings.goalReached
                          : `${t.common.remaining}: ${formatINR(remaining)}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
