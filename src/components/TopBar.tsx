import React from 'react';
import { Calendar, Menu, Plus } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language, NavSection } from '../types/budget';
import { formatMonthLabel } from '../utils/formatters';

interface TopBarProps {
  activeSection: NavSection;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  selectedMonth: string;
  availableMonths: string[];
  onChangeMonth: (monthKey: string) => void;
  onOpenMobileMenu: () => void;
  onQuickAddExpense: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  language,
  onChangeLanguage,
  selectedMonth,
  availableMonths,
  onChangeMonth,
  onOpenMobileMenu,
  onQuickAddExpense,
}) => {
  const t = UI_TEXT[language];
  const showMonthSelector =
    activeSection === 'dashboard' ||
    activeSection === 'budget' ||
    activeSection === 'planning';

  return (
    <header className="sticky top-0 z-20 border-b border-[#E4E0D5] bg-[#FAF8F3]/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Menu button (mobile) + Page title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFDAD0] bg-white text-[#17231C] hover:bg-[#F3EFE4] lg:hidden shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate font-display text-base sm:text-lg font-bold tracking-tight text-[#17231C]">
              {t.nav[activeSection]}
            </h1>
          </div>
        </div>

        {/* Zone 2 & 3: Month Selector + Language Switch + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {showMonthSelector && (
            <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-[#DFDAD0] bg-white px-2.5 py-1.5">
              <Calendar className="h-4 w-4 text-[#15803D] shrink-0" />
              <label htmlFor="global-month-select" className="sr-only">
                {t.common.month}
              </label>
              <select
                id="global-month-select"
                value={selectedMonth}
                onChange={(e) => onChangeMonth(e.target.value)}
                className="bg-transparent text-xs font-medium text-[#17231C] focus:outline-none cursor-pointer"
              >
                {availableMonths.map((m) => (
                  <option key={m} value={m}>
                    {formatMonthLabel(m, language)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Language Segmented Control */}
          <div
            className="flex items-center rounded-lg border border-[#DFDAD0] bg-[#EFECE2] p-0.5"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#5A6B60] hover:text-[#17231C]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('kn')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                language === 'kn'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#5A6B60] hover:text-[#17231C]'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          <button
            type="button"
            onClick={onQuickAddExpense}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span className="hidden xs:inline sm:inline">{t.common.addExpense}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
