import { useState } from 'react';
import { BookOpen, ArrowUpRight, X, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  LEARNING_CATEGORIES,
  type CategoryCluster,
  type LearningCategory
} from '../data/curriculum';

interface LearningCategoriesProps {
  activeLesson: LearningCategory | null;
  onSelectLesson: (cat: LearningCategory | null) => void;
  onOpenLab: (labId: string) => void;
}

const CLUSTERS: Array<{ id: CategoryCluster; label: string }> = [
  { id: 'all', label: 'All 9 Tracks' },
  { id: 'search', label: 'Search & Authority' },
  { id: 'paid-data', label: 'Paid Ads & Data' },
  { id: 'content-ai', label: 'Content, Email & AI' }
];

export default function LearningCategories({
  activeLesson,
  onSelectLesson,
  onOpenLab
}: LearningCategoriesProps) {
  const [filter, setFilter] = useState<CategoryCluster>('all');

  const filtered =
    filter === 'all'
      ? LEARNING_CATEGORIES
      : LEARNING_CATEGORIES.filter((item) => item.cluster === filter);

  return (
    <section
      id="courses"
      className="border-b border-indigo-400/15 bg-[#070D24] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">
              Core Curriculum · 9 Practical Disciplines
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Structured Learning Categories From Zero
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Select any topic below to open its free beginner lesson modules, common pitfalls to
              avoid, and direct practical lab exercise.
            </p>
          </div>

          {/* Cluster Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-indigo-300/20 bg-[#0B122E] p-1.5 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter learning categories"
          >
            {CLUSTERS.map((c) => {
              const active = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 9 Categories Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((category, index) => (
            <article
              key={category.id}
              className="group flex flex-col justify-between rounded-2xl border border-indigo-300/15 bg-[#0B122E] p-6 hover:border-[#38BDF8]/50 transition-colors duration-200"
            >
              <div>
                {/* Clean unboxed inline metadata */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span>
                    {String(index + 1).padStart(2, '0')} · {category.level}
                  </span>
                  <span className="tabular-nums text-[#C4B5FD]">
                    {category.lessonCount} Free Lessons
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                  {category.name}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {category.tagline}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-400 truncate">
                  Focus: {category.focusMetric}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectLesson(category)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Lessons
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Free Lesson Reader Modal */}
      {activeLesson && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lesson-modal-title"
          onClick={() => onSelectLesson(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-indigo-300/25 bg-[#090F29] p-6 sm:p-8 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#C4B5FD]">
                  {activeLesson.level} · {activeLesson.lessonCount} Free Modules · Focus:{' '}
                  {activeLesson.focusMetric}
                </p>
                <h3
                  id="lesson-modal-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {activeLesson.name} Foundations
                </h3>
                <p className="mt-2 text-sm text-slate-300">{activeLesson.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectLesson(null)}
                aria-label="Close lesson reader"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#060B1E] text-slate-300 hover:text-white shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lesson Modules */}
            <div className="mt-6 space-y-5">
              {activeLesson.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="rounded-xl border border-white/10 bg-[#060B1E]/90 p-5"
                >
                  <h4 className="font-display text-lg font-semibold text-white">{mod.title}</h4>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{mod.summary}</p>
                  <ul className="mt-3 space-y-2">
                    {mod.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="h-4 w-4 text-[#38BDF8] mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Common Beginner Mistake Callout */}
              <div className="rounded-xl border border-amber-400/30 bg-amber-950/20 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-amber-200">
                    Common Beginner Mistake to Avoid
                  </p>
                  <p className="mt-1 text-sm text-slate-200">{activeLesson.beginnerMistake}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectLesson(null)}
                className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Close Reader
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = activeLesson.practiceTargetId;
                  onSelectLesson(null);
                  onOpenLab(target);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                Practice in Learning Lab
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
