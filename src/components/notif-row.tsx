import { IconAlertTriangle, IconClock, IconCircleCheck, IconFileUpload } from "@tabler/icons-react";
import type { Notificacion, TipoNotificacion } from "@/lib/types";

const ESTILOS: Record<TipoNotificacion, { icono: typeof IconAlertTriangle; clase: string }> = {
  urgente: { icono: IconAlertTriangle, clase: "bg-coral/14 text-coral" },
  recordatorio: { icono: IconClock, clase: "bg-amber/14 text-amber" },
  completado: { icono: IconCircleCheck, clase: "bg-sage-bright/14 text-sage-bright" },
  extraccion: { icono: IconFileUpload, clase: "bg-amber/14 text-amber" },
};

export function NotifRow({ notificacion }: { notificacion: Notificacion }) {
  const { icono: Icono, clase } = ESTILOS[notificacion.tipo];

  return (
    <div className="flex items-start gap-4 border-b border-ink-line py-[18px] last:border-b-0">
      <div className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full ${clase}`}>
        <Icono size={16} />
      </div>
      <div>
        <div className="mb-0.5 text-sm font-medium">{notificacion.titulo}</div>
        <div className="text-[12.5px] text-muted">{notificacion.subtitulo}</div>
      </div>
      <span className="ml-auto font-mono text-[11.5px] whitespace-nowrap text-muted">
        {notificacion.hace}
      </span>
    </div>
  );
}
