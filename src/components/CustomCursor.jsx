import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none)").matches || window.innerWidth < 860;
    if (isTouch) return;
    setEnabled(true);

    const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let mouseX = ringPos.x;
    let mouseY = ringPos.y;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot.current, { x: mouseX, y: mouseY, duration: 0.05 });
    };

    const ticker = gsap.ticker.add(() => {
      ringPos.x += (mouseX - ringPos.x) * 0.18;
      ringPos.y += (mouseY - ringPos.y) * 0.18;
      if (ring.current) {
        gsap.set(ring.current, { x: ringPos.x, y: ringPos.y });
      }
    });

    const onOver = (e) => {
      if (e.target.closest("[data-cursor-hover]")) setExpanded(true);
    };
    const onOut = (e) => {
      if (e.target.closest("[data-cursor-hover]")) setExpanded(false);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      gsap.ticker.remove(ticker);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dot}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={ring}
        className="fixed top-0 left-0 pointer-events-none z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-out"
        style={{
          width: expanded ? 64 : 32,
          height: expanded ? 64 : 32,
          borderColor: expanded ? "rgba(77,124,255,0.9)" : "rgba(244,244,246,0.35)",
          backgroundColor: expanded ? "rgba(77,124,255,0.08)" : "transparent",
        }}
      />
    </>
  );
}
