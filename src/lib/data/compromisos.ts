import type { SupabaseClient } from "@supabase/supabase-js";
import type { Compromiso, Curso } from "@/lib/types";
import { etiquetaFecha } from "@/lib/formato-fecha";

interface FilaCompromiso {
  id: string;
  titulo: string;
  descripcion: string | null;
  fecha_limite: string;
  estado: "pendiente" | "completado";
  origen: "manual" | "extraido";
  cursos: { nombre: string } | null;
}

export async function obtenerCompromisosPendientes(
  supabase: SupabaseClient,
): Promise<Compromiso[]> {
  const { data, error } = await supabase
    .from("compromisos")
    .select("id, titulo, descripcion, fecha_limite, estado, origen, cursos(nombre)")
    .eq("estado", "pendiente")
    .order("fecha_limite", { ascending: true });

  if (error || !data) return [];

  return (data as unknown as FilaCompromiso[]).map((fila) => ({
    id: fila.id,
    curso: fila.cursos?.nombre ?? "Sin curso",
    titulo: fila.titulo,
    descripcion: fila.descripcion ?? "",
    fechaLimite: fila.fecha_limite,
    etiquetaFecha: etiquetaFecha(fila.fecha_limite),
    estado: fila.estado,
    origen: fila.origen,
  }));
}

export async function obtenerCursos(supabase: SupabaseClient): Promise<Curso[]> {
  const { data, error } = await supabase.from("cursos").select("id, nombre").order("nombre");
  if (error || !data) return [];
  return data;
}

export async function obtenerEstadisticasEntregas(
  supabase: SupabaseClient,
): Promise<{ aTiempo: number; total: number }> {
  const { data, error } = await supabase
    .from("compromisos")
    .select("fecha_limite, completado_en")
    .eq("estado", "completado");

  if (error || !data) return { aTiempo: 0, total: 0 };

  const total = data.length;
  const aTiempo = data.filter(
    (fila) => fila.completado_en && new Date(fila.completado_en) <= new Date(fila.fecha_limite),
  ).length;

  return { aTiempo, total };
}
