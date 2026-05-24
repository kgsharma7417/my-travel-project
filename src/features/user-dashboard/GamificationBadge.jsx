import React from "react";

export default function GamificationBadge({ tripsCompleted = 0 }) {
  const badge =
    tripsCompleted >= 10
      ? "Legend"
      : tripsCompleted >= 5
        ? "Mountain Addict"
        : "Rookie";
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur px-4 py-2">
      <span className="text-xs uppercase tracking-widest opacity-70">
        Badge
      </span>
      <span className="font-black">{badge}</span>
    </div>
  );
}
