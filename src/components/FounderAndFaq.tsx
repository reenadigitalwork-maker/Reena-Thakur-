import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/curriculum';

interface FounderAndFaqProps {
  onStartLearning: () => void;
}

export default function FounderAndFaq({ onStartLearning }: FounderAndFaqProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      {/* Section 9: Founder Introduction */}
      <section
        id="about"
        className="border-b border-indigo-400/15 bg-[#070D24] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] max-h-[460px] overflow-hidden rounded-2xl border border-indigo-300/20 bg-[#0B122E] relative">
                {!imgFailed ? (
                  <img
                    src="/src/assets/images/founder_studio_workspace_1796397341660.jpg"
                    alt="Minimalist SEEKHO DIGITAL strategy desk and analytics workspace"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B122E] via-[#17123B] to-[#060B1E] p-8 text-center">
                    <div>
                      <p className="font-display text-2xl font-bold text-white">SEEKHO DIGITAL</p>
                      <p className="mt-2 text-sm text-[#C4B5FD]">Founded by Reena Thakur</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-sm font-medium text-[#C4B5FD]">
                Founder & Mission · SEEKHO DIGITAL
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Meet Reena Thakur
              </h2>
              <p className="text-base text-slate-200 leading-relaxed">
                Reena Thakur founded <strong className="text-white">SEEKHO DIGITAL</strong> with a
                clear, practical purpose: to help complete beginners and students learn digital
                marketing from zero without paywalls, confusion, or empty buzzwords.
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                Too many aspiring marketers spend months watching disconnected theory videos yet
                still struggle when asked to audit a webpage, structure a search ad, tag a campaign
                URL, or explain their thinking in an interview. SEEKHO DIGITAL bridges that gap by
                putting interactive lessons, practical exercises, interview practice, and real
                portfolio projects in one accessible place.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="rounded-xl border border-white/10 bg-[#0B122E] p-4">
                  <p className="text-xs font-semibold text-[#38BDF8]">Zero Gatekeeping</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Free lessons, practice labs, and downloadable starter templates open to all.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0B122E] p-4">
                  <p className="text-xs font-semibold text-[#C4B5FD]">Practice First</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Hands-on snippets, intent drills, and UTM tools instead of passive slides.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0B122E] p-4">
                  <p className="text-xs font-semibold text-[#38BDF8]">Portfolio Focus</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Build concrete case studies you can walk through confidently in interviews.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onStartLearning}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                >
                  Explore Free Curriculum
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Beginner FAQs */}
      <section id="faq" className="border-b border-indigo-400/15 bg-[#060B1E] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center pb-10 border-b border-white/10">
            <p className="text-sm font-medium text-[#C4B5FD]">Beginner Questions Answered</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-indigo-300/20 bg-[#0B122E] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 bg-[#060B1E]/75 px-5 py-4 sm:px-6 sm:py-5">
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
