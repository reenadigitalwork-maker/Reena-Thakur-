import { useState } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw, Sparkles, Search, Megaphone, Target } from 'lucide-react';

interface PracticalLabProps {
  activeLabId: string;
  onChangeLabId: (id: string) => void;
}

const LAB_TABS = [
  { id: 'seo-optimizer', label: '01. On-Page SEO Snippet Lab', icon: Search },
  { id: 'ads-copy', label: '02. Google Search Ad Copy Lab', icon: Megaphone },
  { id: 'keyword-intent', label: '03. Search Intent Classifier', icon: Target }
];

interface IntentExercise {
  query: string;
  correct: 'Informational' | 'Navigational' | 'Commercial' | 'Transactional';
  hint: string;
}

const INTENT_EXERCISES: IntentExercise[] = [
  {
    query: 'how to write meta description for seo',
    correct: 'Informational',
    hint: 'The searcher wants a step-by-step explanation or guide.'
  },
  {
    query: 'google search console login',
    correct: 'Navigational',
    hint: 'The user already knows the specific platform and wants its sign-in page.'
  },
  {
    query: 'best email marketing tools for small business comparison',
    correct: 'Commercial',
    hint: 'Comparing multiple options before committing to a purchase.'
  },
  {
    query: 'register domain name .in online',
    correct: 'Transactional',
    hint: 'High purchase readiness—ready to complete an action or checkout.'
  },
  {
    query: 'difference between exact match and phrase match',
    correct: 'Informational',
    hint: 'Educational comparison query seeking clarity on a concept.'
  }
];

const INTENTS: Array<IntentExercise['correct']> = [
  'Informational',
  'Navigational',
  'Commercial',
  'Transactional'
];

export default function PracticalLab({ activeLabId, onChangeLabId }: PracticalLabProps) {
  // Lab 1: On-Page SEO state
  const [seoTitle, setSeoTitle] = useState('Learn Digital Marketing Online');
  const [seoMeta, setSeoMeta] = useState(
    'Start learning digital marketing basics.'
  );
  const [seoH1, setSeoH1] = useState('Digital Marketing');
  const [seoSlug, setSeoSlug] = useState('learn digital_marketing');

  // Lab 2: Google Ads Copy state
  const [adH1, setAdH1] = useState('Learn Digital Marketing Free Today');
  const [adH2, setAdH2] = useState('Beginner SEO & Ads Labs');
  const [adDesc, setAdDesc] = useState(
    'Practice SEO, Google Ads, and analytics with hands-on exercises and portfolio projects.'
  );
  const [negKeywords, setNegKeywords] = useState('jobs, salary');

  // Lab 3: Intent Classifier state
  const [intentAnswers, setIntentAnswers] = useState<Record<number, string>>({});
  const [intentChecked, setIntentChecked] = useState(false);

  // SEO Validation Rules
  const titleLen = seoTitle.trim().length;
  const metaLen = seoMeta.trim().length;
  const titleOk = titleLen >= 45 && titleLen <= 60;
  const metaOk = metaLen >= 125 && metaLen <= 158;
  const h1Ok =
    seoH1.trim().length >= 20 &&
    /digital marketing|seo|beginner/i.test(seoH1) &&
    /digital marketing|seo|beginner/i.test(seoTitle);
  const slugOk = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(seoSlug.trim());
  const seoPassedCount = [titleOk, metaOk, h1Ok, slugOk].filter(Boolean).length;

  // Ads Validation Rules
  const h1Len = adH1.trim().length;
  const h2Len = adH2.trim().length;
  const descLen = adDesc.trim().length;
  const adH1Ok = h1Len > 0 && h1Len <= 30;
  const adH2Ok = h2Len > 0 && h2Len <= 30;
  const adDescOk =
    descLen >= 45 &&
    descLen <= 90 &&
    /(learn|start|practice|build|explore|free)/i.test(adDesc);
  const negList = negKeywords
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const negOk = negList.length >= 3;

  const intentScore = INTENT_EXERCISES.reduce(
    (acc, item, idx) => (intentAnswers[idx] === item.correct ? acc + 1 : acc),
    0
  );

  return (
    <section
      id="practice"
      className="border-b border-indigo-400/15 bg-[#060B1E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-white/10">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#C4B5FD]">
              Practical Learning Lab · Hands-On Exercises
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Practice Real Workflows, Not Passive Theory
            </h2>
            <p className="mt-3 text-base text-slate-300 max-w-2xl">
              Edit live search snippets, test ad character constraints, and classify real search
              queries with instant validation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-indigo-300/20 bg-[#0B122E]">
              <img
                src="/src/assets/images/seo_network_visual_1796397342379.jpg"
                alt="Connected digital marketing analytics and search node architecture"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B1E]/90 via-[#060B1E]/35 to-transparent flex items-end p-4">
                <p className="text-xs font-medium text-slate-200">
                  Interactive Sandbox · Instant Validation Rules
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Assignment Switcher Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Practical lab assignments"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeLabId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeLabId(tab.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                    : 'border-indigo-300/20 bg-[#0B122E] text-slate-300 hover:border-[#38BDF8]/50 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Lab Workspace Container */}
        <div className="mt-6 rounded-2xl border border-indigo-300/20 bg-[#0B122E] p-6 sm:p-8">
          {activeLabId === 'seo-optimizer' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      On-Page SEO Snippet & Slug Optimizer
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Fix the beginner draft below until all four on-page checks pass.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSeoTitle('Digital Marketing Course for Beginners — Free Practical Lab');
                        setSeoMeta(
                          'Learn SEO, Google Ads, keyword research, and analytics from zero with free practical exercises and real portfolio projects.'
                        );
                        setSeoH1('Beginner Digital Marketing Guide & Practical Lab');
                        setSeoSlug('beginner-digital-marketing-guide');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#060B1E] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Load Strong Example
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSeoTitle('Learn Digital Marketing Online');
                        setSeoMeta('Start learning digital marketing basics.');
                        setSeoH1('Digital Marketing');
                        setSeoSlug('learn digital_marketing');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="lab-seo-title" className="font-medium text-slate-200">
                      Title Tag (target: 45–60 characters)
                    </label>
                    <span
                      className={`font-mono tabular-nums ${
                        titleOk ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {titleLen} chars
                    </span>
                  </div>
                  <input
                    id="lab-seo-title"
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="lab-seo-meta" className="font-medium text-slate-200">
                      Meta Description (target: 125–158 characters)
                    </label>
                    <span
                      className={`font-mono tabular-nums ${
                        metaOk ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {metaLen} chars
                    </span>
                  </div>
                  <textarea
                    id="lab-seo-meta"
                    rows={3}
                    value={seoMeta}
                    onChange={(e) => setSeoMeta(e.target.value)}
                    className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lab-seo-h1"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Page H1 Heading
                    </label>
                    <input
                      id="lab-seo-h1"
                      type="text"
                      value={seoH1}
                      onChange={(e) => setSeoH1(e.target.value)}
                      className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lab-seo-slug"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Clean URL Slug (lowercase + hyphens)
                    </label>
                    <input
                      id="lab-seo-slug"
                      type="text"
                      value={seoSlug}
                      onChange={(e) => setSeoSlug(e.target.value)}
                      className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 font-mono text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Live SERP Preview + Validation Checklist */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="rounded-xl border border-white/10 bg-[#060B1E] p-5">
                  <p className="text-xs font-medium text-[#C4B5FD]">Live Search Snippet Preview</p>
                  <div className="mt-3 space-y-1.5">
                    <p className="font-mono text-xs text-slate-400 truncate">
                      https://example.com/{seoSlug.trim() || 'your-slug'}
                    </p>
                    <p className="text-lg font-semibold text-[#60A5FA] leading-snug break-words">
                      {seoTitle.trim() || 'Your Page Title Appears Here'}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed break-words">
                      {seoMeta.trim() || 'Write a concise meta description summarizing page value.'}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#060B1E] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-white">On-Page Check Results</p>
                    <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                      {seoPassedCount}/4 Passed
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-xs">
                    <li className="flex items-start gap-2">
                      {titleOk ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                      )}
                      <span className={titleOk ? 'text-slate-200' : 'text-slate-400'}>
                        Title tag length is between 45 and 60 characters ({titleLen} chars).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      {metaOk ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                      )}
                      <span className={metaOk ? 'text-slate-200' : 'text-slate-400'}>
                        Meta description is between 125 and 158 characters ({metaLen} chars).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      {h1Ok ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                      )}
                      <span className={h1Ok ? 'text-slate-200' : 'text-slate-400'}>
                        H1 is descriptive (20+ chars) and aligns with Title topic.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      {slugOk ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                      )}
                      <span className={slugOk ? 'text-slate-200' : 'text-slate-400'}>
                        URL slug uses lowercase letters and hyphens only (no spaces or underscores).
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeLabId === 'ads-copy' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Google Search Ad Copy & Policy Lab
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Notice Headline 1 currently exceeds Google’s 30-character cap—tighten it and
                      include at least 3 negative keywords.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAdH1('Learn Digital Marketing');
                      setAdH2('Free Beginner SEO Labs');
                      setAdDesc(
                        'Start free practical lessons in SEO, Google Ads & Analytics. Build your portfolio today.'
                      );
                      setNegKeywords('jobs, salary, torrent, cracked');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#060B1E] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Fix Ad Draft
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="ad-h1" className="font-medium text-slate-200">
                        Headline 1 (max 30)
                      </label>
                      <span
                        className={`font-mono tabular-nums ${
                          adH1Ok ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {h1Len}/30
                      </span>
                    </div>
                    <input
                      id="ad-h1"
                      type="text"
                      value={adH1}
                      onChange={(e) => setAdH1(e.target.value)}
                      className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="ad-h2" className="font-medium text-slate-200">
                        Headline 2 (max 30)
                      </label>
                      <span
                        className={`font-mono tabular-nums ${
                          adH2Ok ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {h2Len}/30
                      </span>
                    </div>
                    <input
                      id="ad-h2"
                      type="text"
                      value={adH2}
                      onChange={(e) => setAdH2(e.target.value)}
                      className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="ad-desc" className="font-medium text-slate-200">
                      Description Line (45–90 chars with CTA)
                    </label>
                    <span
                      className={`font-mono tabular-nums ${
                        adDescOk ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {descLen}/90
                    </span>
                  </div>
                  <textarea
                    id="ad-desc"
                    rows={2}
                    value={adDesc}
                    onChange={(e) => setAdDesc(e.target.value)}
                    className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ad-neg"
                    className="block text-xs font-medium text-slate-200 mb-1.5"
                  >
                    Negative Keywords (comma-separated, min 3)
                  </label>
                  <input
                    id="ad-neg"
                    type="text"
                    value={negKeywords}
                    onChange={(e) => setNegKeywords(e.target.value)}
                    className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-4 py-2.5 font-mono text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-xl border border-white/10 bg-[#060B1E] p-5">
                  <p className="text-xs font-semibold text-white">Sponsored · Search Ad Preview</p>
                  <p className="mt-2 font-mono text-xs text-slate-400">
                    https://seekho-digital.example/learn
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#60A5FA] break-words">
                    {adH1.slice(0, 30) || 'Headline 1'} | {adH2.slice(0, 30) || 'Headline 2'}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300 break-words">
                    {adDesc.slice(0, 90)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#060B1E] p-5 space-y-2.5 text-xs">
                  <p className="text-sm font-semibold text-white mb-2">Ad Policy & Quality Checks</p>
                  <div className="flex items-start gap-2">
                    {adH1Ok && adH2Ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span className="text-slate-300">
                      Both headlines fit within the strict 30-character Google Ads limit.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    {adDescOk ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                    )}
                    <span className="text-slate-300">
                      Description is 45–90 characters and includes a clear action verb.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    {negOk ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                    )}
                    <span className="text-slate-300">
                      At least 3 negative keywords added ({negList.length} entered) to block
                      unrelated searches.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeLabId === 'keyword-intent' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Search Intent Classification Lab
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Select the matching search intent for each real user query, then verify your
                    answers.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {intentChecked && (
                    <span className="font-mono text-sm font-semibold text-[#38BDF8] tabular-nums">
                      Score: {intentScore}/{INTENT_EXERCISES.length}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setIntentChecked(true)}
                    className="rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                  >
                    Check Answers
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIntentAnswers({});
                      setIntentChecked(false);
                    }}
                    className="rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {INTENT_EXERCISES.map((item, idx) => {
                  const chosen = intentAnswers[idx];
                  const isCorrect = chosen === item.correct;
                  return (
                    <div
                      key={item.query}
                      className="rounded-xl border border-white/10 bg-[#060B1E] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-mono text-sm font-medium text-white">
                          “{item.query}”
                        </p>
                        {intentChecked && (
                          <p
                            className={`mt-1.5 text-xs ${
                              isCorrect ? 'text-emerald-400' : 'text-amber-300'
                            }`}
                          >
                            {isCorrect ? 'Correct — ' : `Expected: ${item.correct} — `}
                            {item.hint}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {INTENTS.map((intent) => {
                          const selected = chosen === intent;
                          return (
                            <button
                              key={intent}
                              type="button"
                              onClick={() => {
                                setIntentAnswers((prev) => ({ ...prev, [idx]: intent }));
                                setIntentChecked(false);
                              }}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                selected
                                  ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                                  : 'border-white/10 bg-[#0B122E] text-slate-300 hover:text-white'
                              }`}
                            >
                              {intent}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
