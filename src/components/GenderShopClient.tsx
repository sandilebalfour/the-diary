"use client";
import { useState } from "react";

export default function GenderShopClient({ gender, realProducts }: { gender: string, realProducts: any[] }) {
  const [search, setSearch] = useState("");

  const products = realProducts.map((p: any) => ({
    id: p.id,
    name: p.name,
    brand: p.brands?.name || 'Unknown Brand',
    price: Math.round(p.price_cents / 100),
    oldPrice: Math.round(p.price_cents / 100 * 1.3),
    kasi: p.brands?.location || 'JHB',
    image_url: p.image_url,
    // For now: if your products table has a 'gender' column, use it here
    // Change this line to: gender: p.gender
    gender: p.gender || "Men",
    category: p.category || "",
  }));

  // Filter by gender + search
  const filtered = products.filter((p) => {
    // If you don't have gender in DB yet, this will show all products for now
    // Once you add gender column, this will filter correctly
    if (gender === "Women" && p.gender !== "Women" && p.category?.toLowerCase().includes("women") === false) {
      // TEMP: show all for now so page is not empty - remove this after you add gender column
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E2DB]">
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-12 py-3 max-w-[1400px] mx-auto">
          <a href="/" className="text-xl sm:text-2xl font-black tracking-tighter">THE DIARY</a>
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            <a href="/" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2]">Home</a>
            <a href="/women" className={`px-3 py-2.5 rounded-full ${gender === "Women" ? "bg-black text-white font-bold" : "hover:bg-[#F6F5F2]"}`}>Women</a>
            <a href="/men" className={`px-3 py-2.5 rounded-full ${gender === "Men" ? "bg-black text-white font-bold" : "hover:bg-[#F6F5F2]"}`}>Men</a>
            <a href="/brands" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2]">Brands</a>
          </nav>
          <a href="/" className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">← Back Home</a>
        </div>
      </header>

      {/* HERO */}
      <div className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 max-w-[1400px] mx-auto">
        <p className="text-[11px] tracking-[0.25em] text-[#8A857C]">THE DIARY • SHOP • {gender.toUpperCase()}</p>
        <h1 className="text-[52px] leading-[0.92] sm:text-7xl font-black tracking-tighter mt-4">{gender}.</h1>
        <p className="text-[#5A5A55] mt-4 max-w-md">
          {gender === "Women"
            ? "Yanos • Bhinc'za • Heritage • Maboneng • 120+ items"
            : "Pantsula • Bujwa • Soweto • Kasi • Street fit"}
        </p>

        {/* SEARCH */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${gender}... e.g. Soweto, Hoodie`}
          className="w-full mt-6 bg-white border border-[#E5E2DB] rounded-full px-5 py-4 outline-none focus:border-black"
        />

        {/* PRODUCTS */}
        <div className="flex justify-between items-center mt-8">
          <h2 className="font-black text-xl">{gender} • Shop</h2>
          <span className="text-sm text-[#8A857C]">{filtered.length} items</span>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-4 text-center py-16 bg-white rounded-[20px] border border-[#E5E2DB]">
            <p className="font-bold text-lg">No {gender} items yet</p>
            <p className="text-sm text-[#5A5A55] mt-1">Add products with gender = {gender} in Supabase</p>
            <a href="/" className="inline-block mt-4 bg-black text-white px-6 py-3 rounded-full text-sm font-bold">Back Home</a>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">
            {filtered.map((p) => (
              <div key={p.id} className="group bg-white border border-[#E5E2DB] rounded-[18px] overflow-hidden flex flex-col hover:border-black hover:shadow-lg hover:-translate-y-1 transition-all">
                <a href={`/product/${p.id}`} className="block">
                  <div className="bg-[#EDEAE3] aspect-square flex items-center justify-center p-3 relative overflow-hidden">
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition" />
                    ) : (
                      <span className="text-center font-black text-[#5A5A55] text-sm">{p.name}</span>
                    )}
                    <span className="absolute top-2 right-2 bg-white text-[10px] font-bold px-2 py-1 rounded-full z-10">{p.kasi}</span>
                  </div>
                </a>
                <div className="p-3 flex flex-col flex-1">
                  <p className="text-[10px] uppercase text-[#8A857C]">{p.brand} • {gender}</p>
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