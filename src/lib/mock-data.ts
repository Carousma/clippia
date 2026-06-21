import type { Compromiso, Curso, MensajeChat, Notificacion } from "./types";

function dentroDe(dias: number, hora: string): string {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  const [h, m] = hora.split(":").map(Number);
  fecha.setHours(h, m, 0, 0);
  return fecha.toISOString();
}

export const cursosMock: Curso[] = [
  { id: "estructuras", nombre: "Estructuras de datos" },
  { id: "economia", nombre: "Economía general" },
  { id: "bases-de-datos", nombre: "Bases de datos" },
  { id: "ingles", nombre: "Inglés técnico" },
  { id: "fisica", nombre: "Física II" },
];

export const compromisosMock: Compromiso[] = [
  {
    id: "c1",
    curso: "Estructuras de datos",
    titulo: "Entrega taller: árboles balanceados",
    descripcion:
      "Implementación de AVL en Java + informe de complejidad. Sustentación oral el mismo día.",
    fechaLimite: dentroDe(1, "23:59"),
    etiquetaFecha: "Mañana, 11:59 p.m.",
    estado: "pendiente",
    origen: "extraido",
  },
  {
    id: "c2",
    curso: "Economía general",
    titulo: "Ensayo: inflación y política monetaria",
    descripcion: "Mínimo 1500 palabras, normas APA, incluir caso colombiano reciente.",
    fechaLimite: dentroDe(2, "18:00"),
    etiquetaFecha: "Miér, 6:00 p.m.",
    estado: "pendiente",
    origen: "manual",
  },
  {
    id: "c3",
    curso: "Bases de datos",
    titulo: "Proyecto: modelo entidad-relación",
    descripcion: "Diagrama ER + script SQL de creación, entrega en grupo de 3 personas.",
    fechaLimite: dentroDe(5, "23:59"),
    etiquetaFecha: "Sábado, 11:59 p.m.",
    estado: "pendiente",
    origen: "extraido",
  },
  {
    id: "c4",
    curso: "Inglés técnico",
    titulo: "Quiz oral — unidad 4",
    descripcion: "Vocabulario técnico de ingeniería, 10 minutos por estudiante.",
    fechaLimite: dentroDe(6, "09:00"),
    etiquetaFecha: "Domingo, 9:00 a.m.",
    estado: "pendiente",
    origen: "manual",
  },
  {
    id: "c5",
    curso: "Estructuras de datos",
    titulo: "Parcial 2 — recursión y árboles",
    descripcion: "Cubre del capítulo 4 al 7 de la guía del curso.",
    fechaLimite: dentroDe(12, "23:59"),
    etiquetaFecha: "19 jul",
    estado: "pendiente",
    origen: "extraido",
  },
];

export function saludoChatMock(nombre: string): MensajeChat {
  return {
    id: "m1",
    autor: "bot",
    texto: `Hola ${nombre}. Tienes el taller de árboles AVL para mañana. ¿Quieres que repasemos el algoritmo de rotación o prefieres ayuda con el informe de complejidad?`,
  };
}

export const mensajesChatMock: MensajeChat[] = [
  {
    id: "m2",
    autor: "usuario",
    texto: "¿Me explicas la diferencia entre rotación simple y doble en AVL?",
  },
  {
    id: "m3",
    autor: "bot",
    texto:
      'Claro. Una rotación simple corrige un desbalance cuando ocurre en el mismo lado del hijo y el nieto (caso izquierda-izquierda o derecha-derecha). Una rotación doble se necesita cuando el desbalance "zigzaguea" entre lados (izquierda-derecha o derecha-izquierda), y por eso requiere dos rotaciones simples combinadas. ¿Te armo un ejemplo paso a paso con números?',
  },
];

export const sugerenciasMock: string[] = [
  "Resume el capítulo 4 de mi guía",
  "Hazme 5 preguntas de práctica",
  "Revisa mi ensayo de economía",
  "Crea un plan de estudio para el parcial",
];

export const documentosContextoMock: string[] = [
  "syllabus_estructuras.pdf",
  "guia_avl_clase6.pdf",
  "apuntes_economia.docx",
];

export const notificacionesMock: Notificacion[] = [
  {
    id: "n1",
    tipo: "urgente",
    titulo: "El taller de árboles AVL vence en 24 horas",
    subtitulo: "Estructuras de datos · aún no marcas avance",
    hace: "hace 2 h",
  },
  {
    id: "n2",
    tipo: "recordatorio",
    titulo: "Te quedan 3 días para el ensayo de economía",
    subtitulo: "Economía general · 1500 palabras, normas APA",
    hace: "hace 1 d",
  },
  {
    id: "n3",
    tipo: "completado",
    titulo: "Marcaste como entregado: laboratorio de física",
    subtitulo: "Física II · a tiempo, 4 días antes del límite",
    hace: "hace 3 d",
  },
  {
    id: "n4",
    tipo: "extraccion",
    titulo: "Se detectaron 3 compromisos nuevos",
    subtitulo: "Desde syllabus_bases_de_datos.pdf",
    hace: "hace 5 d",
  },
];
