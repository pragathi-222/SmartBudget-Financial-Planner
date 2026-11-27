import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Lightbulb, RotateCcw, XCircle } from 'lucide-react';
import { LITERACY_TOPICS, NEEDS_VS_WANTS_QUIZ } from '../data/literacy';
import { UI_TEXT } from '../data/translations';
import { Language } from '../types/budget';

interface LiteracyPageProps {
  language: Language;
}

export const LiteracyPage: React.FC<LiteracyPageProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [selectedTopicId, setSelectedTopicId] = useState<string>(LITERACY_TOPICS[0].id);
  const [answers, setAnswers] = useState<Record<string, 'need' | 'want'>>({});

  const activeTopic =
    LITERACY_TOPICS.find((topic) => topic.id === selectedTopicId) ?? LITERACY_TOPICS[0];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#17231C]">
          {t.literacy.title}
        </h2>
        <p className="mt-1 text-sm text-[#47584E] max-w-3xl">{t.literacy.subtitle}</p>
      </div>

      {/* Topic Selector Tabs + Detailed Guide */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {LITERACY_TOPICS.map((topic) => {
            const isSelected = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopicId(topic.id)}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#14532D] bg-[#14532D] text-white'
                    : 'border-[#E4E0D5] bg-white text-[#17231C] hover:bg-[#FAF8F3]'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold mt-0.5 ${
                    isSelected ? 'text-[#BBF7D0]' : 'text-[#15803D]'
                  }`}
                >
                  {topic.order}.
                </span>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold">
                    {topic.title[language]}
                  </div>
                  <p
                    className={`mt-1 text-xs line-clamp-2 ${
                      isSelected ? 'text-white/85' : 'text-[#5A6B60]'
                    }`}
                  >
                    {topic.summary[language]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <article className="rounded-xl border border-[#E4E0D5] bg-white p-6 lg:col-span-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#15803D]">
            <BookOpen className="h-4 w-4" />
            <span>
              {activeTopic.order}. {activeTopic.title[language]}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-[#17231C]">
            {activeTopic.title[language]}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#394A40]">
            {activeTopic.summary[language]}
          </p>

          <div className="mt-6 border-t border-[#EFECE2] pt-5">
            <h4 className="text-xs font-bold text-[#17231C] mb-3">
              {t.literacy.keyPoints}
            </h4>
            <ul className="space-y-3">
              {activeTopic.keyPoints[language].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#394A40]">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] font-mono text-[11px] font-bold text-[#14532D]">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#DCE5DD] bg-[#F0FDF4] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#14532D]">
                <Lightbulb className="h-4 w-4 text-[#15803D]" />
                <span>{t.literacy.practicalTip}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#1E3A2A]">
                {activeTopic.practicalTip[language]}
              </p>
            </div>

            <div className="rounded-xl border border-[#E4E0D5] bg-[#FAF8F3] p-4">
              <div className="text-xs font-bold text-[#17231C]">
                {t.literacy.realExample}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#394A40]">
                {activeTopic.example[language]}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Interactive Needs vs Wants Self-Check */}
      <section className="rounded-xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#EFECE2] pb-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#17231C]">
              {t.literacy.quizTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[#5A6B60]">{t.literacy.quizSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#D8D3C6] bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#394A40] hover:bg-[#EFECE2]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.literacy.resetQuiz}</span>
          </button>
        </div>

        <div className="mt-4 divide-y divide-[#EFECE2]">
          {NEEDS_VS_WANTS_QUIZ.map((q) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correct;

            return (
              <div
                key={q.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-[#17231C]">
                    {q.item[language]}
                  </div>
                  {isAnswered && (
                    <div
                      className={`mt-1.5 flex items-start gap-1.5 text-xs ${
                        isCorrect ? 'text-[#15803D]' : 'text-[#B45309]'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        <strong>
                          {isCorrect ? t.literacy.correctLabel : t.literacy.tryAgainLabel}:
                        </strong>{' '}
                        {q.reason[language]}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: 'need' }))}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      chosen === 'need'
                        ? q.correct === 'need'
                          ? 'bg-[#14532D] text-white'
                          : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FCA5A5]'
                        : 'border border-[#D8D3C6] bg-[#FAF8F3] text-[#394A40] hover:bg-[#EFECE2]'
                    }`}
                  >
                    {t.literacy.needBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: 'want' }))}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      chosen === 'want'
                        ? q.correct === 'want'
                          ? 'bg-[#14532D] text-white'
                          : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FCA5A5]'
                        : 'border border-[#D8D3C6] bg-[#FAF8F3] text-[#394A40] hover:bg-[#EFECE2]'
                    }`}
                  >
                    {t.literacy.wantBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
