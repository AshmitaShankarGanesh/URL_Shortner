import { ArrowUpRight, Check, Copy, Link2 } from 'lucide-react';
import { useState } from 'react';

function UrlResult({ result, onCopy }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (await onCopy(result.shortUrl)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="animate-enter rounded-2xl border border-brand/15 bg-white p-5 shadow-card sm:p-6">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
          <Check aria-hidden="true" size={15} strokeWidth={2.5} />
        </span>
        Your link is ready
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="min-w-0 space-y-3">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              Original URL
            </p>
            <p className="truncate text-sm text-slate-600" title={result.originalUrl}>
              {result.originalUrl}
            </p>
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              Short URL
            </p>
            <a
              className="inline-flex max-w-full items-center gap-1.5 truncate text-base font-semibold text-brand hover:text-blue-600"
              href={result.shortUrl}
              rel="noreferrer"
              target="_blank"
            >
              <Link2 aria-hidden="true" className="shrink-0" size={16} />
              <span className="truncate">{result.shortUrl}</span>
            </a>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="action-button" onClick={handleCopy} type="button">
            {copied ? (
              <Check aria-hidden="true" size={16} />
            ) : (
              <Copy aria-hidden="true" size={16} />
            )}
            {copied ? 'Copied' : 'Copy link'}
          </button>
          <a
            aria-label="Open short link in a new tab"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-brand/30 hover:bg-brand/5 hover:text-brand"
            href={result.shortUrl}
            rel="noreferrer"
            target="_blank"
          >
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default UrlResult;
