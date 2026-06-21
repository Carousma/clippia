"use client";

import { useSession } from "@/lib/session-context";
import { iniciales } from "@/lib/iniciales";

export function UserChip() {
  const { nombre, cerrarSesion } = useSession();

  return (
    <button
      type="button"
      onClick={cerrarSesion}
      title="Cerrar sesión"
      className="flex items-center gap-2.5 rounded-full border border-ink-line bg-ink-soft py-2 pr-3.5 pl-2 transition-colors hover:border-coral"
    >
      <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-sage text-xs font-semibold text-ink">
        {iniciales(nombre)}
      </div>
      <div className="text-left">
        <div className="text-[13px] font-medium">{nombre}</div>
        <div className="text-[11px] text-muted">Estudiante</div>
      </div>
    </button>
  );
}
