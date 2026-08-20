import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import { GithubIcon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

function ProjectModal({ project, onClose }) {
  const panel = useRef(null);
  const overlay = useRef(null);

  useEffect(() => {
    gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
    gsap.fromTo(
      panel.current,
      { opacity: 0, y: 40, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }
    );
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panel}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[var(--color-line)] bg-[var(--color-bg-elevated)]"
      >
        <div
          className="h-56 sm:h-72 relative flex items-end p-8"
          style={{
            background: `radial-gradient(circle at 20% 0%, ${project.accent}44, transparent 60%), linear-gradient(160deg, #0f0f14, #050505)`,
          }}
        >
          <span className="font-mono text-xs text-[var(--color-ink-faint)] absolute top-6 left-8">
            {project.number}
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-medium">{project.title}</h3>
          <button
            data-cursor-hover
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full glass flex items-center justify-center"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <p className="eyebrow mb-2">Problem</p>
              <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">Solution</p>
              <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-3">Features</p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {project.features.map((f) => (
                <li key={f} className="text-sm text-[var(--color-ink)]/85 flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--color-accent)] shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3">Technology</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-3 py-1.5 rounded-full border border-[var(--color-line)] text-[var(--color-ink-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="btn-ghost"
              >
                <GithubIcon size={15} /> View Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="btn-primary"
              >
                Live Demo <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const root = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-card").forEach((el, i) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          delay: (i % 3) * 0.08,
        });
      });
      gsap.from(".projects-reveal", {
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
    <section id="projects" ref={root} className="relative py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <p className="projects-reveal eyebrow mb-5">04 / Projects</p>
        <h2 className="projects-reveal font-display font-medium text-4xl sm:text-5xl mb-4">
          Selected projects.
        </h2>
        <p className="projects-reveal text-[var(--color-ink-muted)] max-w-lg mb-14">
          A mix of IoT hardware builds and web development work — click any
          card for the full breakdown.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setActive} />
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
