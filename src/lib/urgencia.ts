import type { NivelUrgencia } from "./types";

const MS_POR_DIA = 1000 * 60 * 60 * 24;

export function diasRestantes(fechaLimiteISO: string, ahora: Date = new Date()): number {
  const fechaLimite = new Date(fechaLimiteISO);
  const diff = fechaLimite.getTime() - ahora.getTime();
  return Math.ceil(diff / MS_POR_DIA);
}

export function nivelUrgencia(dias: number): NivelUrgencia {
  if (dias <= 2) return "critico";
  if (dias <= 7) return "proximo";
  return "con-margen";
}

export function unidadDias(dias: number): string {
  return Math.abs(dias) === 1 ? "día" : "días";
}
