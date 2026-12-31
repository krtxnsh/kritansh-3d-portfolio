import { useEffect, useRef } from "react";
import { useMotion } from "./motionContext";

export default function Background() {
  const canvas = useRef(null);
  const { stopped: reducedMotion } = useMotion();
  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;
    let dispose;
    import("./scenes/field").then(({ mountField }) => {
      if (!cancelled) dispose = mountField(canvas.current);
    }).catch(() => { /* Leave the background static without WebGL. */ });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reducedMotion]);
  return reducedMotion ? null : <canvas className="atmosphere" aria-hidden="true" ref={canvas}/>;
}
