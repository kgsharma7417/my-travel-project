import React from "react";

export default function VibeMatcher() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 pb-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8 text-left">
        <h2 className="text-2xl font-black">Vibe Matcher</h2>
        <p className="opacity-80 mt-2">
          Quiz stub: energy + budget {">"} destination.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            className="rounded-xl border border-white/10 bg-transparent px-4 py-3"
            placeholder="Energy (0-10)"
          />
          <input
            className="rounded-xl border border-white/10 bg-transparent px-4 py-3"
            placeholder="Budget (₹)"
          />
          <button className="sm:col-span-2 rounded-xl bg-violet-500/90 hover:bg-violet-500 text-white py-3 font-bold">
            Match my vibe
          </button>
        </div>
      </div>
    </section>
  );
}
