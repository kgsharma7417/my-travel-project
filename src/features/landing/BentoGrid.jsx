import React from "react";

export default function BentoGrid() {
  const cards = ["Kasol", "Manali", "Goa", "Rishikesh"];
  return (
    <section className="w-full max-w-5xl mx-auto px-4 pb-12">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div
            key={c}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5 text-left min-h-[110px]"
          >
            <div className="text-xs uppercase tracking-widest opacity-70">
              Trending
            </div>
            <div className="mt-3 text-xl font-black">{c}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
