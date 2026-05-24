import React from "react";

export default function ChatRoom() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8">
        <h2 className="text-2xl font-black">Chat Room</h2>
        <p className="opacity-80 mt-2">Discord-inspired active channel stub.</p>

        <div className="mt-6">
          <div className="h-60 overflow-auto rounded-2xl border border-white/10 bg-white/5 p-4 text-left opacity-80">
            No messages yet.
          </div>
          <div className="mt-4 flex gap-3">
            <input
              className="flex-1 rounded-xl border border-white/10 bg-transparent px-4 py-3"
              placeholder="Type a message..."
            />
            <button className="rounded-xl bg-emerald-500/90 hover:bg-emerald-500 text-white px-4 py-3 font-bold">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
