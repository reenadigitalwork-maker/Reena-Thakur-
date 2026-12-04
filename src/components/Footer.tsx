import { useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

type LegalModalType = 'contact' | 'privacy' | 'terms' | null;

export default function Footer() {
  const [modal, setModal] = useState<LegalModalType>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'submitted'>('idle');
  const [errorText, setErrorText] = useState('');

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim() || !emailPattern.test(email.trim()) || message.trim().length < 10) {
      setFormStatus('error');
      setErrorText('Please enter your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setFormStatus('submitted');
    setErrorText('');
  };

  return (
    <footer className="bg-[#050919] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-3">
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              SEEKHO DIGITAL
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Free digital marketing education founded by Reena Thakur to help beginners and
              students build practical skills, pass interviews, and create real portfolios from
              zero.
            </p>
          </div>

          {/* Learning Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Learning Tracks</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#courses" className="hover:text-[#38BDF8] transition-colors">
                  9 Core Courses & Lessons
                </a>
              </li>
              <li>
                <a href="#practice" className="hover:text-[#38BDF8] transition-colors">
                  Practical Learning Lab
                </a>
              </li>
              <li>
                <a href="#assessments" className="hover:text-[#38BDF8] transition-colors">
                  MCQ Practice & Interview Prep
                </a>
              </li>
              <li>
                <a href="#learn" className="hover:text-[#38BDF8] transition-colors">
                  Beginner-to-Advanced Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Projects */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Resources & Portfolio
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#projects" className="hover:text-[#38BDF8] transition-colors">
                  Portfolio Case Study Projects
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#38BDF8] transition-colors">
                  Free SEO & Content Templates
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#38BDF8] transition-colors">
                  UTM Campaign URL Builder
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#38BDF8] transition-colors">
                  Beginner FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* About & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">About & Policies</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-[#38BDF8] transition-colors">
                  About Reena Thakur
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setFormStatus('idle');
                    setModal('contact');
                  }}
                  className="hover:text-[#38BDF8] transition-colors text-left cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModal('privacy')}
                  className="hover:text-[#38BDF8] transition-colors text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModal('terms')}
                  className="hover:text-[#38BDF8] transition-colors text-left cursor-pointer"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} SEEKHO DIGITAL. Founded by Reena Thakur.</p>
          <p>Free practical digital marketing education for beginners and students.</p>
        </div>
      </div>

      {/* Interactive Footer Modals (Contact / Privacy / Terms) */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-indigo-300/25 bg-[#090F29] p-6 sm:p-7 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="font-display text-xl font-bold text-white">
                {modal === 'contact'
                  ? 'Contact SEEKHO DIGITAL'
                  : modal === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms of Use'}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#060B1E] text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modal === 'contact' && (
              <div className="mt-5">
                {formStatus === 'submitted' ? (
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-950/20 p-5 text-center space-y-2">
                    <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto" />
                    <p className="font-semibold text-white">Message Prepared</p>
                    <p className="text-sm text-slate-300">
                      Thank you, {name.trim()}. Because SEEKHO DIGITAL runs privately without
                      mandatory accounts or tracking servers, you can also reach out directly at{' '}
                      <a
                        href={`mailto:hello@seekhodigital.edu?subject=${encodeURIComponent(
                          `SEEKHO DIGITAL Inquiry from ${name.trim()}`
                        )}&body=${encodeURIComponent(message.trim())}`}
                        className="text-[#38BDF8] underline"
                      >
                        hello@seekhodigital.edu
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200 mb-1">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200 mb-1">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-msg" className="block text-xs font-medium text-slate-200 mb-1">
                        Question or Feedback
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                    {formStatus === 'error' && (
                      <p className="text-xs text-rose-400">{errorText}</p>
                    )}
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                    >
                      Validate & Prepare Message
                    </button>
                  </form>
                )}
              </div>
            )}

            {modal === 'privacy' && (
              <div className="mt-5 space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  SEEKHO DIGITAL respects student privacy. You can read every lesson, complete
                  practice labs, take MCQ quizzes, and download starter templates without creating
                  an account or submitting personal details.
                </p>
                <p>
                  Portfolio project checklist progress is saved strictly inside your own browser’s{' '}
                  <code className="font-mono text-xs text-[#C4B5FD]">localStorage</code> so your
                  work persists across visits without external tracking.
                </p>
              </div>
            )}

            {modal === 'terms' && (
              <div className="mt-5 space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  All educational guides, lab exercises, MCQ explanations, and downloadable CSV or
                  Markdown templates on SEEKHO DIGITAL are provided freely for personal study,
                  classroom practice, and portfolio preparation.
                </p>
                <p>
                  Learners are encouraged to adapt templates for real client audits and personal
                  portfolios, while avoiding automated scraping or commercial resale of site
                  materials.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
