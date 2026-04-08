import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ok } from "@/lib/utils/http";

export async function POST() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  return ok({ success: true });
}
