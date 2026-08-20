import { useEffect, useRef, Suspense, lazy } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaFlags } from "../useMediaFlags";

gsap.registerPlugin(ScrollTrigger);

const CreativeScene = lazy(() => import("./scenes/CreativeScene"));

const skills = ["Design", "Video", "UI/UX", "Creative Direction"];

export default function CreativeSkills() {
  const root = useRef(null);
  const { isMobile, reducedMotion } = useMediaFlags();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-word", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      gsap.from(".statement-word", {
        opacity: 0.15,
        stagger: 0.03,
        scrollTrigger: {
          trigger: root.current,
          start: "top 60%",
          end: "top 10%",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const statement = "I don't just build things. I care about how they look, feel and move.";

  return (
    <section id="creative" ref={root} className="relative py-28 sm:py-36 px-6 sm:px-10 overflow-hidden">
      {!isMobile && (
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <Suspense fallback={null}>
            <CreativeScene reducedMotion={reducedMotion} />
          </Suspense>
        </div>
      )}

      <div className="relative max-w-5xl mx-auto text-center">
        <p className="eyebrow mb-8">06 / Creative</p>

        <h2 className="font-display font-medium text-3xl sm:text-5xl leading-tight mb-16 max-w-3xl mx-auto">
          {statement.split(" ").map((w, i) => (
            <span key={i} className="statement-word inline-block mr-[0.28em]">
              {w}
            </span>
          ))}
        </h2>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {skills.map((s) => (
            <span
              key={s}
              className="skill-word px-6 py-3 rounded-full border border-[var(--color-line)] text-sm sm:text-base font-mono uppercase tracking-wide text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
