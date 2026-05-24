import React from "react";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { currentUser, loginWithGoogle, loading } = useAuth();

  if (loading) return <div className="p-6">Loading...</div>;
  if (currentUser) return <div className="p-6">Already logged in</div>;

  return (
    <div className="min-h-[60svh] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
        <h1 className="text-2xl font-black mb-2">Login</h1>
        <p className="opacity-80 mb-5">
          Continue with Google to start your trip.
        </p>
        <button
          className="w-full rounded-xl bg-indigo-500/90 hover:bg-indigo-500 text-white py-3 font-bold"
          onClick={loginWithGoogle}
        >
          Continue with Google
        </button>

        <div className="mt-4 text-xs opacity-60">
          This is a stub UI; wire onboarding details as per your requirements.
        </div>
      </div>
    </div>
  );
}
