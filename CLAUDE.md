@AGENTS.md

# ClippIA — Asistente académico

## Qué es

ClippIA es una aplicación web para estudiantes universitarios. Permite subir
"compromisos académicos" (entregas, parciales, talleres) con su fecha y
descripción, consultar un asistente de IA con contexto de esos compromisos y
del material de los cursos, y recibir notificaciones antes de cada fecha
límite.

Nombre: ClippIA — guiño al asistente Clippy de Microsoft Office.

## Funcionalidades principales (MVP)

1. **Dashboard de próximas entregas**: lista de compromisos ordenada por
   urgencia (días restantes), agrupada visualmente por nivel de urgencia
   (crítico ≤2 días, próximo ≤7 días, con margen >7 días).
2. **Subir compromisos** de dos formas:
   - **Automática**: el usuario sube un archivo (PDF, Word o imagen de un
     syllabus/guía). La IA extrae título, fecha límite y descripción de cada
     entrega detectada, y se muestran para que el usuario confirme o edite
     antes de guardar.
   - **Manual**: formulario con curso, título, fecha, hora y descripción.
3. **Asistente IA conversacional**: chat que responde preguntas académicas
   usando como contexto los documentos que el estudiante ha subido (syllabus,
   apuntes) y sus compromisos activos. Debe poder, por ejemplo: explicar un
   tema, resumir un capítulo, generar preguntas de práctica, ayudar a
   planificar el estudio para un parcial.
4. **Notificaciones**: avisos automáticos antes de cada fecha límite, en
   intervalos configurables (por defecto: 7 días, 3 días, 24 horas antes).
   Canales: email (obligatorio) y push en navegador (opcional, fase 2).
   El usuario puede activar/desactivar cada intervalo y canal desde una
   pantalla de preferencias.

## Diseño y referencia visual

Hay un mockup HTML de referencia con el sistema de diseño completo (colores,
tipografía, layout de las 4 pantallas): `/home/caro-usma/Descargas/clippia-maqueta.html`.
Sigue esta identidad visual al construir los componentes reales, no inventes
un estilo nuevo.

Resumen del sistema de diseño:
- Fondo oscuro "tinta nocturna" (`#10182B`), texto claro tipo papel
  (`#F7F4EC`).
- Acento principal coral (`#FF5C39`) para urgencia/CTA, ámbar (`#E8A23D`)
  para "próximo", verde sage (`#3D7A63` / `#5FB596`) para "con margen" o
  completado.
- Tipografía: Space Grotesk (títulos/display), Inter (cuerpo), JetBrains Mono
  (fechas y números — refuerza la idea de cuenta regresiva).
- Elemento distintivo: el "sello de urgencia", un anillo circular con el
  número de días restantes, con un pequeño corte/notch en el borde superior
  (guiño sutil a la forma de un clip). Cambia de color según urgencia y
  pulsa sutilmente si quedan ≤2 días.
- 4 pantallas: Dashboard, Subir compromisos, Asistente IA, Notificaciones.

## Stack técnico

- **Frontend + backend**: Next.js (App Router), TypeScript.
- **Estilos**: Tailwind CSS, replicando los tokens de diseño de la maqueta
  (definir como variables CSS o config de Tailwind, no hardcodear colores
  sueltos).
- **Base de datos**: Supabase (Postgres + Auth + Storage para los archivos
  subidos).
- **IA**: API de Claude (Anthropic), llamada desde rutas del backend
  (Next.js API routes / Server Actions), nunca desde el cliente directamente
  (la API key no debe exponerse al navegador).
  - Para extracción de compromisos desde archivos: usar structured output
    (pedir a Claude que responda solo en JSON con un array de
    `{titulo, fecha, descripcion, curso}`).
  - Para el chat: enviar como contexto los compromisos activos del usuario y
    el contenido relevante de los documentos subidos.
- **Notificaciones por email**: Resend.
- **Notificaciones programadas**: revisar fechas límite y disparar avisos
  (cron job — Vercel Cron o un endpoint programado en Supabase).
- **Hosting**: Vercel (incluye el dominio propio una vez se conecte).

## Modelo de datos (borrador inicial)

- `usuarios`: id, nombre, email, preferencias_notificacion (json)
- `cursos`: id, usuario_id, nombre
- `compromisos`: id, curso_id, titulo, descripcion, fecha_limite, estado
  (pendiente/completado), origen (manual/extraido)
- `documentos`: id, usuario_id, curso_id, nombre_archivo, url_storage,
  contenido_extraido (texto, para dar contexto a la IA)
- `notificaciones_enviadas`: id, compromiso_id, tipo (7d/3d/24h), enviado_en

Esto es un punto de partida — ajustar libremente si surge una mejor
estructura al implementar.

## Cómo trabajar en este proyecto

- Pregúntame antes de tomar decisiones grandes de arquitectura si hay más de
  un camino razonable.
- Construye de forma incremental: primero estructura del proyecto y la
  pantalla de Dashboard con datos de ejemplo (mock), luego conecta Supabase,
  luego la IA, luego notificaciones.
- Usa TypeScript estricto y componentes reutilizables — esto va a crecer.
- No expongas claves de API (Anthropic, Supabase, Resend) en el código del
  cliente; todas van en variables de entorno (`.env.local`, que debe estar en
  `.gitignore`).
- Idioma de la interfaz: español.
