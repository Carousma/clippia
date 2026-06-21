export type NivelUrgencia = "critico" | "proximo" | "con-margen";

export type EstadoCompromiso = "pendiente" | "completado";

export type OrigenCompromiso = "manual" | "extraido";

export interface Compromiso {
  id: string;
  curso: string;
  titulo: string;
  descripcion: string;
  fechaLimite: string; // ISO 8601
  etiquetaFecha: string;
  estado: EstadoCompromiso;
  origen: OrigenCompromiso;
}

export interface Curso {
  id: string;
  nombre: string;
}

export interface MensajeChat {
  id: string;
  autor: "bot" | "usuario";
  texto: string;
}

export type TipoNotificacion = "urgente" | "recordatorio" | "completado" | "extraccion";

export interface Notificacion {
  id: string;
  tipo: TipoNotificacion;
  titulo: string;
  subtitulo: string;
  hace: string;
}

export interface PreferenciasNotificacion {
  intervalos: {
    "7d": boolean;
    "3d": boolean;
    "24h": boolean;
  };
  canales: {
    email: boolean;
    push: boolean;
  };
}
