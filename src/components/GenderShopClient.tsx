"use client";

import { useState, useMemo } from "react";
import { useCart } from "@/components/CartProvider";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

export default function GenderShopClient({ gender, realProducts }: { gender: string; realProducts: any[] }) {
  const { addToCart } = useCart();
  const [search, setSearch] = useState("");
  const [selectedKasi, setSelectedKasi] = useState("All");
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return (realProducts || []).filter((p: any) => {
      const matchesGender = !p.gender || p.gender.toLowerCase() === gender.toLowerCase() || p.category?.toLowerCase().includes(gender.toLowerCase());
      const matchesSearch = !search || p.name?.toLowerCase().includes(search.toLowerCase()) || p.brands?.name?.toLowerCase().includes(search.toLowerCase());
      const matchesKasi = selectedKasi === "All" || p.brands?.location === selectedKasi || p.kasi === selectedKasi;
      return matchesGender && matchesSearch && matchesKasi;
    });
  }, [realProducts, gender, search, selectedKasi]);

  const logoStyle = {
    backgroundImage: GRADIENT,
    WebkitBackgroundClip: "text" as const,
    backgroundClip: "text" as const,
    color: "transparent",
    WebkitTextFillColor: "transparent" as const,
  };

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-black pt-[68px]">
      {/* NO HEADER - layout.tsx already has Navbar */}

      <div className="px-4 sm:px-6 lg:px-12 py-8 max-w-[1400px] mx-auto">
        <p className="text-[11px] tracking-[0.25em] text-[#8A857C]">SHOP • {gender.toUpperCase()}</p>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[0.95] mt-2" style={logoStyle}>
          {gender}
        </h1>
        <p className="text-[#5A5A55] mt-2">Wear Your Story - {gender} drops from Soweto, Tembisa, Alex, Pheli, Sosha.</p>

        <div className="flex gap-2 mt-6 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {["All", "Soweto", "Tembisa", "Alex", "Pheli", "Sosha", "Maboneng"].map((k) => (
            <button key={k} onClick={() => setSelectedKasi(k)} className={`shrink-0 px-4 py-2.5 rounded-full text-sm font-bold border ${selectedKasi === k ? "bg-black text-white border-black" : "bg-white text-black border-[#E5E2DB]"}`}>{k}</button>
          ))}
        </div>

        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${gender}...`} className="w-full mt-4 bg-white border border-[#E5E2DB] rounded-full px-5 py-3.5 outline-none focus:border-black text-black placeholder:text-[#8A857C]" />

        {filtered.length === 0 ? (
          <p className="text-center text-[#5A5A55] mt-12">No {gender} products yet.<br />Check Shop All →</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
            {filtered.map((p: any) => {
              const discount = p.specials?.[0]?.discount_percent || 0;
              const price = discount ? Math.round(p.price * (1 - discount / 100)) : p.price;
              const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
              const size = selectedSize[p.id] || "";
              return (
                <div key={p.id} className="bg-white border-2 border-[#E5E2DB] hover:border-[#FF8C18] hover:-translate-y-1 hover:shadow-xl transition-all rounded-[20px] overflow-hidden flex flex-col">
                  <a href={`/product/${p.id}`} className="block">
                    {p.image_url ? <img src={p.image_url} alt={p.name} className="w-full h-[200px] sm:h-[240px] object-cover" /> : <div className="w-full h-[200px] sm:h-[240px] bg-[#EDEAE3] flex items-center justify-center text-4xl">👕</div>}
                    {discount > 0 && <span className="absolute -mt-[190px] ml-2 bg-[#B91C1C] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">-{discount}%</span>}
                  </a>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-[11px] font-bold text-[#8A857C]">{p.brands?.name || "THE DIARY"} • {p.brands?.location || p.kasi || "Joburg"}</p>
                    <a href={`/product/${p.id}`}><h3 className="font-black leading-tight mt-1">{p.name}</h3></a>
                    <p className="text-sm mt-1"><b>R{price}</b> {discount > 0 && <s className="text-[#8A857C] text-xs">R{p.price}</s>}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {sizes.map((s) => (
                        <button key={s} onClick={() => setSelectedSize((prev) => ({ ...prev, [p.id]: s }))} className={`w-[36px] h-[36px] rounded-full text-xs font-bold border ${size === s ? "bg-black text-white border-black" : "bg-white text-black border-[#E5E2DB]"}`}>{s}</button>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        if (!size) { alert("Pick a size first"); return; }
                        addToCart({ ...p, price, size, qty: 1, brand: p.brands?.name || "THE DIARY" });
                      }}
                      className="w-full mt-3 bg-black text-white py-3 rounded-full font-bold text-sm min-h-[44px]"
                    >
                      {size ? `Add • Size ${size} →` : "Pick Size"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}