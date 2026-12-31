import { Download } from "lucide-react";
import { useState } from "react";
import { projects } from "../data/projects";
import { techGroups } from "../data/techstack";
import { ProjectDialog } from "./Projects";

export default function About() {
  const [selected, setSelected] = useState(null);
  function projectLink(id) {
    const project = projects.find(item => item.id === id);
    return <button aria-haspopup="dialog" onClick={() => setSelected(project)}>{project.title}</button>;
  }

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div className="home-base">
        <img src="/bengaluru.svg" alt="" loading="lazy" width="500" height="324"/>
        <svg viewBox="0 0 500 324" aria-hidden="true">
          <path d="M231 170l40 -40h50" stroke="currentColor" fill="none" strokeWidth="1.5"/>
          <circle cx="231" cy="170" r="13" fill="#093428" stroke="currentColor"/>
          <circle cx="231" cy="170" r="6" fill="currentColor"/>
        </svg>
        <p>Bengaluru, India</p>
      </div>
      <a href="/resume/resume.pdf" download="Kritansh_Chilwal_Resume.pdf" className="pill">
        Résumé <Download size={17} aria-hidden="true"/>
      </a>
      <div className="bio">
        <p>I’m Kritansh Chilwal, a full‑stack developer and graphic designer.</p>
        <p>I study Computer Science Engineering at Dayananda Sagar Institutions. Outside class, I mix bold typography and photo cutouts in the event posters I design for E‑Cell.</p>
        <p>I like working on the details you only notice when they go wrong. In {projectLink("dome")}, you can spin a 3D photo gallery with a wave. I filtered out tiny hand movements so the view stays steady between gestures.</p>
        <p>For {projectLink("memory")}, a digital storybook for people with dementia, I made the text easier to read by increasing contrast and labelled the controls for screen readers.</p>
        <dl id="stack">
          {techGroups.map(({ label, items }) => (
            <div className="skills" key={label}>
              <dt>{label}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
      {selected && <ProjectDialog selected={selected} close={() => setSelected(null)}/>}
    </section>
  );
}
