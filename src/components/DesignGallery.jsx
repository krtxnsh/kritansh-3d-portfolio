import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { posters } from "../data/posters";
import PosterCard from "./PosterCard";
import { useMediaFlags } from "../useMediaFlags";

gsap.registerPlugin(ScrollTrigger);

function Lightbox({ poster, onClose }) {
  const panel = useRef(null);

  useEffect(() => {
    gsap.fromTo(panel.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" });
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-10 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={panel}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full grid md:grid-cols-[1.2fr_1fr] gap-0 rounded-3xl overflow-hidden border border-[var(--color-line)] bg-[var(--color-bg-elevated)]"
      >
        <div className="aspect-[3/4] md:aspect-auto md:h-[70vh] bg-[#0c0c10] relative overflow-hidden">
          <img src={poster.image} alt={poster.title} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
        </div>
        <div className="p-8 flex flex-col justify-center">
          <p className="text-[0.7rem] font-mono uppercase tracking-wider text-[var(--color-accent)] mb-3">
            {poster.category}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl mb-4">{poster.title}</h3>
          <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">{poster.description}</p>
        </div>
        <button
          data-cursor-hover
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full glass flex items-center justify-center"
          aria-label="Close"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

export default function DesignGallery() {
  const root = useRef(null);
  const scroller = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(null);
  const { reducedMotion } = useMediaFlags();

  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  const applyTilt = useCallback(() => {
    const el = scroller.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;

    cardRefs.current.forEach((card) => {
      if (!card) return;
      const cRect = card.getBoundingClientRect();
      const cardCenter = cRect.left + cRect.width / 2;
      const dist = (cardCenter - center) / (rect.width / 2);
      const clamped = Math.max(-1, Math.min(1, dist));
      const rotateY = clamped * -14;
      const scale = 1 - Math.abs(clamped) * 0.12;
      const translateZ = -Math.abs(clamped) * 60;
      card.style.transform = `perspective(1200px) rotateY(${rotateY}deg) scale(${scale}) translateZ(${translateZ}px)`;
      card.style.opacity = String(1 - Math.abs(clamped) * 0.35);
    });
  }, [reducedMotion]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(applyTilt);
    };
    applyTilt();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [applyTilt]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onPointerDown = (e) => {
    drag.current.down = true;
    drag.current.moved = false;
    drag.current.startX = e.clientX;
    drag.current.startScroll = scroller.current.scrollLeft;
    scroller.current.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    scroller.current.scrollLeft = drag.current.startScroll - dx;
  };
  const onPointerUp = () => {
    drag.current.down = false;
  };

  const openPoster = (poster) => {
    if (drag.current.moved) return;
    setActive(poster);
  };

  const scrollBy = (dir) => {
    scroller.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="designs" ref={root} className="relative py-28 sm:py-36">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="gallery-reveal eyebrow mb-5">05 / Creative Archive</p>
          <h2 className="gallery-reveal font-display font-medium text-4xl sm:text-5xl mb-3">
            The creative archive.
          </h2>
          <p className="gallery-reveal text-[var(--color-ink-muted)] max-w-md">
            Posters / visuals / experiments — drag to explore, click to view.
          </p>
        </div>
        <div className="gallery-reveal hidden sm:flex gap-3">
          <button
            data-cursor-hover
            onClick={() => scrollBy(-1)}
            className="w-11 h-11 rounded-full border border-[var(--color-line)] flex items-center justify-center hover:border-[var(--color-accent)] transition-colors"
            aria-label="Scroll left"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            data-cursor-hover
            onClick={() => scrollBy(1)}
            className="w-11 h-11 rounded-full border border-[var(--color-line)] flex items-center justify-center hover:border-[var(--color-accent)] transition-colors"
            aria-label="Scroll right"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="gallery-reveal flex gap-6 overflow-x-auto px-6 sm:px-10 pb-6 cursor-grab active:cursor-grabbing snap-x snap-proximity [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        style={{ perspective: "1200px" }}
      >
        <div className="shrink-0 w-[2vw]" />
        {posters.map((poster, i) => (
          <div key={poster.id} className="snap-center">
            <PosterCard
              ref={(el) => (cardRefs.current[i] = el)}
              poster={poster}
              onOpen={openPoster}
            />
          </div>
        ))}
        <div className="shrink-0 w-[2vw]" />
      </div>

      {active && <Lightbox poster={active} onClose={() => setActive(null)} />}
    </section>
  );
}
