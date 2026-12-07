import {
  ArrowUpRight,
  Copy,
  Link2,
  MousePointerClick,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant URL shortening',
    description:
      'Turn a long address into a shareable short link with a single click.',
  },
  {
    icon: Link2,
    title: 'Easy link sharing',
    description:
      'Keep the links you create close at hand in your browser-local history.',
  },
  {
    icon: Copy,
    title: 'One-click copy',
    description:
      'Copy your new link to the clipboard and share it wherever you need.',
  },
  {
    icon: ArrowUpRight,
    title: 'Fast redirection',
    description:
      'Open a short URL directly and let the service redirect to its destination.',
  },
  {
    icon: MousePointerClick,
    title: 'Simple URL management',
    description:
      'Review, copy, and open your recently shortened links from one place.',
  },
];

function Features() {
  return (
    <section
      className="scroll-mt-8 border-t border-slate-200/70 bg-white px-5 py-20 sm:px-8 lg:py-24"
      id="features"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">MADE TO KEEP THINGS SIMPLE</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
            Everything you need to share a link
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted sm:text-base">
            A focused set of tools for cleaner, easier link sharing.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article
              className={`group rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-brand/20 hover:shadow-card ${
                index === features.length - 1
                  ? 'sm:col-span-2 lg:col-span-1'
                  : ''
              }`}
              key={title}
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand/10 to-blue-500/10 text-brand transition group-hover:from-brand group-hover:to-blue-500 group-hover:text-white">
                <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
              </span>
              <h3 className="mt-5 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
