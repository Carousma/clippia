const SUFIJOS_POR_DEFECTO = [".edu.co"];

function sufijosPermitidos(): string[] {
  const raw = process.env.NEXT_PUBLIC_ALLOWED_EMAIL_SUFFIXES;
  if (!raw) return SUFIJOS_POR_DEFECTO;
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function esCorreoAcademico(email: string): boolean {
  const limpio = email.trim().toLowerCase();
  return sufijosPermitidos().some((sufijo) => limpio.endsWith(sufijo));
}

export function sufijosPermitidosTexto(): string {
  return sufijosPermitidos().join(", ");
}
