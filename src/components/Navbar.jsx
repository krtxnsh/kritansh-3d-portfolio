import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Designs", href: "#designs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 sm:pt-6 px-4">
      <nav
        className={`w-full max-w-5xl flex items-center justify-between rounded-full px-5 sm:px-6 py-3 glass transition-shadow duration-500 ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        <button
          data-cursor-hover
          onClick={() => go("#hero")}
          className="font-display font-medium tracking-tight text-sm sm:text-base"
        >
          Kritansh
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <button
                data-cursor-hover
                onClick={() => go(l.href)}
                className="text-xs tracking-wide uppercase text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2 text-[0.68rem] font-mono uppercase tracking-wider text-[var(--color-ink-muted)]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
          </span>
          Available for creative projects
        </div>

        <button
          data-cursor-hover
          className="md:hidden text-[var(--color-ink)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden fixed inset-0 top-20 z-40 px-4">
          <div className="glass rounded-3xl p-6 flex flex-col gap-1">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="text-left py-3 text-lg font-display border-b border-[var(--color-line)] last:border-none"
              >
                {l.label}
              </button>
            ))}
            <div className="pt-4 flex items-center gap-2 text-[0.68rem] font-mono uppercase tracking-wider text-[var(--color-ink-muted)]">
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              Available for creative projects
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
