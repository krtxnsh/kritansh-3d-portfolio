import { useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";

function Mockup({ project }) {
  const [broken, setBroken] = useState(false);

  if (broken) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${project.accent}33, transparent 60%), linear-gradient(150deg, #0c0c10, #050505)`,
        }}
      >
        <span
          className="font-display text-7xl font-medium opacity-20"
          style={{ color: project.accent }}
        >
          {project.number}
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      onError={() => setBroken(true)}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

export default function ProjectCard({ project, onOpen }) {
  const card = useRef(null);
  const img = useRef(null);

  const onMove = (e) => {
    const el = card.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: x * 8,
      rotateX: -y * 8,
      translateZ: 20,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 900,
    });
    gsap.to(img.current, {
      x: x * 14,
      y: y * 14,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    gsap.to(card.current, { rotateX: 0, rotateY: 0, translateZ: 0, duration: 0.7, ease: "power3.out" });
    gsap.to(img.current, { x: 0, y: 0, duration: 0.7, ease: "power3.out" });
  };

  return (
    <div
      ref={card}
      data-cursor-hover
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => onOpen(project)}
      className="project-card group relative rounded-3xl border border-[var(--color-line)] bg-[var(--color-bg-card)]/50 overflow-hidden cursor-pointer transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-[0_20px_60px_-20px_rgba(77,124,255,0.4)]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative h-52 sm:h-56 overflow-hidden">
        <div ref={img} className="absolute -inset-3">
          <Mockup project={project} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-card)] via-transparent to-transparent" />
        <span className="absolute top-4 left-4 font-mono text-xs text-[var(--color-ink-faint)]">
          {project.number}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-medium mb-2 group-hover:text-[var(--color-accent)] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed line-clamp-2 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-[0.65rem] font-mono uppercase tracking-wide px-2.5 py-1 rounded-full border border-[var(--color-line)] text-[var(--color-ink-muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-cursor-hover
              className="flex items-center gap-1.5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
            >
              <GithubIcon size={13} /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-cursor-hover
              className="flex items-center gap-1.5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
            >
              <ArrowUpRight size={13} /> Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
