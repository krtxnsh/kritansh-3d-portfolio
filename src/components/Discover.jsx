import { useRef } from "react";
import Nameplate from "./Nameplate";
import { useScrollProgress } from "./motionContext";

export default function Discover() {
  const section = useRef(null);
  useScrollProgress(section);
  return <section className="discover" ref={section} aria-labelledby="discover-title">
    <Nameplate className="discover-left"/>
    <Nameplate text="CHILWAL" className="discover-right"/>
    <h2 id="discover-title"><span>Discover my</span><span>portfolio.</span></h2>
    <p>From a gesture-controlled gallery to a family storybook.<br/>A few ideas I’ve taken from sketch to screen.</p>
    <a href="#projects" className="pill">Explore projects <span aria-hidden="true">↓</span></a>
  </section>;
}
