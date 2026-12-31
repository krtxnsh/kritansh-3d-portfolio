import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["hero", "Home"], ["projects", "Projects"], ["designs", "Gallery"], ["about", "About"], ["toolkit", "Tools"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("hero");
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const sections = [...links, ["contact"]].map(([id]) => document.getElementById(id));
    function update() {
      setSolid(window.scrollY > 48);
      setCurrent(sections.findLast(el => el.getBoundingClientRect().top <= innerHeight * .35)?.id ?? "hero");
    }
    function escape(e) {
      if (e.key === "Escape") setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  return <header className={solid || open ? "navbar solid" : "navbar"} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }}>
    <a href="#hero" className="logo" aria-label="Kritansh Chilwal home" onClick={() => setOpen(false)}>
      <svg viewBox="0 0 53 36" width="53" fill="currentColor" aria-hidden="true">
        <path d="M1 2h8v13L21 2h10L16 18l15 16H20L9 22v12H1z"/>
        <path d="M52 9a17 17 0 1 0 0 18l-6.5-4.4a9.3 9.3 0 1 1 0-9.2Z"/>
      </svg>
    </a>
    <button className="menu" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? <X/> : <Menu/>}
    </button>
    <nav id="nav" className={open ? "open" : ""} aria-label="Main">
      {links.map(([id, label]) => <a key={id} href={"#" + id}
        aria-current={current === id ? "location" : undefined}
        onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="talk pill" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={18}/></a>
  </header>;
}
