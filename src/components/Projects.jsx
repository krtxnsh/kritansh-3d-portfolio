import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects } from "../data/projects";
import { GithubIcon } from "./icons";
import Modal from "./Modal";
import { tilt } from "./tilt";

function Artwork({ id }) {
  const image = (file, key) => <img key={key} src={"/projects/" + file} alt="" loading="lazy"/>;
  const photos = ["garden.webp", "coffee.webp", "temple.webp", "village_hero_v2.webp"];
  return <div className={"art " + id} aria-hidden="true">
    {id === "dome" && <div className="sphere">{Array.from({length: 7}, (_, i) =>
      <div className="latitude" key={i} style={{ transform: "rotateX(" + (i-3)*21 + "deg)" }}>
        {Array.from({length: 9}, (_, j) =>
          <div key={j} style={{ transform: "rotateY(" + (j-4)*21 + "deg) translateZ(39cqw)" }}>
            {image(photos[(i*7+j)%photos.length])}
          </div>)}
      </div>)}</div>}
    {id === "rebuild" && image("village_hero_v2.webp")}
    {id === "memory" && image("memorybridge-mira.webp")}
    {id === "ride" && <>
      {image("route.svg")}
      <span>RideConnect</span>
    </>}
  </div>;
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  return <section className="section" id="projects">
    <div className="project-strip">
      <div className="section-heading">
        <h2>Ideas made<br/>interactive.</h2>
        <a className="pill" href="https://github.com/krtxnsh?tab=repositories" target="_blank" rel="noreferrer">
          <GithubIcon/> GitHub <ArrowUpRight size={16}/>
        </a>
      </div>
      <div className="projects">
        {projects.map(item =>
          <button className="project" key={item.id} {...tilt} onClick={() => setSelected(item)}>
            <Artwork id={item.id}/>
            <span className="project-name">{item.title} <Plus/></span>
            <span className="summary">{item.summary}</span>
          </button>)}
      </div>
    </div>
    {selected && <ProjectDialog selected={selected} close={() => setSelected(null)}/>}
  </section>;
}

export function ProjectDialog({ selected, close }) {
  return (
    <Modal label={selected.title} close={close}>
      <article>
        <Artwork id={selected.id}/>
        <div className="description">
          <h3>{selected.title}</h3>
          <p>{selected.detail}</p>
          <p>{selected.tech.join(" · ")}</p>
          {selected.repo && <a className="pill" href={"https://github.com/krtxnsh/" + selected.repo} target="_blank" rel="noreferrer">
            View on GitHub <ArrowUpRight size={17}/></a>}
        </div>
      </article>
    </Modal>
  );
}
