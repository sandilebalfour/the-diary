import { supabaseClient } from "@/lib/supabaseClient";
import ProductClient from "./ProductClient";

// Fix for Next.js 15 - params is a Promise
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data: product } = await supabaseClient
    .from("products")
    .select("*, brands(id, name, location, instagram, category)")
    .eq("id", id)
    .single();

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F6F5F2] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-4xl">😢</p>
          <h1 className="text-2xl font-black mt-2">Product not found</h1>
          <a href="/" className="inline-block mt-4 bg-black text-white px-6 py-3 rounded-full font-bold text-sm">Back to Shop →</a>
        </div>
      </main>
    );
  }

  // Other products from same brand
  const { data: related } = await supabaseClient
    .from("products")
    .select("*, brands(id, name, location)")
    .eq("brand_id", product.brand_id)
    .neq("id", product.id)
    .limit(4);

  // Other products from same kasi
  const { data: kasiProducts } = await supabaseClient
    .from("products")
    .select("*, brands(id, name, location)")
    .neq("id", product.id)
    .limit(20);

  const sameKasi = (kasiProducts || []).filter((p: any) => p.brands?.location === product.brands?.location && p.brand_id !== product.brand_id).slice(0, 4);

  return <ProductClient product={product} related={related || []} sameKasi={sameKasi} />;
}