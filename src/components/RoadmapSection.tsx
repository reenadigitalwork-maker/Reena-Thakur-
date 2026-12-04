import { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ROADMAP_STAGES } from '../data/curriculum';

interface RoadmapSectionProps {
  onJumpToPractice: () => void;
}

export default function RoadmapSection({ onJumpToPractice }: RoadmapSectionProps) {
  const [selectedStage, setSelectedStage] = useState(1);
  const current =
    ROADMAP_STAGES.find((s) => s.stage === selectedStage) || ROADMAP_STAGES[0];

  return (
    <section
      id="learn"
      className="border-b border-indigo-400/15 bg-[#060B1E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-white/10">
          <p className="text-sm font-medium text-[#C4B5FD]">
            Step-by-Step Learning Path · Zero to Job-Ready
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Interactive Beginner-to-Advanced Roadmap
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Select any stage below to see the exact skills to learn, the practical lab to practice,
            and the portfolio outcome you achieve.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Stage Selector List */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Learning roadmap stages">
            {ROADMAP_STAGES.map((stage) => {
              const active = stage.stage === selectedStage;
              return (
                <button
                  key={stage.stage}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStage(stage.stage)}
                  className={`w-full rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#38BDF8] bg-[#0F183B]'
                      : 'border-indigo-300/15 bg-[#0B122E] hover:border-indigo-300/35'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#C4B5FD] tabular-nums">
                      {stage.timeframe}
                    </span>
                    <span className={active ? 'text-[#38BDF8] font-semibold' : 'text-slate-400'}>
                      {active ? 'Viewing Stage' : 'Inspect →'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                    {stage.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Detail Panel */}
          <div className="lg:col-span-7 rounded-2xl border border-indigo-300/20 bg-[#0B122E] p-6 sm:p-8">
            <p className="text-xs font-mono text-[#38BDF8] tabular-nums">
              Stage 0{current.stage} · Recommended Pace: {current.timeframe}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              {current.title}
            </h3>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">{current.focus}</p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-[#C4B5FD]">Core Skills Covered</p>
              <ul className="mt-3 space-y-3">
                {current.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5 text-sm text-slate-100">
                    <CheckCircle2 className="h-4 w-4 text-[#38BDF8] mt-0.5 shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="rounded-xl border border-white/10 bg-[#060B1E] p-4">
                <p className="text-xs font-semibold text-[#C4B5FD]">Milestone Outcome</p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">{current.outcome}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#060B1E] p-4 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#38BDF8]">Recommended Practice</p>
                  <p className="mt-1 text-sm text-slate-200">{current.recommendedLab}</p>
                </div>
                <button
                  type="button"
                  onClick={onJumpToPractice}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#38BDF8] transition-colors cursor-pointer"
                >
                  Open in Practical Lab
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
