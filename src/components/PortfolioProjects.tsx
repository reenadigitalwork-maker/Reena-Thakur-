import { useEffect, useState } from 'react';
import { Briefcase, CheckSquare, Square, ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/curriculum';

const STORAGE_KEY = 'seekho_digital_project_progress_v1';

export default function PortfolioProjects() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCheckedSteps(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const toggleStep = (projectId: string, stepIndex: number) => {
    const key = `${projectId}:${stepIndex}`;
    setCheckedSteps((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <section
      id="projects"
      className="border-b border-indigo-400/15 bg-[#060B1E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-white/10">
          <p className="text-sm font-medium text-[#C4B5FD]">
            Portfolio & Skill Building · Verifiable Proof of Work
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Real-World Portfolio Projects to Build Your Resume
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Track your progress step-by-step across four practical case studies. Your checklist
            progress saves automatically in your browser.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => {
            const completedCount = project.checklist.filter(
              (_, idx) => checkedSteps[`${project.id}:${idx}`]
            ).length;
            const totalSteps = project.checklist.length;

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-indigo-300/20 bg-[#0B122E] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {project.category} · {project.duration}
                    </span>
                    <span className="font-mono text-[#38BDF8] tabular-nums">
                      {completedCount}/{totalSteps} Done
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {project.objective}
                  </p>

                  {/* Interactive Checklist */}
                  <ul className="mt-5 space-y-2.5">
                    {project.checklist.map((step, idx) => {
                      const done = Boolean(checkedSteps[`${project.id}:${idx}`]);
                      return (
                        <li key={step}>
                          <button
                            type="button"
                            onClick={() => toggleStep(project.id, idx)}
                            className="w-full text-left flex items-start gap-2.5 text-sm text-slate-200 hover:text-white transition-colors cursor-pointer"
                          >
                            {done ? (
                              <CheckSquare className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            ) : (
                              <Square className="h-4 w-4 text-slate-500 mt-0.5 shrink-0" />
                            )}
                            <span className={done ? 'line-through text-slate-400' : ''}>
                              {step}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Briefcase className="h-3.5 w-3.5 text-[#C4B5FD]" />
                    {project.deliverables.length} Deliverables
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                  >
                    Open Project Brief
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Brief Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-indigo-300/25 bg-[#090F29] p-6 sm:p-8 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#C4B5FD]">
                  {activeProject.category} · {activeProject.duration}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project brief"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#060B1E] text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#38BDF8]">Project Objective</p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                  {activeProject.objective}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#C4B5FD]">Required Deliverables</p>
                <ul className="mt-2 space-y-2">
                  {activeProject.deliverables.map((del) => (
                    <li
                      key={del}
                      className="rounded-lg border border-white/10 bg-[#060B1E] px-3.5 py-2.5 text-sm text-slate-200"
                    >
                      {del}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-4">
                <p className="text-xs font-semibold text-[#C4B5FD]">
                  How to Present This in Interviews
                </p>
                <p className="mt-1 text-sm text-slate-200">{activeProject.portfolioTip}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg bg-[#7C3AED] px-5 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
