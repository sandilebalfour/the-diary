"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { supabaseClient } from "@/lib/supabaseClient";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"login" | "forgot" | "forgot-sent">("login");
  const [forgotEmail, setForgotEmail] = useState("");

  // If already logged in -> go home
  useEffect(() => {
    supabaseClient.auth.getSession().then(({ data }) => {
      if (data.session) router.replace(redirectTo);
    });
  }, [router, redirectTo]);

  const handleLogin = async () => {
    if (!email.trim() || !password) { setError("Fill in email + password"); return; }
    if (!email.includes("@")) { setError("Enter a valid email"); return; }
    setLoading(true); setError("");
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    setLoading(false);
    if (error) {
      if (error.message.includes("Invalid login")) setError("Wrong email or password. Try again or tap Forgot Password.");
      else if (error.message.includes("Email not confirmed")) setError("Check your email first - we sent you a confirm link.");
      else setError(error.message);
      return;
    }
    // Remember me: Supabase persists session by default.
    // If unchecked, we clear on tab close by using sessionStorage via custom handling - for now just redirect
    router.replace(redirectTo);
    router.refresh();
  };

  const handleForgot = async () => {
    const target = forgotEmail || email;
    if (!target.includes("@")) { setError("Enter your email to reset password"); return; }
    setLoading(true); setError("");
    const { error } = await supabaseClient.auth.resetPasswordForEmail(target.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) { setError(error.message); return; }
    setMode("forgot-sent");
  };

  const gradientText = {
    backgroundImage: GRADIENT,
    WebkitBackgroundClip: "text" as const,
    backgroundClip: "text" as const,
    color: "transparent",
    WebkitTextFillColor: "transparent" as const,
  };

  if (mode === "forgot-sent") {
    return (
      <main className="min-h-screen bg-[#F6F5F2] text-black pt-[68px] flex items-center justify-center px-4">
        <div className="bg-white rounded-[24px] p-8 w-full max-w-[420px] text-center border border-[#E5E2DB]">
          <p className="text-4xl">📧</p>
          <h1 className="text-2xl font-black mt-2">Check your email</h1>
          <p className="text-sm text-[#5A5A55] mt-2">We sent a password reset link to <b>{forgotEmail || email}</b>. Check spam too.</p>
          <button onClick={() => setMode("login")} className="mt-5 w-full bg-black text-white py-4 rounded-full font-bold">Back to Login →</button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-black pt-[68px] flex items-center justify-center px-4">
      <div className="bg-white border-2 border-[#E5E2DB] rounded-[24px] p-6 sm:p-8 w-full max-w-[420px]">
        <h1 className="text-3xl font-black tracking-tighter" style={gradientText}>
          {mode === "forgot" ? "Reset Password." : "Welcome Back."}
        </h1>
        <p className="text-sm text-[#5A5A55] mt-1">{mode === "forgot" ? "We'll email you a reset link." : "Login to shop, save drops & track orders."}</p>

        {error && <p className="mt-4 bg-[#FFF1F1] text-[#B91C1C] text-sm font-bold px-4 py-3 rounded-[14px]">{error}</p>}

        {mode === "login" ? (
          <div className="mt-5 space-y-3">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="email" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" />
            <div className="relative">
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} placeholder="Password" autoComplete="current-password" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 pr-14 outline-none focus:border-black" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold px-2 py-1.5 rounded-full bg-[#F6F5F2]">{showPassword ? "Hide" : "Show"}</button>
            </div>
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 font-medium text-[#5A5A55] cursor-pointer">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 accent-black" /> Remember me
              </label>
              <button onClick={() => { setForgotEmail(email); setMode("forgot"); setError(""); }} className="font-bold underline">Forgot password?</button>
            </div>
            <button onClick={handleLogin} disabled={loading} className="w-full py-4 rounded-full font-bold text-black disabled:opacity-50" style={{ backgroundImage: GRADIENT }}>{loading ? "Logging in..." : "Login →"}</button>
            <p className="text-sm text-center text-[#5A5A55]">No account? <a href="/signup" className="font-bold text-black underline">Create Account</a></p>
            <p className="text-xs text-center text-[#8A857C]">By logging in you agree to our Terms. We never share your info.</p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <input type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="Your email" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" />
            <button onClick={handleForgot} disabled={loading} className="w-full py-4 rounded-full font-bold text-black disabled:opacity-50" style={{ backgroundImage: GRADIENT }}>{loading ? "Sending..." : "Send Reset Link →"}</button>
            <button onClick={() => setMode("login")} className="w-full py-3 rounded-full font-bold text-sm border border-black">← Back to Login</button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#F6F5F2] text-black pt-[68px] flex items-center justify-center px-4">
        <div className="bg-white border-2 border-[#E5E2DB] rounded-[24px] p-8 w-full max-w-[420px] text-center">
          <p className="font-bold">Loading...</p>
        </div>
      </main>
    }>
      <LoginContent />
    </Suspense>
  );
}