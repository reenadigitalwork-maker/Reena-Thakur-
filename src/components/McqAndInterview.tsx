import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ChevronDown, MessageSquare, ClipboardCheck } from 'lucide-react';
import { MCQ_QUESTIONS, INTERVIEW_PREP } from '../data/curriculum';

export default function McqAndInterview() {
  const [activeMode, setActiveMode] = useState<'mcq' | 'interview'>('mcq');

  // MCQ state
  const [mcqTopic, setMcqTopic] = useState<string>('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Interview state
  const [intTopic, setIntTopic] = useState<string>('All');
  const [openQuestionId, setOpenQuestionId] = useState<string>(INTERVIEW_PREP[0].id);

  const mcqTopics = ['All', ...Array.from(new Set(MCQ_QUESTIONS.map((q) => q.topic)))];
  const filteredMcqs =
    mcqTopic === 'All'
      ? MCQ_QUESTIONS
      : MCQ_QUESTIONS.filter((q) => q.topic === mcqTopic);

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredMcqs.length - 1));
  const currentQuestion = filteredMcqs[safeIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const hasAnsweredCurrent = selectedOption !== undefined;

  const totalAnswered = filteredMcqs.filter((q) => answers[q.id] !== undefined).length;
  const totalCorrect = filteredMcqs.filter((q) => answers[q.id] === q.correctIndex).length;

  const interviewTopics = ['All', ...Array.from(new Set(INTERVIEW_PREP.map((i) => i.topic)))];
  const filteredInterviews =
    intTopic === 'All'
      ? INTERVIEW_PREP
      : INTERVIEW_PREP.filter((i) => i.topic === intTopic);

  return (
    <section
      id="assessments"
      className="border-b border-indigo-400/15 bg-[#070D24] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">
              Practice & Readiness · Test Understanding
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Interactive MCQ Tests & Interview Preparation
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Verify your fundamentals with instant feedback explanations, then practice how
              beginners answer real interview scenarios clearly.
            </p>
          </div>

          <div
            className="inline-flex rounded-xl border border-indigo-300/20 bg-[#0B122E] p-1.5 self-start lg:self-auto"
            role="tablist"
            aria-label="Practice mode switcher"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'mcq'}
              onClick={() => setActiveMode('mcq')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'mcq'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <ClipboardCheck className="h-4 w-4" />
              Interactive MCQ Quiz
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'interview'}
              onClick={() => setActiveMode('interview')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'interview'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Interview Prep ({INTERVIEW_PREP.length})
            </button>
          </div>
        </div>

        {activeMode === 'mcq' && currentQuestion && (
          <div className="mt-8 space-y-6">
            {/* Topic Filter & Session Score Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {mcqTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      setMcqTopic(topic);
                      setCurrentIdx(0);
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mcqTopic === topic
                        ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                        : 'border-white/10 bg-[#0B122E] text-slate-300 hover:text-white'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs">
                <span className="font-mono text-slate-300 tabular-nums">
                  Answered: {totalAnswered}/{filteredMcqs.length} · Correct: {totalCorrect}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setCurrentIdx(0);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Quiz
                </button>
              </div>
            </div>

            {/* Active Question Card */}
            <div className="rounded-2xl border border-indigo-300/20 bg-[#0B122E] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>
                  Question {safeIdx + 1} of {filteredMcqs.length} · {currentQuestion.topic}
                </span>
                {hasAnsweredCurrent && (
                  <span
                    className={`font-semibold ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {selectedOption === currentQuestion.correctIndex ? 'Correct Answer' : 'Needs Review'}
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-white">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option, optIdx) => {
                  const isChosen = selectedOption === optIdx;
                  const isCorrectOpt = optIdx === currentQuestion.correctIndex;

                  let styleClass =
                    'border-white/10 bg-[#060B1E] text-slate-200 hover:border-[#38BDF8]/50';
                  if (hasAnsweredCurrent) {
                    if (isCorrectOpt) {
                      styleClass = 'border-emerald-400/70 bg-emerald-950/30 text-white';
                    } else if (isChosen && !isCorrectOpt) {
                      styleClass = 'border-rose-400/70 bg-rose-950/30 text-white';
                    } else {
                      styleClass = 'border-white/5 bg-[#060B1E]/60 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: optIdx
                        }))
                      }
                      className={`w-full rounded-xl border p-4 text-left text-sm transition-colors flex items-start justify-between gap-3 cursor-pointer ${styleClass}`}
                    >
                      <span className="leading-relaxed">
                        <span className="font-mono text-xs text-[#C4B5FD] mr-2.5">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {option}
                      </span>
                      {hasAnsweredCurrent && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {hasAnsweredCurrent && isChosen && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div className="mt-5 rounded-xl border border-[#38BDF8]/30 bg-[#060B1E] p-4">
                  <p className="text-xs font-semibold text-[#38BDF8]">Explanation</p>
                  <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 disabled:opacity-40 hover:border-[#38BDF8]/50 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous Question
                </button>
                <button
                  type="button"
                  disabled={safeIdx >= filteredMcqs.length - 1}
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(filteredMcqs.length - 1, i + 1))
                  }
                  className="rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 hover:bg-[#6D28D9] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Question
                </button>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'interview' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap gap-1.5">
              {interviewTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setIntTopic(topic)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    intTopic === topic
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                      : 'border-white/10 bg-[#0B122E] text-slate-300 hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredInterviews.map((item) => {
                const isOpen = openQuestionId === item.id;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-indigo-300/20 bg-[#0B122E] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenQuestionId((prev) => (prev === item.id ? '' : item.id))
                      }
                      className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#C4B5FD]">
                          {item.topic} Interview Question
                        </p>
                        <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                          {item.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/10 bg-[#060B1E]/75 p-5 sm:p-6 space-y-4">
                        <div>
                          <p className="text-xs font-semibold text-[#38BDF8]">
                            What the Interviewer Evaluates
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            {item.whatInterviewerChecks}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#C4B5FD]">
                            Structured Sample Answer
                          </p>
                          <p className="mt-1 text-sm text-slate-100 leading-relaxed">
                            {item.sampleAnswer}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
