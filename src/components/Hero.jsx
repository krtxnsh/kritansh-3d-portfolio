import { ArrowDown } from "lucide-react";
import { Socials } from "./Contact";

export default function Hero() {
  return <section id="hero">
    <div className="stage">
      <div className="valley" aria-hidden="true"/>
      <p className="hero-kicker">Creative developer. Graphic designer.</p>
      <h1 aria-label="Kritansh Chilwal"><span>Kritansh</span><span>Chilwal</span></h1>
      <div className="hero-base">
        <p>I build interactive experiences<br/>and design visuals that tell a story.<br/>Based in Bengaluru, India.</p>
        <a href="#projects" className="explore"><span className="circle"><ArrowDown size={21}/></span>Explore my work</a>
        <Socials/>
      </div>
    </div>
  </section>;
}
