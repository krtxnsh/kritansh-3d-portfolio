import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Orbit, Grid2X2, ArrowUpRight } from "lucide-react";
import { posters } from "../data/posters";
import Modal from "./Modal";
import { MotionToggle } from "./Motion";
import { useMotion } from "./motionContext";
import { tilt } from "./tilt";
import "./gallery.css";

function category(poster) {
  if (/event/i.test(poster.category)) return "Events";
  if (/collage|editorial|film/i.test(poster.category)) return "Collage";
  return "Posters";
}
const filters = ["All", "Events", "Posters", "Collage"];
const sizes = [18, 21, 15, 19, 16, 20, 15, 22, 16, 19, 14];

function BubbleField({ items, active, preview, show, focused, setFocused }) {
  const ref = useRef(null);
  const elapsed = useRef(0);
  const { stopped } = useMotion();
  useEffect(() => {
    const root = ref.current;
    let frame = 0, time = elapsed.current, last = 0, visible = false;
    function draw() {
      const elements = root.querySelectorAll(".bubble");
      elements.forEach((el, i) => {
        if (!i) { el.style.setProperty("--bx", "50%"); el.style.setProperty("--by", "50%"); return; }
        const n = items.length - 1;
        const a = (i - 1) / n * Math.PI * 2 - 1.8 + time * .035;
        const radius = n < 5 ? 32 : 36.5;
        const drift = stopped ? 0 : Math.sin(time * .5 + i) * .8;
        el.style.setProperty("--bx", (50 + Math.cos(a) * (radius + drift)) + "%");
        el.style.setProperty("--by", (50 + Math.sin(a) * (radius + drift)) + "%");
      });
    }
    function tick(now) {
      frame = 0;
      if (!visible || stopped || focused || document.hidden) return;
      time += Math.min(50, now - last) / 1000; last = now; elapsed.current = time;
      draw(); frame = requestAnimationFrame(tick);
    }
    function restart() {
      cancelAnimationFrame(frame);
      if (visible && !stopped && !focused && !document.hidden) frame = requestAnimationFrame(tick);
    }
    draw();
    const observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting; restart(); });
    observer.observe(root);
    document.addEventListener("visibilitychange", restart);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener("visibilitychange", restart); };
  }, [items, stopped, focused]);
  function pointer(event) {
    if (stopped || event.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--field-x", ((event.clientX - rect.left) / rect.width - .5) * 7 + "deg");
    ref.current.style.setProperty("--field-y", -((event.clientY - rect.top) / rect.height - .5) * 7 + "deg");
  }
  return <div ref={ref} className={"bubble-field" + (focused ? " has-preview" : "")} onPointerMove={pointer}
    onPointerLeave={() => { setFocused(false); ref.current.style.setProperty("--field-x", "0deg"); ref.current.style.setProperty("--field-y", "0deg"); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    aria-label="Floating poster gallery">
    {items.map((poster, i) => <button key={poster.image} className="bubble" data-active={active.image === poster.image}
      style={{ "--diameter": (i === 0 ? 33 : sizes[(i - 1) % sizes.length]) + "%", "--z": (i === 0 ? 35 : Math.sin(i * 2) * 28) + "px" }}
      aria-label={"Open " + poster.title} aria-haspopup="dialog"
      onPointerEnter={event => { if (event.pointerType === "mouse") { preview(poster); setFocused(true); } }}
      onFocus={() => { preview(poster); setFocused(true); }}
      onClick={() => show(poster)}>
      <img src={poster.thumbnail} alt="" loading="lazy" draggable="false"/>
      <span className="bubble-label">{poster.title}<ArrowUpRight size={14}/></span>
    </button>)}
  </div>;
}

export default function DesignGallery() {
  const [filter, setFilter] = useState("All");
  const [grid, setGrid] = useState(false);
  const [active, setActive] = useState(posters[0]);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  // Keep identity stable while previewing so orbital motion doesn't restart.
  const items = useRef({});
  for (const name of filters) {
    if (!items.current[name]) items.current[name] = name === "All" ? posters : posters.filter(p => category(p) === name);
  }
  const visible = items.current[filter];
  function show(poster) { setActive(poster); setOpen(true); }
  function changeFilter(name) { setFilter(name); setActive(items.current[name][0]); setFocused(false); }
  function move(amount) {
    const index = visible.indexOf(active);
    setActive(visible[(index + amount + visible.length) % visible.length]);
  }
  function keyboard(event) {
    if (!open) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1);
    }
  }
  const controls = <div className="controls">
    <button className="circle" aria-label="Previous design" onClick={() => move(-1)}><ArrowLeft size={19}/></button>
    <div aria-live="polite"><h3>{active.title}</h3><p>{active.category} · {visible.indexOf(active) + 1} / {visible.length}</p></div>
    <button className="circle" aria-label="Next design" onClick={() => move(1)}><ArrowRight size={19}/></button>
  </div>;
  return <section id="designs" className="section floating-gallery" aria-labelledby="gallery-title">
    <div className="section-heading">
      <div><h2 id="gallery-title">The visual archive.</h2><p className="gallery-intro">Posters, collages &amp; a few experiments.</p></div>
      <div className="gallery-actions"><MotionToggle/><div className="toggle">
        <button aria-pressed={!grid} onClick={() => setGrid(false)}><Orbit size={16}/> Float</button>
        <button aria-pressed={grid} onClick={() => setGrid(true)}><Grid2X2 size={16}/> Grid</button>
      </div></div>
    </div>
    <div className={"gallery-layout" + (grid ? " gallery-is-grid" : "")}>
      <aside className="gallery-index" aria-label="Filter designs"><p>Index</p>
        {filters.map(name => <button key={name} aria-pressed={filter === name} onClick={() => changeFilter(name)}>
          <span>{name}</span><small>{String(items.current[name].length).padStart(2,"0")}</small>
        </button>)}
      </aside>
      {grid ? <div className="prints">{visible.map(poster =>
        <button key={poster.image} {...tilt} onClick={() => show(poster)}>
          <img loading="lazy" src={poster.thumbnail} alt=""/>{poster.title}<small>{poster.category}</small>
        </button>)}</div> :
        <BubbleField items={visible} active={active} preview={setActive} show={show} focused={focused} setFocused={setFocused}/>}
      {!grid && <div className="gallery-preview">
        <p>In focus</p><button onClick={() => show(active)} aria-label={"View full poster " + active.title}>
          <img src={active.thumbnail} alt="" loading="lazy"/>
          <span>{active.title}<small>{active.category}</small></span><ArrowUpRight size={18}/>
        </button>
      </div>}
    </div>
    <p className="gallery-hint">{grid ? "Select a design to see the full poster." : "Hover to preview. Tap or click to open the full poster."}</p>
    {open && <Modal label="Design viewer" close={() => setOpen(false)} onKeyDown={keyboard}>
      <figure><img key={active.image} src={active.image} alt={active.title}/><figcaption>{controls}</figcaption></figure>
    </Modal>}
  </section>;
}
