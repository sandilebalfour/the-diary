import { supabaseClient } from "@/lib/supabaseClient";
import GenderShopClient from "@/components/GenderShopClient";

export default async function KidsPage() {
  const { data: realProducts } = await supabaseClient
    .from("products")
    .select("*, brands(name, location), specials(discount_percent)")
    .order("created_at", { ascending: false });

  return <GenderShopClient gender="Kids" realProducts={realProducts || []} />;
}