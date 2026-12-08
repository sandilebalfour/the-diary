"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import { supabaseClient } from "@/lib/supabaseClient";

const GRADIENT = "linear-gradient(90deg, #FFCC2A 0%, #FF8C18 50%, #E5281E 100%)";

export default function BrandDashboard() {
  const [brand, setBrand] = useState<any>(null);
  const [authUser, setAuthUser] = useState<any>(null);
  const [loginError, setLoginError] = useState("");
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [drops, setDrops] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"orders" | "products" | "drops" | "sales">("orders");
  const [statusFilter, setStatusFilter] = useState("All");
  const [newOrderAlert, setNewOrderAlert] = useState<any>(null);
  const [notifyOn, setNotifyOn] = useState(true);
  const prevOrderCount = useRef(0);

  // Auth forms
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const [newProduct, setNewProduct] = useState({ name: "", price: "", image_url: "", stock: "10", description: "", is_exclusive: false });
  const [showAdd, setShowAdd] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [editForm, setEditForm] = useState({ name: "", price: "", image_url: "", stock: "", description: "", is_exclusive: false });
  const [newDrop, setNewDrop] = useState({ title: "", description: "", drop_date: "" });
  const [showAddDrop, setShowAddDrop] = useState(false);

  // Check session on load
  useEffect(() => {
    supabaseClient.auth.getSession().then(async ({ data }) => {
      if (data.session?.user) {
        setAuthUser(data.session.user);
        await loadBrandForUser(data.session.user);
      }
    });
    const { data: listener } = supabaseClient.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setAuthUser(session.user);
        await loadBrandForUser(session.user);
      } else {
        setAuthUser(null);
        setBrand(null);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const loadBrandForUser = async (user: any) => {
    setLoading(true);
    // 1. Try by auth_user_id
    let { data } = await supabaseClient.from("brands").select("*").eq("auth_user_id", user.id).single();
    // 2. Try by owner_email
    if (!data) {
      const r2 = await supabaseClient.from("brands").select("*").eq("owner_email", user.email).single();
      data = r2.data;
      if (data) {
        // Link it for next time
        await supabaseClient.from("brands").update({ auth_user_id: user.id }).eq("id", data.id);
      }
    }
    // 3. Try by brand name + whatsapp if brand just signed up (first link)
    if (!data && brandName && whatsapp) {
      const r3 = await supabaseClient.from("brands").select("*").ilike("name", brandName.trim()).single();
      if (r3.data) {
        await supabaseClient.from("brands").update({ auth_user_id: user.id, owner_email: user.email }).eq("id", r3.data.id);
        data = { ...r3.data, auth_user_id: user.id, owner_email: user.email };
      }
    }
    if (data) {
      setBrand(data);
      await fetchBrandData(data);
    }
    setLoading(false);
  };

  const fetchBrandData = async (brandObj: any, silent = false) => {
    if (!silent) setLoading(true);
    const { data: p } = await supabaseClient.from("products").select("*, brands(id, name, location)").eq("brand_id", brandObj.id).order("created_at", { ascending: false });
    const { data: o } = await supabaseClient.from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
    const { data: allProducts } = await supabaseClient.from("products").select("id, brand_id").eq("brand_id", brandObj.id);
    const myProductIds = new Set((allProducts || []).map((x: any) => x.id));
    const myOrders = (o || []).filter((ord: any) => (ord.order_items || []).some((i: any) => myProductIds.has(i.product_id)));
    const { data: d } = await supabaseClient.from("drops").select("*").eq("brand_id", brandObj.id).order("drop_date", { ascending: true });
    setProducts(p || []);
    if (notifyOn && prevOrderCount.current !== 0 && myOrders.length > prevOrderCount.current) {
      const newest = myOrders[0];
      setNewOrderAlert(newest);
      if (Notification && Notification.permission === "granted") {
        new Notification(`New order! ${newest.order_code} - R${newest.total_cents / 100}`);
      }
    }
    prevOrderCount.current = myOrders.length;
    setOrders(myOrders);
    setDrops(d || []);
    if (!silent) setLoading(false);
  };

  useEffect(() => {
    if (!brand) return;
    const interval = setInterval(() => fetchBrandData(brand, true), 30000);
    return () => clearInterval(interval);
  }, [brand, notifyOn]);

  useEffect(() => {
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  }, []);

  // ===== AUTH HANDLERS =====
  const handleLogin = async () => {
    if (!email.includes("@") || !password) { setLoginError("Enter email + password"); return; }
    setLoading(true); setLoginError("");
    const { error } = await supabaseClient.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    setLoading(false);
    if (error) {
      if (error.message.includes("Invalid login")) setLoginError("Wrong email or password.");
      else if (error.message.includes("Email not confirmed")) setLoginError("Check your email - confirm link sent. Or ask Admin to confirm you.");
      else setLoginError(error.message);
      return;
    }
    // loadBrandForUser will run via onAuthStateChange
  };

  const handleSignup = async () => {
    if (!brandName.trim() || !email.includes("@") || password.length < 6 || !whatsapp.trim()) {
      setLoginError("Fill Brand Name, Email, Password (6+), WhatsApp");
      return;
    }
    setLoading(true); setLoginError("");
    const { data, error } = await supabaseClient.auth.signUp({ email: email.trim().toLowerCase(), password });
    setLoading(false);
    if (error) { setLoginError(error.message); return; }
    if (data.user) {
      // Link to existing brand if it exists, else tell admin to approve
      const { data: existing } = await supabaseClient.from("brands").select("*").ilike("name", brandName.trim()).single();
      if (existing) {
        await supabaseClient.from("brands").update({ auth_user_id: data.user.id, owner_email: email.trim().toLowerCase(), whatsapp }).eq("id", existing.id);
        setBrand({ ...existing, auth_user_id: data.user.id });
        fetchBrandData({ ...existing, auth_user_id: data.user.id });
      } else {
        setLoginError("Account created! Now ask Admin (sandilebalfour@gmail.com) to approve/link your brand, then login again.");
        setAuthMode("login");
      }
    }
  };

  const handleForgot = async () => {
    if (!email.includes("@")) { setLoginError("Enter your email first"); return; }
    setLoading(true);
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo: `${window.location.origin}/reset-password` });
    setLoading(false);
    if (error) setLoginError(error.message);
    else setLoginError("Reset link sent - check your email (and spam).");
  };

  const logout = async () => {
    await supabaseClient.auth.signOut();
    setBrand(null); setAuthUser(null); setOrders([]); setProducts([]); setDrops([]);
  };

  const handleImageUpload = async (file: File, isEdit = false) => {
    if (!file) return;
    setUploading(true);
    const fileName = `${brand.id}-${Date.now()}-${file.name.replace(/\s/g, "_")}`;
    const { error } = await supabaseClient.storage.from("product-images").upload(fileName, file);
    if (error) { alert("Upload failed: " + error.message); setUploading(false); return; }
    const { data } = supabaseClient.storage.from("product-images").getPublicUrl(fileName);
    if (isEdit) setEditForm({ ...editForm, image_url: data.publicUrl });
    else setNewProduct({ ...newProduct, image_url: data.publicUrl });
    setUploading(false);
  };

  const handleAddProduct = async () => {
    if (!newProduct.name.trim() || !newProduct.price) { alert("Fill Name + Price"); return; }
    const { error } = await supabaseClient.from("products").insert({
      name: newProduct.name, price_cents: Math.round(parseFloat(newProduct.price) * 100),
      image_url: newProduct.image_url || null, brand_id: brand.id,
      stock: parseInt(newProduct.stock) || 0, description: newProduct.description, is_exclusive: newProduct.is_exclusive,
    });
    if (error) { alert("Error: " + error.message); return; }
    alert("Product added!");
    setNewProduct({ name: "", price: "", image_url: "", stock: "10", description: "", is_exclusive: false });
    setShowAdd(false); fetchBrandData(brand);
  };

  const openEdit = (p: any) => {
    setEditingProduct(p);
    setEditForm({ name: p.name, price: String(p.price_cents / 100), image_url: p.image_url || "", stock: String(p.stock), description: p.description || "", is_exclusive: p.is_exclusive || false });
  };
  const saveEdit = async () => {
    if (!editForm.name.trim() || !editForm.price) { alert("Fill Name + Price"); return; }
    const { error } = await supabaseClient.from("products").update({
      name: editForm.name, price_cents: Math.round(parseFloat(editForm.price) * 100),
      image_url: editForm.image_url || null, stock: parseInt(editForm.stock) || 0,
      description: editForm.description, is_exclusive: editForm.is_exclusive,
    }).eq("id", editingProduct.id);
    if (error) { alert("Error: " + error.message); return; }
    alert("Product updated!"); setEditingProduct(null); fetchBrandData(brand);
  };
  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    const { error } = await supabaseClient.from("products").delete().eq("id", id);
    if (error) { alert("Error: " + error.message); return; }
    fetchBrandData(brand);
  };
  const updateStock = async (id: string, newStock: number) => {
    await supabaseClient.from("products").update({ stock: Math.max(0, newStock) }).eq("id", id);
    fetchBrandData(brand);
  };
  const updateOrderStatus = async (id: string, status: string) => {
    await supabaseClient.from("orders").update({ status }).eq("id", id);
    fetchBrandData(brand);
  };
  const handleAddDrop = async () => {
    if (!newDrop.title.trim() || !newDrop.drop_date) { alert("Fill Title + Date"); return; }
    const { error } = await supabaseClient.from("drops").insert({ brand_id: brand.id, title: newDrop.title, description: newDrop.description, drop_date: newDrop.drop_date });
    if (error) { alert("Error: " + error.message); return; }
    alert("Drop added! Shows on homepage 🔥");
    setNewDrop({ title: "", description: "", drop_date: "" }); setShowAddDrop(false); fetchBrandData(brand);
  };
  const deleteDrop = async (id: string, title: string) => {
    if (!confirm(`Delete drop "${title}"?`)) return;
    await supabaseClient.from("drops").delete().eq("id", id); fetchBrandData(brand);
  };

  const totalSales = useMemo(() => orders.reduce((s, o) => s + o.total_cents, 0) / 100, [orders]);
  const filteredOrders = statusFilter === "All" ? orders : orders.filter((o) => o.status === statusFilter);
  const salesByProduct = useMemo(() => {
    const map: any = {};
    orders.forEach((o) => {
      (o.order_items || []).forEach((item: any) => {
        if (!products.some((p) => p.id === item.product_id)) return;
        if (!map[item.product_id]) map[item.product_id] = { name: item.product_name, qty: 0, revenue: 0 };
        map[item.product_id].qty += item.quantity;
        map[item.product_id].revenue += (item.price_cents || 0) * item.quantity / 100;
      });
    });
    return Object.entries(map).map(([id, v]: any) => ({ id, ...v })).sort((a: any, b: any) => b.revenue - a.revenue);
  }, [orders, products]);
  const thisWeekSales = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    const thisWeek = orders.filter((o) => new Date(o.created_at) >= weekAgo).reduce((s, o) => s + o.total_cents, 0) / 100;
    const lastWeek = orders.filter((o) => new Date(o.created_at) >= twoWeeksAgo && new Date(o.created_at) < weekAgo).reduce((s, o) => s + o.total_cents, 0) / 100;
    const diff = lastWeek === 0 ? (thisWeek > 0 ? 100 : 0) : Math.round(((thisWeek - lastWeek) / lastWeek) * 100);
    return { thisWeek, lastWeek, diff };
  }, [orders]);
  const bestSeller = salesByProduct[0];

  if (!brand) {
    return (
      <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A] flex items-center justify-center px-4">
        <div className="bg-white rounded-[24px] p-6 w-full max-w-[420px] border border-[#E5E2DB]">
          <h1 className="text-3xl font-black tracking-tighter">Brand Login.</h1>
          <p className="text-sm text-[#5A5A55] mt-1">Secure login with email + password. See YOUR orders only.</p>
          <div className="flex gap-2 mt-4">
            <button onClick={() => { setAuthMode("login"); setLoginError(""); }} className={`flex-1 py-2.5 rounded-full font-bold text-sm ${authMode === "login" ? "bg-black text-white" : "bg-[#F6F5F2]"}`}>Login</button>
            <button onClick={() => { setAuthMode("signup"); setLoginError(""); }} className={`flex-1 py-2.5 rounded-full font-bold text-sm ${authMode === "signup" ? "bg-black text-white" : "bg-[#F6F5F2]"}`}>Create Account</button>
          </div>
          {authMode === "signup" && (
            <>
              <input value={brandName} onChange={(e) => setBrandName(e.target.value)} placeholder="Brand Name * e.g. Soweto Street Co." className="w-full border rounded-full px-5 py-4 mt-3 outline-none focus:border-black" />
              <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="WhatsApp * e.g. 076 123 4567" className="w-full border rounded-full px-5 py-4 mt-3 outline-none focus:border-black" />
            </>
          )}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email * " className="w-full border rounded-full px-5 py-4 mt-3 outline-none focus:border-black" />
          <div className="relative mt-3">
            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (6+ chars)" className="w-full border rounded-full px-5 py-4 pr-16 outline-none focus:border-black" />
            <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold px-2 py-1 rounded-full bg-[#F6F5F2]">{showPassword ? "Hide" : "Show"}</button>
          </div>
          {loginError && <p className="text-sm text-[#B91C1C] font-bold mt-2">{loginError}</p>}
          {authMode === "login" && <button onClick={handleLogin} disabled={loading} className="w-full bg-black text-white py-4 rounded-full font-bold mt-4 disabled:opacity-50">{loading ? "Checking..." : "Login →"}</button>}
          {authMode === "signup" && <button onClick={handleSignup} disabled={loading} className="w-full py-4 rounded-full font-bold mt-4 text-black disabled:opacity-50" style={{ backgroundImage: GRADIENT }}>{loading ? "Creating..." : "Create Brand Account →"}</button>}
          <button onClick={handleForgot} className="w-full text-center text-xs underline mt-3">Forgot password? Send reset link</button>
          <p className="text-xs text-[#8A857C] mt-3 text-center">Not approved yet? <a href="/" className="underline font-bold text-black">Signup as brand first</a><br/>Then create account here with same brand name.</p>
          <a href="/" className="block text-center text-xs underline mt-2">← Back to site</a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F5F2] text-[#1C1C1A] px-4 py-6">
      <div className="max-w-[900px] mx-auto">
        {newOrderAlert && (
          <div className="mb-4 rounded-[20px] p-4 text-black flex justify-between items-center gap-3" style={{ backgroundImage: GRADIENT }}>
            <div><p className="font-black">🔔 NEW ORDER! {newOrderAlert.order_code}</p><p className="text-sm font-medium">{newOrderAlert.customer_name} • R{newOrderAlert.total_cents / 100}</p></div>
            <button onClick={() => setNewOrderAlert(null)} className="bg-white px-3 py-2.5 rounded-full font-bold text-xs">✕</button>
          </div>
        )}
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#8A857C]">BRAND DASHBOARD • SECURE</p>
            <h1 className="text-3xl font-black tracking-tighter">{brand.name}</h1>
            <p className="text-sm text-[#5A5A55]">📍 {brand.location} • {brand.instagram || "No IG"} • {brand.whatsapp} • {authUser?.email}</p>
            <label className="flex items-center gap-2 mt-2 text-xs font-bold cursor-pointer"><input type="checkbox" checked={notifyOn} onChange={(e) => setNotifyOn(e.target.checked)} className="w-4 h-4" /> 🔔 New order alerts ON</label>
          </div>
          <div className="flex gap-2">
            <button onClick={() => fetchBrandData(brand)} className="bg-white border px-4 py-2.5 rounded-full font-bold text-sm">Refresh ↻</button>
            <button onClick={logout} className="bg-black text-white px-4 py-2.5 rounded-full font-bold text-sm">Logout</button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="bg-white rounded-[20px] p-4 border text-center"><p className="text-2xl font-black">{orders.length}</p><p className="text-xs font-bold text-[#8A857C]">MY ORDERS</p></div>
          <div className="bg-white rounded-[20px] p-4 border text-center"><p className="text-2xl font-black">R{totalSales}</p><p className="text-xs font-bold text-[#8A857C]">TOTAL SALES</p></div>
          <div className="bg-white rounded-[20px] p-4 border text-center"><p className="text-2xl font-black">{products.length}</p><p className="text-xs font-bold text-[#8A857C]">MY PRODUCTS</p></div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="rounded-[20px] p-4 text-black" style={{ backgroundImage: GRADIENT }}><p className="text-xs font-bold">THIS WEEK</p><p className="text-2xl font-black">R{thisWeekSales.thisWeek}</p><p className="text-xs font-bold">Last week: R{thisWeekSales.lastWeek} • {thisWeekSales.diff >= 0 ? "📈 +" : "📉 "}{thisWeekSales.diff}%</p></div>
          <div className="bg-white rounded-[20px] p-4 border"><p className="text-xs font-bold text-[#8A857C]">🏆 BEST SELLER</p><p className="font-black">{bestSeller ? bestSeller.name : "No sales yet"}</p><p className="text-xs text-[#5A5A55]">{bestSeller ? `${bestSeller.qty} sold • R${bestSeller.revenue}` : "Sell your first item!"}</p></div>
        </div>
        <div className="flex gap-2 mt-5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          <button onClick={() => setTab("orders")} className={`shrink-0 px-5 py-3 rounded-full font-bold text-sm ${tab === "orders" ? "bg-black text-white" : "bg-white border"}`}>📦 Orders ({orders.length})</button>
          <button onClick={() => setTab("products")} className={`shrink-0 px-5 py-3 rounded-full font-bold text-sm ${tab === "products" ? "bg-black text-white" : "bg-white border"}`}>🛍️ Products ({products.length})</button>
          <button onClick={() => setTab("drops")} className={`shrink-0 px-5 py-3 rounded-full font-bold text-sm ${tab === "drops" ? "text-black" : "bg-white border"}`} style={tab === "drops" ? { backgroundImage: GRADIENT } : {}}>📅 Drops ({drops.length})</button>
          <button onClick={() => setTab("sales")} className={`shrink-0 px-5 py-3 rounded-full font-bold text-sm ${tab === "sales" ? "bg-black text-white" : "bg-white border"}`}>📊 Sales</button>
        </div>
        {tab === "orders" && (
          <div className="mt-4">
            <div className="flex gap-2 flex-wrap">{["All", "ordered", "at_rank", "on_taxi", "delivered"].map((s) => (<button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 rounded-full text-xs font-bold border ${statusFilter === s ? "bg-black text-white border-black" : "bg-white"}`}>{s}</button>))}</div>
            <div className="space-y-3 mt-3">
              {filteredOrders.length === 0 && <p className="bg-white rounded-[20px] p-8 text-center border">No orders yet. Share your brand link!</p>}
              {filteredOrders.map((o: any) => (
                <div key={o.id} className="bg-white rounded-[20px] p-5 border">
                  <div className="flex justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-[200px]">
                      <p className="font-black text-xl tracking-widest">{o.order_code} <span className="text-xs font-bold bg-[#F6F5F2] border px-2 py-1 rounded-full ml-1">{o.status.toUpperCase()}</span></p>
                      <p className="text-sm mt-1"><b>{o.customer_name}</b> • {o.customer_whatsapp}</p>
                      <p className="text-xs text-[#5A5A55]">{o.delivery_type} • R{o.total_cents / 100} • {new Date(o.created_at).toLocaleString()}</p>
                      <p className="text-sm mt-2 bg-[#F6F5F2] rounded-[12px] p-2">{o.order_items?.filter((i: any) => products.some((p: any) => p.id === i.product_id)).map((i: any) => `${i.product_name} x${i.quantity}`).join(", ")}</p>
                    </div>
                    <div className="w-full sm:w-[180px]">
                      <p className="text-xs font-bold mb-1">UPDATE STATUS →</p>
                      <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)} className="border rounded-full px-4 py-3 font-bold bg-white w-full"><option value="ordered">🟡 Ordered</option><option value="at_rank">📦 At Rank</option><option value="on_taxi">🚕 On Taxi</option><option value="delivered">✅ Delivered</option></select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === "products" && (
          <div className="mt-4">
            <button onClick={() => setShowAdd(!showAdd)} className="w-full bg-black text-white py-4 rounded-full font-bold">{showAdd ? "Close ✕" : "+ Add Product"}</button>
            {showAdd && (
              <div className="bg-white rounded-[20px] p-5 border mt-3 space-y-3">
                <input value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product Name *" className="w-full border rounded-full px-5 py-3.5 outline-none" />
                <div className="flex gap-2"><input value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="Price *" type="number" className="flex-1 border rounded-full px-5 py-3.5 outline-none" /><input value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} placeholder="Stock" type="number" className="w-[100px] border rounded-full px-5 py-3.5 outline-none" /></div>
                <label className="block border-2 border-dashed rounded-[16px] p-4 text-center cursor-pointer"><input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], false)} /><span className="text-sm font-bold">{uploading ? "Uploading..." : "📸 Tap to upload from phone"}</span></label>
                <input value={newProduct.image_url} onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })} placeholder="Or paste Image URL" className="w-full border rounded-full px-5 py-3.5 outline-none" />
                {newProduct.image_url && <img src={newProduct.image_url} className="w-full h-[180px] object-cover rounded-[16px]" alt="preview" />}
                <textarea value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="Description..." rows={2} className="w-full border rounded-[20px] px-5 py-3.5 outline-none" />
                <button onClick={handleAddProduct} className="w-full bg-black text-white py-4 rounded-full font-bold">Add Product →</button>
              </div>
            )}
            <div className="space-y-3 mt-3">
              {products.map((p: any) => (
                <div key={p.id} className="bg-white rounded-[20px] p-4 border flex gap-3 items-center">
                  {p.image_url ? <img src={p.image_url} className="w-[60px] h-[60px] object-cover rounded-[12px]" alt={p.name} /> : <div className="w-[60px] h-[60px] bg-[#EDEAE3] rounded-[12px] flex items-center justify-center text-xs font-bold">No img</div>}
                  <div className="flex-1"><p className="font-bold">{p.name}</p><p className="text-xs text-[#5A5A55]">R{p.price_cents / 100}</p>
                    <div className="flex items-center gap-2 mt-2"><button onClick={() => updateStock(p.id, p.stock - 1)} className="w-[28px] h-[28px] rounded-full border font-bold">-</button><span className="text-sm font-bold">Stock: {p.stock}</span><button onClick={() => updateStock(p.id, p.stock + 1)} className="w-[28px] h-[28px] rounded-full border font-bold">+</button><button onClick={() => openEdit(p)} className="ml-2 px-3 py-1.5 rounded-full bg-black text-white text-xs font-bold">Edit ✏️</button><button onClick={() => deleteProduct(p.id, p.name)} className="px-3 py-1.5 rounded-full bg-[#FFF1F1] text-[#B91C1C] text-xs font-bold">Delete 🗑️</button></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === "drops" && (
          <div className="mt-4">
            <button onClick={() => setShowAddDrop(!showAddDrop)} className="w-full bg-black text-white py-4 rounded-full font-bold mt-3">{showAddDrop ? "Close ✕" : "+ Add Drop"}</button>
            {showAddDrop && (
              <div className="bg-white rounded-[20px] p-5 border mt-3 space-y-3">
                <input value={newDrop.title} onChange={(e) => setNewDrop({ ...newDrop, title: e.target.value })} placeholder="Drop Title *" className="w-full border rounded-full px-5 py-3.5 outline-none" />
                <input value={newDrop.drop_date} onChange={(e) => setNewDrop({ ...newDrop, drop_date: e.target.value })} type="date" className="w-full border rounded-full px-5 py-3.5 outline-none" />
                <textarea value={newDrop.description} onChange={(e) => setNewDrop({ ...newDrop, description: e.target.value })} placeholder="What's dropping?" rows={2} className="w-full border rounded-[20px] px-5 py-3.5 outline-none" />
                <button onClick={handleAddDrop} className="w-full py-4 rounded-full font-bold text-black" style={{ backgroundImage: GRADIENT }}>Add Drop 🔥</button>
              </div>
            )}
            <div className="space-y-3 mt-3">{drops.map((d: any) => (<div key={d.id} className="bg-white rounded-[20px] p-4 border flex justify-between gap-3"><div><p className="font-black">{d.title}</p><p className="text-sm text-[#5A5A55]">📅 {new Date(d.drop_date).toDateString()} • {d.description}</p></div><button onClick={() => deleteDrop(d.id, d.title)} className="shrink-0 px-3 py-2 rounded-full bg-[#FFF1F1] text-[#B91C1C] text-xs font-bold h-fit">Delete</button></div>))}</div>
          </div>
        )}
        {tab === "sales" && (
          <div className="mt-4 space-y-3">
            <div className="bg-white rounded-[20px] p-5 border"><p className="font-black text-lg">Sales Breakdown</p><p className="text-sm text-[#5A5A55]">Total: <b>R{totalSales}</b> • This week: <b>R{thisWeekSales.thisWeek}</b></p></div>
            {salesByProduct.map((item: any) => (<div key={item.id} className="bg-white rounded-[20px] p-4 border"><div className="flex justify-between"><p className="font-bold">{item.name}</p><p className="font-black">R{item.revenue}</p></div><p className="text-xs text-[#5A5A55]">{item.qty} sold</p></div>))}
          </div>
        )}
      </div>
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setEditingProduct(null)}>
          <div className="bg-white w-full max-w-[520px] rounded-t-[24px] sm:rounded-[24px] p-5 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center"><h3 className="text-xl font-black">Edit Product</h3><button onClick={() => setEditingProduct(null)} className="w-[36px] h-[36px] rounded-full bg-black text-white">✕</button></div>
            <div className="space-y-3 mt-4">
              <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} placeholder="Name" className="w-full border rounded-full px-5 py-3.5 outline-none" />
              <div className="flex gap-2"><input value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} placeholder="Price" type="number" className="flex-1 border rounded-full px-5 py-3.5 outline-none" /><input value={editForm.stock} onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })} placeholder="Stock" type="number" className="w-[100px] border rounded-full px-5 py-3.5 outline-none" /></div>
              <label className="block border-2 border-dashed rounded-[16px] p-3 text-center cursor-pointer text-sm font-bold"><input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], true)} />{uploading ? "Uploading..." : "📸 Change Photo"}</label>
              <input value={editForm.image_url} onChange={(e) => setEditForm({ ...editForm, image_url: e.target.value })} placeholder="Or Image URL" className="w-full border rounded-full px-5 py-3.5 outline-none" />
              {editForm.image_url && <img src={editForm.image_url} className="w-full h-[160px] object-cover rounded-[16px]" alt="preview" />}
              <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} placeholder="Description" rows={2} className="w-full border rounded-[20px] px-5 py-3.5 outline-none" />
              <button onClick={saveEdit} className="w-full bg-black text-white py-4 rounded-full font-bold">Save Changes →</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}