import { ArrowDown, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import UrlForm from './UrlForm.jsx';

function Hero({ onShorten, loading, error, result }) {
  return (
    <section
      className="relative isolate px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pb-24 lg:pt-28"
      id="home"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(99,91,255,0.10),transparent_68%)]"
      />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/10 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand shadow-sm">
            <Sparkles aria-hidden="true" size={14} />
            A simpler way to share
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.13] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[64px]">
            Shorten Links.{' '}
            <span className="bg-gradient-to-r from-brand to-blue-500 bg-clip-text text-transparent">
              Simplify Your
            </span>{' '}
            Digital World.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Transform long URLs into short, shareable links in seconds.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-200/80 bg-white p-3 shadow-card transition-shadow duration-300 hover:shadow-[0_18px_55px_rgba(31,41,72,0.10)] sm:mt-12 sm:p-4">
          <UrlForm onShorten={onShorten} loading={loading} error={error} />
        </div>

        {result && <div className="mx-auto mt-5 max-w-3xl">{result}</div>}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck aria-hidden="true" className="text-emerald-500" size={16} />
            No account required
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />
          <span className="inline-flex items-center gap-2">
            <ArrowDown aria-hidden="true" className="text-brand" size={15} />
            Your links, saved in this browser
          </span>
        </div>

        <a
          className="group mx-auto mt-12 flex w-fit items-center gap-2 text-sm font-medium text-muted transition hover:text-brand"
          href="#dashboard"
        >
          Explore your dashboard
          <ArrowRight
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
            size={15}
          />
        </a>
      </div>
    </section>
  );
}

export default Hero;
