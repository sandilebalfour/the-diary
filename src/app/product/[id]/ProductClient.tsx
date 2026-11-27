"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProductClient({ product, related, sameKasi }: { product: any; related: any[]; sameKasi: any[] }) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("diary-cart");
    if (saved) {
      try {
        const c = JSON.parse(saved);
        setCartCount(c.reduce((s: number, i: any) => s + i.qty, 0));
      } catch {}
    }
  }, []);

  const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
  // For caps / shoes / accessories, show different sizes
  const isCap = product.name.toLowerCase().includes("cap") || product.name.toLowerCase().includes("hat") || product.name.toLowerCase().includes("bucket");
  const isShoe = product.name.toLowerCase().includes("shoe") || product.name.toLowerCase().includes("sneaker") || product.name.toLowerCase().includes("converse");
  const displaySizes = isCap ? ["One Size"] : isShoe ? ["6", "7", "8", "9", "10", "11"] : SIZES;

  const price = Math.round(product.price_cents / 100);
  const oldPrice = Math.round(price * 1.3);
  const brand = product.brands;

  const addToCart = () => {
    if (!selectedSize) {
      alert("Pick a size first - e.g. M");
      return;
    }
    if (product.stock <= 0) {
      alert("Out of stock");
      return;
    }
    const saved = localStorage.getItem("diary-cart");
    let cart: any[] = [];
    try { cart = saved ? JSON.parse(saved) : []; } catch {}
    // Key includes size - so M and L are separate cart items
    const key = `${product.name}__${selectedSize}`;
    const found = cart.find((i: any) => i.name === product.name && i.size === selectedSize);
    if (found) {
      cart = cart.map((i: any) => (i.name === product.name && i.size === selectedSize ? { ...i, qty: i.qty + qty } : i));
    } else {
      cart.push({
        name: product.name,
        brand: brand?.name || "Unknown",
        price: price,
        kasi: brand?.location || "JHB",
        image_url: product.image_url,
        gender: product.is_exclusive ? "Exclusives" : "Men",
        onSale: false,
        stock: product.stock,
        size: selectedSize,
        cartKey: key,
        qty: qty,
      });
    }
    localStorage.setItem("diary-cart", JSON.stringify(cart));
    setAdded(true);
    setCartCount(cart.reduce((s: number, i: any) => s + i.qty, 0));
    setTimeout(() => setAdded(false), 2000);
  };

  const buyNow = () => {
    if (!selectedSize) { alert("Pick a size first"); return; }
    addToCart();
    // Go to home and open cart - cart is stored in localStorage, HomeClient will load it
    router.push("/?openCart=1");
  };

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F6F5F2] border-b border-[#E5E2DB]">
        <div className="flex justify-between items-center px-4 py-3 max-w-[1100px] mx-auto">
          <button onClick={() => router.back()} className="font-bold text-sm">← Back</button>
          <a href="/" className="text-xl font-black tracking-tighter">THE DIARY</a>
          <a href="/" className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold">Cart ({cartCount})</a>
        </div>
      </header>

      <div className="max-w-[1100px] mx-auto px-4 py-5">
        {/* Breadcrumb */}
        <p className="text-xs text-[#8A857C]">
          <a href="/" className="underline">Home</a> / <a href="/" className="underline">{brand?.location}</a> / <span className="font-bold text-black">{brand?.name}</span> / {product.name}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* LEFT - IMAGE */}
          <div>
            <div className="bg-[#EDEAE3] rounded-[24px] overflow-hidden aspect-square flex items-center justify-center relative">
              {product.image_url ? (
                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-center font-black text-2xl px-8 leading-tight">{product.name}</span>
              )}
              {product.is_exclusive && <span className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-3 py-1.5 rounded-full">EXCLUSIVE • LIMITED</span>}
              <span className="absolute top-3 right-3 bg-white text-xs font-bold px-3 py-1.5 rounded-full">{brand?.location}</span>
              {product.stock <= 0 && <span className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-black text-2xl">SOLD OUT</span>}
            </div>
            {/* Delivery info under image */}
            <div className="bg-white rounded-[20px] p-4 border border-[#E5E2DB] mt-3 text-sm">
              <p className="font-black">🚕 How delivery works</p>
              <p className="text-[#5A5A55] text-xs mt-1 leading-relaxed">Rank Pickup R60 • Same Kasi R80 • Kasi to Kasi R100 • Door-to-Door R130<br/>Brand drops at rank Thu/Fri. Taxi delivers. You track with code.</p>
            </div>
          </div>

          {/* RIGHT - DETAILS */}
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-white border border-[#E5E2DB] text-xs font-bold px-3 py-1.5 rounded-full">{brand?.name}</span>
              <span className="bg-white border border-[#E5E2DB] text-xs font-bold px-3 py-1.5 rounded-full">📍 {brand?.location}</span>
              {brand?.category && Array.isArray(brand.category) && brand.category.map((c: string) => (
                <span key={c} className="bg-[#EDEAE3] text-xs font-bold px-3 py-1.5 rounded-full">{c}</span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tighter leading-[0.95] mt-3">{product.name}</h1>
            <p className="text-sm text-[#5A5A55] mt-2">{product.description || `From ${brand?.name} • ${brand?.location}. Wear Your Story.`}</p>

            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-3xl font-black">R{price}</span>
              <span className="text-[#8A857C] line-through">R{oldPrice}</span>
              <span className="bg-[#FFF1F1] text-[#B91C1C] text-xs font-bold px-2.5 py-1 rounded-full">SAVE R{oldPrice - price}</span>
            </div>

            <p className={`text-sm font-bold mt-2 ${product.stock > 0 ? "text-green-700" : "text-[#B91C1C]"}`}>
              {product.stock > 0 ? `✅ In Stock: ${product.stock} left` : "❌ Out of Stock"}
              {product.stock > 0 && product.stock <= 3 && " • Low stock - hurry!"}
            </p>

            {/* SIZE SELECT */}
            <div className="mt-5">
              <div className="flex justify-between items-center">
                <p className="font-black text-sm">Select Size *</p>
                {selectedSize && <span className="text-xs font-bold bg-black text-white px-3 py-1 rounded-full">Selected: {selectedSize}</span>}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {displaySizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[56px] h-[48px] px-4 rounded-full font-bold text-sm border-2 transition ${
                      selectedSize === size ? "bg-black text-white border-black scale-105" : "bg-white border-[#E5E2DB] hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && <p className="text-xs text-[#B91C1C] font-bold mt-2">⚠️ Pick a size to add to cart</p>}
            </div>

            {/* QTY */}
            <div className="mt-5">
              <p className="font-black text-sm">Quantity</p>
              <div className="flex items-center gap-3 mt-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-[44px] h-[44px] rounded-full bg-white border border-black font-bold text-lg">-</button>
                <span className="font-black text-lg w-[30px] text-center">{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock || 10, qty + 1))} className="w-[44px] h-[44px] rounded-full bg-white border border-black font-bold text-lg">+</button>
                <span className="text-sm text-[#8A857C]">Total: <b className="text-black">R{price * qty}</b></span>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="mt-6 space-y-2">
              <button onClick={addToCart} disabled={product.stock <= 0} className="w-full bg-black text-white py-4 rounded-full font-bold disabled:opacity-50">
                {added ? "✅ Added to Cart!" : product.stock <= 0 ? "Sold Out" : `Add to Cart • R${price * qty} ${selectedSize ? `• Size ${selectedSize}` : ""}`}
              </button>
              <button onClick={buyNow} disabled={product.stock <= 0} className="w-full bg-white border border-black py-4 rounded-full font-bold disabled:opacity-50">
                Buy Now →
              </button>
              <a href={`https://wa.me/27600000000?text=Hi The Diary, I want ${product.name} Size ${selectedSize || "?"} - R${price}`} target="_blank" className="block text-center text-sm font-bold underline">Ask on WhatsApp →</a>
            </div>

            {/* BRAND STORY CARD */}
            <div className="bg-white rounded-[20px] p-4 border border-[#E5E2DB] mt-6">
              <p className="text-xs tracking-[0.2em] text-[#8A857C] font-bold">ABOUT THE BRAND</p>
              <div className="flex justify-between items-start mt-2">
                <div>
                  <p className="font-black text-lg">{brand?.name}</p>
                  <p className="text-sm text-[#5A5A55]">📍 {brand?.location} • {brand?.instagram ? `IG: ${brand.instagram}` : "Kasi brand"}</p>
                </div>
                <a href={`/?brand=${encodeURIComponent(brand?.name || "")}`} className="shrink-0 bg-black text-white px-4 py-2.5 rounded-full text-xs font-bold">Shop Brand →</a>
              </div>
              <p className="text-sm text-[#5A5A55] mt-2">Support local. Every order goes through rank delivery - no fuel, just batching. Brand drops Thu/Fri, taxi delivers.</p>
            </div>
          </div>
        </div>

        {/* RELATED - SAME BRAND */}
        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-black tracking-tighter">More from {brand?.name}</h2>
            <p className="text-sm text-[#5A5A55]">Same brand, same kasi heat.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {related.map((p: any) => (
                <a key={p.id} href={`/product/${p.id}`} className="group bg-white border border-[#E5E2DB] rounded-[18px] overflow-hidden hover:border-black hover:-translate-y-1 transition-all">
                  <div className="bg-[#EDEAE3] aspect-square flex items-center justify-center overflow-hidden">
                    {p.image_url ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" /> : <span className="font-black text-sm px-3 text-center">{p.name}</span>}
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] uppercase text-[#8A857C]">{p.brands?.name}</p>
                    <p className="font-bold text-sm leading-tight mt-1">{p.name}</p>
                    <p className="font-black mt-1">R{Math.round(p.price_cents / 100)}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* SAME KASI */}
        {sameKasi.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-black tracking-tighter">More from {brand?.location} 🔥</h2>
            <p className="text-sm text-[#5A5A55]">Other brands from your kasi.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {sameKasi.map((p: any) => (
                <a key={p.id} href={`/product/${p.id}`} className="group bg-white border border-[#E5E2DB] rounded-[18px] overflow-hidden hover:border-black hover:-translate-y-1 transition-all">
                  <div className="bg-[#EDEAE3] aspect-square flex items-center justify-center overflow-hidden">
                    {p.image_url ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" /> : <span className="font-black text-sm px-3 text-center">{p.name}</span>}
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] uppercase text-[#8A857C]">{p.brands?.name} • {p.brands?.location}</p>
                    <p className="font-bold text-sm leading-tight mt-1">{p.name}</p>
                    <p className="font-black mt-1">R{Math.round(p.price_cents / 100)}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}