type StatTone = "urgent" | "warn" | "calm" | "default";

const TONOS: Record<StatTone, string> = {
  urgent: "text-coral",
  warn: "text-amber",
  calm: "text-sage-bright",
  default: "text-paper",
};

interface StatCardProps {
  numero: number;
  etiqueta: string;
  tono?: StatTone;
}

export function StatCard({ numero, etiqueta, tono = "default" }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-ink-line bg-ink-soft p-[18px]">
      <div className={`font-mono text-[28px] font-semibold ${TONOS[tono]}`}>
        {numero}
      </div>
      <div className="mt-1 text-[12.5px] text-muted">{etiqueta}</div>
    </div>
  );
}
