import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { obtenerCursos } from "@/lib/data/compromisos";
import { paraInputFecha } from "@/lib/formato-fecha";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { EditarForm } from "@/components/editar-form";
import { EliminarButton } from "@/components/eliminar-button";

export default async function EditarCompromisoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: compromiso }, cursos] = await Promise.all([
    supabase
      .from("compromisos")
      .select("id, titulo, descripcion, fecha_limite, curso_id")
      .eq("id", id)
      .single(),
    obtenerCursos(supabase),
  ]);

  if (!compromiso) notFound();

  const { fecha, hora } = paraInputFecha(compromiso.fecha_limite);

  return (
    <section>
      <PageHeader
        title="Editar compromiso"
        subtitle="Ajusta los detalles o bórralo si ya no aplica"
      />

      <div className="max-w-[480px]">
        <Panel title="Detalles">
          <EditarForm
            compromisoId={compromiso.id}
            cursoIdActual={compromiso.curso_id}
            titulo={compromiso.titulo}
            descripcion={compromiso.descripcion ?? ""}
            fecha={fecha}
            hora={hora}
            cursos={cursos}
          />
          <div className="mt-4 border-t border-ink-line pt-4">
            <EliminarButton compromisoId={compromiso.id} />
          </div>
        </Panel>
      </div>
    </section>
  );
}
