import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { EXPENSE_CATEGORIES, Expense, ExpenseCategory, Language } from '../types/budget';

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<Expense, 'id'>) => void;
  initialExpense?: Expense | null;
  defaultMonth: string;
  language: Language;
}

export const ExpenseModal: React.FC<ExpenseModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialExpense,
  defaultMonth,
  language,
}) => {
  const t = UI_TEXT[language];
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>(ExpenseCategory.Food);
  const [date, setDate] = useState(`${defaultMonth}-15`);
  const [paymentMethod, setPaymentMethod] = useState<Expense['paymentMethod']>('UPI');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialExpense) {
      setTitle(initialExpense.title);
      setAmount(String(initialExpense.amount));
      setCategory(initialExpense.category);
      setDate(initialExpense.date);
      setPaymentMethod(initialExpense.paymentMethod);
      setNotes(initialExpense.notes ?? '');
    } else {
      setTitle('');
      setAmount('');
      setCategory(ExpenseCategory.Food);
      setDate(`${defaultMonth}-22`);
      setPaymentMethod('UPI');
      setNotes('');
    }
    setError('');
  }, [isOpen, initialExpense, defaultMonth]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!title.trim()) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಖರ್ಚಿನ ವಿವರವನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter an expense description.'
      );
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಸರಿಯಾದ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter a valid amount greater than ₹0.'
      );
      return;
    }
    if (!date) {
      setError(language === 'kn' ? 'ದಯವಿಟ್ಟು ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.' : 'Please select a date.');
      return;
    }

    onSave({
      title: title.trim(),
      amount: Math.round(numericAmount),
      category,
      date,
      paymentMethod,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expense-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-[#DFDAD0] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#EFECE2] px-5 py-4">
          <h2 id="expense-modal-title" className="font-display text-base font-bold text-[#17231C]">
            {initialExpense ? t.budget.editExpenseTitle : t.budget.addExpenseTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#5A6B60] hover:bg-[#FAF8F3]"
            aria-label={t.common.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {error && (
            <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
              {t.budget.expenseTitleLabel}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.budget.expenseTitlePlaceholder}
              className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.common.amount} (₹)
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1500"
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.common.category}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              >
                {EXPENSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat][language]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.common.date}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.common.paymentMethod}
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as Expense['paymentMethod'])}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank Transfer</option>
                <option value="Card">Debit / Credit Card</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
              {t.common.notes} ({t.common.optional})
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={language === 'kn' ? 'ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ...' : 'Optional memo...'}
              className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFECE2]">
            <button
              type="button"
              onClick={onClose}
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
  );
};
