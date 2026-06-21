-- ClippIA: esquema inicial. Ejecutar en el SQL Editor de Supabase.
-- auth.users ya lo gestiona Supabase Auth; "perfiles" guarda los datos propios
-- de cada estudiante (nombre para mostrar) referenciando ese id.

create table if not exists public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text,
  preferencias_notificacion jsonb not null default '{
    "intervalos": {"7d": true, "3d": true, "24h": true},
    "canales": {"email": true, "push": true}
  }'::jsonb,
  creado_en timestamptz not null default now()
);

alter table public.perfiles enable row level security;

drop policy if exists "Los usuarios ven su propio perfil" on public.perfiles;
create policy "Los usuarios ven su propio perfil"
  on public.perfiles for select
  using (auth.uid() = id);

drop policy if exists "Los usuarios actualizan su propio perfil" on public.perfiles;
create policy "Los usuarios actualizan su propio perfil"
  on public.perfiles for update
  using (auth.uid() = id);

-- Crea automáticamente una fila de perfil (sin nombre) cuando alguien se registra.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.perfiles (id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Resto del modelo de datos (compromisos, cursos, documentos, notificaciones).
-- Aún no está conectado a las pantallas (siguen usando datos mock); se deja
-- listo para cuando se reemplace el mock por consultas reales.

create table if not exists public.cursos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  nombre text not null,
  creado_en timestamptz not null default now()
);

create table if not exists public.compromisos (
  id uuid primary key default gen_random_uuid(),
  curso_id uuid not null references public.cursos (id) on delete cascade,
  usuario_id uuid not null references auth.users (id) on delete cascade,
  titulo text not null,
  descripcion text,
  fecha_limite timestamptz not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'completado')),
  origen text not null default 'manual' check (origen in ('manual', 'extraido')),
  completado_en timestamptz,
  creado_en timestamptz not null default now()
);

create table if not exists public.documentos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  curso_id uuid references public.cursos (id) on delete set null,
  nombre_archivo text not null,
  url_storage text not null,
  contenido_extraido text,
  creado_en timestamptz not null default now()
);

create table if not exists public.notificaciones_enviadas (
  id uuid primary key default gen_random_uuid(),
  compromiso_id uuid not null references public.compromisos (id) on delete cascade,
  tipo text not null check (tipo in ('7d', '3d', '24h')),
  enviado_en timestamptz not null default now()
);

alter table public.cursos enable row level security;
alter table public.compromisos enable row level security;
alter table public.documentos enable row level security;
alter table public.notificaciones_enviadas enable row level security;

drop policy if exists "Los usuarios gestionan sus propios cursos" on public.cursos;
create policy "Los usuarios gestionan sus propios cursos"
  on public.cursos for all
  using (auth.uid() = usuario_id);

drop policy if exists "Los usuarios gestionan sus propios compromisos" on public.compromisos;
create policy "Los usuarios gestionan sus propios compromisos"
  on public.compromisos for all
  using (auth.uid() = usuario_id);

drop policy if exists "Los usuarios gestionan sus propios documentos" on public.documentos;
create policy "Los usuarios gestionan sus propios documentos"
  on public.documentos for all
  using (auth.uid() = usuario_id);

drop policy if exists "Los usuarios ven notificaciones de sus propios compromisos" on public.notificaciones_enviadas;
create policy "Los usuarios ven notificaciones de sus propios compromisos"
  on public.notificaciones_enviadas for select
  using (
    exists (
      select 1 from public.compromisos
      where compromisos.id = notificaciones_enviadas.compromiso_id
        and compromisos.usuario_id = auth.uid()
    )
  );
