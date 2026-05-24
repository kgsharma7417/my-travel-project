import React from "react";

export default function DigitalTripPass({ ticketData }) {
  if (!ticketData || ticketData.status !== "Confirmed") return null;

  const { ticketId, name, tripName, date, seatNumber } = ticketData;

  return (
    <div className="w-full max-w-sm mx-auto my-8 [perspective:1000px] group cursor-pointer">
      {/* 3D Glassmorphic Wrapper */}
      <div className="relative w-full bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-white rounded-3xl p-6 border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.1)] transition-all duration-500 transform group-hover:[rotateY:12deg] group-hover:[rotateX:6deg] select-none">
        {/* Glow Effect */}
        <div className="absolute -inset-px bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-3xl opacity-0 group-hover:opacity-15 transition duration-500 blur-md"></div>

        {/* Brand Header */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-extrabold">
              Official Ticket
            </p>
            <h3 className="text-xl font-black tracking-tight">WANDER.</h3>
          </div>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">
            BOARDING PASS 🎫
          </span>
        </div>

        {/* Content Layout */}
        <div className="mt-6 space-y-4">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">
              Trip / Destination
            </p>
            <h2 className="text-2xl font-black text-white">{tripName}</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">
                Explorer
              </p>
              <p className="text-sm font-bold text-slate-200">{name}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">
                Date
              </p>
              <p className="text-sm font-bold text-slate-200">{date}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
            <div>
              <p className="text-[9px] text-slate-400 font-medium">
                Seat allocation
              </p>
              <p className="text-sm font-black text-emerald-400">
                {seatNumber}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-medium">
                Reference ID
              </p>
              <p className="text-xs font-mono text-slate-300 font-bold">
                {ticketId}
              </p>
            </div>
          </div>
        </div>

        {/* Barcode Interface */}
        <div className="mt-6 pt-4 border-t border-dashed border-slate-800 flex flex-col items-center">
          <div className="bg-white p-2 rounded-xl w-full flex justify-center shadow-inner">
            <div className="h-10 w-full bg-[repeating-linear-gradient(90deg,#000,#000_1px,#fff_1px,#fff_6px)] opacity-90"></div>
          </div>
          <p className="text-[8px] font-mono text-slate-500 mt-2 tracking-widest">
            {ticketId}
          </p>
        </div>
      </div>
    </div>
  );
}
