"use client";
import { useState } from "react";
import { supabaseClient } from "@/lib/supabaseClient";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) { setError("Fill all fields"); return; }
    if (password.length < 6) { setError("Password must be 6+ characters"); return; }
    setLoading(true); setError("");
    const { error } = await supabaseClient.auth.signUp({ email, password, options: { data: { full_name: name } } });
    setLoading(false);
    if (error) { setError(error.message); return; }
    setDone(true);
  };

  if (done) return (
    <main className="min-h-screen bg-[#F6F5F2] text-black pt-[68px] flex items-center justify-center px-4">
      <div className="bg-white rounded-[24px] p-8 w-full max-w-[420px] text-center">
        <p className="text-4xl">✅</p><h1 className="text-2xl font-black mt-2">Check your email</h1><p className="text-sm text-[#5A5A55] mt-2">We sent a confirm link to {email}</p><a href="/login" className="block mt-5 bg-black text-white py-4 rounded-full font-bold">Go to Login →</a>
      </div>
    </main>
  );

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-black pt-[68px] flex items-center justify-center px-4">
      <div className="bg-white border-2 border-[#E5E2DB] rounded-[24px] p-6 sm:p-8 w-full max-w-[420px]">
        <h1 className="text-3xl font-black tracking-tighter" style={{ backgroundImage: GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" }}>Join THE DIARY.</h1>
        <p className="text-sm text-[#5A5A55] mt-1">Wear Your Story.</p>
        {error && <p className="mt-4 bg-[#FFF1F1] text-[#B91C1C] text-sm font-bold px-4 py-3 rounded-[14px]">{error}</p>}
        <div className="mt-5 space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (6+ chars)" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" />
          <button onClick={handleSignup} disabled={loading} className="w-full py-4 rounded-full font-bold text-black disabled:opacity-50" style={{ backgroundImage: GRADIENT }}>{loading ? "Creating..." : "Create Account →"}</button>
        </div>
        <p className="text-sm text-center mt-4 text-[#5A5A55]">Have account? <a href="/login" className="font-bold text-black underline">Login</a></p>
      </div>
    </main>
  );
}