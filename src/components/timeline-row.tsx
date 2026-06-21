import Link from "next/link";
import { IconPencil } from "@tabler/icons-react";
import type { Compromiso } from "@/lib/types";
import { diasRestantes, nivelUrgencia } from "@/lib/urgencia";
import { UrgencyStamp } from "./urgency-stamp";
import { CompletarButton } from "./completar-button";

export function TimelineRow({ compromiso }: { compromiso: Compromiso }) {
  const dias = diasRestantes(compromiso.fechaLimite);
  const nivel = nivelUrgencia(dias);

  return (
    <div className="grid grid-cols-[58px_1fr_auto_auto_auto] items-center gap-[18px] py-4">
      <UrgencyStamp dias={dias} nivel={nivel} />
      <div>
        <div className="mb-0.5 text-[11.5px] tracking-wide text-muted uppercase">
          {compromiso.curso}
        </div>
        <div className="text-[15.5px] font-medium">{compromiso.titulo}</div>
        <div className="mt-0.5 max-w-[480px] text-[13px] text-muted">
          {compromiso.descripcion}
        </div>
      </div>
      <span className="rounded-full border border-ink-line px-2.5 py-1 text-[11px] whitespace-nowrap text-muted">
        {compromiso.etiquetaFecha}
      </span>
      <Link
        href={`/compromisos/${compromiso.id}`}
        title="Editar compromiso"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-line text-muted transition-colors hover:border-coral hover:text-coral"
      >
        <IconPencil size={14} />
      </Link>
      <CompletarButton compromisoId={compromiso.id} />
    </div>
  );
}
