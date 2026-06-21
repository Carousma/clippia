"use client";

import { useState, useTransition } from "react";
import { Switch } from "./switch";
import { actualizarPreferencia } from "@/app/(app)/notificaciones/actions";
import type { PreferenciasNotificacion } from "@/lib/types";

interface PreferenciaToggleProps {
  categoria: keyof PreferenciasNotificacion;
  clave: string;
  valorInicial: boolean;
}

export function PreferenciaToggle({ categoria, clave, valorInicial }: PreferenciaToggleProps) {
  const [on, setOn] = useState(valorInicial);
  const [, startTransition] = useTransition();

  function alternar() {
    const nuevoValor = !on;
    setOn(nuevoValor);
    startTransition(() => {
      actualizarPreferencia(categoria, clave, nuevoValor);
    });
  }

  return <Switch on={on} onToggle={alternar} />;
}
