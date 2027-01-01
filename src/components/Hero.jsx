import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Socials } from "./Contact";
import { useMediaFlags } from "../useMediaFlags";

export default function Hero() {
  const section = useRef(null);
  const canvas = useRef(null);
  const { reducedMotion } = useMediaFlags();

  useEffect(() => {
    if (reducedMotion) return;
    const root = section.current;
    let disposed = false;
    let scene;
    const base = root.querySelector(".hero-base");
    const projects = document.getElementById("projects");
    let progress = 0;
    function update() {
      const travel = root.offsetHeight - root.firstElementChild.offsetHeight;
      const next = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / Math.max(travel, 1)));
      if (next === progress && root.style.getPropertyValue("--p")) return;
      progress = next;
      root.style.setProperty("--p", progress);
      base.inert = progress > .26;
      // Bring projects into the opening as the camera passes through.
      projects.style.setProperty("--reveal", Math.max(0, (progress - .81) / .19));
      scene?.scroll(progress);
    }
    update();
    import("./scenes/sculpture").then(({ mount }) => {
      if (!disposed) {
        scene = mount(canvas.current);
        scene?.scroll(progress);
      }
    }).catch(() => { /* The still render remains visible if WebGL cannot start. */ });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      disposed = true;
      scene?.dispose();
      root.style.removeProperty("--p");
      base.inert = false;
      projects.style.removeProperty("--reveal");
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reducedMotion]);

  return <section ref={section} id="hero">
    <div className="stage">
      <div className="valley"/>
      <h1 aria-label="Kritansh Chilwal">Kritansh</h1>
      <div className="sculpture" aria-hidden="true">
        <canvas ref={canvas}/>
      </div>
      <div className="hero-base">
        <p>Creative Developer<br/>&amp; Graphic Designer</p>
        <a href="#projects" className="explore"><span className="circle"><ArrowDown size={21}/></span>Scroll to explore</a>
        <Socials/>
      </div>
    </div>
  </section>;
}
