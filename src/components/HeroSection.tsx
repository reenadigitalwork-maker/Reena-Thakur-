import { useState } from 'react';
import { ArrowRight, Compass, Layers } from 'lucide-react';
import DigitalGlobe3D from './DigitalGlobe3D';
import { LEARNING_CATEGORIES, type LearningCategory } from '../data/curriculum';

interface HeroSectionProps {
  onStartLearning: () => void;
  onOpenCategoryLesson: (category: LearningCategory) => void;
  onJumpToPractice: () => void;
}

const PREVIEW_VIEWS = [
  {
    id: 'seo-signal',
    label: 'On-Page SEO Check',
    metricLabel: 'Title & Meta Length',
    metricValue: '56 / 148 chars',
    note: 'Single H1 + descriptive meta + canonical verified'
  },
  {
    id: 'ads-signal',
    label: 'Search Ad Structure',
    metricLabel: 'RSA Headline Cap',
    metricValue: '<= 30 chars',
    note: 'Phrase & Exact match paired with negative list'
  },
  {
    id: 'ga4-signal',
    label: 'GA4 Attribution',
    metricLabel: 'UTM Tagging Rule',
    metricValue: 'source · medium · campaign',
    note: 'Clean lowercase tags prevent unassigned sessions'
  }
];

export default function HeroSection({
  onStartLearning,
  onOpenCategoryLesson,
  onJumpToPractice
}: HeroSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<LearningCategory>(
    LEARNING_CATEGORIES[0]
  );
  const [activePreviewIdx, setActivePreviewIdx] = useState(0);

  const activePreview = PREVIEW_VIEWS[activePreviewIdx];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-indigo-400/15 bg-[#060B1E] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Atmospheric Midnight & Electric Purple Ambient Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-[#38BDF8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Narrative & Primary CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-[#C4B5FD]">
              Free Digital Marketing Education · Founded by Reena Thakur
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08] max-w-2xl">
              Master Digital Marketing. Build Skills That Matter.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Learn digital marketing from zero through structured free lessons, hands-on
              practical lab assignments, interactive MCQs, interview preparation, and real
              portfolio projects—built for beginners and students.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start Learning Free
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onJumpToPractice}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-indigo-300/25 bg-[#0B122E] px-5 py-3 text-sm font-semibold text-slate-100 hover:border-[#38BDF8]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="h-4 w-4 text-[#38BDF8]" />
                Open Practice Lab
              </button>
            </div>

            {/* Interactive Holographic Concept Preview Panel */}
            <div className="mt-6 rounded-2xl border border-indigo-400/20 bg-[#0B122E]/85 p-4 sm:p-5 max-w-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
                  <Compass className="h-4 w-4" />
                  Interactive Skill Preview
                </span>
                <div className="flex items-center gap-1" role="tablist" aria-label="Skill preview modes">
                  {PREVIEW_VIEWS.map((view, idx) => (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activePreviewIdx}
                      onClick={() => setActivePreviewIdx(idx)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        idx === activePreviewIdx
                          ? 'bg-[#7C3AED]/30 text-white border border-[#7C3AED]/60'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {view.id === 'seo-signal'
                        ? 'SEO'
                        : view.id === 'ads-signal'
                          ? 'Ads'
                          : 'GA4'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-7">
                  <p className="text-sm font-semibold text-white">{activePreview.label}</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {activePreview.note}
                  </p>
                </div>
                <div className="sm:col-span-5 rounded-xl border border-white/10 bg-[#060B1E] px-3.5 py-2.5">
                  <p className="text-[11px] text-[#C4B5FD]">{activePreview.metricLabel}</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                    {activePreview.metricValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Digital Marketing Globe */}
          <div className="lg:col-span-6">
            <DigitalGlobe3D
              selectedCategoryId={selectedCategory.id}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onOpenLesson={onOpenCategoryLesson}
            />
            <p className="mt-2.5 text-xs text-slate-400 text-center sm:text-left">
              Drag to orbit the 3D globe · Click any glowing node or bottom track tab to inspect
              each marketing pillar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
