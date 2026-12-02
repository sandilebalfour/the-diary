"use client";
import { useState, useRef, useEffect } from "react";
import { useCart } from "./CartProvider";
import { useAuth } from "./AuthProvider";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

export default function Navbar() {
  const { cartCount, setCartOpen } = useCart();
  const { user, signOut } = useAuth();
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const lastScroll = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setShowNav(true);
      else if (y > lastScroll.current) { setShowNav(false); setMobileMenuOpen(false); }
      else setShowNav(true);
      lastScroll.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 50); }, [searchOpen]);

  const logoStyle = {
    backgroundImage: GRADIENT,
    WebkitBackgroundClip: "text" as const,
    backgroundClip: "text" as const,
    color: "transparent",
    WebkitTextFillColor: "transparent" as const,
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 bg-white text-black border-b border-[#E5E2DB] transition-transform duration-300 ${showNav ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="flex justify-between items-center px-4 sm:px-6 lg:px-12 py-3 max-w-[1400px] mx-auto gap-2 bg-white">
        <a href="/" className="text-xl sm:text-2xl font-black tracking-tighter shrink-0" style={logoStyle}>THE DIARY</a>
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-black">
          <a href="/" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] font-bold text-black">Home</a>
          <a href="/women" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] text-black">Women</a>
          <a href="/men" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] text-black">Men</a>
          <a href="/shop" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] text-black">Shop</a>
          <a href="/brands" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] text-black">Brands</a>
          <a href="/shop" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] text-[#B91C1C] font-bold">On-Sale</a>
          <a href="/shop" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] font-bold text-black">Exclusives</a>
          <a href="/about" className="px-3 py-2.5 rounded-full hover:bg-[#F6F5F2] text-black">About</a>
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => { if (searchOpen) { setSearch(""); setSearchOpen(false); } else { setSearchOpen(true); setMobileMenuOpen(false); } }} className={`w-[44px] h-[44px] rounded-full flex items-center justify-center text-[18px] border active:scale-95 transition ${searchOpen ? "bg-black text-white border-black" : "bg-white text-black border-black hover:bg-black hover:text-white"}`}>{searchOpen ? "✕" : "⌕"}</button>
          {user ? (
            <>
              <span className="hidden md:block text-sm font-bold max-w-[120px] truncate">{user.user_metadata?.full_name || user.email?.split("@")[0]}</span>
              <button onClick={signOut} className="hidden sm:block bg-white border border-black text-black px-4 py-2.5 rounded-full text-sm font-bold min-h-[44px]">Logout</button>
            </>
          ) : (
            <a href="/login" className="hidden sm:flex bg-white border border-black text-black px-4 py-2.5 rounded-full text-sm font-bold min-h-[44px] items-center">Login</a>
          )}
          <button onClick={() => setCartOpen(true)} className="hidden sm:block bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold min-h-[44px]">Cart ({cartCount})</button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden bg-white text-black border border-black w-[44px] h-[44px] rounded-full font-bold">☰</button>
        </div>
      </div>
      <div className="h-[3px] w-full block" style={{ background: GRADIENT, backgroundImage: GRADIENT }} />
      {searchOpen && (
        <div className="border-t border-[#E5E2DB] bg-white px-4 py-3">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2">
            <span className="text-lg text-black">⌕</span>
            <input ref={searchInputRef} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Soweto, Tembisa, Pantsula..." className="flex-1 py-2.5 outline-none bg-transparent min-w-0 text-black placeholder:text-[#8A857C]" />
            {search && <button onClick={() => setSearch("")} className="bg-black text-white w-[32px] h-[32px] rounded-full text-sm">✕</button>}
            <a href="/shop" className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">Search</a>
          </div>
        </div>
      )}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-white px-4 py-4 max-h-[70vh] overflow-y-auto text-black">
          <a href="/" className="block py-3 font-bold border-b">Home</a>
          <a href="/women" className="block py-3 font-bold border-b">Women</a>
          <a href="/men" className="block py-3 font-bold border-b">Men</a>
          <a href="/kids" className="block py-3 font-bold border-b">Kids</a>
          <a href="/shop" className="block py-3 font-bold border-b">Shop All</a>
          <a href="/brands" className="block py-3 font-bold border-b">Brands</a>
          <a href="/shop" className="block py-3 font-bold text-[#B91C1C] border-b">On-Sale</a>
          <a href="/shop" className="block py-3 font-bold border-b">Exclusives</a>
          <a href="/about" className="block py-3 font-bold border-b">About</a>
          <button onClick={() => { setMobileMenuOpen(false); setCartOpen(true); }} className="block w-full text-left py-3 font-bold">Cart ({cartCount}) →</button>
          {user ? <button onClick={signOut} className="block w-full text-left py-3 font-bold">Logout ({user.email})</button> : <><a href="/login" className="block py-3 font-bold">Login →</a><a href="/signup" className="block py-3 font-bold">Create Account →</a></>}
        </div>
      )}
    </header>
  );
}