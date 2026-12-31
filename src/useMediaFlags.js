import { useEffect, useState } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

export function useMediaFlags() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(motionQuery).matches
  );
  useEffect(() => {
    const media = window.matchMedia(motionQuery);
    const onChange = event => setReducedMotion(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return { reducedMotion };
}
