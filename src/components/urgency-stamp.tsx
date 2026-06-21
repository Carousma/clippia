import type { NivelUrgencia } from "@/lib/types";
import { unidadDias } from "@/lib/urgencia";

const ESTILOS: Record<NivelUrgencia, { borde: string; texto: string; grosor: string }> = {
  critico: { borde: "border-coral", texto: "text-coral", grosor: "border-[2.5px]" },
  proximo: { borde: "border-amber", texto: "text-amber", grosor: "border-2" },
  "con-margen": { borde: "border-sage", texto: "text-sage-bright", grosor: "border-2" },
};

interface UrgencyStampProps {
  dias: number;
  nivel: NivelUrgencia;
}

export function UrgencyStamp({ dias, nivel }: UrgencyStampProps) {
  const estilo = ESTILOS[nivel];
  return (
    <div
      className={`relative z-10 flex h-[58px] w-[58px] shrink-0 -rotate-[35deg] flex-col items-center justify-center rounded-full border-t-transparent bg-ink-soft ${estilo.borde} ${estilo.grosor} ${
        nivel === "critico" ? "animate-urgency-pulse" : ""
      }`}
    >
      <span className={`rotate-[35deg] font-mono text-lg leading-none font-bold ${estilo.texto}`}>
        {dias}
      </span>
      <span className="mt-0.5 rotate-[35deg] text-[8px] tracking-wide text-muted uppercase">
        {unidadDias(dias)}
      </span>
    </div>
  );
}
