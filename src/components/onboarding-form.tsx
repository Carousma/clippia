"use client";

import { useActionState } from "react";
import { IconPaperclip } from "@tabler/icons-react";
import { guardarNombre, type EstadoOnboarding } from "@/app/onboarding/actions";
import { Button } from "./button";
import { fieldClass } from "./field";

const ESTADO_INICIAL: EstadoOnboarding = { mensaje: "" };

export function OnboardingForm() {
  const [estado, formAction, enviando] = useActionState(guardarNombre, ESTADO_INICIAL);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <form
        action={formAction}
        className="w-full max-w-[380px] rounded-2xl border border-ink-line bg-ink-soft p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-coral">
          <IconPaperclip size={22} stroke={2.4} className="text-ink" />
        </div>
        <div className="font-display mb-1 text-xl font-semibold">ClippIA</div>
        <div className="mb-6 text-sm text-muted">Ya verificamos tu correo. ¿Cómo te llamas?</div>
        <input
          autoFocus
          name="nombre"
          placeholder="Ej. María José"
          className={`${fieldClass} mb-3 text-center`}
        />
        {estado.mensaje ? (
          <div className="mb-3 text-left text-[12.5px] text-coral">{estado.mensaje}</div>
        ) : null}
        <Button type="submit" disabled={enviando} className="w-full justify-center">
          {enviando ? "Guardando..." : "Continuar"}
        </Button>
      </form>
    </div>
  );
}
