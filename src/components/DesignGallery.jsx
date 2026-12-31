import { useState } from "react";
import { ArrowLeft, ArrowRight, Orbit, Grid2X2, Maximize2 } from "lucide-react";
import { posters } from "../data/posters";
import Modal from "./Modal";

export default function DesignGallery() {
  const [grid, setGrid] = useState(false);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const count = posters.length;
  const selected = posters[index];
  const start = Math.floor(index / 8) * 8;
  const group = posters.slice(start, start + 8);
  function show(i) { setIndex(i); setOpen(true); }
  function step(offset) { setIndex(i => (i + offset + count) % count); }
  const controls = <div className="controls">
    <button className="circle" aria-label="Previous design" onClick={() => step(-1)}><ArrowLeft size={19}/></button>
    <div aria-live="polite"><h3>{selected?.title}</h3><p>{selected?.category} &nbsp; {index + 1} / {count}</p></div>
    <button className="circle" aria-label="Next design" onClick={() => step(1)}><ArrowRight size={19}/></button>
  </div>;
  return <section className="section" id="designs">
    <div className="section-heading">
      <h2>Design gallery</h2>
      <div className="toggle">
        <button aria-pressed={!grid} onClick={() => setGrid(false)}><Orbit size={17}/> Orbit</button>
        <button aria-pressed={grid} onClick={() => setGrid(true)}><Grid2X2 size={16}/> Grid</button>
      </div>
    </div>
    {count > 0 && (grid ?
      <div className="prints">{posters.map((poster, i) =>
        <button key={poster.image} onClick={() => show(i)}>
          <img loading="lazy" src={poster.image} alt=""/>
          {poster.title}<small>{poster.category}</small>
        </button>)}</div>
      : <>
        <div className="orbit">
          <button className="preview" onClick={() => show(index)} aria-label={"Enlarge " + selected.title}>
            <img key={index} loading="lazy" src={selected.image} alt=""/>
            <span className="circle"><Maximize2 size={16}/></span>
          </button>
          {group.map((poster, slot) => {
            const i = start + slot;
            const angle = [22, 59, 121, 158, 202, 239, 301, 338][slot] * Math.PI / 180;
            return <button className="satellite" key={poster.image} aria-pressed={index === i}
              aria-label={poster.title + ", " + poster.category}
              style={{"--x": Math.cos(angle), "--y": Math.sin(angle), "--mx": Math.cos((slot+.5)*Math.PI/4), "--my": Math.sin((slot+.5)*Math.PI/4), "--size": [1.08,.78,.94,1.15,.86,1,.79,.98][i%8]}}
              onPointerEnter={e => { if (e.pointerType === "mouse") setIndex(i); }}
              onFocus={e => { if (e.target.matches(":focus-visible")) setIndex(i); }} onClick={() => show(i)}>
              <img loading="lazy" src={poster.image} alt=""/>
            </button>;
          })}
        </div>
        {controls}
      </>)}
    {open && <Modal label="Design viewer" close={() => setOpen(false)} onKeyDown={e => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    }}>
      <figure><img src={selected.image} alt={selected.title}/><figcaption>{controls}</figcaption></figure>
    </Modal>}
  </section>;
}
