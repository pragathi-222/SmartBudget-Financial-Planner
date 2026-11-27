import React, { useState } from 'react';
import { Check, Download, LogOut, RotateCcw } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { Expense, Language, UserProfile } from '../types/budget';
import { downloadCSV } from '../utils/formatters';

interface ProfilePageProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  profile: UserProfile;
  expenses: Expense[];
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  onResetToDemo: () => void;
  onLogout: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  language,
  onChangeLanguage,
  profile,
  expenses,
  onUpdateProfile,
  onResetToDemo,
  onLogout,
}) => {
  const t = UI_TEXT[language];
  const [name, setName] = useState(profile.name);
  const [city, setCity] = useState(profile.city);
  const [stateName, setStateName] = useState(profile.state);
  const [familySize, setFamilySize] = useState(String(profile.familySize));
  const [defaultIncome, setDefaultIncome] = useState(String(profile.defaultMonthlyIncome));
  const [budgetLimit, setBudgetLimit] = useState(String(profile.monthlyBudgetLimit));
  const [alertThreshold, setAlertThreshold] = useState(String(profile.alertThresholdPercent));
  const [focus, setFocus] = useState(profile.primaryGoalFocus);
  const [savedMsg, setSavedMsg] = useState('');

  React.useEffect(() => {
    setName(profile.name);
    setCity(profile.city);
    setStateName(profile.state);
    setFamilySize(String(profile.familySize));
    setDefaultIncome(String(profile.defaultMonthlyIncome));
    setBudgetLimit(String(profile.monthlyBudgetLimit));
    setAlertThreshold(String(profile.alertThresholdPercent));
    setFocus(profile.primaryGoalFocus);
  }, [profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim() || profile.name,
      city: city.trim() || profile.city,
      state: stateName.trim() || profile.state,
      familySize: Math.max(1, Math.round(Number(familySize) || 1)),
      defaultMonthlyIncome: Math.max(0, Math.round(Number(defaultIncome) || 0)),
      monthlyBudgetLimit: Math.max(0, Math.round(Number(budgetLimit) || 0)),
      alertThresholdPercent: Math.min(100, Math.max(50, Math.round(Number(alertThreshold) || 80))),
      primaryGoalFocus: focus.trim() || profile.primaryGoalFocus,
    });
    setSavedMsg(t.profile.profileSavedMsg);
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handleExportAll = () => {
    const rows: string[][] = [
      ['Date', 'Title', 'Category', 'Payment Mode', 'Amount (INR)', 'Notes'],
      ...expenses.map((e) => [
        e.date,
        e.title,
        CATEGORY_LABELS[e.category][language],
        e.paymentMethod,
        String(e.amount),
        e.notes ?? '',
      ]),
    ];
    downloadCSV('smartbudget-all-expenses.csv', rows);
  };

  const handleReset = () => {
    onResetToDemo();
    setSavedMsg(t.profile.resetConfirmText);
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#17231C]">
          {t.profile.title}
        </h2>
        <p className="mt-1 text-sm text-[#47584E] max-w-2xl">{t.profile.subtitle}</p>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-sm font-medium text-[#14532D]">
          <Check className="h-4 w-4 shrink-0 text-[#15803D]" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Household Details */}
        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6 lg:col-span-7 space-y-5">
          <div className="flex items-center gap-4 border-b border-[#EFECE2] pb-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#BBF7D0] bg-[#DCFCE7] flex items-center justify-center font-display text-lg font-bold text-[#14532D]">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#17231C]">
                {t.profile.householdDetails}
              </h3>
              <p className="text-xs text-[#5A6B60]">
                {profile.city}, {profile.state}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.nameLabel}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.cityLabel}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.stateLabel}
              </label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.familySizeLabel}
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={familySize}
                onChange={(e) => setFamilySize(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.languageLabel}
              </label>
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as Language)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              >
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.focusLabel}
              </label>
              <input
                type="text"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Budget & Alert Preferences */}
        <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-[#17231C] border-b border-[#EFECE2] pb-3">
              {t.profile.budgetSettingsTitle}
            </h3>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.defaultIncomeLabel}
              </label>
              <input
                type="number"
                min="0"
                step="500"
                value={defaultIncome}
                onChange={(e) => setDefaultIncome(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm font-semibold text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#394A40] mb-1.5">
                {t.profile.budgetLimitLabel}
              </label>
              <input
                type="number"
                min="0"
                step="500"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(e.target.value)}
                className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm font-semibold text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#394A40] mb-1.5">
                <label htmlFor="threshold-range">{t.profile.alertThresholdLabel}</label>
                <span className="font-mono text-[#14532D] tabular-nums">{alertThreshold}%</span>
              </div>
              <input
                id="threshold-range"
                type="range"
                min="50"
                max="100"
                step="5"
                value={alertThreshold}
                onChange={(e) => setAlertThreshold(e.target.value)}
                className="w-full accent-[#14532D]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
          >
            {t.profile.saveProfileBtn}
          </button>
        </section>
      </form>

      {/* Local Storage Data Management */}
      <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
        <h3 className="font-display text-base font-bold text-[#17231C]">
          {t.profile.dataManagementTitle}
        </h3>
        <p className="mt-1 text-xs text-[#5A6B60] max-w-2xl leading-relaxed">
          {t.profile.dataManagementDesc}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportAll}
            className="inline-flex items-center gap-2 rounded-lg border border-[#14532D]/25 bg-[#F0FDF4] px-4 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#DCFCE7] transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>{t.profile.exportAllBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-4 py-2 text-xs font-semibold text-[#394A40] hover:bg-[#EFECE2] transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{t.profile.resetDemoBtn}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>{t.nav.logout}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
