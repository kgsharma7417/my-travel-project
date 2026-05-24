import React from "react";

export default function RegisterDetails() {
  return (
    <div className="min-h-[60svh] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
        <h1 className="text-2xl font-black mb-2">Onboarding</h1>
        <p className="opacity-80">WhatsApp number onboarding stub.</p>

        <div className="mt-5 flex gap-3">
          <input
            className="flex-1 rounded-xl border border-white/10 bg-transparent px-4 py-3"
            placeholder="WhatsApp number"
          />
          <button className="rounded-xl bg-emerald-500/90 hover:bg-emerald-500 text-white px-4 py-3 font-bold">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
