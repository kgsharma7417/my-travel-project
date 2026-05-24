import React from "react";

export default function DashboardLayout({ children }) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8">
        {children}
      </div>
    </div>
  );
}
