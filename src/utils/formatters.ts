import { ExpenseCategory, Language } from '../types/budget';

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const isNeg = safe < 0;
  const formatted = Math.abs(safe).toLocaleString('en-IN');
  return `${isNeg ? '-' : ''}₹${formatted}`;
}

export function formatINRCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 10000000) {
    return `${sign}₹${(abs / 10000000).toFixed(1)}Cr`;
  }
  if (abs >= 100000) {
    return `${sign}₹${(abs / 100000).toFixed(1)}L`;
  }
  if (abs >= 1000) {
    return `${sign}₹${(abs / 1000).toFixed(1)}k`;
  }
  return `${sign}₹${Math.round(abs)}`;
}

const MONTH_NAMES_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTH_NAMES_SHORT_EN = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const MONTH_NAMES_KN = [
  'ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್',
  'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್',
];

export function formatMonthLabel(monthKey: string, lang: Language, short = false): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const idx = Number(monthStr) - 1;
  if (idx < 0 || idx > 11 || !yearStr) return monthKey;
  if (lang === 'kn') {
    return `${MONTH_NAMES_KN[idx]} ${yearStr}`;
  }
  return `${short ? MONTH_NAMES_SHORT_EN[idx] : MONTH_NAMES_EN[idx]} ${yearStr}`;
}

export function formatDateReadable(dateStr: string, lang: Language): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [y, m, d] = parts;
  const idx = Number(m) - 1;
  if (idx < 0 || idx > 11) return dateStr;
  const monthName = lang === 'kn' ? MONTH_NAMES_KN[idx] : MONTH_NAMES_SHORT_EN[idx];
  return `${Number(d)} ${monthName} ${y}`;
}

export function getMonthKeyFromDate(dateStr: string): string {
  return dateStr.slice(0, 7);
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  [ExpenseCategory.Food]: '#15803D',
  [ExpenseCategory.Rent]: '#0F766E',
  [ExpenseCategory.Education]: '#2563EB',
  [ExpenseCategory.Transport]: '#D97706',
  [ExpenseCategory.Healthcare]: '#DC2626',
  [ExpenseCategory.Others]: '#64748B',
};

export function downloadCSV(filename: string, rows: string[][]): void {
  const escapeCell = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
  const csvContent = rows.map((row) => row.map(escapeCell).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
