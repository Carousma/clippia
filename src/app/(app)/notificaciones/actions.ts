"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { PREFERENCIAS_POR_DEFECTO } from "@/lib/preferencias-notificacion";
import type { PreferenciasNotificacion } from "@/lib/types";

export async function actualizarPreferencia(
  categoria: keyof PreferenciasNotificacion,
  clave: string,
  valor: boolean,
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const { data: perfil } = await supabase
    .from("perfiles")
    .select("preferencias_notificacion")
    .eq("id", user.id)
    .single();

  const actuales =
    (perfil?.preferencias_notificacion as PreferenciasNotificacion | null) ??
    PREFERENCIAS_POR_DEFECTO;

  const actualizadas: PreferenciasNotificacion = {
    ...actuales,
    [categoria]: { ...actuales[categoria], [clave]: valor },
  };

  const { error } = await supabase
    .from("perfiles")
    .update({ preferencias_notificacion: actualizadas })
    .eq("id", user.id);

  if (error) {
    console.error("error actualizando preferencia de notificacion:", error);
    return;
  }

  revalidatePath("/notificaciones");
}
