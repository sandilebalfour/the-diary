"use client";
import { useState, useMemo } from "react";

export default function ShopClient({ realProducts }: { realProducts: any[] }) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [brand, setBrand] = useState("All");
  const [kasi, setKasi] = useState("All");
  const [onlySale, setOnlySale] = useState(false);

  const products = realProducts.map((p: any) => ({
    id: p.id,
    name: p.name,
    brand: p.brands?.name || 'Unknown Brand',
    price: Math.round(p.price_cents / 100),
    oldPrice: p.specials?.[0]
      ? Math.round(p.price_cents / 100 / (1 - p.specials[0].discount_percent / 100))
      : Math.round(p.price_cents / 100 * 1.3),
    gender: p.gender || "Men",
    kasi: p.brands?.location || 'JHB',
    onSale: p.specials?.length > 0,
    image_url: p.image_url,
  }));

  const brands = ["All", ...Array.from(new Set(products.map(p => p.brand)))];
  const kasis = ["All", ...Array.from(new Set(products.map(p => p.kasi)))];

  const filtered = useMemo(() => products.filter((p) => {
    if (gender !== "All" && p.gender !== gender) return false;
    if (brand !== "All" && p.brand !== brand) return false;
    if (kasi !== "All" && p.kasi !== kasi) return false;
    if (onlySale && !p.onSale) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q) && !p.kasi.toLowerCase().includes(q)) return false;
    }
    return true;
  }), [products, gender, brand, kasi, onlySale, search]);

  const clearAll = () => { setGender("All"); setBrand("All"); setKasi("All"); setOnlySale(false); setSearch(""); };

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A]">
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E2DB]">
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-12 py-3 max-w-[1400px] mx-auto">
          <a href="/" className="text-xl sm:text-2xl font-black tracking-tighter">THE DIARY</a>
          <nav className="hidden lg:flex gap-1 text-sm font-medium">
            <a href="/" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2]">Home</a>
            <a href="/women" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2]">Women</a>
            <a href="/men" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2]">Men</a>
            <a href="/shop" className="px-3 py-2.5 rounded-full bg-black text-white font-bold">Shop All</a>
            <a href="/brands" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2]">Brands</a>
          </nav>
          <a href="/" className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">← Back Home</a>
        </div>
      </header>

      <div className="px-4 sm:px-6 lg:px-12 py-8 max-w-[1400px] mx-auto">
        <p className="text-[11px] tracking-[0.25em] text-[#8A857C]">THE DIARY • SHOP ALL</p>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter mt-2">Shop All.</h1>
        <p className="text-[#5A5A55] mt-2">Every brand. Every kasi. One place.</p>

        {/* SEARCH */}
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Soweto, Hoodie, Pantsula..." className="w-full mt-6 bg-white border border-[#E5E2DB] rounded-full px-5 py-4 outline-none focus:border-black" />

        {/* FILTER BUTTONS */}
        <div className="mt-6 space-y-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.15em] text-[#8A857C] mb-2">GENDER</p>
            <div className="flex gap-2 flex-wrap">
              {["All", "Women", "Men", "Kids"].map((g) => (
                <button key={g} onClick={() => setGender(g)} className={`px-5 py-2.5 rounded-full text-sm font-bold border min-h-[44px] ${gender === g ? "bg-black text-white border-black" : "bg-white border-[#E5E2DB]"}`}>{g}</button>
              ))}
              <button onClick={() => setOnlySale(!onlySale)} className={`px-5 py-2.5 rounded-full text-sm font-bold border min-h-[44px] ${onlySale ? "bg-[#B91C1C] text-white border-[#B91C1C]" : "bg-white border-[#E5E2DB] text-[#B91C1C]"}`}>On-Sale Only</button>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.15em] text-[#8A857C] mb-2">BRAND</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {brands.map((b) => (
                <button key={b} onClick={() => setBrand(b)} className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold border min-h-[44px] ${brand === b ? "bg-black text-white border-black" : "bg-white border-[#E5E2DB]"}`}>{b}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.15em] text-[#8A857C] mb-2">KASI</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {kasis.map((k) => (
                <button key={k} onClick={() => setKasi(k)} className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold border min-h-[44px] ${kasi === k ? "bg-black text-white border-black" : "bg-white border-[#E5E2DB]"}`}>{k}</button>
              ))}
            </div>
          </div>
          {(gender !== "All" || brand !== "All" || kasi !== "All" || onlySale || search) && (
            <button onClick={clearAll} className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold">Clear All Filters ✕</button>
          )}
        </div>

        {/* RESULTS */}
        <div className="flex justify-between items-center mt-8">
          <h2 className="font-black text-xl">{filtered.length} items</h2>
          <span className="text-sm text-[#8A857C]">{gender !== "All" ? gender : "All"} {brand !== "All" ? `• ${brand}` : ""} {kasi !== "All" ? `• ${kasi}` : ""}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-4 text-center py-16 bg-white rounded-[20px] border border-[#E5E2DB]">
            <p className="font-bold text-lg">No items for this filter</p>
            <button onClick={clearAll} className="mt-4 bg-black text-white px-6 py-3 rounded-full text-sm font-bold">Show All</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">
            {filtered.map((p) => (
              <div key={p.id} className="group bg-white border border-[#E5E2DB] rounded-[18px] overflow-hidden flex flex-col hover:border-black hover:shadow-lg hover:-translate-y-1 transition-all">
                <a href={`/product/${p.id}`} className="block">
                  <div className="bg-[#EDEAE3] aspect-square relative overflow-hidden">
                    {p.image_url ? <img src={p.image_url} alt={p.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition" /> : <span className="absolute inset-0 flex items-center justify-center font-black text-[#5A5A55] text-sm text-center px-4">{p.name}</span>}
                    {p.onSale && <span className="absolute top-2 left-2 bg-[#B91C1C] text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">ON-SALE</span>}
                    <span className="absolute top-2 right-2 bg-white text-[10px] font-bold px-2 py-1 rounded-full z-10">{p.kasi}</span>
                  </div>
                </a>
                <div className="p-3 flex flex-col flex-1">
                  <p className="text-[10px] uppercase text-[#8A857C]">{p.brand} • {p.gender} • {p.kasi}</p>
                  <a href={`/product/${p.id}`}><h4 className="font-bold text-sm mt-1 flex-1 hover:underline">{p.name}</h4></a>
                  <div className="flex items-center gap-2 mt-2"><span className="font-black">R{p.price}</span><span className="text-xs text-[#8A857C] line-through">R{p.oldPrice}</span></div>
                  <a href={`/product/${p.id}`} className="mt-2 bg-black text-white py-3 rounded-full font-bold text-xs text-center min-h-[44px] flex items-center justify-center">View →</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}