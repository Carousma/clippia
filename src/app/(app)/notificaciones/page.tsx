import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { NotifRow } from "@/components/notif-row";
import { PreferenciaToggle } from "@/components/preferencia-toggle";
import { notificacionesMock } from "@/lib/mock-data";
import { PREFERENCIAS_POR_DEFECTO } from "@/lib/preferencias-notificacion";
import { createClient } from "@/lib/supabase/server";
import type { PreferenciasNotificacion } from "@/lib/types";

const FILAS = [
  {
    categoria: "intervalos" as const,
    clave: "7d",
    etiqueta: "7 días antes",
    detalle: "Primer aviso, sin presión",
  },
  {
    categoria: "intervalos" as const,
    clave: "3d",
    etiqueta: "3 días antes",
    detalle: "Recordatorio de seguimiento",
  },
  {
    categoria: "intervalos" as const,
    clave: "24h",
    etiqueta: "24 horas antes",
    detalle: "Aviso urgente",
  },
  {
    categoria: "canales" as const,
    clave: "email",
    etiqueta: "Correo electrónico",
    detalle: "Copia de cada aviso a tu correo",
  },
  {
    categoria: "canales" as const,
    clave: "push",
    etiqueta: "Notificación push",
    detalle: "Directo al navegador o celular",
  },
];

export default async function NotificacionesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: perfil } = user
    ? await supabase
        .from("perfiles")
        .select("preferencias_notificacion")
        .eq("id", user.id)
        .single()
    : { data: null };

  const preferencias: PreferenciasNotificacion =
    (perfil?.preferencias_notificacion as PreferenciasNotificacion | null) ??
    PREFERENCIAS_POR_DEFECTO;

  return (
    <section>
      <PageHeader
        title="Notificaciones"
        subtitle="Avisos antes de cada entrega, a tu manera"
      />

      <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Recientes">
          {notificacionesMock.map((notificacion) => (
            <NotifRow key={notificacion.id} notificacion={notificacion} />
          ))}
        </Panel>

        <Panel title="Preferencias de aviso" description="Cuándo y cómo quieres que te recordemos">
          {FILAS.map((fila) => (
            <div
              key={`${fila.categoria}-${fila.clave}`}
              className="flex items-center justify-between border-b border-ink-line py-[13px] last:border-b-0"
            >
              <div>
                <div className="text-[13.5px]">{fila.etiqueta}</div>
                <div className="mt-0.5 text-[11.5px] text-muted">{fila.detalle}</div>
              </div>
              <PreferenciaToggle
                categoria={fila.categoria}
                clave={fila.clave}
                valorInicial={
                  (preferencias[fila.categoria] as Record<string, boolean>)[fila.clave]
                }
              />
            </div>
          ))}
        </Panel>
      </div>
    </section>
  );
}
