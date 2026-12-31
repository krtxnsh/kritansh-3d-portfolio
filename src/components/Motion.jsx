import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useMediaFlags } from "../useMediaFlags";
import { useMotion } from "./motionContext";

import { MotionContext } from "./motionContext";
export function MotionProvider({ children }) {
  const [paused, setPaused] = useState(false);
  const { reducedMotion } = useMediaFlags();
  const stopped = paused || reducedMotion;
  useEffect(() => {
    document.documentElement.dataset.motion = stopped ? "paused" : "playing";
    return () => { delete document.documentElement.dataset.motion; };
  }, [stopped]);
  return <MotionContext.Provider value={{ stopped, paused, setPaused, reducedMotion }}>{children}</MotionContext.Provider>;
}

export function MotionToggle() {
  const { paused, setPaused, reducedMotion } = useMotion();
  if (reducedMotion) return <span className="motion-note">Reduced motion</span>;
  return <button className="motion-toggle pill" onClick={() => setPaused(!paused)}
    aria-label={paused ? "Play animations" : "Pause animations"}>
    {paused ? <Play size={14}/> : <Pause size={14}/>}<span>{paused ? "Play motion" : "Pause motion"}</span>
  </button>;
}

