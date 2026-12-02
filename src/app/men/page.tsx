import { supabaseClient } from "@/lib/supabaseClient";
import GenderShopClient from "@/components/GenderShopClient";

export default async function MenPage() {
  const { data: realProducts } = await supabaseClient
    .from("products")
    .select("*, brands(name, location), specials(discount_percent)")
    .order("created_at", { ascending: false });

  // NO NAVBAR HERE - it's in layout.tsx
  return <GenderShopClient gender="Men" realProducts={realProducts || []} />;
}