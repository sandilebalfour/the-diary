"use client";
import { useState } from "react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, cartTotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [kasi, setKasi] = useState("Soweto");
  const [delivery, setDelivery] = useState("pickup");

  const deliveryFee = delivery === "delivery" ? 120 : 0;
  const total = cartTotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (!name.trim() || !phone.trim()) { alert("Please fill your name + WhatsApp"); return; }
    const msg = `Hi THE DIARY! New order:\n\n${cart.map((i) => `${i.qty}x ${i.name} - Size ${i.size} - R${i.price * i.qty}`).join("\n")}\n\nSubtotal: R${cartTotal}\nDelivery (${delivery} - ${kasi}): R${deliveryFee}\nTOTAL: R${total}\n\nName: ${name}\nPhone: ${phone}\nKasi: ${kasi}`;
    window.open(`https://wa.me/27600000000?text=${encodeURIComponent(msg)}`, "_blank");
    clearCart();
    setCartOpen(false);
  };

  if (!cartOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex justify-end" onClick={() => setCartOpen(false)}>
      <div className="bg-white w-full max-w-[420px] h-full flex flex-col text-black" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-5 border-b"><h3 className="text-xl font-black">Your Cart ({cart.length})</h3><button onClick={() => setCartOpen(false)} className="w-[40px] h-[40px] rounded-full bg-black text-white">✕</button></div>
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? <p className="text-center text-[#5A5A55] mt-10">Cart empty.<br /><a href="/shop" onClick={() => setCartOpen(false)} className="font-bold text-black underline">Shop now →</a></p> : cart.map((i) => (
            <div key={`${i.id}-${i.size}`} className="flex gap-3 py-3 border-b border-[#E5E2DB]">
              {i.image_url ? <img src={i.image_url} className="w-[64px] h-[64px] rounded-[12px] object-cover" /> : <div className="w-[64px] h-[64px] rounded-[12px] bg-[#EDEAE3] flex items-center justify-center text-2xl">👕</div>}
              <div className="flex-1"><p className="font-bold text-sm">{i.name}</p><p className="text-xs text-[#8A857C]">{i.brand} • Size {i.size}</p><p className="font-bold mt-1">R{i.price * i.qty}</p><div className="flex items-center gap-2 mt-2"><button onClick={() => updateQty(i.id, i.size, i.qty - 1)} className="w-[28px] h-[28px] rounded-full border">-</button><span className="font-bold text-sm">{i.qty}</span><button onClick={() => updateQty(i.id, i.size, i.qty + 1)} className="w-[28px] h-[28px] rounded-full border">+</button><button onClick={() => removeFromCart(i.id, i.size)} className="ml-auto text-xs text-red-600 font-bold">Remove</button></div></div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="p-5 border-t space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name *" className="w-full border rounded-[12px] px-4 py-3 outline-none" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp *" className="w-full border rounded-[12px] px-4 py-3 outline-none" />
            <select value={kasi} onChange={(e) => setKasi(e.target.value)} className="w-full border rounded-[12px] px-4 py-3 bg-white"><option>Soweto</option><option>Tembisa</option><option>Alex</option><option>Pheli</option><option>Sosha</option><option>Maboneng</option></select>
            <div className="flex gap-2"><button onClick={() => setDelivery("pickup")} className={`flex-1 py-3 rounded-full font-bold text-sm border ${delivery === "pickup" ? "bg-black text-white" : "bg-white"}`}>Pickup • Free</button><button onClick={() => setDelivery("delivery")} className={`flex-1 py-3 rounded-full font-bold text-sm border ${delivery === "delivery" ? "bg-black text-white" : "bg-white"}`}>Delivery • R120</button></div>
            <div className="flex justify-between text-sm"><span>Subtotal</span><b>R{cartTotal}</b></div><div className="flex justify-between text-sm"><span>Delivery</span><b>R{deliveryFee}</b></div><div className="flex justify-between font-black text-lg"><span>Total</span><span>R{total}</span></div>
            <button onClick={handleCheckout} className="w-full bg-black text-white py-4 rounded-full font-bold">Checkout via WhatsApp →</button>
          </div>
        )}
      </div>
    </div>
  );
}