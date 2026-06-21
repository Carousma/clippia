"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function marcarCompletado(compromisoId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("compromisos")
    .update({ estado: "completado", completado_en: new Date().toISOString() })
    .eq("id", compromisoId);

  if (error) {
    console.error("error marcando compromiso completado:", error);
    return;
  }

  revalidatePath("/");
}
