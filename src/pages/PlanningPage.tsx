import React, { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, Download, Lightbulb } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { ExpenseCategory, Language, SavingsGoal } from '../types/budget';
import { downloadCSV, formatINR, formatMonthLabel } from '../utils/formatters';

interface PlanningPageProps {
  language: Language;
  selectedMonth: string;
  availableMonths: string[];
  onSelectMonth: (m: string) => void;
  income: number;
  totalExpenses: number;
  remainingBalance: number;
  budgetLimit: number;
  categoryBreakdown: { category: ExpenseCategory; amount: number; percentage: number }[];
  savingsGoals: SavingsGoal[];
}

export const PlanningPage: React.FC<PlanningPageProps> = ({
  language,
  selectedMonth,
  availableMonths,
  onSelectMonth,
  income,
  totalExpenses,
  remainingBalance,
  budgetLimit,
  categoryBreakdown,
  savingsGoals,
}) => {
  const t = UI_TEXT[language];

  const metrics = useMemo(() => {
    const essentialsAmount = categoryBreakdown
      .filter((c) => c.category !== ExpenseCategory.Others)
      .reduce((s, c) => s + c.amount, 0);
    const othersAmount =
      categoryBreakdown.find((c) => c.category === ExpenseCategory.Others)?.amount ?? 0;

    const savingsRate = income > 0 ? Math.max(0, (remainingBalance / income) * 100) : 0;
    const essentialsPctOfIncome = income > 0 ? (essentialsAmount / income) * 100 : 0;
    const othersPctOfIncome = income > 0 ? (othersAmount / income) * 100 : 0;

    const sortedCategories = [...categoryBreakdown].sort((a, b) => b.amount - a.amount);
    const highestCat = sortedCategories[0];

    const totalGoalTarget = savingsGoals.reduce((s, g) => s + g.targetAmount, 0);
    const totalGoalSaved = savingsGoals.reduce((s, g) => s + g.currentSavings, 0);
    const goalCompletionPct = totalGoalTarget > 0 ? (totalGoalSaved / totalGoalTarget) * 100 : 0;

    return {
      essentialsAmount,
      othersAmount,
      savingsRate,
      essentialsPctOfIncome,
      othersPctOfIncome,
      highestCat,
      totalGoalTarget,
      totalGoalSaved,
      goalCompletionPct,
    };
  }, [categoryBreakdown, income, remainingBalance, savingsGoals]);

  const suggestions = useMemo(() => {
    const list: { type: 'good' | 'warn' | 'tip'; title: string; body: string }[] = [];

    if (income <= 0) {
      list.push({
        type: 'warn',
        title: language === 'kn' ? 'ಮಾಸಿಕ ಆದಾಯ ನಮೂದಿಸಿ' : 'Add Your Monthly Income',
        body:
          language === 'kn'
            ? 'ನಿಖರವಾದ ಉಳಿತಾಯ ದರ ಮತ್ತು ಬಜೆಟ್ ಸಲಹೆ ಪಡೆಯಲು ಬಜೆಟ್ ಯೋಜಕದಲ್ಲಿ ಮಾಸಿಕ ಆದಾಯವನ್ನು ಸೇರಿಸಿ.'
            : 'Enter your monthly household income in the Budget Planner to generate accurate savings rate and allocation insights.',
      });
      return list;
    }

    // 1. Savings capacity check
    if (remainingBalance < 0) {
      list.push({
        type: 'warn',
        title:
          language === 'kn'
            ? 'ತಿಂಗಳ ಖರ್ಚು ಆದಾಯಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿದೆ'
            : 'Monthly Expenses Exceed Income',
        body:
          language === 'kn'
            ? `ಈ ತಿಂಗಳು ${formatINR(Math.abs(remainingBalance))} ಕೊರತೆಯಿದೆ. ಅಗತ್ಯವಿಲ್ಲದ ಖರ್ಚುಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ತುರ್ತು ನಿಧಿ ಬಳಸುವುದನ್ನು ತಪ್ಪಿಸಿ.`
            : `You have a deficit of ${formatINR(Math.abs(remainingBalance))} this month. Trim discretionary items under Others or Food takeout first before touching savings.`,
      });
    } else if (metrics.savingsRate >= 20) {
      list.push({
        type: 'good',
        title:
          language === 'kn'
            ? 'ಉತ್ತಮ ಮಾಸಿಕ ಉಳಿತಾಯ ದರ (20%+)'
            : 'Strong Monthly Savings Rate (20%+)',
        body:
          language === 'kn'
            ? `ನೀವು ಆದಾಯದ ${Math.round(metrics.savingsRate)}% (${formatINR(remainingBalance)}) ಉಳಿಸುವ ಸ್ಥಿತಿಯಲ್ಲಿದ್ದೀರಿ. ಇದನ್ನು ನಿಮ್ಮ ತುರ್ತು ನಿಧಿ ಅಥವಾ PPF/SSY ಗುರಿಗಳಿಗೆ ವರ್ಗಾಯಿಸಿ.`
            : `You have ${formatINR(remainingBalance)} (${Math.round(metrics.savingsRate)}% of income) available as surplus. Consider transferring part of this directly into your active savings goals or PPF.`,
      });
    } else {
      const target20 = Math.round(income * 0.2);
      const gap = Math.max(0, target20 - remainingBalance);
      list.push({
        type: 'tip',
        title:
          language === 'kn'
            ? '20% ಉಳಿತಾಯ ಗುರಿಯತ್ತ ಗಮನ ಹರಿಸಿ'
            : 'Aim Toward a 20% Monthly Savings Buffer',
        body:
          language === 'kn'
            ? `ಪ್ರಸ್ತುತ ಉಳಿತಾಯ ದರ ${Math.round(metrics.savingsRate)}% ಇದೆ. 20% (${formatINR(target20)}) ತಲುಪಲು ತಿಂಗಳಿಗೆ ಇನ್ನೂ ${formatINR(gap)} ಖರ್ಚು ಉಳಿಸಲು ಪ್ರಯತ್ನಿಸಿ.`
            : `Your current monthly surplus is ${Math.round(metrics.savingsRate)}% (${formatINR(remainingBalance)}). Trimming ${formatINR(gap)} in monthly expenses would reach a healthy 20% (${formatINR(target20)}) savings cushion.`,
      });
    }

    // 2. Budget limit check
    if (budgetLimit > 0 && totalExpenses > budgetLimit) {
      list.push({
        type: 'warn',
        title:
          language === 'kn'
            ? 'ಬಜೆಟ್ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿನ ಖರ್ಚು'
            : 'Spending Above Planned Budget Limit',
        body:
          language === 'kn'
            ? `ನಿಮ್ಮ ಖರ್ಚು ನಿಗದಿತ ಮಿತಿ (${formatINR(budgetLimit)}) ಗಿಂತ ${formatINR(totalExpenses - budgetLimit)} ಹೆಚ್ಚಾಗಿದೆ.`
            : `Total spending (${formatINR(totalExpenses)}) is ${formatINR(totalExpenses - budgetLimit)} above your monthly budget limit (${formatINR(budgetLimit)}).`,
      });
    }

    // 3. Highest category insight
    if (metrics.highestCat && metrics.highestCat.amount > 0) {
      const catName = CATEGORY_LABELS[metrics.highestCat.category][language];
      list.push({
        type: 'tip',
        title:
          language === 'kn'
            ? `ಅತಿ ದೊಡ್ಡ ಖರ್ಚು ವರ್ಗ: ${catName}`
            : `Largest Expense Driver: ${catName}`,
        body:
          language === 'kn'
            ? `${catName} ವರ್ಗದಲ್ಲಿ ${formatINR(metrics.highestCat.amount)} (ಒಟ್ಟು ಖರ್ಚಿನ ${Math.round(metrics.highestCat.percentage)}%) ಖರ್ಚಾಗಿದೆ.`
            : `${catName} accounts for ${formatINR(metrics.highestCat.amount)} (${Math.round(metrics.highestCat.percentage)}% of your total expenses) this month.`,
      });
    }

    // 4. Emergency fund rule of thumb based on user's actual expenses
    const recommendedEmergency = Math.max(totalExpenses, budgetLimit) * 3;
    const emergencyGoal = savingsGoals.find((g) => g.category === 'Emergency');
    if (recommendedEmergency > 0) {
      if (!emergencyGoal) {
        list.push({
          type: 'tip',
          title:
            language === 'kn'
              ? '3 ತಿಂಗಳ ತುರ್ತು ನಿಧಿ ರಚಿಸಿ'
              : 'Build a 3-Month Emergency Fund',
          body:
            language === 'kn'
              ? `ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಖರ್ಚಿನ ಆಧಾರದ ಮೇಲೆ ಸುಮಾರು ${formatINR(recommendedEmergency)} ತುರ್ತು ನಿಧಿ ಗುರಿಯನ್ನು ಉಳಿತಾಯ ಯೋಜಕದಲ್ಲಿ ಸೇರಿಸಿ.`
              : `Based on your monthly expenses, a 3-month family emergency reserve is around ${formatINR(recommendedEmergency)}. Add an Emergency goal in Savings Planner.`,
        });
      } else if (remainingBalance > 0 && emergencyGoal.currentSavings < emergencyGoal.targetAmount) {
        const rem = emergencyGoal.targetAmount - emergencyGoal.currentSavings;
        const monthsEst = Math.ceil(rem / Math.max(1000, remainingBalance * 0.5));
        list.push({
          type: 'good',
          title:
            language === 'kn'
              ? 'ತುರ್ತು ನಿಧಿ ಗುರಿ ವೇಗದ ಅಂದಾಜು'
              : 'Savings Goal Pace Estimate',
          body:
            language === 'kn'
              ? `ನಿಮ್ಮ ಉಳಿತಾಯದ ಅರ್ಧದಷ್ಟು (${formatINR(Math.round(remainingBalance * 0.5))}/ತಿಂಗಳು) ಹಣವನ್ನು "${emergencyGoal.name}" ಗೆ ಹಾಕಿದರೆ ಸುಮಾರು ${monthsEst} ತಿಂಗಳಲ್ಲಿ ಗುರಿ ತಲುಪಬಹುದು.`
              : `Directing half of your monthly surplus (${formatINR(Math.round(remainingBalance * 0.5))}/mo) into "${emergencyGoal.name}" could complete the remaining ${formatINR(rem)} in roughly ${monthsEst} months.`,
        });
      }
    }

    return list;
  }, [income, remainingBalance, totalExpenses, budgetLimit, metrics, savingsGoals, language]);

  const handleDownloadSummary = () => {
    const rows: string[][] = [
      ['SmartBudget Monthly Summary', formatMonthLabel(selectedMonth, language)],
      ['Monthly Income (INR)', String(income)],
      ['Total Monthly Expenses (INR)', String(totalExpenses)],
      ['Remaining Balance (INR)', String(remainingBalance)],
      ['Monthly Budget Limit (INR)', String(budgetLimit)],
      [],
      ['Category', 'Amount (INR)', 'Share (%)'],
      ...categoryBreakdown.map((c) => [
        CATEGORY_LABELS[c.category][language],
        String(c.amount),
        c.percentage.toFixed(1),
      ]),
    ];
    downloadCSV(`smartbudget-summary-${selectedMonth}.csv`, rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17231C]">
            {t.planning.title}
          </h2>
          <p className="mt-1 text-sm text-[#47584E] max-w-2xl">{t.planning.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => onSelectMonth(e.target.value)}
            className="rounded-lg border border-[#DFDAD0] bg-white px-3 py-2 text-xs font-semibold text-[#17231C]"
            aria-label={t.common.month}
          >
            {availableMonths.map((m) => (
              <option key={m} value={m}>
                {formatMonthLabel(m, language)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#166534] whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.planning.downloadReport}</span>
          </button>
        </div>
      </div>

      {/* 4 Planning KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.planning.savingsRate}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-[#14532D] tabular-nums">
            {Math.round(metrics.savingsRate)}%
          </div>
          <div className="mt-1 text-xs text-[#5A6B60] font-mono tabular-nums">
            {formatINR(Math.max(0, remainingBalance))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.planning.essentialRatio}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-[#17231C] tabular-nums">
            {Math.round(metrics.essentialsPctOfIncome)}%
          </div>
          <div className="mt-1 text-xs text-[#5A6B60] font-mono tabular-nums">
            {formatINR(metrics.essentialsAmount)}
          </div>
        </div>

        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.planning.topCategory}</div>
          <div className="mt-2 font-display text-xl font-bold text-[#17231C] truncate">
            {metrics.highestCat && metrics.highestCat.amount > 0
              ? CATEGORY_LABELS[metrics.highestCat.category][language]
              : '—'}
          </div>
          <div className="mt-1 text-xs text-[#5A6B60] font-mono tabular-nums">
            {metrics.highestCat ? formatINR(metrics.highestCat.amount) : '₹0'}
          </div>
        </div>

        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.planning.goalReadiness}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-[#15803D] tabular-nums">
            {Math.round(metrics.goalCompletionPct)}%
          </div>
          <div className="mt-1 text-xs text-[#5A6B60] font-mono tabular-nums">
            {formatINR(metrics.totalGoalSaved)} / {formatINR(metrics.totalGoalTarget)}
          </div>
        </div>
      </div>

      {/* 50-30-20 Allocation Comparison + Personalized Suggestions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6 lg:col-span-5">
          <h3 className="font-display text-base font-bold text-[#17231C]">
            {t.planning.ruleTitle}
          </h3>
          <p className="mt-1 text-xs text-[#5A6B60] leading-relaxed">
            {t.planning.ruleSubtitle}
          </p>

          <div className="mt-5 space-y-5">
            {[
              {
                label: t.planning.needsLabel,
                actual: Math.round(metrics.essentialsPctOfIncome),
                target: 50,
                amount: metrics.essentialsAmount,
                color: '#14532D',
              },
              {
                label: t.planning.wantsLabel,
                actual: Math.round(metrics.othersPctOfIncome),
                target: 30,
                amount: metrics.othersAmount,
                color: '#D97706',
              },
              {
                label: t.planning.surplusLabel,
                actual: Math.round(metrics.savingsRate),
                target: 20,
                amount: Math.max(0, remainingBalance),
                color: '#16A34A',
              },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#17231C]">{bar.label}</span>
                  <span className="font-mono font-semibold text-[#17231C] tabular-nums shrink-0">
                    {bar.actual}% (Target {bar.target}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFECE2]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.max(0, bar.actual))}%`,
                      backgroundColor: bar.color,
                    }}
                  />
                </div>
                <div className="text-right font-mono text-[11px] text-[#5A6B60] tabular-nums">
                  {formatINR(bar.amount)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6 lg:col-span-7">
          <h3 className="font-display text-base font-bold text-[#17231C] mb-4">
            {t.planning.suggestionsTitle}
          </h3>

          <div className="space-y-3">
            {suggestions.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 rounded-xl border p-4 ${
                  item.type === 'warn'
                    ? 'border-[#FCD34D] bg-[#FFFBEB]'
                    : item.type === 'good'
                      ? 'border-[#BBF7D0] bg-[#F0FDF4]'
                      : 'border-[#E4E0D5] bg-[#FAF8F3]'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {item.type === 'warn' ? (
                    <AlertTriangle className="h-4 w-4 text-[#B45309]" />
                  ) : item.type === 'good' ? (
                    <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  ) : (
                    <Lightbulb className="h-4 w-4 text-[#14532D]" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#17231C]">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#394A40]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Monthly Budget Summary Statement */}
      <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#EFECE2] pb-3 mb-4">
          <h3 className="font-display text-base font-bold text-[#17231C]">
            {t.planning.summaryTitle} · {formatMonthLabel(selectedMonth, language)}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E4E0D5] text-xs font-semibold text-[#5A6B60]">
                <th className="py-2.5 text-left">{t.common.category}</th>
                <th className="py-2.5 text-right">{t.common.amount}</th>
                <th className="py-2.5 text-right">% {t.dashboard.totalExpenses}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE2]">
              {categoryBreakdown.map((item) => (
                <tr key={item.category}>
                  <td className="py-2.5 font-medium text-[#17231C]">
                    {CATEGORY_LABELS[item.category][language]}
                  </td>
                  <td className="py-2.5 text-right font-mono tabular-nums text-[#17231C]">
                    {formatINR(item.amount)}
                  </td>
                  <td className="py-2.5 text-right font-mono tabular-nums text-[#5A6B60]">
                    {item.percentage.toFixed(1)}%
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-[#DFDAD0] font-bold">
                <td className="py-3 text-[#17231C]">{t.dashboard.totalExpenses}</td>
                <td className="py-3 text-right font-mono tabular-nums text-[#17231C]">
                  {formatINR(totalExpenses)}
                </td>
                <td className="py-3 text-right font-mono tabular-nums text-[#17231C]">
                  {totalExpenses > 0 ? '100.0%' : '0.0%'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
