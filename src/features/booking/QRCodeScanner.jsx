import React from "react";

export default function QRCodeScanner() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8">
        <h2 className="text-2xl font-black">QRCode Scanner</h2>
        <p className="opacity-80 mt-2">
          QR display + screenshot drag-and-drop stub.
        </p>

        <div className="mt-6 p-10 border border-dashed border-white/15 rounded-2xl text-center opacity-80">
          Drop screenshot here (stub)
        </div>
      </div>
    </div>
  );
}
