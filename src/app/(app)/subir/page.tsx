import { IconFileUpload, IconFileText, IconCircleCheck, IconCheck } from "@tabler/icons-react";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Button } from "@/components/button";
import { ManualForm } from "@/components/manual-form";
import { createClient } from "@/lib/supabase/server";
import { obtenerCursos } from "@/lib/data/compromisos";

const compromisosDetectadosMock = [
  { titulo: "Proyecto: modelo entidad-relación", fecha: "28 jun" },
  { titulo: "Examen parcial — normalización", fecha: "14 jul" },
  { titulo: "Sustentación final del proyecto", fecha: "02 ago" },
];

export default async function SubirPage() {
  const supabase = await createClient();
  const cursos = await obtenerCursos(supabase);

  return (
    <section>
      <PageHeader
        title="Subir compromisos"
        subtitle="Desde un archivo o escribiéndolos a mano"
      />

      <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[1.1fr_1fr]">
        <Panel
          title="Subir syllabus o guía"
          description="La IA lee el documento y extrae fechas, títulos y descripciones automáticamente. (Próximamente — todavía no está conectada la IA.)"
        >
          <div className="cursor-pointer rounded-[10px] border-[1.5px] border-dashed border-ink-line px-5 py-[38px] text-center transition-colors hover:border-coral hover:bg-coral/4">
            <IconFileUpload size={30} className="mx-auto mb-2.5 text-coral" />
            <div className="mb-1 text-sm font-medium">
              Arrastra tu PDF, Word o imagen aquí
            </div>
            <div className="text-xs text-muted">o haz clic para buscar en tu equipo</div>
          </div>

          <div className="mt-3.5 flex items-center gap-2.5 rounded-[10px] border border-ink-line bg-ink px-3 py-2.5 text-[13px]">
            <IconFileText size={16} className="text-sage-bright" />
            <span className="flex-1">syllabus_bases_de_datos.pdf</span>
            <span className="text-[11.5px] text-muted">2.1 MB</span>
          </div>

          <div className="mt-4 border-t border-ink-line pt-4">
            <div className="mb-2.5 text-[13px] text-muted">Compromisos detectados</div>
            {compromisosDetectadosMock.map((item) => (
              <div
                key={item.titulo}
                className="flex items-center gap-2.5 py-[7px] text-[13px]"
              >
                <IconCircleCheck size={15} className="text-sage-bright" />
                <span className="flex-1">{item.titulo}</span>
                <span className="font-mono text-[11.5px] text-muted">{item.fecha}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button disabled>
              <IconCheck size={16} />
              Confirmar y guardar
            </Button>
            <Button variant="ghost" disabled>
              Editar antes de guardar
            </Button>
          </div>
        </Panel>

        <Panel
          title="Agregar manualmente"
          description="Para esa entrega que el profesor solo mencionó en clase."
        >
          <ManualForm cursos={cursos} />
        </Panel>
      </div>
    </section>
  );
}
