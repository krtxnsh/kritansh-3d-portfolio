import { useEffect, useRef } from "react";
import { useMotion } from "./motionContext";

export default function Nameplate({ text = "KRITANSH", className = "" }) {
  const canvas = useRef(null);
  const engine = useRef(null);
  const { stopped } = useMotion();
  const stop = useRef(stopped);
  useEffect(() => { stop.current = stopped; engine.current?.setPaused(stopped); }, [stopped]);
  useEffect(() => {
    let cancelled = false;
    const el = canvas.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("./scenes/nameplate").then(({ mountNameplate }) => {
        if (!cancelled) engine.current = mountNameplate(el, text, stop.current);
      }).catch(() => { /* The CSS nameplate remains visible without WebGL. */ });
    }, { rootMargin: "0px" });
    observer.observe(el);
    return () => { cancelled = true; observer.disconnect(); engine.current?.dispose(); engine.current = null; };
  }, [text]);
  return <div className={"nameplate " + className} aria-hidden="true">
    <div className="nameplate-fallback">{text}</div><canvas ref={canvas}/>
  </div>;
}
