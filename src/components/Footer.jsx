import { Link2 } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <a className="inline-flex items-center gap-2 font-semibold text-ink" href="#home">
          <Link2 aria-hidden="true" className="text-brand" size={17} />
          Shortlet
        </a>
        <p>Simple links for your digital world.</p>
        <a className="transition hover:text-brand" href="#features">
          Explore features
        </a>
      </div>
    </footer>
  );
}

export default Footer;
