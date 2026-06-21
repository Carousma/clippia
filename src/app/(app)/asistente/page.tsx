"use client";

import { IconFileText, IconArrowUp } from "@tabler/icons-react";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { ChatMessage } from "@/components/chat-message";
import {
  mensajesChatMock,
  saludoChatMock,
  sugerenciasMock,
  documentosContextoMock,
  cursosMock,
} from "@/lib/mock-data";
import { useSession } from "@/lib/session-context";

export default function AsistentePage() {
  const { nombre } = useSession();
  const mensajes = [saludoChatMock(nombre), ...mensajesChatMock];

  return (
    <section>
      <PageHeader
        title="Asistente IA"
        subtitle="Resuelve dudas usando tus propios compromisos como contexto"
      />

      <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[1.4fr_1fr]">
        <div className="flex h-[420px] flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft lg:h-[560px]">
          <div className="flex items-center gap-2.5 border-b border-ink-line px-5 py-4">
            <span className="h-2 w-2 rounded-full bg-sage-bright" />
            <div>
              <div className="text-sm font-medium">Asistente ClippIA</div>
              <div className="text-[11.5px] text-muted">
                Conoce tus {cursosMock.length} cursos activos
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-[22px]">
            {mensajes.map((mensaje) => (
              <ChatMessage key={mensaje.id} mensaje={mensaje} />
            ))}
          </div>

          <div className="flex gap-2.5 border-t border-ink-line px-[18px] py-3.5">
            <input
              type="text"
              placeholder="Escribe tu pregunta..."
              className="flex-1 rounded-full border border-ink-line bg-ink px-4 py-[11px] text-[13.5px] text-paper outline-none focus:border-coral"
            />
            <button
              aria-label="Enviar"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coral text-ink"
            >
              <IconArrowUp size={18} />
            </button>
          </div>
        </div>

        <div>
          <Panel
            title="Sugerencias rápidas"
            description="Basadas en lo que tienes pendiente"
            className="mb-[18px]"
          >
            <div className="flex flex-wrap gap-2">
              {sugerenciasMock.map((sugerencia) => (
                <button
                  key={sugerencia}
                  className="rounded-full border border-ink-line px-[13px] py-[7px] text-xs text-muted hover:border-coral hover:text-paper"
                >
                  {sugerencia}
                </button>
              ))}
            </div>
          </Panel>

          <Panel
            title="Contexto activo"
            description="Documentos que el asistente está usando para responder"
          >
            {documentosContextoMock.map((doc) => (
              <div key={doc} className="flex items-center gap-2.5 py-[7px] text-[13px]">
                <IconFileText size={15} className="text-sage-bright" />
                <span>{doc}</span>
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </section>
  );
}
