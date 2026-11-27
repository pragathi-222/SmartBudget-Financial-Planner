import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { BudgetAlertBanner } from '../components/BudgetAlertBanner';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { EXPENSE_CATEGORIES, Expense, ExpenseCategory, Language, NavSection } from '../types/budget';
import {
  CATEGORY_COLORS,
  formatDateReadable,
  formatINR,
  formatMonthLabel,
} from '../utils/formatters';

interface BudgetPlannerPageProps {
  language: Language;
  selectedMonth: string;
  availableMonths: string[];
  onSelectMonth: (month: string) => void;
  income: number;
  budgetLimit: number;
  totalExpenses: number;
  remainingBalance: number;
  budgetUsagePercent: number;
  alertStatus: 'ok' | 'warning' | 'exceeded';
  expenses: Expense[];
  monthlyHistory: {
    monthKey: string;
    income: number;
    expenses: number;
    balance: number;
    count: number;
  }[];
  onUpdateMonthlyIncome: (monthKey: string, amount: number) => void;
  onUpdateBudgetLimit: (limit: number) => void;
  onAddExpenseClick: () => void;
  onEditExpenseClick: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const BudgetPlannerPage: React.FC<BudgetPlannerPageProps> = ({
  language,
  selectedMonth,
  availableMonths,
  onSelectMonth,
  income,
  budgetLimit,
  totalExpenses,
  remainingBalance,
  budgetUsagePercent,
  alertStatus,
  expenses,
  monthlyHistory,
  onUpdateMonthlyIncome,
  onUpdateBudgetLimit,
  onAddExpenseClick,
  onEditExpenseClick,
  onDeleteExpense,
  onNavigate,
}) => {
  const t = UI_TEXT[language];
  const [incomeInput, setIncomeInput] = useState(String(income));
  const [limitInput, setLimitInput] = useState(String(budgetLimit));
  const [savedNotice, setSavedNotice] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ExpenseCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Keep local inputs synced when month changes
  React.useEffect(() => {
    setIncomeInput(String(income));
  }, [income, selectedMonth]);

  React.useEffect(() => {
    setLimitInput(String(budgetLimit));
  }, [budgetLimit]);

  const handleSaveIncomeAndLimit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedIncome = Number(incomeInput);
    const parsedLimit = Number(limitInput);
    if (Number.isFinite(parsedIncome) && parsedIncome >= 0) {
      onUpdateMonthlyIncome(selectedMonth, parsedIncome);
    }
    if (Number.isFinite(parsedLimit) && parsedLimit >= 0) {
      onUpdateBudgetLimit(parsedLimit);
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const filteredExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const matchesCat = categoryFilter === 'ALL' || exp.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        (exp.notes ?? '').toLowerCase().includes(q) ||
        CATEGORY_LABELS[exp.category][language].toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [expenses, categoryFilter, searchQuery, language]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17231C]">
            {t.budget.title}
          </h2>
          <p className="mt-1 text-sm text-[#47584E] max-w-2xl">{t.budget.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onAddExpenseClick}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>{t.common.addExpense}</span>
        </button>
      </div>

      <BudgetAlertBanner
        status={alertStatus}
        spent={totalExpenses}
        limit={budgetLimit}
        usagePercent={budgetUsagePercent}
        language={language}
        onReviewBudget={() => setCategoryFilter('ALL')}
        onAdjustLimit={() => onNavigate('profile')}
      />

      {/* Income + Limit & Monthly Totals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveIncomeAndLimit}
          className="rounded-xl border border-[#E4E0D5] bg-white p-5 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-display text-base font-bold text-[#17231C]">
              {t.budget.incomeCardTitle}
            </h3>
            <select
              value={selectedMonth}
              onChange={(e) => onSelectMonth(e.target.value)}
              className="rounded-lg border border-[#DFDAD0] bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#17231C]"
              aria-label={t.common.month}
            >
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {formatMonthLabel(m, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.budget.incomeForMonth}
              </label>
              <input
                type="number"
                min="0"
                step="100"
                value={incomeInput}
                onChange={(e) => setIncomeInput(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm font-semibold text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.budget.budgetLimitInput}
              </label>
              <input
                type="number"
                min="0"
                step="100"
                value={limitInput}
                onChange={(e) => setLimitInput(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm font-semibold text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
            >
              {t.budget.updateBudgetBtn}
            </button>
            {savedNotice && (
              <span className="text-xs font-semibold text-[#15803D]">
                {t.budget.savedNotice}
              </span>
            )}
          </div>
        </form>

        {/* Auto-Calculated Monthly Totals */}
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5 lg:col-span-5 flex flex-col justify-between">
          <div className="text-xs font-semibold text-[#5A6B60]">
            {formatMonthLabel(selectedMonth, language)}
          </div>
          <div className="mt-3 space-y-3 divide-y divide-[#EFECE2]">
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm text-[#47584E]">{t.budget.summaryTotalIncome}</span>
              <span className="font-mono text-base font-bold text-[#14532D] tabular-nums">
                {formatINR(income)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-sm text-[#47584E]">{t.budget.summaryTotalExpenses}</span>
              <span className="font-mono text-base font-bold text-[#17231C] tabular-nums">
                {formatINR(totalExpenses)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-sm font-semibold text-[#17231C]">
                {t.budget.summaryRemaining}
              </span>
              <span
                className={`font-mono text-lg font-bold tabular-nums ${
                  remainingBalance >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
                }`}
              >
                {formatINR(remainingBalance)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Expense Filter Bar & Expense Table */}
      <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h3 className="font-display text-base font-bold text-[#17231C]">
            {t.budget.expenseListTitle} {formatMonthLabel(selectedMonth, language)}
          </h3>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64746A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.budget.searchPlaceholder}
              className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] py-2 pl-9 pr-3 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#FAF8F3] p-1 border border-[#EFECE2]">
          <button
            type="button"
            onClick={() => setCategoryFilter('ALL')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              categoryFilter === 'ALL'
                ? 'bg-[#14532D] text-white'
                : 'text-[#47584E] hover:bg-white hover:text-[#17231C]'
            }`}
          >
            {t.budget.allCategories}
          </button>
          {EXPENSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#47584E] hover:bg-white hover:text-[#17231C]'
              }`}
            >
              {CATEGORY_LABELS[cat][language]}
            </button>
          ))}
        </div>

        {/* Expense List */}
        {filteredExpenses.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-[#DFDAD0] bg-[#FAF8F3] p-8 text-center">
            <p className="text-sm font-semibold text-[#17231C]">
              {t.budget.emptyExpensesTitle}
            </p>
            <p className="mt-1 text-xs text-[#5A6B60]">{t.budget.emptyExpensesDesc}</p>
            <button
              type="button"
              onClick={onAddExpenseClick}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
            >
              <Plus className="h-4 w-4" />
              <span>{t.common.addExpense}</span>
            </button>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E0D5] text-xs font-semibold text-[#5A6B60]">
                  <th className="py-3 pr-4">{t.budget.expenseTitleLabel}</th>
                  <th className="py-3 px-3">{t.common.category}</th>
                  <th className="py-3 px-3">{t.common.date}</th>
                  <th className="py-3 px-3">{t.common.paymentMethod}</th>
                  <th className="py-3 px-3 text-right">{t.common.amount}</th>
                  <th className="py-3 pl-3 text-right">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE2]">
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-[#FAF8F3] transition-colors">
                    <td className="py-3 pr-4">
                      <div className="font-medium text-[#17231C]">{exp.title}</div>
                      {exp.notes && (
                        <div className="text-xs text-[#5A6B60]">{exp.notes}</div>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[#394A40]">
                        <span
                          className="h-2.5 w-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: CATEGORY_COLORS[exp.category] }}
                          aria-hidden="true"
                        />
                        {CATEGORY_LABELS[exp.category][language]}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#47584E] whitespace-nowrap">
                      {formatDateReadable(exp.date, language)}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#47584E]">{exp.paymentMethod}</td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-[#17231C] tabular-nums">
                      {formatINR(exp.amount)}
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onEditExpenseClick(exp)}
                          className="rounded-md p-1.5 text-[#47584E] hover:bg-[#EFECE2] hover:text-[#14532D]"
                          title={t.common.edit}
                          aria-label={`${t.common.edit} ${exp.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteExpense(exp.id)}
                          className="rounded-md p-1.5 text-[#47584E] hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
                          title={t.common.delete}
                          aria-label={`${t.common.delete} ${exp.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Monthly Expense History */}
      <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
        <div className="mb-4">
          <h3 className="font-display text-base font-bold text-[#17231C]">
            {t.budget.historyTitle}
          </h3>
          <p className="mt-0.5 text-xs text-[#5A6B60]">{t.budget.historySubtitle}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E0D5] text-xs font-semibold text-[#5A6B60]">
                <th className="py-2.5 pr-4">{t.budget.colMonth}</th>
                <th className="py-2.5 px-3 text-right">{t.budget.colCount}</th>
                <th className="py-2.5 px-3 text-right">{t.budget.colIncome}</th>
                <th className="py-2.5 px-3 text-right">{t.budget.colExpenses}</th>
                <th className="py-2.5 pl-3 text-right">{t.budget.colBalance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE2]">
              {monthlyHistory
                .slice()
                .reverse()
                .map((row) => {
                  const isCurrent = row.monthKey === selectedMonth;
                  return (
                    <tr
                      key={row.monthKey}
                      onClick={() => onSelectMonth(row.monthKey)}
                      className={`cursor-pointer transition-colors ${
                        isCurrent ? 'bg-[#F0FDF4]' : 'hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <td className="py-3 pr-4 font-medium text-[#17231C]">
                        {formatMonthLabel(row.monthKey, language)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs text-[#5A6B60] tabular-nums">
                        {row.count}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[#14532D] tabular-nums">
                        {formatINR(row.income)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[#17231C] tabular-nums">
                        {formatINR(row.expenses)}
                      </td>
                      <td
                        className={`py-3 pl-3 text-right font-mono font-semibold tabular-nums ${
                          row.balance >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {formatINR(row.balance)}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
