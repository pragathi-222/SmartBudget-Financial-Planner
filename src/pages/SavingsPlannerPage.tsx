import React, { useState } from 'react';
import { CheckCircle2, Pencil, PiggyBank, Plus, Trash2, X } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language, SavingsGoal } from '../types/budget';
import { formatDateReadable, formatINR } from '../utils/formatters';

interface SavingsPlannerPageProps {
  language: Language;
  goals: SavingsGoal[];
  onAddGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  onUpdateGoal: (id: string, goal: Omit<SavingsGoal, 'id'>) => void;
  onDeposit: (id: string, amount: number) => void;
  onDeleteGoal: (id: string) => void;
}

export const SavingsPlannerPage: React.FC<SavingsPlannerPageProps> = ({
  language,
  goals,
  onAddGoal,
  onUpdateGoal,
  onDeposit,
  onDeleteGoal,
}) => {
  const t = UI_TEXT[language];
  const [formOpen, setFormOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);
  const [depositGoalId, setDepositGoalId] = useState<string | null>(null);
  const [depositValue, setDepositValue] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentSavings, setCurrentSavings] = useState('');
  const [targetDate, setTargetDate] = useState('2027-12-31');
  const [category, setCategory] = useState<SavingsGoal['category']>('Emergency');
  const [error, setError] = useState('');

  const totalSaved = goals.reduce((s, g) => s + g.currentSavings, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
  const totalRemaining = goals.reduce(
    (s, g) => s + Math.max(0, g.targetAmount - g.currentSavings),
    0
  );

  const openCreateForm = () => {
    setEditingGoal(null);
    setName('');
    setTargetAmount('');
    setCurrentSavings('0');
    setTargetDate('2027-12-31');
    setCategory('Emergency');
    setError('');
    setFormOpen(true);
  };

  const openEditForm = (goal: SavingsGoal) => {
    setEditingGoal(goal);
    setName(goal.name);
    setTargetAmount(String(goal.targetAmount));
    setCurrentSavings(String(goal.currentSavings));
    setTargetDate(goal.targetDate);
    setCategory(goal.category);
    setError('');
    setFormOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const tAmt = Number(targetAmount);
    const cAmt = Number(currentSavings || 0);
    if (!name.trim()) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಉಳಿತಾಯ ಗುರಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter a goal name.'
      );
      return;
    }
    if (!Number.isFinite(tAmt) || tAmt < 100) {
      setError(
        language === 'kn'
          ? 'ಗುರಿ ಮೊತ್ತ ಕನಿಷ್ಠ ₹100 ಇರಬೇಕು.'
          : 'Target amount must be at least ₹100.'
      );
      return;
    }
    if (!Number.isFinite(cAmt) || cAmt < 0) {
      setError(
        language === 'kn'
          ? 'ಪ್ರಸ್ತುತ ಉಳಿತಾಯ ₹0 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬೇಕು.'
          : 'Current savings cannot be negative.'
      );
      return;
    }

    const payload: Omit<SavingsGoal, 'id'> = {
      name: name.trim(),
      targetAmount: Math.round(tAmt),
      currentSavings: Math.round(cAmt),
      targetDate,
      category,
    };

    if (editingGoal) {
      onUpdateGoal(editingGoal.id, payload);
    } else {
      onAddGoal(payload);
    }
    setFormOpen(false);
  };

  const handleConfirmDeposit = (e: React.FormEvent, goalId: string) => {
    e.preventDefault();
    const val = Number(depositValue);
    if (Number.isFinite(val) && val > 0) {
      onDeposit(goalId, val);
    }
    setDepositGoalId(null);
    setDepositValue('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17231C]">
            {t.savings.title}
          </h2>
          <p className="mt-1 text-sm text-[#47584E] max-w-2xl">{t.savings.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>{t.savings.createGoalBtn}</span>
        </button>
      </div>

      {/* Savings Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.savings.totalSaved}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-[#14532D] tabular-nums">
            {formatINR(totalSaved)}
          </div>
        </div>
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.savings.totalTarget}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-[#17231C] tabular-nums">
            {formatINR(totalTarget)}
          </div>
        </div>
        <div className="rounded-xl border border-[#E4E0D5] bg-white p-5">
          <div className="text-xs font-semibold text-[#5A6B60]">{t.savings.totalRemaining}</div>
          <div className="mt-2 font-mono text-2xl font-bold text-[#B45309] tabular-nums">
            {formatINR(totalRemaining)}
          </div>
        </div>
      </div>

      {/* Create / Edit Goal Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-xl border border-[#DFDAD0] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EFECE2] px-5 py-4">
              <h3 className="font-display text-base font-bold text-[#17231C]">
                {editingGoal ? t.savings.editGoalTitle : t.savings.newGoalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1.5 text-[#5A6B60] hover:bg-[#FAF8F3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4 p-5">
              {error && (
                <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                  {t.savings.goalNameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.savings.goalNamePlaceholder}
                  className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                    {t.savings.targetAmountLabel}
                  </label>
                  <input
                    type="number"
                    min="100"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    placeholder="100000"
                    className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                    {t.savings.currentSavingsLabel}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={currentSavings}
                    onChange={(e) => setCurrentSavings(e.target.value)}
                    placeholder="25000"
                    className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                    {t.savings.targetDateLabel}
                  </label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                    {t.savings.goalCategoryLabel}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SavingsGoal['category'])}
                    className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
                  >
                    <option value="Emergency">Emergency</option>
                    <option value="Education">Education</option>
                    <option value="Housing">Housing</option>
                    <option value="Family">Family</option>
                    <option value="Asset">Asset</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFECE2]">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="rounded-lg border border-[#D8D3C6] bg-white px-4 py-2 text-sm font-medium text-[#394A40] hover:bg-[#FAF8F3]"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Savings Goal Cards */}
      {goals.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DFDAD0] bg-white p-10 text-center">
          <PiggyBank className="mx-auto h-10 w-10 text-[#15803D]" />
          <h3 className="mt-3 font-display text-base font-bold text-[#17231C]">
            {t.savings.emptyGoalsTitle}
          </h3>
          <p className="mt-1 text-sm text-[#5A6B60]">{t.savings.emptyGoalsDesc}</p>
          <button
            type="button"
            onClick={openCreateForm}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            <Plus className="h-4 w-4" />
            <span>{t.savings.createGoalBtn}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {goals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.currentSavings / goal.targetAmount) * 100));
            const remaining = Math.max(0, goal.targetAmount - goal.currentSavings);
            const isDone = remaining === 0;
            const isDepositing = depositGoalId === goal.id;

            return (
              <div
                key={goal.id}
                className="flex flex-col justify-between rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#5A6B60]">
                        {goal.category} · {formatDateReadable(goal.targetDate, language)}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#17231C]">
                        {goal.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditForm(goal)}
                        className="rounded-md p-1.5 text-[#47584E] hover:bg-[#FAF8F3] hover:text-[#14532D]"
                        title={t.common.edit}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteGoal(goal.id)}
                        className="rounded-md p-1.5 text-[#47584E] hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
                        title={t.common.delete}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-mono tabular-nums mb-1.5">
                      <span className="font-semibold text-[#14532D]">
                        {formatINR(goal.currentSavings)}
                      </span>
                      <span className="font-bold text-[#17231C]">{pct}%</span>
                      <span className="text-[#5A6B60]">{formatINR(goal.targetAmount)}</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-[#EFECE2]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isDone ? 'bg-[#16A34A]' : 'bg-[#14532D]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EFECE2] pt-3 text-sm">
                    <span className="text-[#5A6B60]">{t.savings.remainingNeeded}</span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#15803D]">
                        <CheckCircle2 className="h-4 w-4" />
                        {t.savings.goalReached}
                      </span>
                    ) : (
                      <span className="font-mono font-bold text-[#B45309] tabular-nums">
                        {formatINR(remaining)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Deposit Action */}
                <div className="mt-4">
                  {isDepositing ? (
                    <form
                      onSubmit={(e) => handleConfirmDeposit(e, goal.id)}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="number"
                        min="1"
                        value={depositValue}
                        onChange={(e) => setDepositValue(e.target.value)}
                        placeholder="₹2000"
                        className="w-full rounded-lg border border-[#15803D] bg-[#FAF8F3] px-3 py-2 font-mono text-sm text-[#17231C] tabular-nums focus:bg-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#14532D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534] whitespace-nowrap shrink-0"
                      >
                        {t.savings.confirmDeposit}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDepositGoalId(null);
                          setDepositValue('');
                        }}
                        className="rounded-lg border border-[#D8D3C6] px-3 py-2 text-xs font-medium text-[#47584E]"
                      >
                        {t.common.cancel}
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setDepositGoalId(goal.id);
                        setDepositValue('');
                      }}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#14532D]/25 bg-[#F0FDF4] px-4 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#DCFCE7] transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{t.savings.addDepositBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
