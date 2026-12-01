import { supabaseClient } from "@/lib/supabaseClient";
import GenderShopClient from "@/components/GenderShopClient";

export default async function WomenPage() {
  const { data: realProducts } = await supabaseClient
    .from("products")
    .select("*, brands(name, location), specials(discount_percent)")
    .order("created_at", { ascending: false });

  return <GenderShopClient gender="Women" realProducts={realProducts || []} />;
}