import { useEffect, useRef, Suspense, lazy } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useMediaFlags } from "../useMediaFlags";

// Lazy-loaded so three.js/@react-three/fiber ship in their own chunk —
// hero text and CTAs paint immediately, the 3D scene pops in right after.
const HeroScene = lazy(() => import("./scenes/HeroScene"));

export default function Hero() {
  const { isMobile, reducedMotion } = useMediaFlags();
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.8 })
        .from(".hero-line", { y: 60, opacity: 0, duration: 1, stagger: 0.12 }, "-=0.5")
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-cta", { y: 16, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from(".hero-scroll", { opacity: 0, duration: 0.8 }, "-=0.3");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={root}
      className="relative min-h-[100svh] flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene isMobile={isMobile} reducedMotion={reducedMotion} />
        </Suspense>
      </div>

      {/* subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-24">
        <p className="hero-eyebrow eyebrow mb-6">01 / Introduction</p>

        <h1 className="font-display font-medium leading-[0.95] text-[13vw] sm:text-[7.5vw] lg:text-[6.2rem]">
          <span className="hero-line block">KRITANSH</span>
        </h1>

        <p className="hero-sub mt-6 max-w-xl text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed font-mono uppercase tracking-wide">
          CSE Student × Developer × Creative Designer
        </p>

        <p className="hero-sub mt-4 max-w-lg text-base sm:text-lg text-[var(--color-ink)]/80 leading-relaxed">
          Building digital experiences, experimenting with technology, and
          creating visuals that stand out.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            data-cursor-hover
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="hero-cta btn-primary"
          >
            Explore My Work <ArrowUpRight size={16} />
          </button>
          <button
            data-cursor-hover
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="hero-cta btn-ghost"
          >
            Let's Connect
          </button>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 inset-x-0 flex justify-center z-10">
        <div className="flex flex-col items-center gap-2 text-[var(--color-ink-faint)]">
          <span className="text-[0.65rem] font-mono uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
