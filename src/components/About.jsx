import { useEffect, useRef, Suspense, lazy } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Code2, Wrench, PenTool } from "lucide-react";
import { useMediaFlags } from "../useMediaFlags";

gsap.registerPlugin(ScrollTrigger);

const AboutScene = lazy(() => import("./scenes/AboutScene"));

const points = [
  { icon: Code2, label: "Programming & DSA", note: "C, C++, Java" },
  { icon: Cpu, label: "IoT / Hardware", note: "ESP32, Arduino, sensors" },
  { icon: PenTool, label: "Graphic & Poster Design", note: "Photoshop, Figma" },
  { icon: Wrench, label: "Web Development", note: "React, JS, HTML/CSS" },
];

export default function About() {
  const root = useRef(null);
  const { reducedMotion } = useMediaFlags();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
        },
      });
      gsap.from(".about-canvas", {
        opacity: 0,
        scale: 0.85,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <p className="about-reveal eyebrow mb-5">02 / About</p>
          <h2 className="about-reveal font-display font-medium text-4xl sm:text-5xl leading-[1.05] mb-8">
            A developer <span className="text-gradient">with a creative side.</span>
          </h2>
          <p className="about-reveal text-[var(--color-ink-muted)] text-base sm:text-lg leading-relaxed max-w-lg mb-10">
            I'm a Computer Science student who splits time between writing
            code and designing visuals — building IoT hardware projects and
            web interfaces on one side, and posters, layouts and video edits
            on the other. I like the overlap: engineering that looks good,
            and design that actually works.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {points.map(({ icon: Icon, label, note }) => (
              <div
                key={label}
                className="about-reveal flex items-start gap-3 rounded-2xl border border-[var(--color-line)] p-4 bg-[var(--color-bg-card)]/40"
              >
                <Icon size={18} className="text-[var(--color-accent)] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-[var(--color-ink-faint)] mt-0.5">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-canvas h-72 sm:h-96 relative">
          <Suspense fallback={null}>
            <AboutScene reducedMotion={reducedMotion} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
