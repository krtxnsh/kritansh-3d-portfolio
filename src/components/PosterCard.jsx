import { forwardRef, useState } from "react";

const PosterCard = forwardRef(function PosterCard({ poster, onOpen }, ref) {
  const [broken, setBroken] = useState(false);

  return (
    <div
      ref={ref}
      data-cursor-hover
      onClick={() => onOpen(poster)}
      className="poster-card shrink-0 w-[62vw] sm:w-[320px] aspect-[3/4] rounded-2xl overflow-hidden relative cursor-pointer select-none border border-[var(--color-line)] bg-[var(--color-bg-card)]"
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {!broken ? (
        <img
          src={poster.image}
          alt={poster.title}
          draggable={false}
          onError={() => setBroken(true)}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-end p-5 bg-[linear-gradient(160deg,#12121a,#050505)]">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: "linear-gradient(135deg, #4d7cff22 25%, transparent 25%, transparent 50%, #8b5cf622 50%, #8b5cf622 75%, transparent 75%, transparent)",
            backgroundSize: "24px 24px",
          }} />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none">
        <p className="text-[0.65rem] font-mono uppercase tracking-wider text-[var(--color-accent)] mb-1">
          {poster.category}
        </p>
        <p className="font-display text-lg">{poster.title}</p>
      </div>
    </div>
  );
});

export default PosterCard;
