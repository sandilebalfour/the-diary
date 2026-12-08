"use client";

import { useState, useRef, useEffect } from "react";
import { supabaseClient } from "@/lib/supabaseClient";
import { useCart } from "@/components/CartProvider";
import BookLookbook from "@/components/BookLookbook";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

// ===== BACK TO TOP =====
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-24 md:bottom-5 right-4 md:right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black text-[20px] font-black text-white shadow-xl transition-all hover:-translate-y-1 hover:scale-105"
    >
      ↑
    </button>
  );
}

export default function HomeClient({ realProducts }: { realProducts: any[] }) {
  const { addToCart } = useCart();
  const [currentFrame, setCurrentFrame] = useState(0);
  const [showAllStyles, setShowAllStyles] = useState(false);
  const [hoveredGender, setHoveredGender] = useState<string | null>(null);
  const [hoveredStyle, setHoveredStyle] = useState<string | null>(null);
  const [hoveredStory, setHoveredStory] = useState<string | null>(null);
  const [hoveredKasi, setHoveredKasi] = useState<string | null>(null);
  const [hoveredDeal, setHoveredDeal] = useState<string | null>(null);
  const [showSignup, setShowSignup] = useState(false);

  const CATEGORIES = ["T-Shirts", "Hoodies", "Caps", "Pants", "Jackets", "Dresses", "Skirts", "Shoes / Sneakers", "Bags", "Jewellery", "Accessories", "Kids"];
  const BRAND_KASIS = ["Soweto", "Tembisa", "Alex", "Pheli", "Sosha", "Maboneng", "CBD", "Other"];
  const [brandForm, setBrandForm] = useState({ brand_name: "", owner_name: "", whatsapp: "", instagram: "", kasi: "Soweto", category: [] as string[], about: "" });
  const [submittingBrand, setSubmittingBrand] = useState(false);
  const toggleCategory = (cat: string) => { setBrandForm((prev) => ({ ...prev, category: prev.category.includes(cat) ? prev.category.filter((c) => c !== cat) : [...prev.category, cat] })); };
  const handleBrandSubmit = async () => {
    if (!brandForm.brand_name.trim() || !brandForm.owner_name.trim() || !brandForm.whatsapp.trim()) { alert("Please fill Brand Name, Your Name, and WhatsApp"); return; }
    if (brandForm.category.length === 0) { alert("Please pick at least 1 thing you sell - e.g. T-Shirts + Caps"); return; }
    setSubmittingBrand(true);
    const { error } = await supabaseClient.from("brand_applications").insert({ brand_name: brandForm.brand_name, owner_name: brandForm.owner_name, whatsapp: brandForm.whatsapp, instagram: brandForm.instagram, kasi: brandForm.kasi, category: brandForm.category, about: brandForm.about, status: "pending" });
    setSubmittingBrand(false);
    if (error) { alert("Error: " + error.message); return; }
    alert(`🔥 ${brandForm.brand_name} submitted! You sell: ${brandForm.category.join(", ")}.`);
    setBrandForm({ brand_name: "", owner_name: "", whatsapp: "", instagram: "", kasi: "Soweto", category: [], about: "" });
    setShowSignup(false);
  };

  const framesRef = useRef<HTMLDivElement>(null);
  const storiesRef = useRef<HTMLDivElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);

  const allStyles = [
    { name: "Bujwa", tag: "BUJWA", desc: "Carvella, sweatshirts, kasi flex", slug: "bujwa", img: "/images/bujwa.jpg", pos: "center 10%" },
    { name: "Pantsula", tag: "PANTSULA", desc: "Checked shirts, Converse, dance", slug: "pantsula", img: "/images/pantsula.jpg", pos: "center" },
    { name: "Ama'Bhinca", tag: "AMA'BHINCA", desc: "Handmade, beaded, royal fits", slug: "amabhinca", img: "/images/amabhinca.jpg", pos: "center" },
    { name: "Minimalist", tag: "MINIMAL", desc: "Clean, simple, Maboneng art", slug: "minimalist", img: "/images/minimalist.jpg", pos: "center" },
    { name: "Vintage", tag: "VINTAGE", desc: "One-of-one, thrifted finds", slug: "vintage", img: "/images/vintage.jpg", pos: "center" },
    { name: "Culture", tag: "CULTURE", desc: "Heritage prints, roots, pride", slug: "culture", img: "/images/culture.jpg", pos: "center" },
    { name: "Hippy", tag: "HIPPY", desc: "Free, flowy, tie-dye, earthy", slug: "hippy", img: "/images/hippy.jpg", pos: "center" },
  ];
  const kasiList = [
    { name: "Soweto", short: "SOWETO", desc: "Pantsula, Yanos, Kasi Kulture", count: "48 items", color: "bg-[#EDEAE3]", hoverColor: "bg-[#D8CFC0]" },
    { name: "Tembisa", short: "TEMBISA", desc: "Streetwear, vintage, Yanos", count: "32 items", color: "bg-[#E8E2D6]", hoverColor: "bg-[#D5CDBA]" },
    { name: "Alex", short: "ALEX", desc: "Alexandra - Kasi Kulture, Bujwa", count: "27 items", color: "bg-[#F0EDE8]", hoverColor: "bg-[#DDD6CB]" },
    { name: "Pheli", short: "PHELI", desc: "Pretoria - Yanos, Heritage", count: "24 items", color: "bg-[#EDEAE3]", hoverColor: "bg-[#D8CFC0]" },
    { name: "Sosha", short: "SOSHA", desc: "Soshanguve - Street, Pantsula", count: "19 items", color: "bg-[#E8E2D6]", hoverColor: "bg-[#D5CDBA]" },
  ];

  const goToFrame = (index: number) => { const c = framesRef.current; if (!c) return; c.scrollTo({ left: index * c.clientWidth, behavior: "smooth" }); setCurrentFrame(index); };
  const onScrollFrames = () => { const c = framesRef.current; if (!c) return; setCurrentFrame(Math.round(c.scrollLeft / c.clientWidth)); };
  const visibleStyles = showAllStyles ? allStyles : allStyles.slice(0, 4);
  const gText = "bg-clip-text text-transparent";

  return (
    <main className="min-h-screen bg-[#FFF1E0] text-[#1C1C1A] pt-[68px]">
      <style>{`
        @keyframes heroZoomOut { from { transform: scale(1.25); } to { transform: scale(1); } }
        .hero-zoom { animation: heroZoomOut 12s ease-in-out infinite alternate; transform-origin: center 45%; will-change: transform; }
        @keyframes cardZoom { from { transform: scale(1.15); } to { transform: scale(1); } }
        .card-zoom { animation: cardZoom 6s ease-out forwards; }
      `}</style>

      <div ref={framesRef} onScroll={onScrollFrames} className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth h-[92vh] bg-[#FFF1E0]" style={{ scrollbarWidth: "none" }}>
        <section className="w-full shrink-0 snap-start snap-always relative flex flex-col justify-between px-4 sm:px-6 lg:px-12 pt-8 pb-6 overflow-hidden">
          <img src="/images/hero.jpg" alt="Wear Your Story" className="hero-zoom absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center 45%" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
          <div className="relative max-w-[1400px] w-full mx-auto">
            <p className="text-[11px] tracking-[0.25em] text-white/80">JOHANNESBURG • THE DIARY • 01 / 02</p>
            <h1 className={`text-[52px] leading-[0.92] sm:text-7xl lg:text-[96px] font-black tracking-tighter mt-4 ${gText}`} style={{ backgroundImage: GRADIENT }}>Wear Your<br/>Story.</h1>
            <p className="text-white/90 mt-4 max-w-md text-base sm:text-lg">The best local brands. One diary. From Amapiano to Amapantsula, Amabhinca to Amabujwa.</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <a href="/shop" className="flex-1 sm:flex-none bg-black text-white px-8 py-4 rounded-full font-bold min-h-[56px] flex items-center justify-center hover:scale-[1.03] transition">SHOP ALL</a>
              <a href="/brands" className="flex-1 sm:flex-none bg-white border border-black px-8 py-4 rounded-full font-bold min-h-[56px] flex items-center justify-center hover:bg-black hover:text-white transition">Browse Brands</a>
            </div>
          </div>
          <div className="relative max-w-[1400px] w-full mx-auto flex justify-between items-end mt-8">
            <div className="flex gap-2"><span className="h-[6px] rounded-full transition-all" style={currentFrame === 0 ? { width: 32, backgroundImage: GRADIENT } : { width: 12, background: "#D1CDC5" }}></span><span className="h-[6px] rounded-full transition-all" style={currentFrame === 1 ? { width: 32, backgroundImage: GRADIENT } : { width: 12, background: "#D1CDC5" }}></span></div>
            <div className="flex flex-col items-center gap-2"><p className="text-[11px] tracking-[0.2em] text-white/80">SWIPE → STORIES</p><button onClick={() => goToFrame(1)} className="w-[64px] h-[64px] rounded-full bg-black text-white flex items-center justify-center text-2xl animate-pulse hover:scale-110 transition">→</button></div>
          </div>
        </section>

        <section className="w-full shrink-0 snap-start snap-always bg-white border-l border-[#E5E2DB] flex flex-col overflow-hidden">
          <div className="shrink-0 px-4 sm:px-6 lg:px-12 pt-6">
            <div className="max-w-[1400px] mx-auto flex justify-between items-start gap-4">
              <div><p className="text-[11px] tracking-[0.25em] text-[#8A857C]">FRAME 02 / 02</p><h2 className="text-4xl sm:text-6xl font-black tracking-tighter mt-2 leading-[0.95]">Watch<br/>Stories.</h2><p className="text-[#5A5A55] mt-2 text-sm">Hover a story to preview • Tap to watch</p></div>
              <button onClick={() => goToFrame(0)} className="shrink-0 w-[56px] h-[56px] rounded-full bg-white border border-black flex items-center justify-center text-2xl hover:bg-black hover:text-white transition">←</button>
            </div>
            <p className="sm:hidden text-center text-[11px] font-bold tracking-[0.15em] mt-3 bg-black text-white py-2 rounded-full">← SWIPE CARDS TO SEE MORE →</p>
          </div>
          <div className="flex-1 flex flex-col justify-center py-4 min-h-0">
            <div ref={storiesRef} className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 pb-2" style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
              {[
                { title: "Pantsula Friday", brand: "Pantsula King • Soweto", tag: "AMAPANTSULA", color: "bg-[#EDEAE3]", preview: "Dance, checked shirts + Converse. 45s" },
                { title: "Yanos to the World", brand: "Yanos Fit • Pretoria", tag: "AMAPIANO", color: "bg-[#E8E2D6]", preview: "Two-piece sets, Yanos energy. 60s" },
                { title: "Bhinc'za Royal", brand: "Bhinc'za Royal • Durban", tag: "AMABHINCA", color: "bg-[#EDEAE3]", preview: "Handmade, beaded, royal. 30s" },
                { title: "Bujwa Boys", brand: "Bujwa Boys • Soweto", tag: "AMABUJWA", color: "bg-[#E8E2D6]", preview: "Bujwa crew, street flex. 50s" },
              ].map((s) => (
                <div key={s.title} onMouseEnter={() => setHoveredStory(s.title)} onMouseLeave={() => setHoveredStory(null)} className={`group shrink-0 w-[80vw] max-w-[320px] snap-start bg-[#FFF1E0] border-2 rounded-[24px] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 ${hoveredStory === s.title ? "shadow-xl -translate-y-1 scale-[1.02]" : "border-[#E5E2DB]"}`} style={hoveredStory === s.title ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A, 0 20px 40px rgba(229,40,30,0.15)" } : {}}>
                  <div className={`${s.color} h-[260px] flex flex-col justify-between p-4 relative overflow-hidden`}>
                    <div className="flex justify-between items-start"><span className="bg-white text-[11px] font-bold px-3 py-1.5 rounded-full">{s.tag}</span><span className="bg-black text-white text-[11px] font-bold px-2.5 py-1.5 rounded-full">▶ 0:45</span></div>
                    <div className={`absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-2 transition-opacity duration-300 ${hoveredStory === s.title ? "opacity-100" : "opacity-0 pointer-events-none"}`}><span className="w-[72px] h-[72px] rounded-full bg-white text-black flex items-center justify-center text-2xl">▶</span><p className="text-white font-bold text-sm">Watch Now</p><p className="text-white/70 text-xs px-6 text-center">{s.preview}</p></div>
                    <div className={`flex flex-col items-center gap-2 transition-opacity ${hoveredStory === s.title ? "opacity-0" : "opacity-100"}`}><span className="w-[64px] h-[64px] rounded-full bg-black text-white flex items-center justify-center text-xl group-hover:scale-110 transition">▶</span><p className="text-[11px] tracking-[0.15em] text-[#8A857C] font-bold">HOVER TO PREVIEW</p></div>
                    <div></div>
                  </div>
                  <div className="p-4"><h3 className="font-bold text-lg">{s.title}</h3><p className="text-sm text-[#5A5A55]">{s.brand}</p><p className="text-xs mt-1 text-[#8A857C]">{hoveredStory === s.title ? s.preview : "Hover to see preview →"}</p><button className="w-full mt-3 py-3 rounded-full font-bold text-sm min-h-[48px] bg-black text-white">Watch Story</button></div>
                </div>
              ))}
            </div>
            <div className="flex justify-center items-center gap-3 mt-2 sm:hidden"><button onClick={() => storiesRef.current?.scrollBy({ left: -280, behavior: "smooth" })} className="w-[44px] h-[44px] rounded-full bg-white border border-black">←</button><span className="text-xs font-bold text-[#8A857C]">SCROLL STORIES</span><button onClick={() => storiesRef.current?.scrollBy({ left: 280, behavior: "smooth" })} className="w-[44px] h-[44px] rounded-full bg-black text-white">→</button></div>
          </div>
          <div className="shrink-0 px-4 pb-4 flex justify-between items-center max-w-[1400px] mx-auto w-full"><button onClick={() => goToFrame(0)} className="text-sm font-bold underline">← Back</button><a href="/shop" className="bg-black text-white px-5 py-3 rounded-full text-sm font-bold">Shop The Looks ↓</a></div>
        </section>
      </div>

      <div ref={shopRef} className="bg-[#FFF1E0] px-4 sm:px-6 lg:px-12 py-8 sm:py-12 scroll-mt-[70px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.25em] text-[#8A857C]">SHOP • 01</p>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[0.95] mt-2">Shop By<br/>Gender.</h2>
          <p className="text-[#5A5A55] mt-2">Tap to open Women, Men or Kids page.</p>

          <a href="/women" onMouseEnter={() => setHoveredGender("Women")} onMouseLeave={() => setHoveredGender(null)} className={`group block w-full mt-6 text-left rounded-[20px] overflow-hidden border-2 transition-all duration-300 ${hoveredGender === "Women" ? "-translate-y-1 shadow-xl" : "border-[#E5E2DB]"}`} style={hoveredGender === "Women" ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
            <div className={`relative h-[150px] sm:h-[190px] flex flex-col justify-between p-5 overflow-hidden`}>
              <img src="/images/women.jpg" alt="Women" className="card-zoom absolute inset-0 w-full h-full object-cover object-center" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative flex justify-between items-start"><span className="bg-white text-[11px] font-bold px-3 py-1.5 rounded-full">WOMEN • 120+ ITEMS</span><span className={`w-[48px] h-[48px] rounded-full flex items-center justify-center text-lg transition-all duration-300 ${hoveredGender === "Women" ? "text-black scale-110 rotate-[-45deg]" : "bg-white border border-black"}`} style={hoveredGender === "Women" ? { backgroundImage: GRADIENT } : {}}>→</span></div>
              <div className="relative"><h3 className="text-3xl sm:text-5xl font-black tracking-tighter leading-none text-white drop-shadow">WOMEN</h3><p className="text-sm mt-1 text-white/90">Yanos • Bhinc&apos;za • Heritage • Maboneng</p></div>
            </div>
          </a>

          <div className="flex gap-3 mt-3">
            <a href="/men" onMouseEnter={() => setHoveredGender("Men")} onMouseLeave={() => setHoveredGender(null)} className={`group flex-1 text-left rounded-[20px] overflow-hidden border-2 transition-all duration-300 ${hoveredGender === "Men" ? "-translate-y-1 shadow-xl scale-[1.01]" : "border-[#E5E2DB]"}`} style={hoveredGender === "Men" ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
              <div className={`relative h-[180px] sm:h-[210px] flex flex-col justify-between p-4 sm:p-5 overflow-hidden`}>
                <img src="/images/men.jpg" alt="Men" className="card-zoom absolute inset-0 w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative flex justify-between items-start"><span className="bg-white text-black text-[11px] font-bold px-3 py-1.5 rounded-full">MEN</span><span className={`w-[40px] h-[40px] rounded-full flex items-center justify-center transition-all duration-300 ${hoveredGender === "Men" ? "text-black scale-110 rotate-[-45deg]" : "bg-white text-black border border-black"}`} style={hoveredGender === "Men" ? { backgroundImage: GRADIENT } : {}}>→</span></div>
                <div className="relative"><h3 className="text-3xl sm:text-4xl font-black tracking-tighter leading-none text-white drop-shadow">MEN</h3><p className="text-sm mt-1 text-white/90">Pantsula • Bujwa<br/>Soweto • Kasi</p></div>
              </div>
            </a>
            <a href="/kids" onMouseEnter={() => setHoveredGender("Kids")} onMouseLeave={() => setHoveredGender(null)} className={`group flex-1 text-left rounded-[20px] overflow-hidden border-2 transition-all duration-300 ${hoveredGender === "Kids" ? "-translate-y-1 shadow-xl scale-[1.01]" : "border-[#E5E2DB]"}`} style={hoveredGender === "Kids" ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
              <div className={`relative h-[180px] sm:h-[210px] flex flex-col justify-between p-4 sm:p-5 overflow-hidden`}>
                <img src="/images/kids.jpg" alt="Kids" className="card-zoom absolute inset-0 w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative flex justify-between items-start"><span className="bg-white text-[11px] font-bold px-3 py-1.5 rounded-full">KIDS • NEW</span><span className={`w-[40px] h-[40px] rounded-full flex items-center justify-center transition-all duration-300 ${hoveredGender === "Kids" ? "text-black scale-110 rotate-[-45deg]" : "bg-white border border-black"}`} style={hoveredGender === "Kids" ? { backgroundImage: GRADIENT } : {}}>→</span></div>
                <div className="relative"><h3 className="text-3xl sm:text-4xl font-black tracking-tighter leading-none text-white drop-shadow">KIDS</h3><p className="text-sm mt-1 text-white/90">Mini Pantsula<br/>Mini Yanos</p></div>
              </div>
            </a>
          </div>

          <div className="mt-10">
            <div className="flex justify-between items-end"><div><p className="text-[11px] tracking-[0.25em] text-[#8A857C]">SHOP • 02</p><h3 className="text-3xl sm:text-4xl font-black tracking-tighter mt-1">Shop By Style.</h3></div><button onClick={() => setShowAllStyles(!showAllStyles)} className="shrink-0 border border-black px-4 py-2.5 rounded-full text-sm font-bold bg-white hover:bg-black hover:text-white transition">{showAllStyles ? "Show Less ↑" : `Show More (${allStyles.length}) ↓`}</button></div>
            <p className="text-[#5A5A55] text-sm mt-1">Tap your style to shop it.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              {visibleStyles.map((s) => (
                <a key={s.name} href={`/shop?style=${s.slug}`} onMouseEnter={() => setHoveredStyle(s.name)} onMouseLeave={() => setHoveredStyle(null)} className={`group text-left rounded-[20px] border-2 overflow-hidden h-[170px] sm:h-[190px] flex flex-col justify-end transition-all duration-300 relative ${hoveredStyle === s.name ? "-translate-y-1 shadow-xl scale-[1.02]" : "border-[#E5E2DB]"}`} style={hoveredStyle === s.name ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
                  <img src={s.img} alt={s.name} className="card-zoom absolute inset-0 w-full h-full object-cover" style={{ objectPosition: s.pos }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0" />
                  <div className="relative p-4"><h4 className="font-black text-[22px] leading-tight text-white drop-shadow">{s.name}</h4><p className="text-xs mt-1 leading-snug text-white/90">{hoveredStyle === s.name ? `${s.desc} • View →` : s.desc}</p></div>
                </a>
              ))}
            </div>
            {!showAllStyles && <button onClick={() => setShowAllStyles(true)} className="w-full mt-3 border border-dashed border-black rounded-[20px] py-4 font-bold text-sm bg-white hover:bg-black hover:text-white transition">+ Show {allStyles.length - 4} More Styles ↓</button>}
          </div>

          <div className="mt-10">
            <p className="text-[11px] tracking-[0.25em] text-[#8A857C]">SHOP • 03</p>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tighter mt-1">Shop By Kasi.</h3>
            <p className="text-[#5A5A55] text-sm mt-1">Tap your kasi to shop it.</p>
            <div className="flex gap-3 mt-5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-5 sm:overflow-visible snap-x snap-mandatory" style={{ scrollbarWidth: "none" }}>
              {kasiList.map((k) => (
                <a key={k.name} href="/shop" onMouseEnter={() => setHoveredKasi(k.name)} onMouseLeave={() => setHoveredKasi(null)} className={`group shrink-0 w-[150px] sm:w-auto snap-start text-left rounded-[20px] border-2 overflow-hidden h-[160px] sm:h-[180px] flex flex-col justify-between transition-all duration-300 relative ${hoveredKasi === k.name ? "-translate-y-1 shadow-xl scale-[1.02]" : "border-[#E5E2DB]"}`} style={hoveredKasi === k.name ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
                  <img src="/images/kasi-signs.jpg" alt={`${k.name} kasi signs`} className="card-zoom absolute inset-0 w-full h-full object-cover object-center" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
                  <div className="relative flex justify-between items-start p-4 pb-0"><span className="bg-white text-[10px] font-bold px-2.5 py-1 rounded-full">{k.short}</span><span className={`w-[36px] h-[36px] rounded-full flex items-center justify-center font-bold transition-all duration-300 ${hoveredKasi === k.name ? "text-black scale-110 rotate-[-45deg]" : "bg-white border border-black"}`} style={hoveredKasi === k.name ? { backgroundImage: GRADIENT } : {}}>→</span></div>
                  <div className="relative p-4 pt-0"><h4 className="font-black text-2xl leading-none text-white drop-shadow">{k.name}</h4><p className="text-xs mt-2 text-white/90 leading-snug">{k.desc}</p><p className="text-[11px] font-bold mt-2 text-white">{k.count} • Tap to shop</p></div>
                </a>
              ))}
            </div>
            <p className="sm:hidden text-center text-[11px] font-bold text-[#8A857C] mt-1">← SWIPE KASI →</p>
          </div>
          <div className="mt-10">
            <p className="text-[11px] tracking-[0.25em] text-[#8A857C]">SHOP • 04</p>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tighter mt-1">Deals & Drops.</h3>
            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <a href="/shop" onMouseEnter={() => setHoveredDeal("OnSale")} onMouseLeave={() => setHoveredDeal(null)} className={`group flex-1 text-left rounded-[20px] overflow-hidden border-2 transition-all duration-300 ${hoveredDeal === "OnSale" ? "-translate-y-1 shadow-xl scale-[1.01]" : "border-[#E5E2DB]"}`} style={hoveredDeal === "OnSale" ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
                <div className={`h-[170px] sm:h-[190px] flex flex-col justify-between p-5 transition-colors ${hoveredDeal === "OnSale" ? "bg-[#FECACA]" : "bg-[#FFF1F1]"}`}><div className="flex justify-between items-start"><span className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#B91C1C] text-white">UP TO 30% OFF</span><span className={`w-[44px] h-[44px] rounded-full flex items-center justify-center text-lg transition-all duration-300 ${hoveredDeal === "OnSale" ? "text-black scale-110 rotate-[-45deg]" : "bg-white border border-[#B91C1C] text-[#B91C1C]"}`} style={hoveredDeal === "OnSale" ? { backgroundImage: GRADIENT } : {}}>→</span></div><div><h4 className="text-3xl sm:text-4xl font-black tracking-tighter leading-none text-[#B91C1C]">ON-SALE</h4><p className="text-sm mt-1 text-[#5A5A55]">{hoveredDeal === "OnSale" ? "Tees from R249 • Hoodies from R599 • View →" : "Tees from R249 • Hoodies from R599"}</p></div></div>
              </a>
              <a href="/shop" onMouseEnter={() => setHoveredDeal("Exclusives")} onMouseLeave={() => setHoveredDeal(null)} className={`group flex-1 text-left rounded-[20px] overflow-hidden border-2 transition-all duration-300 ${hoveredDeal === "Exclusives" ? "-translate-y-1 shadow-xl scale-[1.01]" : "border-[#E5E2DB]"}`} style={hoveredDeal === "Exclusives" ? { borderColor: "#FF8C18", boxShadow: "0 0 0 3px #FFCC2A" } : {}}>
                <div className={`h-[170px] sm:h-[190px] flex flex-col justify-between p-5 transition-colors ${hoveredDeal === "Exclusives" ? "bg-[#D8CFC0]" : "bg-[#EDEAE3]"}`}><div className="flex justify-between items-start"><span className="bg-black text-white text-[11px] font-bold px-3 py-1.5 rounded-full">LIMITED • 1 OF 1</span><span className={`w-[44px] h-[44px] rounded-full flex items-center justify-center text-lg transition-all duration-300 ${hoveredDeal === "Exclusives" ? "text-black scale-110 rotate-[-45deg]" : "bg-white border border-black"}`} style={hoveredDeal === "Exclusives" ? { backgroundImage: GRADIENT } : {}}>→</span></div><div><h4 className="text-3xl sm:text-4xl font-black tracking-tighter leading-none">EXCLUSIVES</h4><p className="text-sm mt-1 text-[#5A5A55]">{hoveredDeal === "Exclusives" ? "One-of-one • Collabs • Early drops • View →" : "One-of-one • Collabs • Early drops"}</p></div></div>
              </a>
            </div>
          </div>
          <BookLookbook />
          <div className="h-[3px] w-full mt-8" style={{ backgroundImage: GRADIENT }} />
        </div>
      </div>

      <footer className="bg-[#FFF1E0] text-black px-4 sm:px-6 lg:px-12 pt-10 pb-6 border-t border-[#E5E2DB]">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between gap-6 pb-8 border-b border-[#E5E2DB]">
            <div><h2 className={`text-3xl font-black tracking-tighter ${gText}`} style={{ backgroundImage: GRADIENT }}>THE DIARY</h2><p className="text-[#5A5A55] text-sm mt-1 max-w-sm">Wear Your Story. The best local brands. One diary.</p><p className="text-[11px] tracking-[0.2em] text-[#8A857C] mt-3">JOHANNESBURG • SOWETO • TEMBISA • ALEX • PHELI • SOSHA</p></div>
            <div className="sm:text-right shrink-0"><p className={`font-black ${gText}`} style={{ backgroundImage: GRADIENT }}>Got a brand?</p><p className="text-[#5A5A55] text-sm">sell on the diary.</p><button onClick={() => setShowSignup(true)} className="mt-3 px-6 py-3.5 rounded-full font-bold text-sm min-h-[48px] text-black hover:scale-[1.03] transition" style={{ backgroundImage: GRADIENT }}>Signup Brand →</button></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8">
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>🚕 DELIVERY</h3><p className="text-[#8A857C] text-xs mt-1">Fast, tracked, no stress.</p><p className="text-sm mt-3 text-[#33332F] leading-relaxed">We deliver to your kasi.<br/>You track it with your code.</p><a href="/delivery" className="inline-block mt-4 px-5 py-3 rounded-full font-bold text-sm text-black" style={{ backgroundImage: GRADIENT }}>Delivery Info →</a></div>
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>↩️ RETURNS</h3><p className="text-[#8A857C] text-xs mt-1">Changed your mind?</p><p className="text-sm mt-3 text-[#33332F] leading-relaxed">7 days to return.<br/>Unworn + tags on.</p><a href="/delivery#returns" className="inline-block mt-4 px-5 py-3 rounded-full font-bold text-sm text-black" style={{ backgroundImage: GRADIENT }}>Returns Info →</a></div>
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>📦 TRACK PARCEL</h3><p className="text-[#8A857C] text-xs mt-1">Where is your parcel?</p><p className="text-sm mt-3 text-[#33332F] leading-relaxed">Ordered → At Rank →<br/>On Taxi → Delivered</p><a href="/track" className="inline-block mt-4 px-5 py-3 rounded-full font-bold text-sm text-black" style={{ backgroundImage: GRADIENT }}>Track Parcel →</a></div>
            <div><h3 className={`font-black text-sm tracking-[0.15em] ${gText}`} style={{ backgroundImage: GRADIENT }}>📱 SOCIALS</h3><div className="flex flex-wrap gap-2 mt-3"><a href="https://instagram.com" target="_blank" className="bg-white hover:bg-black hover:text-white transition px-4 py-2.5 rounded-full text-sm font-bold">Instagram</a><a href="https://tiktok.com" target="_blank" className="bg-white hover:bg-black hover:text-white transition px-4 py-2.5 rounded-full text-sm font-bold">TikTok</a><a href="https://wa.me/27600000000" target="_blank" className="bg-white hover:bg-black hover:text-white transition px-4 py-2.5 rounded-full text-sm font-bold">WhatsApp</a></div><h3 className={`font-black text-sm tracking-[0.15em] mt-6 ${gText}`} style={{ backgroundImage: GRADIENT }}>HELP</h3><div className="mt-2 space-y-1 text-sm text-[#5A5A55]"><a href="/about" className="block hover:text-black">About</a><a href="/brands" className="block hover:text-black">Brands</a><a href="/shop" className="block hover:text-black">Shop</a><button onClick={() => setShowSignup(true)} className="block hover:text-black">Sell With Us</button><a href="/brand-dashboard" className="block hover:text-black font-bold">Brand Login →</a></div></div>
          </div>
          <div className="border-t border-[#E5E2DB] pt-4 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[#8A857C]"><p>© 2026 <span className={`font-black ${gText}`} style={{ backgroundImage: GRADIENT }}>THE DIARY</span> — Johannesburg. Wear Your Story.</p><p>Pickup • Delivery via Taxi • No fuel, just batching.</p></div>
        </div>
      </footer>

      {showSignup && (<div className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setShowSignup(false)}><div className="bg-white text-black w-full max-w-[520px] rounded-t-[24px] sm:rounded-[24px] p-5 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}><div className="flex justify-between items-start"><div><h3 className="text-2xl font-black tracking-tighter">Signup Brand.</h3><p className="text-sm text-[#5A5A55] mt-1">We sell for you. You drop at rank.</p></div><button onClick={() => setShowSignup(false)} className="w-[40px] h-[40px] rounded-full bg-black text-white shrink-0">✕</button></div><div className="mt-5 space-y-3"><input value={brandForm.brand_name} onChange={(e) => setBrandForm({ ...brandForm, brand_name: e.target.value })} placeholder="Brand name * e.g. Soweto Street Co." className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><input value={brandForm.owner_name} onChange={(e) => setBrandForm({ ...brandForm, owner_name: e.target.value })} placeholder="Your name *" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><input value={brandForm.whatsapp} onChange={(e) => setBrandForm({ ...brandForm, whatsapp: e.target.value })} placeholder="WhatsApp number * e.g. 076 123 4567" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><input value={brandForm.instagram} onChange={(e) => setBrandForm({ ...brandForm, instagram: e.target.value })} placeholder="Instagram @handle" className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black" /><select value={brandForm.kasi} onChange={(e) => setBrandForm({ ...brandForm, kasi: e.target.value })} className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 bg-white">{BRAND_KASIS.map((k) => <option key={k}>{k}</option>)}</select><div><p className="font-bold text-sm">What do you sell? * <span className="font-normal text-[#8A857C]">Tap all that apply</span></p><p className="text-xs text-[#8A857C] mt-1">{brandForm.category.length > 0 ? `Selected: ${brandForm.category.join(", ")}` : "Pick at least 1"}</p><div className="flex flex-wrap gap-2 mt-2">{CATEGORIES.map((cat) => { const selected = brandForm.category.includes(cat); return (<button key={cat} type="button" onClick={() => toggleCategory(cat)} className={`px-4 py-2.5 rounded-full text-sm font-bold border transition ${selected ? "bg-black text-white border-black" : "bg-white text-black border-[#E5E2DB]"}`}>{selected ? "✓ " : "+ "}{cat}</button>); })}</div></div><textarea value={brandForm.about} onChange={(e) => setBrandForm({ ...brandForm, about: e.target.value })} placeholder="Tell us about your brand in 2 lines..." rows={3} className="w-full border border-[#E5E2DB] rounded-[14px] px-4 py-3.5 outline-none focus:border-black resize-none" /><button onClick={handleBrandSubmit} disabled={submittingBrand} className="w-full bg-black text-white py-4 rounded-full font-bold min-h-[56px] disabled:opacity-50">{submittingBrand ? "Submitting..." : `Submit Brand → ${brandForm.category.length > 0 ? `(${brandForm.category.length} categories)` : ""}`}</button></div></div></div>)}

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E2DB] flex justify-around py-2 pb-[env(safe-area-inset-bottom)]">
        <a href="/" className="flex flex-col items-center px-4 py-1 min-w-[64px]"><span className="text-lg">🏠</span><span className="text-[11px] font-bold">Home</span></a>
        <a href="/shop" className="flex flex-col items-center px-6 py-2 min-w-[64px] bg-black text-white rounded-full -mt-4 shadow-lg"><span className="text-lg">🛍️</span><span className="text-[11px] font-bold">Shop</span></a>
        <a href="/brands" className="flex flex-col items-center px-4 py-1 min-w-[64px]"><span className="text-lg">👕</span><span className="text-[11px] font-bold">Brands</span></a>
        <a href="/shop?openCart=1" className="flex flex-col items-center px-4 py-1 min-w-[64px]"><span className="text-lg">🛒</span><span className="text-[11px] font-bold">Cart</span></a>
      </nav>
      <div className="md:hidden h-[70px] bg-[#FFF1E0]"></div>

      <BackToTop />
    </main>
  );
}