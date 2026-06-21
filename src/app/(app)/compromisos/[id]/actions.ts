"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface EstadoEdicion {
  mensaje: string;
}

export async function actualizarCompromiso(
  compromisoId: string,
  _estadoPrevio: EstadoEdicion,
  formData: FormData,
): Promise<EstadoEdicion> {
  const cursoId = String(formData.get("cursoId") ?? "");
  const titulo = String(formData.get("titulo") ?? "").trim();
  const fecha = String(formData.get("fecha") ?? "");
  const hora = String(formData.get("hora") ?? "") || "23:59";
  const descripcion = String(formData.get("descripcion") ?? "").trim();

  if (!titulo) return { mensaje: "Escribe un título para la entrega." };
  if (!fecha) return { mensaje: "Escoge una fecha límite." };
  if (!cursoId) return { mensaje: "Escoge un curso." };

  const supabase = await createClient();
  const fechaLimite = new Date(`${fecha}T${hora}:00`).toISOString();

  const { error } = await supabase
    .from("compromisos")
    .update({
      curso_id: cursoId,
      titulo,
      descripcion: descripcion || null,
      fecha_limite: fechaLimite,
    })
    .eq("id", compromisoId);

  if (error) {
    console.error("error actualizando compromiso:", error);
    return { mensaje: "No pudimos guardar los cambios. Intenta de nuevo." };
  }

  revalidatePath("/");
  redirect("/");
}

export async function eliminarCompromiso(compromisoId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("compromisos").delete().eq("id", compromisoId);

  if (error) {
    console.error("error eliminando compromiso:", error);
    return;
  }

  revalidatePath("/");
  redirect("/");
}
