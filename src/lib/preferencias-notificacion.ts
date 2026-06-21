import type { PreferenciasNotificacion } from "./types";

export const PREFERENCIAS_POR_DEFECTO: PreferenciasNotificacion = {
  intervalos: { "7d": true, "3d": true, "24h": true },
  canales: { email: true, push: true },
};
