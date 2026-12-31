import { useRef } from "react";
import { MotionToggle } from "./Motion";
import { useScrollProgress } from "./motionContext";
import { tilt } from "./tilt";

const tools = [
  { name: "Figma", mark: "figma", detail: "Interfaces & prototypes", x: 16, y: 21, angle: -15, depth: 26 },
  { name: "Photoshop", mark: "Ps", detail: "Compositing & image editing", x: 78, y: 17, angle: 15, depth: -10 },
  { name: "Illustrator", mark: "Ai", detail: "Vector graphics & typography", x: 87, y: 64, angle: 18, depth: 15 },
  { name: "DaVinci Resolve", mark: "resolve", detail: "Editing & colour", x: 19, y: 73, angle: -12, depth: 18 },
  { name: "Blender", mark: "3D", detail: "Modelling & spatial design", x: 55, y: 84, angle: 9, depth: -15 },
  { name: "React", mark: "</>", detail: "Interactive web experiences", x: 49, y: 11, angle: -8, depth: -20 },
];
function Mark({ name }) {
  if (name === "figma") return <svg viewBox="0 0 60 90" className="figma-mark" aria-hidden="true">
    <path fill="#f24e1e" d="M15 0h15v30H15a15 15 0 010-30"/><path fill="#ff7262" d="M30 0h15a15 15 0 010 30H30"/>
    <path fill="#a259ff" d="M15 30h15v30H15a15 15 0 010-30"/><circle fill="#1abcfe" cx="45" cy="45" r="15"/>
    <path fill="#0acf83" d="M15 60h15v15a15 15 0 11-15-15"/>
  </svg>;
  if (name === "resolve") return <svg viewBox="0 0 90 90" aria-hidden="true">
    <path d="M45 43C10 34 19 6 43 9c24-3 35 27 2 34" fill="#f5c551"/>
    <path d="M42 49C51 82 20 91 11 69-4 50 18 27 42 49" fill="#56c6f5"/>
    <path d="M49 48C75 27 96 53 80 70c-13 23-42 12-31-22" fill="#f36b84"/>
  </svg>;
  return <span aria-hidden="true">{name}</span>;
}
export default function SkillCloud() {
  const ref = useRef(null);
  useScrollProgress(ref);
  return <section id="toolkit" className="toolkit" ref={ref} aria-labelledby="toolkit-title">
    <div className="toolkit-top"><p>My creative toolkit</p><MotionToggle/></div>
    <div className="tool-cloud">
      <div className="toolkit-message"><h2 id="toolkit-title">Good ideas.<br/>The right tools.</h2><p>Design, build, edit. Then do it better.</p></div>
      {tools.map((tool, index) => <div className="tool-position" key={tool.name}
        style={{ "--x": tool.x + "%", "--y": tool.y + "%", "--angle": tool.angle + "deg", "--depth": tool.depth + "px", "--delay": -index * 1.1 + "s" }}>
        <div className={"tool-tile tool-" + index} tabIndex={0} {...tilt} aria-label={tool.name + ". " + tool.detail}>
          <div className="tool-face"><Mark name={tool.mark}/><span className="tool-name">{tool.name}</span></div>
          <div className="tool-side" aria-hidden="true"/><div className="tool-bottom" aria-hidden="true"/>
          <span className="tool-detail">{tool.detail}</span>
        </div>
      </div>)}
    </div>
    <p className="toolkit-bottom">From the first wireframe to the final frame.</p>
  </section>;
}
