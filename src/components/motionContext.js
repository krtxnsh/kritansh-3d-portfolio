import { createContext, useContext, useEffect } from "react";
export const MotionContext = createContext(null);
export const useMotion = () => useContext(MotionContext);

export function useScrollProgress(ref) {
  const { stopped } = useMotion();
  useEffect(() => {
    const el = ref.current;
    if (stopped) { el.style.setProperty("--progress", 1); return; }
    let frame = 0;
    function draw() {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight * .8 - rect.top) / (innerHeight * .85)));
      el.style.setProperty("--progress", progress.toFixed(4));
    }
    function update() { if (!frame) frame = requestAnimationFrame(draw); }
    draw();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, stopped]);
}
