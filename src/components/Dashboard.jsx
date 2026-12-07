import {
  ArrowUpRight,
  Clock3,
  Copy,
  Link2,
  MousePointer2,
} from 'lucide-react';

function Dashboard({ history, storageError, onCopy }) {
  const recentLinks = history.slice(0, 5);

  return (
    <section className="scroll-mt-8 px-5 pb-20 sm:px-8 lg:pb-24" id="dashboard">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-eyebrow">YOUR WORKSPACE</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Your links, at a glance
            </h2>
            <p className="mt-2 text-sm text-muted">
              Saved in this browser only — not database-wide analytics.
            </p>
          </div>
          <a
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand transition hover:text-blue-600"
            href="#home"
          >
            Create a link
            <MousePointer2 aria-hidden="true" size={15} />
          </a>
        </div>

        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted">
                  Links in this browser
                </p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-ink">
                  {history.length}
                </p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                <Link2 aria-hidden="true" size={19} />
              </span>
            </div>
            <p className="mt-3 text-xs text-muted">
              Total links saved locally on this device
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted">
                  Latest activity
                </p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-ink">
                  {history.length
                    ? new Date(history[0].createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })
                    : 'No links yet'}
                </p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Clock3 aria-hidden="true" size={19} />
              </span>
            </div>
            <p className="mt-3 text-xs text-muted">
              {history.length
                ? 'From your browser-local history'
                : 'Your first shortened link will appear here'}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <div>
              <h3 className="font-semibold text-ink">Recently shortened</h3>
              <p className="mt-1 text-xs text-muted">Your five most recent links</p>
            </div>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {recentLinks.length} {recentLinks.length === 1 ? 'link' : 'links'}
            </span>
          </div>

          {storageError && (
            <p
              className="border-b border-amber-100 bg-amber-50 px-5 py-3 text-sm text-amber-800 sm:px-6"
              role="status"
            >
              {storageError}
            </p>
          )}

          {recentLinks.length === 0 ? (
            <div className="px-5 py-14 text-center sm:px-6">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500">
                <Link2 aria-hidden="true" size={21} />
              </span>
              <h4 className="mt-4 font-semibold text-ink">No links yet</h4>
              <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-muted">
                Shorten your first URL above and it will show up here for quick
                access.
              </p>
              <a className="button-secondary mt-5" href="#home">
                Shorten a URL
              </a>
            </div>
          ) : (
            <>
              <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] gap-4 bg-slate-50/70 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted sm:grid">
                <span>Original URL</span>
                <span>Short URL</span>
                <span className="text-right">Actions</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {recentLinks.map((entry) => (
                  <li
                    className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:grid sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-6"
                    key={entry.id}
                  >
                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted sm:hidden">
                        Original URL
                      </p>
                      <p
                        className="truncate text-sm text-slate-600"
                        title={entry.originalUrl}
                      >
                        {entry.originalUrl}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted sm:hidden">
                        Short URL
                      </p>
                      <a
                        className="block truncate text-sm font-semibold text-brand transition hover:text-blue-600"
                        href={entry.shortUrl}
                        rel="noreferrer"
                        target="_blank"
                        title={entry.shortUrl}
                      >
                        {entry.shortUrl}
                      </a>
                    </div>
                    <div className="flex gap-2 sm:justify-end">
                      <button
                        aria-label={`Copy ${entry.shortUrl}`}
                        className="action-button"
                        onClick={() => onCopy(entry.shortUrl)}
                        type="button"
                      >
                        <Copy aria-hidden="true" size={15} />
                        <span className="sm:hidden">Copy</span>
                      </button>
                      <a
                        aria-label={`Open ${entry.shortUrl} in a new tab`}
                        className="action-button"
                        href={entry.shortUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <ArrowUpRight aria-hidden="true" size={15} />
                        <span className="sm:hidden">Open</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
