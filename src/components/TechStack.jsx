import { useEffect, useRef, Suspense, lazy } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { techGroups } from "../data/techstack";
import { useMediaFlags } from "../useMediaFlags";

gsap.registerPlugin(ScrollTrigger);

const TechScene = lazy(() => import("./scenes/TechScene"));

function Badge({ name, note }) {
  const card = useRef(null);

  const onMove = (e) => {
    const el = card.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: x * 16,
      rotateX: -y * 16,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 500,
    });
  };

  const onLeave = () => {
    gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
  };

  return (
    <div
      ref={card}
      data-cursor-hover
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="tech-badge group relative rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg-card)]/60 px-5 py-4 cursor-default transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-accent)]/60 hover:shadow-[0_0_30px_-8px_rgba(77,124,255,0.5)]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <p className="text-sm font-medium">{name}</p>
      <p className="text-[0.7rem] text-[var(--color-ink-faint)] mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {note}
      </p>
    </div>
  );
}

export default function TechStack() {
  const root = useRef(null);
  const { isMobile, reducedMotion } = useMediaFlags();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stack-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="stack" ref={root} className="relative py-28 sm:py-36 px-6 sm:px-10 overflow-hidden">
      {!isMobile && (
        <div className="absolute inset-0 opacity-60 pointer-events-none">
          <Suspense fallback={null}>
            <TechScene reducedMotion={reducedMotion} />
          </Suspense>
        </div>
      )}

      <div className="relative max-w-6xl mx-auto">
        <p className="stack-reveal eyebrow mb-5">03 / Stack</p>
        <h2 className="stack-reveal font-display font-medium text-4xl sm:text-5xl mb-14">
          Tech I work with.
        </h2>

        <div className="space-y-12">
          {techGroups.map((group) => (
            <div key={group.label}>
              <p className="stack-reveal text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-ink-muted)] mb-4">
                {group.label}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {group.items.map((item) => (
                  <div key={item.name} className="stack-reveal">
                    <Badge name={item.name} note={item.note} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
