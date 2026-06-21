const FORMATO_HORA = new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" });
const FORMATO_DIA_SEMANA = new Intl.DateTimeFormat("es-CO", { weekday: "long" });
const FORMATO_FECHA_CORTA = new Intl.DateTimeFormat("es-CO", { day: "2-digit", month: "short" });

function esMismoDia(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}

export function etiquetaFecha(fechaISO: string, ahora: Date = new Date()): string {
  const fecha = new Date(fechaISO);
  const hora = FORMATO_HORA.format(fecha);

  const mañana = new Date(ahora);
  mañana.setDate(mañana.getDate() + 1);

  if (esMismoDia(fecha, ahora)) return `Hoy, ${hora}`;
  if (esMismoDia(fecha, mañana)) return `Mañana, ${hora}`;

  const diffDias = Math.round((fecha.getTime() - ahora.getTime()) / 86_400_000);
  if (diffDias > 1 && diffDias < 7) {
    const dia = FORMATO_DIA_SEMANA.format(fecha);
    return `${dia.charAt(0).toUpperCase()}${dia.slice(1)}, ${hora}`;
  }

  return FORMATO_FECHA_CORTA.format(fecha).replace(".", "");
}

function conDosCeros(n: number): string {
  return String(n).padStart(2, "0");
}

export function paraInputFecha(fechaISO: string): { fecha: string; hora: string } {
  const fecha = new Date(fechaISO);
  return {
    fecha: `${fecha.getFullYear()}-${conDosCeros(fecha.getMonth() + 1)}-${conDosCeros(fecha.getDate())}`,
    hora: `${conDosCeros(fecha.getHours())}:${conDosCeros(fecha.getMinutes())}`,
  };
}
