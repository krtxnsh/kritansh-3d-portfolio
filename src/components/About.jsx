import { Download } from "lucide-react";
import { techGroups } from "../data/techstack";

export default function About() {
  return <section id="about" className="section">
    <div>
      <h2>About me</h2>
      <a href="/resume/resume.pdf" download className="pill">Résumé <Download size={17}/></a>
    </div>
    <div className="bio">
      <p>I’m Kritansh Chilwal, a computer science student, developer and graphic designer.</p>
      <p>I build web apps, experiment with sensors and microcontrollers, and design posters. For Spatial Dome, I mapped hand gestures to a 3D photo gallery. For Paul’s Flower Bouquet, I used the same arrangement to explore how shadows and colour change a poster.</p>
      {techGroups.map(group => <div className="skills" key={group.label} id={group.label === "Development" ? "stack" : undefined}>
        <h3>{group.label}</h3><p>{group.items.map(item => item.name).join(" · ")}</p>
      </div>)}
    </div>
  </section>;
}
