import { useEffect, useState } from "react";

// Central place for the two flags that scale back the 3D experience:
// - isMobile: smaller viewport, no hover → simplify geometry/particles
// - reducedMotion: user OS preference → cut ambient motion & scroll fx
export function useMediaFlags() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 860 : false
  );
  const [reducedMotion, setReducedMotion] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener("resize", onResize);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);

    return () => {
      window.removeEventListener("resize", onResize);
      mq.removeEventListener?.("change", onChange);
    };
  }, []);

  return { isMobile, reducedMotion };
}
