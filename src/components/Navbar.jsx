import { ArrowUpRight, Link2 } from 'lucide-react';

function Navbar() {
  return (
    <header className="relative z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          aria-label="Shortlet home"
          className="flex items-center gap-2.5 font-bold tracking-tight text-ink"
          href="#home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-blue-500 text-white shadow-sm shadow-brand/20">
            <Link2 aria-hidden="true" size={19} strokeWidth={2.5} />
          </span>
          <span className="text-xl">Shortlet</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          <a className="nav-link" href="#home">
            Home
          </a>
          <a className="nav-link" href="#features">
            Features
          </a>
          <a className="nav-link" href="#dashboard">
            Dashboard
          </a>
        </div>

        <a
          className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800"
          href="#home"
        >
          Get started
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
