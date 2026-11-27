import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language, UserProfile } from '../types/budget';

interface LoginPageProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  savedProfile: UserProfile;
  onLoginWithDetails: (details: {
    name: string;
    emailOrPhone: string;
    city: string;
    familySize: number;
    monthlyIncome: number;
    monthlyBudgetLimit: number;
  }) => void;
  onLoginAsDemo: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  language,
  onChangeLanguage,
  savedProfile,
  onLoginWithDetails,
  onLoginAsDemo,
}) => {
  const t = UI_TEXT[language];
  const [name, setName] = useState(savedProfile.name || '');
  const [emailOrPhone, setEmailOrPhone] = useState(savedProfile.emailOrPhone || '');
  const [city, setCity] = useState(savedProfile.city || '');
  const [familySize, setFamilySize] = useState(String(savedProfile.familySize || 4));
  const [monthlyIncome, setMonthlyIncome] = useState(
    String(savedProfile.defaultMonthlyIncome || 48000)
  );
  const [monthlyBudgetLimit, setMonthlyBudgetLimit] = useState(
    String(savedProfile.monthlyBudgetLimit || 36000)
  );
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter your full name.'
      );
      return;
    }
    if (!emailOrPhone.trim()) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಇಮೇಲ್ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter your email or mobile number.'
      );
      return;
    }
    const incomeNum = Number(monthlyIncome);
    const limitNum = Number(monthlyBudgetLimit);
    const familyNum = Number(familySize);
    if (!Number.isFinite(incomeNum) || incomeNum <= 0) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮಾಸಿಕ ಆದಾಯವನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter a valid monthly income greater than ₹0.'
      );
      return;
    }
    if (!Number.isFinite(limitNum) || limitNum < 0) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮಾಸಿಕ ಬಜೆಟ್ ಮಿತಿಯನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter a valid monthly budget limit.'
      );
      return;
    }

    setError('');
    onLoginWithDetails({
      name: name.trim(),
      emailOrPhone: emailOrPhone.trim(),
      city: city.trim() || 'Mysuru',
      familySize: Number.isFinite(familyNum) && familyNum > 0 ? familyNum : 4,
      monthlyIncome: incomeNum,
      monthlyBudgetLimit: limitNum,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#17231C] flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-[#E4E0D5] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14532D] font-display text-base font-bold text-white">
              ₹
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-[#14532D] whitespace-nowrap">
              {t.appName}
            </span>
          </div>

          <div
            className="flex items-center rounded-lg border border-[#DFDAD0] bg-[#EFECE2] p-0.5"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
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
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                language === 'kn'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#5A6B60] hover:text-[#17231C]'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Container */}
      <main className="flex-1 flex items-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Value Proposition & Overview */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-semibold text-[#15803D]">
              {t.login.eyebrow}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14532D] leading-tight [text-wrap:balance]">
              {t.login.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-[#394A40] max-w-xl">
              {t.login.heroDesc}
            </p>

            <ul className="space-y-3 pt-2">
              {t.login.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#17231C]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2.5 pt-2 text-xs text-[#5A6B60]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" />
              <span>{t.login.freshStartHint}</span>
            </div>
          </div>

          {/* Right Column: Login & Household Details Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E4E0D5] bg-white p-6 sm:p-8 shadow-xs">
              <div className="border-b border-[#EFECE2] pb-4 mb-5">
                <h2 className="font-display text-xl font-bold text-[#17231C]">
                  {t.login.formTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A6B60]">
                  {t.login.formSubtitle}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="login-name"
                      className="block text-xs font-semibold text-[#394A40] mb-1.5"
                    >
                      {t.login.nameLabel}
                    </label>
                    <input
                      id="login-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.login.namePlaceholder}
                      className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-contact"
                      className="block text-xs font-semibold text-[#394A40] mb-1.5"
                    >
                      {t.login.contactLabel}
                    </label>
                    <input
                      id="login-contact"
                      type="text"
                      value={emailOrPhone}
                      onChange={(e) => setEmailOrPhone(e.target.value)}
                      placeholder={t.login.contactPlaceholder}
                      className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="login-city"
                      className="block text-xs font-semibold text-[#394A40] mb-1.5"
                    >
                      {t.login.cityLabel}
                    </label>
                    <input
                      id="login-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={t.login.cityPlaceholder}
                      className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#17231C] focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-family"
                      className="block text-xs font-semibold text-[#394A40] mb-1.5"
                    >
                      {t.login.familySizeLabel}
                    </label>
                    <input
                      id="login-family"
                      type="number"
                      min="1"
                      max="25"
                      value={familySize}
                      onChange={(e) => setFamilySize(e.target.value)}
                      className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="login-income"
                      className="block text-xs font-semibold text-[#394A40] mb-1.5"
                    >
                      {t.login.incomeLabel}
                    </label>
                    <input
                      id="login-income"
                      type="number"
                      min="1"
                      step="500"
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(e.target.value)}
                      className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm font-semibold text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-limit"
                      className="block text-xs font-semibold text-[#394A40] mb-1.5"
                    >
                      {t.login.budgetLimitLabel}
                    </label>
                    <input
                      id="login-limit"
                      type="number"
                      min="0"
                      step="500"
                      value={monthlyBudgetLimit}
                      onChange={(e) => setMonthlyBudgetLimit(e.target.value)}
                      className="w-full rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-2.5 font-mono text-sm font-semibold text-[#17231C] tabular-nums focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
                >
                  <span>{t.login.submitBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="relative my-5 flex items-center">
                <div className="flex-grow border-t border-[#EFECE2]" />
                <span className="mx-3 shrink text-[11px] font-medium text-[#5A6B60]">
                  {t.login.orDivider}
                </span>
                <div className="flex-grow border-t border-[#EFECE2]" />
              </div>

              <button
                type="button"
                onClick={onLoginAsDemo}
                className="inline-flex w-full items-center justify-center rounded-lg border border-[#14532D]/25 bg-[#F0FDF4] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#14532D] hover:bg-[#DCFCE7] transition-colors"
              >
                {t.login.demoBtn}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
