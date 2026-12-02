"use client";

import { useState } from "react";
import { supabaseClient } from "@/lib/supabaseClient";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

export default function About() {
  const [showSignup, setShowSignup] = useState(false);
  const [submittingBrand, setSubmittingBrand] = useState(false);
  const gText = "bg-clip-text text-transparent";

  const CATEGORIES = ["T-Shirts", "Hoodies", "Caps", "Pants", "Jackets", "Dresses", "Skirts", "Shoes / Sneakers", "Bags", "Jewellery", "Accessories", "Kids"];
  const BRAND_KASIS = ["Soweto", "Tembisa", "Alex", "Pheli", "Sosha", "Maboneng", "CBD", "Other"];
  const [brandForm, setBrandForm] = useState({ brand_name: "", owner_name: "", whatsapp: "", instagram: "", kasi: "Soweto", category: [] as string[], about: "" });
  const toggleCategory = (cat: string) => { setBrandForm((prev) => ({ ...prev, category: prev.category.includes(cat) ? prev.category.filter((c) => c !== cat) : [...prev.category, cat] })); };
  const handleBrandSubmit = async () => {
    if (!brandForm.brand_name.trim() || !brandForm.owner_name.trim() || !brandForm.whatsapp.trim()) { alert("Please fill Brand Name, Your Name, and WhatsApp"); return; }
    if (brandForm.category.length === 0) { alert("Please pick at least 1 thing you sell"); return; }
    setSubmittingBrand(true);
    const { error } = await supabaseClient.from("brand_applications").insert({ brand_name: brandForm.brand_name, owner_name: brandForm.owner_name, whatsapp: brandForm.whatsapp, instagram: brandForm.instagram, kasi: brandForm.kasi, category: brandForm.category, about: brandForm.about, status: "pending" });
    setSubmittingBrand(false);
    if (error) { alert("Error: " + error.message); return; }
    alert(`🔥 ${brandForm.brand_name} submitted!`);
    setBrandForm({ brand_name: "", owner_name: "", whatsapp: "", instagram: "", kasi: "Soweto", category: [], about: "" });
    setShowSignup(false);
  };

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A] pt-[68px]">
      {/* NO HEADER HERE - IT'S IN layout.tsx */}

      <section className="px-4 sm:px-6 lg:px-12 pt-10 pb-8">
        <div className="max-w-[900px] mx-auto text-center">
          <p className="text-[11px] tracking-[0.3em] text-[#8A857C] font-bold">ABOUT • THE DIARY</p>
          <h1 className={`text-[52px] sm:text-7xl font-black tracking-tighter leading-[0.9] mt-4 ${gText}`} style={{ backgroundImage: GRADIENT }}>Wear Your<br/>Story.</h1>
          <p className="text-[#5A5A55] mt-4 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">THE DIARY is a diary of Joburg style. From Amapiano to Amapantsula, Amabhinca to Amabujwa — we bring local brands together so you can wear your story.</p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-12 py-8">
        <div className="max-w-[900px] mx-auto bg-white border-2 rounded-[24px] overflow-hidden" style={{ borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" }}>
          <div className="bg-[#EDEAE3] p-6 sm:p-8"><p className="text-[11px] tracking-[0.25em] text-[#8A857C] font-bold">01 • WHO ARE WE?</p><h2 className="text-3xl sm:text-4xl font-black tracking-tighter mt-2 leading-[0.95]">A bridge between<br/>customers & brands.</h2></div>
          <div className="p-6 sm:p-8">
            <p className="leading-relaxed text-[#33332F]">We are aiming to close the discovery and visibility gap. THE DIARY intersects by giving brands a platform where they can showcase and sell their brands.</p>
            <p className="leading-relaxed text-[#33332F] mt-3"><b>We take care of the customer experience and let the brand focus on their creativity.</b></p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
              <div className="bg-[#F6F5F2] rounded-[16px] p-4"><p className="text-2xl">🔒</p><p className="font-black mt-2">Security</p><p className="text-sm text-[#5A5A55] mt-1">With the digital fraud surge in SA, THE DIARY comes with security.</p></div>
              <div className="bg-[#F6F5F2] rounded-[16px] p-4"><p className="text-2xl">💳</p><p className="font-black mt-2">Safe Payment</p><p className="text-sm text-[#5A5A55] mt-1">Safe payment gateway. No funny business.</p></div>
              <div className="bg-[#F6F5F2] rounded-[16px] p-4"><p className="text-2xl">🚕</p><p className="font-black mt-2">Reliable Delivery</p><p className="text-sm text-[#5A5A55] mt-1">Reliable delivery & returns. Tracked with your code.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-12 py-4">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[11px] tracking-[0.25em] text-[#8A857C] font-bold">02 • THE STORY</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tighter mt-2 leading-[0.95]">We tell our archived<br/>stories through clothing.</h2>
          <p className="leading-relaxed mt-4 text-[#33332F]">South Africa has a rich history; some of it has been narrated for us. South African fashion brands often represent heritage storytelling, cultural preservation, ubuntu (community), and conscious local craftsmanship — across luxury, streetwear, and everyday wear.</p>
          <p className="leading-relaxed mt-3 text-[#33332F]">Clothes tell a lot about someone&apos;s personality. Clothes bring back nostalgia. We have clothes for every occasion, for every dance, for special days, even for Sundays. You can tell where someone comes from by their clothes / style.</p>
          <div className="bg-black text-white rounded-[24px] p-6 sm:p-8 mt-6">
            <p className="text-[11px] tracking-[0.3em] text-white/50 font-bold">WHAT I LOVE ABOUT CLOTHES</p>
            <p className="text-2xl sm:text-3xl font-black leading-tight mt-2">They unite us.</p>
            <p className="text-white/70 leading-relaxed mt-3">Wear Your Story is simply narrating your story and THE DIARY makes that happen. From different worlds, different backgrounds & different personalities. THE DIARY tells unheard stories through clothes.</p>
            <p className="text-white/70 leading-relaxed mt-2">We explore different worlds, different kasis, places you&apos;ve heard of and the ones you&apos;ve never heard.</p>
            <div className="flex flex-wrap gap-2 mt-5">{["Soweto", "Tembisa", "Alex", "Pheli", "Sosha", "Maboneng"].map((k) => (<span key={k} className="bg-white/10 px-4 py-2 rounded-full text-sm font-bold">{k}</span>))}</div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-12 py-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[11px] tracking-[0.25em] text-[#8A857C] font-bold">03 • ARTISTS</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tighter mt-2">In fashion, an artist<br/>is a storyteller.</h2>
          <p className="text-[#5A5A55] leading-relaxed mt-3">Someone who treats clothing and styling as a medium for personal expression, conceptual storytelling, or visual art — rather than purely commercial or functional utility.</p>
          <p className="font-black mt-6">We are looking for:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
            <div className="bg-white border-2 border-[#E5E2DB] hover:border-[#FF8C18] hover:-translate-y-1 hover:shadow-xl transition-all rounded-[20px] p-5"><p className="text-3xl">🎨</p><h3 className="font-black text-lg leading-tight mt-3">Wearable-Art Designers</h3><p className="text-sm text-[#5A5A55] leading-relaxed mt-2">Designers who approach garments like sculptures or paintings, prioritizing emotion, concept, and avant-garde form over everyday wearability or market trends.</p></div>
            <div className="bg-white border-2 border-[#E5E2DB] hover:border-[#FF8C18] hover:-translate-y-1 hover:shadow-xl transition-all rounded-[20px] p-5"><p className="text-3xl">✏️</p><h3 className="font-black text-lg leading-tight mt-3">Fashion Illustrators</h3><p className="text-sm text-[#5A5A55] leading-relaxed mt-2">Visual artists who draw, paint, or digitally sketch garments, silhouettes, and styling concepts for editorials, design houses, or clients.</p></div>
            <div className="bg-[#EDEAE3] border-2 rounded-[20px] p-5 hover:-translate-y-1 hover:shadow-xl transition-all" style={{ borderColor: "#FF8C18" }}><p className="text-3xl">✨</p><h3 className="font-black text-lg leading-tight mt-3">A Personal Aesthetic</h3><p className="text-sm text-[#5A5A55] leading-relaxed mt-2">A way of dressing that favors expressive color palettes, unconventional silhouettes, vintage or layered pieces, and individuality over strict trends or traditional tailoring.</p></div>
          </div>
          <div className="mt-6 bg-white border-2 border-dashed rounded-[20px] p-5 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: "#FF8C18" }}>
            <div><p className="font-black text-lg">Are you an artist / brand?</p><p className="text-sm text-[#5A5A55]">Join THE DIARY. We handle customers, you focus on creativity.</p></div>
            <button onClick={() => setShowSignup(true)} className="shrink-0 bg-black text-white px-6 py-3.5 rounded-full font-bold text-sm min-h-[48px]">Sell With Us →</button>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-12 pb-10 pt-8">
        <div className="max-w-[900px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white border-2 rounded-[24px] p-6" style={{ borderColor: "#FF8C18" }}>
            <p className="text-[11px] tracking-[0.25em] text-[#8A857C] font-bold">04 • THE TABLE</p>
            <h3 className="text-2xl font-black tracking-tighter mt-2">What we bring:</h3>
            <ul className="mt-4 space-y-2">{[["✓", "Reliability"], ["✓", "Customer Experience"], ["✓", "Security"], ["✓", "Visibility"], ["✓", "Consistency"]].map(([icon, label]) => (<li key={label} className="flex items-center gap-3 bg-[#F6F5F2] rounded-full px-4 py-3 font-bold text-sm"><span className="w-[28px] h-[28px] rounded-full bg-black text-white flex items-center justify-center text-xs shrink-0">{icon}</span>{label}</li>))}</ul>
          </div>
          <div className="rounded-[24px] p-6 flex flex-col justify-between text-white" style={{ background: "linear-gradient(180deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)" }}>
            <div><p className="text-[11px] tracking-[0.25em] text-black/60 font-bold">05 • STANCE</p><h3 className="text-2xl font-black tracking-tighter mt-2 text-black">What we stand for?</h3><p className="text-black font-black text-3xl leading-[0.95] mt-4">Collaboration<br/>beats<br/>Competition.</p><p className="text-black/70 text-sm leading-relaxed mt-3 font-bold">We don&apos;t compete with brands. We grow with them. One diary, many stories.</p></div>
            <div className="mt-6"><a href="/brands" className="block bg-black text-white py-4 rounded-full font-bold text-center">Meet the Brands →</a><a href="/shop" className="block mt-2 bg-white text-black py-4 rounded-full font-bold text-center">Shop The Stories</a></div>
          </div>
        </div>
      </section>

      <footer className="bg-white text-black px-4 sm:px-6 lg:px-12 pt-10 pb-6 border-t border-[#E5E2DB]">
        <div className="max-w-[900px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between gap-6 pb-8 border-b border-[#E5E2DB]">
            <div><h2 className={`text-3xl font-black tracking-tighter ${gText}`} style={{ backgroundImage: GRADIENT }}>THE DIARY</h2><p className="text-[#5A5A55] text-sm mt-1 max-w-sm">Wear Your Story. The best local brands. One diary.</p></div>
            <div className="sm:text-right shrink-0"><p className={`font-black ${gText}`} style={{ backgroundImage: GRADIENT }}>Got a brand?</p><p className="text-[#5A5A55] text-sm">sell on the diary.</p><button onClick={() => setShowSignup(true)} className="mt-3 px-6 py-3.5 rounded-full font-bold text-sm min-h-[48px] text-black hover:scale-[1.03] transition" style={{ backgroundImage: GRADIENT }}>Signup Brand →</button></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8">
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>🚕 DELIVERY</h3><p className="text-sm mt-3 text-[#33332F]">We deliver to your kasi.<br/>You track it with your code.</p><a href="/delivery" className="inline-block mt-4 px-5 py-3 rounded-full font-bold text-sm text-black" style={{ backgroundImage: GRADIENT }}>Delivery Info →</a></div>
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>↩️ RETURNS</h3><p className="text-sm mt-3 text-[#33332F]">7 days to return.<br/>Unworn + tags on.</p><a href="/delivery#returns" className="inline-block mt-4 px-5 py-3 rounded-full font-bold text-sm text-black" style={{ backgroundImage: GRADIENT }}>Returns Info →</a></div>
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>📦 TRACK PARCEL</h3><p className="text-sm mt-3 text-[#33332F]">Ordered → At Rank →<br/>On Taxi → Delivered</p><a href="/track" className="inline-block mt-4 px-5 py-3 rounded-full font-bold text-sm text-black" style={{ backgroundImage: GRADIENT }}>Track Parcel →</a></div>
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>📱 SOCIALS</h3><div className="flex flex-wrap gap-2 mt-3"><a href="https://instagram.com" target="_blank" className="bg-[#F6F5F2] hover:bg-black hover:text-white transition px-4 py-2.5 rounded-full text-sm font-bold">Instagram</a><a href="https://tiktok.com" target="_blank" className="bg-[#F6F5F2] hover:bg-black hover:text-white transition px-4 py-2.5 rounded-full text-sm font-bold">TikTok</a></div><h3 className={`font-black text-sm tracking-[0.15em] mt-6 ${gText}`} style={{ backgroundImage: GRADIENT }}>HELP</h3><div className="mt-2 space-y-1 text-sm text-[#5A5A55]"><a href="/about" className="block hover:text-black">About</a><a href="/brands" className="block hover:text-black">Brands</a><a href="/shop" className="block hover:text-black">Shop</a><button onClick={() => setShowSignup(true)} className="block hover:text-black">Sell With Us</button></div></div>
          </div>
          <div className="border-t border-[#E5E2DB] pt-4 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[#8A857C]"><p>© 2026 <span className={`font-black ${gText}`} style={{ backgroundImage: GRADIENT }}>THE DIARY</span> — Johannesburg. Wear Your Story.</p><p>Pickup • Delivery via Taxi • No fuel, just batching.</p></div>
        </div>
      </footer>

      {showSignup && (<div className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setShowSignup(false)}><div className="bg-white text-black w-full max-w-[520px] rounded-t-[24px] sm:rounded-[24px] p-5 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}><div className="flex justify-between items-start"><div><h3 className="text-2xl font-black tracking-tighter">Signup Brand.</h3><p className="text-sm text-[#5A5A55] mt-1">We sell for you. You drop at rank.</p></div><button onClick={() => setShowSignup(false)} className="w-[40px] h-[40px] rounded-full bg-black text-white shrink-0">✕</button></div><div className="mt-5 space-y-3"><input value={brandForm.brand_name} onChange={(e) => setBrandForm({ ...brandForm, brand_name: e.target.value })} placeholder="Brand name * e.g. Soweto Street Co." className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><input value={brandForm.owner_name} onChange={(e) => setBrandForm({ ...brandForm, owner_name: e.target.value })} placeholder="Your name *" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><input value={brandForm.whatsapp} onChange={(e) => setBrandForm({ ...brandForm, whatsapp: e.target.value })} placeholder="WhatsApp number * e.g. 076 123 4567" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><input value={brandForm.instagram} onChange={(e) => setBrandForm({ ...brandForm, instagram: e.target.value })} placeholder="Instagram @handle" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><select value={brandForm.kasi} onChange={(e) => setBrandForm({ ...brandForm, kasi: e.target.value })} className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 bg-white">{BRAND_KASIS.map((k) => <option key={k}>{k}</option>)}</select><div><p className="font-bold text-sm">What do you sell? * <span className="font-normal text-[#8A857C]">Tap all that apply</span></p><p className="text-xs text-[#8A857C] mt-1">{brandForm.category.length > 0 ? `Selected: ${brandForm.category.join(", ")}` : "Pick at least 1"}</p><div className="flex flex-wrap gap-2 mt-2">{CATEGORIES.map((cat) => { const selected = brandForm.category.includes(cat); return (<button key={cat} type="button" onClick={() => toggleCategory(cat)} className={`px-4 py-2.5 rounded-full text-sm font-bold border transition ${selected ? "bg-black text-white border-black" : "bg-white text-black border-[#E5E2DB]"}`}>{selected ? "✓ " : "+ "}{cat}</button>); })}</div></div><textarea value={brandForm.about} onChange={(e) => setBrandForm({ ...brandForm, about: e.target.value })} placeholder="Tell us about your brand in 2 lines..." rows={3} className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black resize-none" /><button onClick={handleBrandSubmit} disabled={submittingBrand} className="w-full bg-black text-white py-4 rounded-full font-bold min-h-[56px] disabled:opacity-50">{submittingBrand ? "Submitting..." : `Submit Brand → ${brandForm.category.length > 0 ? `(${brandForm.category.length} categories)` : ""}`}</button></div></div></div>)}
    </main>
  );
}