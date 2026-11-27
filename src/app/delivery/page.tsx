"use client";
import { useState } from "react";

export default function DeliveryPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = [
    { q: "How long does delivery take?", a: "Same kasi: 1-2 days. Kasi to kasi: 2-4 days. We WhatsApp you when your order is on its way." },
    { q: "How do I track my order?", a: "Use your order code e.g. SOW-123 on the Track page. You will also get WhatsApp updates." },
    { q: "What if I'm not home?", a: "We will WhatsApp you before delivery to arrange a time." },
    { q: "Can I change my delivery address?", a: "Yes, WhatsApp us as soon as possible with your order code and new address - before it leaves." },
    { q: "How do returns work?", a: "You have 7 days from delivery. Item must be unworn, with tags on. WhatsApp us with your order code to start a return." },
    { q: "When do I get my refund?", a: "Once we receive and check your return (1-2 days), we refund you within 2-3 working days." },
  ];

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A] px-4 sm:px-6 lg:px-12 py-8">
      <div className="max-w-[800px] mx-auto">
        <a href="/" className="text-sm font-bold underline">← Back Home</a>
        <p className="text-[11px] tracking-[0.25em] text-[#8A857C] mt-6">THE DIARY • HELP</p>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter mt-2 leading-[0.95]">Delivery<br/>& Returns.</h1>
        <p className="text-[#5A5A55] mt-3">Everything you need to know about getting your order, and sending it back if you need to.</p>

        <div className="bg-white rounded-[20px] border border-[#E5E2DB] p-5 mt-8">
          <h2 className="text-2xl font-black tracking-tighter">Delivery</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between border-b border-[#E5E2DB] pb-3"><span className="font-bold">Same Kasi</span><span className="text-[#5A5A55]">1-2 days • R80</span></div>
            <div className="flex justify-between border-b border-[#E5E2DB] pb-3"><span className="font-bold">Kasi to Kasi</span><span className="text-[#5A5A55]">2-4 days • R100</span></div>
            <div className="flex justify-between"><span className="font-bold">Door-to-Door</span><span className="text-[#5A5A55]">2-4 days • R130</span></div>
          </div>
          <p className="text-xs text-[#8A857C] mt-4">Delivery fee is shown at checkout. We will WhatsApp you when your order is packed and when it's out for delivery.</p>
          <a href="/track" className="inline-block mt-4 bg-black text-white px-6 py-3.5 rounded-full font-bold text-sm">Track Parcel →</a>
        </div>

        <div id="returns" className="bg-white rounded-[20px] border border-[#E5E2DB] p-5 mt-4 scroll-mt-[90px]">
          <h2 className="text-2xl font-black tracking-tighter">Returns</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#5A5A55]">
            <li>• 7 days from delivery to return</li>
            <li>• Item must be unworn, with tags on</li>
            <li>• No returns on earrings / underwear for hygiene</li>
            <li>• WhatsApp us with your order code to start</li>
          </ul>
          <a href="https://wa.me/27600000000" target="_blank" className="inline-block mt-4 bg-black text-white px-6 py-3.5 rounded-full font-bold text-sm">Start Return on WhatsApp →</a>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-black tracking-tighter">FAQs</h2>
          <div className="mt-4 space-y-2">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white border border-[#E5E2DB] rounded-[16px] overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left flex justify-between items-center p-4 font-bold text-sm">
                  {f.q}<span>{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <p className="px-4 pb-4 text-sm text-[#5A5A55] leading-relaxed">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}