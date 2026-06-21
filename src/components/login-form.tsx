"use client";

import { useActionState } from "react";
import { IconPaperclip } from "@tabler/icons-react";
import { solicitarMagicLink, type EstadoMagicLink } from "@/app/login/actions";
import { Button } from "./button";
import { fieldClass } from "./field";
import { sufijosPermitidosTexto } from "@/lib/email-domain";

const ESTADO_INICIAL: EstadoMagicLink = { ok: false, mensaje: "" };

export function LoginForm() {
  const [estado, formAction, enviando] = useActionState(solicitarMagicLink, ESTADO_INICIAL);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-[380px] rounded-2xl border border-ink-line bg-ink-soft p-8 text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-coral">
          <IconPaperclip size={22} stroke={2.4} className="text-ink" />
        </div>
        <div className="font-display mb-1 text-xl font-semibold">ClippIA</div>
        <div className="mb-6 text-sm text-muted">
          Ingresa con tu correo universitario ({sufijosPermitidosTexto()})
        </div>

        {estado.ok ? (
          <div className="rounded-md border border-sage bg-sage/10 px-4 py-3 text-sm text-sage-bright">
            {estado.mensaje}
          </div>
        ) : (
          <form action={formAction}>
            <input
              autoFocus
              type="email"
              name="email"
              placeholder="nombre@miuniversidad.edu.co"
              className={`${fieldClass} mb-3 text-center`}
            />
            {estado.mensaje ? (
              <div className="mb-3 text-left text-[12.5px] text-coral">{estado.mensaje}</div>
            ) : null}
            <Button type="submit" disabled={enviando} className="w-full justify-center">
              {enviando ? "Enviando..." : "Enviar enlace de acceso"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
