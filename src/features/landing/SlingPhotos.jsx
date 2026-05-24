import React, { useEffect, useMemo, useState } from "react";

const defaultImages = [
  "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1441716844725-09cedc13a4e7?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1600&q=80",
];

export default function SlingPhotos({
  images = defaultImages,
  autoPlayMs = 3200,
}) {
  const safeImages = useMemo(
    () => (Array.isArray(images) && images.length ? images : defaultImages),
    [images],
  );

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % safeImages.length);
    }, autoPlayMs);
    return () => clearInterval(t);
  }, [paused, autoPlayMs, safeImages.length]);

  return (
    <section className="w-full max-w-5xl mx-auto px-4 pb-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="text-left">
            <h2 className="text-2xl font-black">Sling Photos</h2>
            <p className="opacity-80 mt-2 max-w-xl">
              Trip memories in a sliding photo strip — jese travel company me
              hota hai.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 font-bold opacity-90 hover:bg-white/10"
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>

        <div
          className="mt-6 relative overflow-hidden rounded-2xl border border-white/10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Main slide */}
          <img
            key={safeImages[index]}
            src={safeImages[index]}
            alt="Trip photo"
            className="w-full h-[340px] object-cover select-none"
            loading="lazy"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

          {/* Caption */}
          <div className="absolute left-5 bottom-5 right-5 flex items-center justify-between gap-4">
            <div className="text-white text-left">
              <div className="text-xs uppercase tracking-widest opacity-90">
                {index + 1} / {safeImages.length}
              </div>
              <div className="text-lg font-black">Trip Memory</div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setIndex(
                    (i) => (i - 1 + safeImages.length) % safeImages.length,
                  )
                }
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold"
                aria-label="Previous photo"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % safeImages.length)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold"
                aria-label="Next photo"
              >
                →
              </button>
            </div>
          </div>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {safeImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={
                  i === index
                    ? "w-3 h-3 rounded-full bg-white"
                    : "w-2 h-2 rounded-full bg-white/40 hover:bg-white/70"
                }
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
