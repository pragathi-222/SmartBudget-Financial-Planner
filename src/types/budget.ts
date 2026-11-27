export type Language = 'en' | 'kn';

export enum ExpenseCategory {
  Food = 'Food',
  Rent = 'Rent',
  Education = 'Education',
  Transport = 'Transport',
  Healthcare = 'Healthcare',
  Others = 'Others',
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  ExpenseCategory.Food,
  ExpenseCategory.Rent,
  ExpenseCategory.Education,
  ExpenseCategory.Transport,
  ExpenseCategory.Healthcare,
  ExpenseCategory.Others,
];

export type NavSection =
  | 'dashboard'
  | 'budget'
  | 'savings'
  | 'schemes'
  | 'literacy'
  | 'planning'
  | 'profile';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD
  paymentMethod: 'UPI' | 'Cash' | 'Bank' | 'Card';
  notes?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentSavings: number;
  targetDate: string; // YYYY-MM-DD
  category: 'Emergency' | 'Education' | 'Housing' | 'Family' | 'Asset';
}

export interface UserProfile {
  name: string;
  emailOrPhone: string;
  city: string;
  state: string;
  familySize: number;
  defaultMonthlyIncome: number;
  monthlyBudgetLimit: number;
  alertThresholdPercent: number;
  primaryGoalFocus: string;
  avatarUrl: string;
}

export interface SmartBudgetState {
  isAuthenticated: boolean;
  language: Language;
  profile: UserProfile;
  monthlyIncomes: Record<string, number>; // Key: YYYY-MM
  expenses: Expense[];
  savingsGoals: SavingsGoal[];
}

export interface GovernmentScheme {
  id: string;
  category: 'banking' | 'girl_child' | 'pension' | 'business' | 'tax_savings';
  name: { en: string; kn: string };
  shortTag: { en: string; kn: string };
  ministry: { en: string; kn: string };
  description: { en: string; kn: string };
  eligibility: { en: string[]; kn: string[] };
  benefits: { en: string[]; kn: string[] };
  howToApply: { en: string; kn: string };
  officialUrl: string;
  officialPortalLabel: string;
}

export interface LiteracyTopic {
  id: string;
  order: string;
  title: { en: string; kn: string };
  summary: { en: string; kn: string };
  keyPoints: { en: string[]; kn: string[] };
  practicalTip: { en: string; kn: string };
  example: { en: string; kn: string };
}
