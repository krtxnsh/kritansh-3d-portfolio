import { useEffect, useRef } from "react";
import { useMediaFlags } from "../useMediaFlags";

export default function Background() {
  const canvas = useRef(null);
  const { reducedMotion } = useMediaFlags();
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
