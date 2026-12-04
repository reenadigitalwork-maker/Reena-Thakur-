import { useState } from 'react';
import { Download, Eye, Link2, Copy, Check, X } from 'lucide-react';
import { RESOURCE_TEMPLATES, type ResourceTemplate } from '../data/curriculum';

export default function ResourcesAndTools() {
  const [previewTemplate, setPreviewTemplate] = useState<ResourceTemplate | null>(null);

  // Built-in UTM Campaign URL Builder state
  const [baseUrl, setBaseUrl] = useState('https://example.com/free-seo-guide');
  const [utmSource, setUtmSource] = useState('linkedin');
  const [utmMedium, setUtmMedium] = useState('social');
  const [utmCampaign, setUtmCampaign] = useState('beginner-seo-launch');
  const [copied, setCopied] = useState(false);

  const buildUtmUrl = () => {
    const cleanBase = baseUrl.trim() || 'https://example.com';
    try {
      const url = new URL(cleanBase.startsWith('http') ? cleanBase : `https://${cleanBase}`);
      if (utmSource.trim()) url.searchParams.set('utm_source', utmSource.trim().toLowerCase());
      if (utmMedium.trim()) url.searchParams.set('utm_medium', utmMedium.trim().toLowerCase());
      if (utmCampaign.trim()) {
        url.searchParams.set(
          'utm_campaign',
          utmCampaign.trim().toLowerCase().replace(/\s+/g, '-')
        );
      }
      return url.toString();
    } catch {
      return 'Enter a valid destination URL (e.g., https://example.com/guide)';
    }
  };

  const generatedUrl = buildUtmUrl();

  const handleDownload = (tpl: ResourceTemplate) => {
    const mimeType = tpl.format === 'CSV' ? 'text/csv;charset=utf-8;' : 'text/markdown;charset=utf-8;';
    const blob = new Blob([tpl.content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = tpl.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyUrl = async () => {
    if (!generatedUrl.startsWith('http')) return;
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section
      id="resources"
      className="border-b border-indigo-400/15 bg-[#070D24] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-white/10">
          <p className="text-sm font-medium text-[#C4B5FD]">
            Free Resources, Templates & Tools
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Starter Worksheets & Campaign Utilities
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Preview or download practical spreadsheets and guides directly, or build clean UTM
            campaign links for your analytics practice.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Templates Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {RESOURCE_TEMPLATES.map((tpl) => (
              <article
                key={tpl.id}
                className="flex flex-col justify-between rounded-2xl border border-indigo-300/20 bg-[#0B122E] p-5"
              >
                <div>
                  <p className="text-xs text-slate-400">
                    {tpl.category} · {tpl.format} File
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {tpl.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleDownload(tpl)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#7C3AED] px-3 py-2 text-xs font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(tpl)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#060B1E] px-3 py-2 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Built-in Interactive UTM Builder Utility */}
          <div className="lg:col-span-5 rounded-2xl border border-indigo-300/25 bg-[#0B122E] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Link2 className="h-4 w-4" />
                <span className="text-xs font-semibold">Interactive Analytics Utility</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                UTM Campaign URL Builder
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Tag social, email, and ad links cleanly so GA4 attributes traffic accurately.
              </p>

              <div className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor="utm-base" className="block text-xs font-medium text-slate-200 mb-1">
                    Destination URL
                  </label>
                  <input
                    id="utm-base"
                    type="url"
                    value={baseUrl}
                    onChange={(e) => setBaseUrl(e.target.value)}
                    className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2 text-xs font-mono text-white focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="utm-source"
                      className="block text-xs font-medium text-slate-200 mb-1"
                    >
                      utm_source
                    </label>
                    <input
                      id="utm-source"
                      type="text"
                      value={utmSource}
                      onChange={(e) => setUtmSource(e.target.value)}
                      placeholder="linkedin"
                      className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2 text-xs font-mono text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="utm-medium"
                      className="block text-xs font-medium text-slate-200 mb-1"
                    >
                      utm_medium
                    </label>
                    <input
                      id="utm-medium"
                      type="text"
                      value={utmMedium}
                      onChange={(e) => setUtmMedium(e.target.value)}
                      placeholder="social"
                      className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2 text-xs font-mono text-white focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="utm-campaign"
                    className="block text-xs font-medium text-slate-200 mb-1"
                  >
                    utm_campaign
                  </label>
                  <input
                    id="utm-campaign"
                    type="text"
                    value={utmCampaign}
                    onChange={(e) => setUtmCampaign(e.target.value)}
                    placeholder="beginner-seo-launch"
                    className="w-full rounded-xl border border-indigo-300/20 bg-[#060B1E] px-3.5 py-2 text-xs font-mono text-white focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#060B1E] p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-[#C4B5FD]">Generated Tracked URL</span>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy URL
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-xs text-slate-200 break-all leading-relaxed">
                {generatedUrl}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Template Preview Modal */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-preview-title"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-indigo-300/25 bg-[#090F29] p-6 sm:p-8 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#C4B5FD]">
                  {previewTemplate.category} · {previewTemplate.filename}
                </p>
                <h3
                  id="template-preview-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {previewTemplate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                aria-label="Close template preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#060B1E] text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-[#060B1E] p-4 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
              {previewTemplate.content}
            </pre>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleDownload(previewTemplate)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download {previewTemplate.format}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
