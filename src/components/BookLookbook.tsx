"use client";
import { useState, useRef } from "react";

const PAGES = [
  { tag: "AMAPANTSULA", title: "Pantsula Friday", brand: "Pantsula King • Soweto", look: "Checked shirt + Converse + Bucket", color: "bg-[#EDEAE3]", emoji: "🕺", story: "Born on the corners of Soweto. Pantsula is not just dance, it's attitude. Sharp lines, clean Converse, bucket hat tilted just right. When the music drops, the whole kasi moves.", quote: "“If you can't dance in it, it's not Pantsula.”", price: "Shop from R349" },
  { tag: "AMAPIANO", title: "Yanos Set", brand: "Yanos Fit • Pretoria", look: "Two-piece + Sneakers", color: "bg-[#E8E2D6]", emoji: "🎹", story: "From Pretoria to the world. Yanos is the sound of Friday night. Matching two-piece, fresh sneakers, and that walk that says you own the dancefloor. Made for amapiano, made for you.", quote: "“Yanos to the world.”", price: "Shop from R599" },
  { tag: "AMABHINCA", title: "Bhinc'za Royal", brand: "Bhinc'za Royal • Durban", look: "Beaded + Animal Print", color: "bg-[#EDEAE3]", emoji: "👑", story: "Royal by birth, royal by choice. Handmade beadwork, animal prints, Zulu pride reimagined for the street. Every bead tells a story your grandmother would be proud of.", quote: "“Wear your heritage like a crown.”", price: "Shop from R499" },
  { tag: "AMABUJWA", title: "Bujwa Flex", brand: "Bujwa Boys • Soweto", look: "Carvella + Skinny + Cap", color: "bg-[#E8E2D6]", emoji: "😎", story: "The boys from the corner grew up. Carvella shining, skinny jeans sharp, cap low. Bujwa is smart-casual kasi flex - clean enough for church, fresh enough for the groove.", quote: "“Corner boys, now kings.”", price: "Shop from R449" },
  { tag: "KASI", title: "Kasi Kulture Set", brand: "Kasi Kulture • Alex", look: "Hoodie + Cap + Cargo", color: "bg-[#F0EDE8]", emoji: "🧢", story: "Alexandra pride in every stitch. Hoodie for the cold mornings, cap for the sun, cargos for the whole day. This is what the kasi wears when it goes out to conquer Joburg.", quote: "“Kasi pride in every stitch.”", price: "Shop from R399" },
  { tag: "VINTAGE", title: "Vintage One-of-One", brand: "Vintage Plug • Braam", look: "Denim Jacket + Retro Tee", color: "bg-[#EDEAE3]", emoji: "♻️", story: "No one else will ever have this. Hand-picked denim, retro tees, jackets with history. Vintage is not old - it's one-of-one. When it's gone, it's gone forever.", quote: "“One of one. Never again.”", price: "Shop from R299" },
];

function PageContent({ pageIndex, side }: { pageIndex: number; side: "left" | "right" }) {
  const p = PAGES[pageIndex];
  if (!p) return <div className="w-full h-full bg-white" />;
  if (side === "left") {
    return (
      <div className={`${p.color} w-full h-full flex flex-col justify-between p-5 sm:p-6 relative overflow-hidden`}>
        <div className="flex justify-between items-start"><span className="bg-white text-[10px] font-bold px-3 py-1.5 rounded-full">{p.tag}</span><span className="bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-full">LOOK {String(pageIndex + 1).padStart(2, "0")}</span></div>
        <div className="text-center py-6"><div className="text-[100px] sm:text-[120px] leading-none drop-shadow-sm">{p.emoji}</div><h4 className="font-black text-3xl tracking-tighter leading-[0.95] mt-3">{p.title}</h4><p className="text-sm text-[#5A5A55] mt-2 font-bold">{p.look}</p><p className="text-xs text-[#8A857C] mt-1">{p.brand}</p></div>
        <div className="flex justify-between items-center"><span className="text-[11px] font-bold tracking-[0.15em] text-[#8A857C]">PAGE {pageIndex + 1}</span><span className="bg-white px-3 py-1.5 rounded-full text-[11px] font-bold">{p.price}</span></div>
      </div>
    );
  }
  return (
    <div className="w-full h-full bg-white p-5 sm:p-6 flex flex-col">
      <p className="text-[11px] tracking-[0.2em] text-[#8A857C] font-bold">{p.brand.toUpperCase()}</p>
      <h4 className="text-2xl font-black tracking-tighter leading-[0.95] mt-2">{p.title}</h4>
      <p className="text-sm text-[#5A5A55] mt-1 font-bold">{p.look}</p>
      <p className="text-[14px] leading-relaxed mt-3 flex-1">{p.story}</p>
      <div className="bg-[#F6F5F2] rounded-[16px] p-3 mt-3"><p className="font-black italic leading-snug">{p.quote}</p></div>
      <a href="/shop" onClick={(e) => e.stopPropagation()} className="w-full mt-3 bg-black text-white py-3.5 rounded-full font-bold text-center text-sm">Shop This Look →</a>
    </div>
  );
}

export default function BookLookbook() {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [flip, setFlip] = useState<null | { from: number; dir: "next" | "prev" }>(null);
  const [drag, setDrag] = useState<null | { startX: number; currentX: number; dir: "next" | "prev" }>(null);
  const [isDragging, setIsDragging] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);

  const openBook = () => { setIsOpen(true); setPage(0); };
  const closeBook = () => { setIsOpen(false); setPage(0); setFlip(null); setDrag(null); };

  const doFlip = (dir: "next" | "prev") => {
    if (flip) return;
    if (dir === "next" && page >= PAGES.length - 1) return;
    if (dir === "prev" && page <= 0) return;
    const from = dir === "next" ? page : page - 1;
    setFlip({ from, dir });
    setTimeout(() => { setPage(dir === "next" ? page + 1 : page - 1); setFlip(null); }, 650);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (flip) return;
    const rect = bookRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const w = rect.width;
    if (x > w * 0.6 && page < PAGES.length - 1) { setDrag({ startX: e.clientX, currentX: e.clientX, dir: "next" }); setIsDragging(true); }
    else if (x < w * 0.4 && page > 0) { setDrag({ startX: e.clientX, currentX: e.clientX, dir: "prev" }); setIsDragging(true); }
  };
  const onPointerMove = (e: React.PointerEvent) => { if (!drag) return; setDrag({ ...drag, currentX: e.clientX }); };
  const onPointerUp = () => {
    if (!drag) return;
    const delta = drag.currentX - drag.startX;
    const threshold = 90;
    if (drag.dir === "next" && delta < -threshold) { setDrag(null); setIsDragging(false); doFlip("next"); }
    else if (drag.dir === "prev" && delta > threshold) { setDrag(null); setIsDragging(false); doFlip("prev"); }
    else { setDrag(null); setIsDragging(false); }
  };

  const dragProgress = drag ? Math.min(1, Math.max(0, drag.dir === "next" ? (drag.startX - drag.currentX) / 280 : (drag.currentX - drag.startX) / 280)) : 0;
  const dragRotate = drag ? (drag.dir === "next" ? -180 * dragProgress : -180 + 180 * dragProgress) : 0;
  const showDragLeaf = !!drag && dragProgress > 0.02;

  // ===== COVER - GRADIENT ONLY, NO LOGO =====
  if (!isOpen) {
    return (
      <div className="mt-10">
        <div className="flex justify-between items-end">
          <div><p className="text-[11px] tracking-[0.25em] text-[#8A857C]">LOOKBOOK • 05</p><h3 className="text-3xl sm:text-4xl font-black tracking-tighter mt-1">The Lookbook.</h3><p className="text-[#5A5A55] text-sm mt-2">Open the diary. Drag the corner to turn.</p></div>
          <a href="/shop" className="shrink-0 bg-black text-white px-5 py-3 rounded-full text-sm font-bold">Shop All →</a>
        </div>

        <div className="mt-5 flex justify-center [perspective:1200px]">
          <button onClick={openBook} className="group relative w-full max-w-[420px] aspect-[3/4] sm:aspect-[4/5] text-left transition-transform duration-500 hover:scale-[1.02] hover:-rotate-1">
            <div className="absolute inset-0 rounded-r-[24px] rounded-l-[4px] shadow-2xl overflow-hidden border-2 border-black"
              style={{ background: "linear-gradient(180deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)" }}>
              <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                <div className="flex justify-between items-start">
                  <span className="bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-full">VOL. 01 • 2026</span>
                  <span className="text-black/60 text-[11px] tracking-[0.2em] font-bold">JHB</span>
                </div>

                <div className="text-center">
                  <p className="text-black/60 text-[11px] tracking-[0.4em] font-black">WEAR YOUR STORY</p>
                  <h4 className="text-black text-[72px] sm:text-[88px] font-black tracking-tighter leading-[0.85] mt-3">THE<br/>DIARY</h4>
                  <p className="text-black/70 text-sm mt-4 font-bold">Pantsula • Yanos • Bhinc'za • Bujwa<br/>6 stories. 6 fits. One diary.</p>
                </div>

                <div>
                  <div className="flex justify-center gap-1.5 mb-4">{PAGES.map((_, i) => <span key={i} className="w-2 h-2 rounded-full bg-black/20" />)}</div>
                  <div className="bg-black text-white py-4 rounded-full font-bold text-center group-hover:scale-[1.02] transition">Open The Book →</div>
                  <p className="text-center text-black/50 text-[11px] mt-3 tracking-[0.2em] font-bold">TAP TO OPEN</p>
                </div>
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-[8px] bg-black/20" />
              <div className="absolute bottom-0 right-0 w-[60px] h-[60px] bg-gradient-to-tl from-black/20 via-black/5 to-transparent rounded-tl-full" />
            </div>
          </button>
        </div>
        <p className="text-center text-[11px] font-bold text-[#8A857C] mt-3">← TAP COVER TO OPEN →</p>
      </div>
    );
  }

  // ===== OPEN BOOK - REAL 3D FLIP + DRAG =====
  return (
    <div className="mt-10">
      <div className="flex justify-between items-end"><div><p className="text-[11px] tracking-[0.25em] text-[#8A857C]">LOOKBOOK • PAGE {page + 1} / {PAGES.length}</p><h3 className="text-3xl sm:text-4xl font-black tracking-tighter mt-1">The Lookbook.</h3><p className="text-[#5A5A55] text-sm mt-1 hidden sm:block">Drag the corner 👉 or tap arrows to turn</p></div><button onClick={closeBook} className="shrink-0 border border-black px-4 py-2.5 rounded-full text-sm font-bold bg-white">Close ✕</button></div>

      <div className="mt-5 mx-auto max-w-[900px] [perspective:2000px] select-none">
        <div ref={bookRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp} className="relative touch-pan-y cursor-grab active:cursor-grabbing">

          <div className="hidden md:grid md:grid-cols-2 bg-white border-2 border-black rounded-[20px] overflow-hidden shadow-2xl min-h-[520px] relative">
            <div className="relative overflow-hidden border-r border-black/10"><PageContent pageIndex={page} side="left" /></div>
            <div className="relative overflow-hidden"><PageContent pageIndex={page} side="right" /></div>
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-black/10 -translate-x-1/2 z-10 pointer-events-none" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[40px] bg-gradient-to-r from-black/10 via-transparent to-black/10 -translate-x-1/2 z-10 pointer-events-none" />
            {page < PAGES.length - 1 && !flip && !drag && (
              <div className="absolute bottom-0 right-0 w-[70px] h-[70px] z-10 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-tl from-black/15 via-black/5 to-transparent rounded-tl-[40px]" />
                <span className="absolute bottom-2 right-2 text-[11px] font-bold bg-black text-white px-2 py-1 rounded-full animate-pulse">Drag →</span>
              </div>
            )}
            {page > 0 && !flip && !drag && (
              <div className="absolute bottom-0 left-0 w-[70px] h-[70px] z-10 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/15 via-black/5 to-transparent rounded-tr-[40px]" />
                <span className="absolute bottom-2 left-2 text-[11px] font-bold bg-white border border-black px-2 py-1 rounded-full">← Drag</span>
              </div>
            )}
          </div>

          <div className="md:hidden bg-white border-2 border-black rounded-[20px] overflow-hidden shadow-2xl min-h-[560px] relative">
            <div className="h-[280px]"><PageContent pageIndex={page} side="left" /></div>
            <div className="border-t border-black/10"><PageContent pageIndex={page} side="right" /></div>
            {page < PAGES.length - 1 && <span className="absolute bottom-2 right-2 text-[11px] font-bold bg-black text-white px-3 py-1.5 rounded-full animate-pulse z-10">Swipe ← to turn</span>}
          </div>

          {flip && (
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-1/2 z-20 [transform-style:preserve-3d] pointer-events-none" style={{ transformOrigin: "left center", animation: flip.dir === "next" ? "flipNext 650ms cubic-bezier(0.3,0.6,0.3,1) forwards" : "flipPrev 650ms cubic-bezier(0.3,0.6,0.3,1) forwards" }}>
              <div className="absolute inset-0 [backface-visibility:hidden] bg-white border-l border-black/10 overflow-hidden shadow-[-10px_0_30px_rgba(0,0,0,0.25)]"><PageContent pageIndex={flip.from} side="right" /></div>
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white overflow-hidden shadow-[10px_0_30px_rgba(0,0,0,0.25)]"><PageContent pageIndex={flip.dir === "next" ? flip.from + 1 : flip.from} side="left" /></div>
            </div>
          )}

          {showDragLeaf && (
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-1/2 z-30 [transform-style:preserve-3d] pointer-events-none" style={{ transformOrigin: "left center", transform: `rotateY(${dragRotate}deg)` }}>
              <div className="absolute inset-0 [backface-visibility:hidden] bg-white border-l border-black/10 overflow-hidden" style={{ boxShadow: `-10px 0 ${20 + dragProgress * 30}px rgba(0,0,0,${0.1 + dragProgress * 0.2})` }}>
                <PageContent pageIndex={drag!.dir === "next" ? page : page - 1} side="right" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" style={{ opacity: dragProgress }} />
              </div>
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white overflow-hidden" style={{ boxShadow: `10px 0 ${20 + dragProgress * 30}px rgba(0,0,0,${0.1 + dragProgress * 0.2})` }}>
                <PageContent pageIndex={drag!.dir === "next" ? page + 1 : page} side="left" />
                <div className="absolute inset-0 bg-gradient-to-l from-black/10 to-transparent" style={{ opacity: dragProgress }} />
              </div>
              <div className="absolute top-0 bottom-0 right-0 w-[30px] bg-gradient-to-l from-black/20 to-transparent" style={{ opacity: dragProgress }} />
            </div>
          )}

          {showDragLeaf && (
            <div className="md:hidden absolute inset-0 z-30 [transform-style:preserve-3d] pointer-events-none" style={{ transformOrigin: "left center", transform: `rotateY(${dragRotate}deg)` }}>
              <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-[20px] overflow-hidden"><div className="h-[280px]"><PageContent pageIndex={drag!.dir === "next" ? page : page - 1} side="left" /></div><div className="border-t border-black/10"><PageContent pageIndex={drag!.dir === "next" ? page : page - 1} side="right" /></div></div>
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white rounded-[20px] overflow-hidden"><div className="h-[280px]"><PageContent pageIndex={drag!.dir === "next" ? page + 1 : page} side="left" /></div><div className="border-t border-black/10"><PageContent pageIndex={drag!.dir === "next" ? page + 1 : page} side="right" /></div></div>
            </div>
          )}
        </div>

        <style>{`
          @keyframes flipNext { 0% { transform: rotateY(0deg); } 100% { transform: rotateY(-180deg); } }
          @keyframes flipPrev { 0% { transform: rotateY(-180deg); } 100% { transform: rotateY(0deg); } }
        `}</style>
      </div>

      {isDragging && (
        <div className="mt-3 max-w-[520px] mx-auto">
          <div className="h-[6px] bg-[#E5E2DB] rounded-full overflow-hidden"><div className="h-full bg-black transition-all" style={{ width: `${dragProgress * 100}%` }} /></div>
          <p className="text-center text-[11px] font-bold mt-1 text-[#8A857C]">{dragProgress > 0.3 ? "Release to turn! →" : "Keep dragging →"}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-4 max-w-[520px] mx-auto">
        <button onClick={() => doFlip("prev")} disabled={page === 0 || !!flip} className="w-[56px] h-[56px] rounded-full bg-white border-2 border-black flex items-center justify-center text-2xl font-bold disabled:opacity-30 hover:bg-black hover:text-white transition active:scale-95">←</button>
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-2">{PAGES.map((_, i) => (<button key={i} onClick={() => { if (!flip && i !== page) doFlip(i > page ? "next" : "prev"); }} className={`h-[8px] rounded-full transition-all ${i === page ? "w-[32px] bg-black" : "w-[12px] bg-[#D1CDC5]"}`} />))}</div>
          <p className="text-[11px] font-bold tracking-[0.15em] text-[#8A857C]">PAGE {page + 1} OF {PAGES.length} • DRAG CORNER OR TAP ARROWS</p>
        </div>
        <button onClick={() => doFlip("next")} disabled={page >= PAGES.length - 1 || !!flip} className="w-[56px] h-[56px] rounded-full bg-black text-white flex items-center justify-center text-2xl font-bold hover:scale-110 transition active:scale-95 disabled:opacity-30">→</button>
      </div>

      <div className="flex justify-center gap-3 mt-3 sm:hidden">
        <button onClick={() => doFlip("prev")} disabled={page === 0} className="px-5 py-3 bg-white border border-black rounded-full text-sm font-bold disabled:opacity-30">← Prev</button>
        {page >= PAGES.length - 1 ? <a href="/shop" className="px-5 py-3 bg-black text-white rounded-full text-sm font-bold">Shop All →</a> : <button onClick={() => doFlip("next")} className="px-5 py-3 bg-black text-white rounded-full text-sm font-bold">Next →</button>}
      </div>

      {page === PAGES.length - 1 && (
        <div className="mt-4 max-w-[520px] mx-auto bg-black text-white rounded-[20px] p-5 text-center">
          <p className="text-[11px] tracking-[0.3em] text-white/50">THE END • BUT NOT REALLY</p>
          <p className="font-black text-xl mt-1">Your story is next.</p>
          <a href="/shop" className="inline-block mt-3 bg-white text-black px-6 py-3 rounded-full font-bold text-sm">Shop All Looks →</a>
        </div>
      )}
    </div>
  );
}