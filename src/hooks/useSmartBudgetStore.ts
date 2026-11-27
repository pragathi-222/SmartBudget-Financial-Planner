import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_CURRENT_MONTH, INITIAL_SAMPLE_STATE } from '../data/sampleData';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  Language,
  SavingsGoal,
  SmartBudgetState,
  UserProfile,
} from '../types/budget';
import { generateId, getMonthKeyFromDate } from '../utils/formatters';

const STORAGE_KEY = 'smartbudget_household_state_v1';

function loadInitialState(): SmartBudgetState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SAMPLE_STATE;
    const parsed = JSON.parse(raw) as Partial<SmartBudgetState>;
    if (!parsed || !parsed.profile || !Array.isArray(parsed.expenses) || !Array.isArray(parsed.savingsGoals)) {
      return INITIAL_SAMPLE_STATE;
    }
    return {
      isAuthenticated: parsed.isAuthenticated === true,
      language: parsed.language === 'kn' ? 'kn' : 'en',
      profile: {
        ...INITIAL_SAMPLE_STATE.profile,
        ...parsed.profile,
      },
      monthlyIncomes: parsed.monthlyIncomes ?? INITIAL_SAMPLE_STATE.monthlyIncomes,
      expenses: parsed.expenses,
      savingsGoals: parsed.savingsGoals,
    };
  } catch {
    return INITIAL_SAMPLE_STATE;
  }
}

export function useSmartBudgetStore() {
  const [state, setState] = useState<SmartBudgetState>(() => loadInitialState());
  const [selectedMonth, setSelectedMonth] = useState<string>(DEFAULT_CURRENT_MONTH);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
    }));
  }, []);

  const setMonthlyIncome = useCallback((monthKey: string, amount: number) => {
    const sanitized = Math.max(0, Math.round(amount));
    setState((prev) => ({
      ...prev,
      monthlyIncomes: {
        ...prev.monthlyIncomes,
        [monthKey]: sanitized,
      },
    }));
  }, []);

  const addExpense = useCallback((expenseData: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: generateId('exp'),
      amount: Math.max(1, Math.round(expenseData.amount)),
    };
    setState((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses],
    }));
    const monthOfExpense = getMonthKeyFromDate(expenseData.date);
    if (monthOfExpense) {
      setSelectedMonth(monthOfExpense);
    }
  }, []);

  const updateExpense = useCallback((id: string, updates: Omit<Expense, 'id'>) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.map((item) =>
        item.id === id
          ? { ...updates, id, amount: Math.max(1, Math.round(updates.amount)) }
          : item
      ),
    }));
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((item) => item.id !== id),
    }));
  }, []);

  const addSavingsGoal = useCallback((goalData: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goalData,
      id: generateId('goal'),
      targetAmount: Math.max(100, Math.round(goalData.targetAmount)),
      currentSavings: Math.max(0, Math.round(goalData.currentSavings)),
    };
    setState((prev) => ({
      ...prev,
      savingsGoals: [newGoal, ...prev.savingsGoals],
    }));
  }, []);

  const updateSavingsGoal = useCallback((id: string, updates: Omit<SavingsGoal, 'id'>) => {
    setState((prev) => ({
      ...prev,
      savingsGoals: prev.savingsGoals.map((g) =>
        g.id === id
          ? {
              ...updates,
              id,
              targetAmount: Math.max(100, Math.round(updates.targetAmount)),
              currentSavings: Math.max(0, Math.round(updates.currentSavings)),
            }
          : g
      ),
    }));
  }, []);

  const depositToSavingsGoal = useCallback((id: string, depositAmount: number) => {
    const clean = Math.max(0, Math.round(depositAmount));
    if (clean <= 0) return;
    setState((prev) => ({
      ...prev,
      savingsGoals: prev.savingsGoals.map((g) =>
        g.id === id ? { ...g, currentSavings: g.currentSavings + clean } : g
      ),
    }));
  }, []);

  const deleteSavingsGoal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savingsGoals: prev.savingsGoals.filter((g) => g.id !== id),
    }));
  }, []);

  const loginWithDetails = useCallback(
    (details: {
      name: string;
      emailOrPhone: string;
      city: string;
      familySize: number;
      monthlyIncome: number;
      monthlyBudgetLimit: number;
    }) => {
      const cleanIncome = Math.max(0, Math.round(details.monthlyIncome));
      const cleanLimit = Math.max(0, Math.round(details.monthlyBudgetLimit));
      const cleanFamily = Math.max(1, Math.round(details.familySize));
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        profile: {
          ...prev.profile,
          name: details.name.trim(),
          emailOrPhone: details.emailOrPhone.trim(),
          city: details.city.trim() || prev.profile.city,
          familySize: cleanFamily,
          defaultMonthlyIncome: cleanIncome,
          monthlyBudgetLimit: cleanLimit,
        },
        monthlyIncomes: {
          ...prev.monthlyIncomes,
          [DEFAULT_CURRENT_MONTH]: cleanIncome,
        },
      }));
      setSelectedMonth(DEFAULT_CURRENT_MONTH);
    },
    []
  );

  const loginAsDemo = useCallback(() => {
    setState((prev) => ({
      ...INITIAL_SAMPLE_STATE,
      language: prev.language,
      isAuthenticated: true,
    }));
    setSelectedMonth(DEFAULT_CURRENT_MONTH);
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  }, []);

  const resetToDemoData = useCallback(() => {
    setState((prev) => ({
      ...INITIAL_SAMPLE_STATE,
      language: prev.language,
      isAuthenticated: prev.isAuthenticated,
    }));
    setSelectedMonth(DEFAULT_CURRENT_MONTH);
  }, []);

  // Available months sorted chronologically
  const availableMonths = useMemo(() => {
    const set = new Set<string>([
      DEFAULT_CURRENT_MONTH,
      ...Object.keys(state.monthlyIncomes),
      ...state.expenses.map((e) => getMonthKeyFromDate(e.date)),
    ]);
    return Array.from(set)
      .filter((m) => /^\d{4}-\d{2}$/.test(m))
      .sort();
  }, [state.monthlyIncomes, state.expenses]);

  const currentMonthIncome = useMemo(() => {
    return state.monthlyIncomes[selectedMonth] ?? state.profile.defaultMonthlyIncome;
  }, [state.monthlyIncomes, selectedMonth, state.profile.defaultMonthlyIncome]);

  const currentMonthExpenses = useMemo(() => {
    return state.expenses
      .filter((e) => getMonthKeyFromDate(e.date) === selectedMonth)
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [state.expenses, selectedMonth]);

  const totalMonthExpenses = useMemo(() => {
    return currentMonthExpenses.reduce((sum, item) => sum + item.amount, 0);
  }, [currentMonthExpenses]);

  const remainingBalance = useMemo(() => {
    return currentMonthIncome - totalMonthExpenses;
  }, [currentMonthIncome, totalMonthExpenses]);

  const totalSavings = useMemo(() => {
    return state.savingsGoals.reduce((sum, g) => sum + g.currentSavings, 0);
  }, [state.savingsGoals]);

  const categoryBreakdown = useMemo(() => {
    const totals: Record<ExpenseCategory, number> = {
      [ExpenseCategory.Food]: 0,
      [ExpenseCategory.Rent]: 0,
      [ExpenseCategory.Education]: 0,
      [ExpenseCategory.Transport]: 0,
      [ExpenseCategory.Healthcare]: 0,
      [ExpenseCategory.Others]: 0,
    };
    for (const exp of currentMonthExpenses) {
      totals[exp.category] = (totals[exp.category] || 0) + exp.amount;
    }
    return EXPENSE_CATEGORIES.map((category) => ({
      category,
      amount: totals[category],
      percentage: totalMonthExpenses > 0 ? (totals[category] / totalMonthExpenses) * 100 : 0,
    }));
  }, [currentMonthExpenses, totalMonthExpenses]);

  const budgetUsagePercent = useMemo(() => {
    const limit = state.profile.monthlyBudgetLimit;
    if (limit <= 0) return 0;
    return (totalMonthExpenses / limit) * 100;
  }, [totalMonthExpenses, state.profile.monthlyBudgetLimit]);

  const alertStatus: 'ok' | 'warning' | 'exceeded' = useMemo(() => {
    if (state.profile.monthlyBudgetLimit <= 0) return 'ok';
    if (totalMonthExpenses > state.profile.monthlyBudgetLimit) return 'exceeded';
    if (budgetUsagePercent >= state.profile.alertThresholdPercent) return 'warning';
    return 'ok';
  }, [totalMonthExpenses, state.profile.monthlyBudgetLimit, budgetUsagePercent, state.profile.alertThresholdPercent]);

  const monthlyHistorySummaries = useMemo(() => {
    return availableMonths
      .map((monthKey) => {
        const income = state.monthlyIncomes[monthKey] ?? state.profile.defaultMonthlyIncome;
        const monthExp = state.expenses.filter((e) => getMonthKeyFromDate(e.date) === monthKey);
        const expensesTotal = monthExp.reduce((s, e) => s + e.amount, 0);
        return {
          monthKey,
          income,
          expenses: expensesTotal,
          balance: income - expensesTotal,
          count: monthExp.length,
        };
      })
      .sort((a, b) => a.monthKey.localeCompare(b.monthKey));
  }, [availableMonths, state.monthlyIncomes, state.expenses, state.profile.defaultMonthlyIncome]);

  return {
    state,
    selectedMonth,
    setSelectedMonth,
    availableMonths,
    currentMonthIncome,
    currentMonthExpenses,
    totalMonthExpenses,
    remainingBalance,
    totalSavings,
    categoryBreakdown,
    budgetUsagePercent,
    alertStatus,
    monthlyHistorySummaries,
    setLanguage,
    updateProfile,
    setMonthlyIncome,
    addExpense,
    updateExpense,
    deleteExpense,
    addSavingsGoal,
    updateSavingsGoal,
    depositToSavingsGoal,
    deleteSavingsGoal,
    loginWithDetails,
    loginAsDemo,
    logout,
    resetToDemoData,
  };
}
