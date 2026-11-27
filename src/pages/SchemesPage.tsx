import React, { useMemo, useState } from 'react';
import { ExternalLink, Info, Search } from 'lucide-react';
import { GOVERNMENT_SCHEMES } from '../data/schemes';
import { UI_TEXT } from '../data/translations';
import { GovernmentScheme, Language } from '../types/budget';

interface SchemesPageProps {
  language: Language;
}

type SchemeFilter = 'all' | GovernmentScheme['category'];

export const SchemesPage: React.FC<SchemesPageProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [filter, setFilter] = useState<SchemeFilter>('all');
  const [search, setSearch] = useState('');

  const filteredSchemes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GOVERNMENT_SCHEMES.filter((scheme) => {
      const matchesCat = filter === 'all' || scheme.category === filter;
      const matchesQuery =
        !q ||
        scheme.name[language].toLowerCase().includes(q) ||
        scheme.description[language].toLowerCase().includes(q) ||
        scheme.shortTag[language].toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [filter, search, language]);

  const filterOptions: { id: SchemeFilter; label: string }[] = [
    { id: 'all', label: t.schemes.filterAll },
    { id: 'banking', label: t.schemes.filterBanking },
    { id: 'girl_child', label: t.schemes.filterGirlChild },
    { id: 'pension', label: t.schemes.filterPension },
    { id: 'business', label: t.schemes.filterBusiness },
    { id: 'tax_savings', label: t.schemes.filterTaxSavings },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#17231C]">
          {t.schemes.title}
        </h2>
        <p className="mt-1 text-sm text-[#47584E] max-w-3xl">{t.schemes.subtitle}</p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#E4E0D5] bg-white p-1">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === opt.id
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#47584E] hover:bg-[#FAF8F3] hover:text-[#17231C]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64746A]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.schemes.searchPlaceholder}
            className="w-full rounded-lg border border-[#DFDAD0] bg-white py-2 pl-9 pr-3 text-sm text-[#17231C] focus:border-[#15803D] focus:outline-none"
          />
        </div>
      </div>

      {/* Official Accuracy Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#DCE5DD] bg-[#F0FDF4] p-4 text-xs text-[#14532D]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
        <p className="leading-relaxed">{t.schemes.disclaimer}</p>
      </div>

      {/* Schemes List */}
      {filteredSchemes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DFDAD0] bg-white p-8 text-center text-sm text-[#5A6B60]">
          {t.common.noData}
        </div>
      ) : (
        <div className="space-y-5">
          {filteredSchemes.map((scheme) => (
            <article
              key={scheme.id}
              className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-[#EFECE2] pb-4">
                <div>
                  <div className="text-xs font-medium text-[#5A6B60]">
                    {scheme.shortTag[language]} · {scheme.ministry[language]}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#14532D]">
                    {scheme.name[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#394A40] max-w-3xl">
                    {scheme.description[language]}
                  </p>
                </div>

                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.schemes.visitOfficial}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold text-[#17231C] mb-2">
                    {t.schemes.eligibilityTitle}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#394A40]">
                    {scheme.eligibility[language].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#17231C] mb-2">
                    {t.schemes.benefitsTitle}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#394A40]">
                    {scheme.benefits[language].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14532D]" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-[#FAF8F3] px-4 py-3 text-xs text-[#394A40]">
                <span className="font-bold text-[#17231C]">{t.schemes.howToApplyTitle}: </span>
                <span>{scheme.howToApply[language]}</span>
                <span className="ml-2 font-mono text-[#15803D]">({scheme.officialPortalLabel})</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
