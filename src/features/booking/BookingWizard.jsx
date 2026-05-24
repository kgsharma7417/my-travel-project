import React from "react";

export default function BookingWizard() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8">
        <h2 className="text-2xl font-black">Booking Wizard</h2>
        <p className="opacity-80 mt-2">Multi-step booking + payment stub.</p>

        <div className="mt-6">
          <ol className="flex gap-3 text-sm opacity-80">
            <li className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              1. Trip
            </li>
            <li className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              2. Details
            </li>
            <li className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              3. Payment
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
