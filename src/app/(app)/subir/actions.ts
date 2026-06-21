"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface EstadoCompromiso {
  mensaje: string;
}

export async function crearCompromiso(
  _estadoPrevio: EstadoCompromiso,
  formData: FormData,
): Promise<EstadoCompromiso> {
  const cursoId = String(formData.get("cursoId") ?? "");
  const cursoNuevo = String(formData.get("cursoNuevo") ?? "").trim();
  const titulo = String(formData.get("titulo") ?? "").trim();
  const fecha = String(formData.get("fecha") ?? "");
  const hora = String(formData.get("hora") ?? "") || "23:59";
  const descripcion = String(formData.get("descripcion") ?? "").trim();

  if (!titulo) return { mensaje: "Escribe un título para la entrega." };
  if (!fecha) return { mensaje: "Escoge una fecha límite." };
  if (!cursoId && !cursoNuevo) return { mensaje: "Escoge un curso o crea uno nuevo." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let idCurso = cursoId;

  if (!idCurso) {
    const { data: curso, error: errorCurso } = await supabase
      .from("cursos")
      .insert({ nombre: cursoNuevo, usuario_id: user.id })
      .select("id")
      .single();

    if (errorCurso || !curso) {
      console.error("error creando curso:", errorCurso);
      return { mensaje: "No pudimos crear el curso. Intenta de nuevo." };
    }
    idCurso = curso.id;
  }

  const fechaLimite = new Date(`${fecha}T${hora}:00`).toISOString();

  const { error } = await supabase.from("compromisos").insert({
    curso_id: idCurso,
    usuario_id: user.id,
    titulo,
    descripcion: descripcion || null,
    fecha_limite: fechaLimite,
    origen: "manual",
  });

  if (error) {
    console.error("error creando compromiso:", error);
    return { mensaje: "No pudimos guardar el compromiso. Intenta de nuevo." };
  }

  redirect("/");
}
