import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

// Replace these with your real links.
const links = [
  { label: "Email Me", href: "https://mail.google.com/mail/?view=cm&fs=1&to=kritanshchilwal@gmail.com", icon: Mail, primary: true },
  { label: "GitHub", href: "https://github.com/krtxnsh", icon: GithubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/kritansh-chilwal-90b399364", icon: LinkedinIcon },
  { label: "Instagram", href: "https://instagram.com/krtxnsh", icon: InstagramIcon },
];

export default function Contact() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} className="relative py-28 sm:py-40 px-6 sm:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <p className="contact-reveal eyebrow mb-6">07 / Contact</p>
        <h2 className="contact-reveal font-display font-medium text-4xl sm:text-6xl leading-[1.05] mb-6">
          Let's build <span className="text-gradient">something.</span>
        </h2>
        <p className="contact-reveal text-[var(--color-ink-muted)] text-base sm:text-lg mb-12">
          Have a project, idea or collaboration in mind?
        </p>

        <div className="contact-reveal flex flex-wrap justify-center gap-4">
          {links.map(({ label, href, icon: Icon, primary }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              data-cursor-hover
              className={primary ? "btn-primary" : "btn-ghost"}
            >
              <Icon size={16} /> {label}
              {primary && <ArrowUpRight size={14} />}
            </a>
          ))}
        </div>

        <a
          href="/resume/resume.pdf"
          download
          data-cursor-hover
          className="contact-reveal inline-flex items-center gap-2 mt-6 text-xs font-mono uppercase tracking-wider text-[var(--color-ink-faint)] hover:text-[var(--color-accent)] transition-colors"
        >
          <FileText size={13} /> Download Resume
        </a>
      </div>

      <footer className="contact-reveal mt-28 pt-8 border-t border-[var(--color-line)] max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-ink-faint)] font-mono">
        <span>© 2026 Kritansh</span>
        <span>Built with React, Three.js & GSAP</span>
      </footer>
    </section>
  );
}
