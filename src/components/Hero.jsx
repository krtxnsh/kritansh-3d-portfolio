import { ArrowDown } from "lucide-react";
import { Socials } from "./Contact";
import Nameplate from "./Nameplate";
import { MotionToggle } from "./Motion";

export default function Hero() {
  return <section id="hero">
    <div className="stage">
      <div className="valley" aria-hidden="true"/>
      <div className="hero-topline"><p>Creative developer &amp; graphic designer</p><MotionToggle/></div>
      <h1 className="hero-marquee" aria-label="Kritansh Chilwal — Creative developer and graphic designer">
        <span aria-hidden="true">Kritansh Chilwal — Creative developer — Graphic designer —&nbsp;</span>
        <span aria-hidden="true">Kritansh Chilwal — Creative developer — Graphic designer —&nbsp;</span>
      </h1>
      <Nameplate className="hero-nameplate"/>
      <div className="hero-base">
        <p>I build interactive experiences<br/>and design visuals that tell a story.<br/>Based in Bengaluru, India.</p>
        <a href="#projects" className="explore"><span className="circle"><ArrowDown size={21}/></span>Explore my work</a>
        <Socials/>
      </div>
    </div>
  </section>;
}
