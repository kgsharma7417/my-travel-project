import React from "react";

export default function NotificationBlast() {
  return (
    <div className="text-left">
      <h2 className="text-2xl font-black">Notification Blast</h2>
      <p className="opacity-80 mt-2">
        Stub panel to fire custom FCM push notifications.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          className="rounded-xl border border-white/10 bg-transparent px-4 py-3"
          placeholder="Title"
        />
        <input
          className="rounded-xl border border-white/10 bg-transparent px-4 py-3"
          placeholder="Body"
        />
        <button className="sm:col-span-2 rounded-xl bg-indigo-500/90 hover:bg-indigo-500 text-white py-3 font-bold">
          Send Push (stub)
        </button>
      </div>
    </div>
  );
}
