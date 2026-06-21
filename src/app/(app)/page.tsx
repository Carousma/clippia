import { PageHeader } from "@/components/page-header";
import { UserChip } from "@/components/user-chip";
import { StatCard } from "@/components/stat-card";
import { SectionLabel } from "@/components/section-label";
import { TimelineRow } from "@/components/timeline-row";
import { createClient } from "@/lib/supabase/server";
import { obtenerCompromisosPendientes, obtenerCursos } from "@/lib/data/compromisos";
import { diasRestantes } from "@/lib/urgencia";

export default async function DashboardPage() {
  const supabase = await createClient();
  const [compromisos, cursos] = await Promise.all([
    obtenerCompromisosPendientes(supabase),
    obtenerCursos(supabase),
  ]);

  const ordenados = [...compromisos].sort(
    (a, b) => diasRestantes(a.fechaLimite) - diasRestantes(b.fechaLimite),
  );

  const en48Horas = ordenados.filter((c) => diasRestantes(c.fechaLimite) <= 2).length;
  const estaSemana = ordenados.filter((c) => {
    const dias = diasRestantes(c.fechaLimite);
    return dias > 2 && dias <= 7;
  }).length;
  const proximasDosSemanas = ordenados.filter((c) => {
    const dias = diasRestantes(c.fechaLimite);
    return dias > 7 && dias <= 14;
  }).length;

  return (
    <section>
      <PageHeader title="Próximas entregas" subtitle="Lo que viene, ordenado por urgencia">
        <UserChip />
      </PageHeader>

      <div className="mb-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <StatCard numero={en48Horas} etiqueta="Vencen en 48 horas" tono="urgent" />
        <StatCard numero={estaSemana} etiqueta="Esta semana" tono="warn" />
        <StatCard numero={proximasDosSemanas} etiqueta="Próximas dos semanas" tono="calm" />
        <StatCard numero={cursos.length} etiqueta="Cursos activos" />
      </div>

      <SectionLabel>Línea de tiempo</SectionLabel>
      {ordenados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-line py-14 text-center text-sm text-muted">
          Todavía no tienes compromisos. Agrega uno desde{" "}
          <span className="text-paper">Subir compromisos</span>.
        </div>
      ) : (
        <div className="relative pl-1.5">
          <div className="absolute top-2 bottom-2 left-[29px] w-px bg-ink-line" />
          {ordenados.map((compromiso) => (
            <TimelineRow key={compromiso.id} compromiso={compromiso} />
          ))}
        </div>
      )}
    </section>
  );
}
