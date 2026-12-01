import { supabaseClient } from "@/lib/supabaseClient";
import ShopClient from "@/components/ShopClient";

export default async function ShopPage() {
  const { data } = await supabaseClient
    .from("products")
    .select("*, brands(name, location), specials(discount_percent)")
    .order("created_at", { ascending: false });

  return <ShopClient realProducts={data || []} />;
}