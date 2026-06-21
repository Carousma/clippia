"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { esCorreoAcademico, sufijosPermitidosTexto } from "@/lib/email-domain";

export interface EstadoMagicLink {
  ok: boolean;
  mensaje: string;
}

export async function solicitarMagicLink(
  _estadoPrevio: EstadoMagicLink,
  formData: FormData,
): Promise<EstadoMagicLink> {
  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    return { ok: false, mensaje: "Escribe tu correo." };
  }

  if (!esCorreoAcademico(email)) {
    return {
      ok: false,
      mensaje: `Usa tu correo universitario (termina en ${sufijosPermitidosTexto()}).`,
    };
  }

  const origin = (await headers()).get("origin");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: origin ?? undefined },
  });

  if (error) {
    console.error("signInWithOtp error:", error.status, error.code, error.message);
    return { ok: false, mensaje: "No pudimos enviar el enlace. Intenta de nuevo." };
  }

  return { ok: true, mensaje: `Te enviamos un enlace de acceso a ${email}. Revisa tu bandeja.` };
}
