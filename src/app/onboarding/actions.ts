"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface EstadoOnboarding {
  mensaje: string;
}

export async function guardarNombre(
  _estadoPrevio: EstadoOnboarding,
  formData: FormData,
): Promise<EstadoOnboarding> {
  const nombre = String(formData.get("nombre") ?? "").trim();
  if (!nombre) {
    return { mensaje: "Escribe tu nombre." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("perfiles").update({ nombre }).eq("id", user.id);
  if (error) {
    return { mensaje: "No pudimos guardar tu nombre. Intenta de nuevo." };
  }

  redirect("/");
}
