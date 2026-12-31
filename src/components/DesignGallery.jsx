import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Orbit, Grid2X2, Maximize2, Pause, Play } from "lucide-react";
import { posters } from "../data/posters";
import { useMediaFlags } from "../useMediaFlags";
import Modal from "./Modal";
import { tilt } from "./tilt";
import "./gallery.css";

const count = posters.length;
const wrap = n => ((n % count) + count) % count;

// Choose the closest copy of each poster around the circular track.
function distance(index, position) {
  return wrap(index - position + count / 2) - count / 2;
}

function Carousel({ position, move, enlarge, reducedMotion }) {
  const stage = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const current = useRef(position);
  const [offset, setOffset] = useState(0);
  const index = wrap(position);

  useEffect(() => {
    const track = stage.current;
    const width = track.firstElementChild.offsetWidth;
    const target = position - offset / width;
    let frame;
    let last = performance.now();
    function draw(now) {
      const delta = target - current.current;
      const snap = reducedMotion || drag.current || Math.abs(delta) < .001;
      current.current += snap ? delta : delta * (1 - Math.exp(-(now - last) / 115));
      last = now;
      for (let i = 0; i < count; i++) {
        const el = track.children[i];
        const d = distance(i, current.current);
        const depth = Math.abs(d);
        const angle = -42 * Math.tanh(d * 1.8);
        const fade = Math.min(1, Math.max(0, 4.1 - depth));
        el.style.opacity = fade;
        el.style.visibility = fade ? "visible" : "hidden";
        el.style.zIndex = Math.round(100 - depth * 10);
        el.style.transform = "translate3d(" + d * 108 + "%, 0, calc(var(--print) * " +
          (-.72 * depth) + ")) rotateY(" + angle + "deg)";
        el.style.setProperty("--shade", Math.min(.67, depth * .21));
      }
      if (!snap) frame = requestAnimationFrame(draw);
    }
    draw(last);
    return () => cancelAnimationFrame(frame);
  }, [offset, position, reducedMotion]);

  function start(e) {
    if (e.button !== 0 || !e.isPrimary) return;
    suppressClick.current = false;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: performance.now() };
  }
  function pull(e) {
    const handle = drag.current;
    if (handle?.id !== e.pointerId) return;
    const dx = e.clientX - handle.x;
    if (!suppressClick.current && (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - handle.y))) return;
    suppressClick.current = true;
    stage.current.setPointerCapture(e.pointerId);
    setOffset(dx);
  }
  function end(e) {
    const handle = drag.current;
    if (handle?.id !== e.pointerId) return;
    drag.current = null;
    if (suppressClick.current) {
      const dx = handle.x - e.clientX;
      const velocity = dx / Math.max(80, performance.now() - handle.start);
      const units = (dx + velocity * 85) / stage.current.firstElementChild.offsetWidth;
      const jump = Math.sign(units) * Math.floor(Math.abs(units) + .74);
      move(e.type === "pointercancel" ? 0 : Math.max(-3, Math.min(3, jump)));
    }
    setOffset(0);
  }
  return <div ref={stage} className="carousel" role="group" aria-label="Drag or use the arrow keys to browse posters"
    onPointerDown={start} onPointerMove={pull} onPointerUp={end} onPointerCancel={end}>
    {posters.map((poster, i) => {
      const active = index === i;
      return <button key={poster.image} className="print" tabIndex={active ? 0 : -1}
        aria-current={active ? "true" : undefined}
        aria-label={(active ? "Enlarge " : "Select ") + poster.title + ", " + poster.category}
        onClick={e => {
          if (e.detail && suppressClick.current) return;
          if (active) enlarge();
          else move(distance(i, position));
        }}>
        <span className="paper">
          <img src={poster.thumbnail} alt="" loading="lazy" draggable="false"/>
          {active && <span className="circle zoom"><Maximize2 size={16}/></span>}
        </span>
      </button>;
    })}
  </div>;
}

export default function DesignGallery() {
  const [grid, setGrid] = useState(false);
  const [position, setPosition] = useState(0);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const section = useRef(null);
  const { reducedMotion } = useMediaFlags();
  const index = wrap(position);
  const selected = posters[index];
  const automatic = playing && !reducedMotion && !grid && visible && !open && count > 1;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio > .45),
      { threshold: [0, .45, .5] });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!automatic) return;
    const timer = setInterval(() => {
      if (!document.hidden) setPosition(p => p + 1);
    }, 5500);
    return () => clearInterval(timer);
  }, [automatic]);

  function move(amount) {
    setPlaying(false);
    setPosition(p => p + amount);
  }
  function show(i) {
    setPlaying(false);
    setPosition(i);
    setOpen(true);
  }
  function keyboard(e) {
    if (grid && !open) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -1 : 1);
      if (e.target.classList.contains("print")) {
        requestAnimationFrame(() => section.current.querySelector('[aria-current="true"]')?.focus({preventScroll:true}));
      }
    }
  }
  const controls = <div className="controls">
    <button className="circle" aria-label="Previous design" onClick={() => move(-1)}><ArrowLeft size={19}/></button>
    <div aria-live={automatic ? "off" : "polite"}>
      <h3>{selected?.title}</h3><p>{selected?.category} &nbsp; {index + 1} / {count}</p>
    </div>
    <button className="circle" aria-label="Next design" onClick={() => move(1)}><ArrowRight size={19}/></button>
  </div>;
  return <section ref={section} className="section" id="designs" onKeyDown={keyboard} aria-label="Design gallery">
    <div className="section-heading">
      <h2>Off the canvas.</h2>
      <div className="gallery-actions">
        {!grid && !reducedMotion && count > 1 && <button className="circle" aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>}
        <div className="toggle">
          <button aria-pressed={!grid} onClick={() => setGrid(false)}><Orbit size={17}/> Orbit</button>
          <button aria-pressed={grid} onClick={() => setGrid(true)}><Grid2X2 size={16}/> Grid</button>
        </div>
      </div>
    </div>
    {count > 0 && (grid ?
      <div className="prints">{posters.map((poster, i) =>
        <button key={poster.image} {...tilt} onClick={() => show(i)}>
          <img loading="lazy" src={poster.thumbnail} alt=""/>
          {poster.title}<small>{poster.category}</small>
        </button>)}</div>
      : <div onPointerDown={() => setPlaying(false)} onFocus={() => setPlaying(false)}>
        <Carousel position={position} move={move} enlarge={() => show(index)} reducedMotion={reducedMotion}/>
        {controls}
      </div>)}
    {open && <Modal label="Design viewer" close={() => setOpen(false)}>
      <figure><img key={selected.image} src={selected.image} alt={selected.title}/><figcaption>{controls}</figcaption></figure>
    </Modal>}
  </section>;
}
