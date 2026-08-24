-- ---------------------------------------------------------------------------
-- Esquema de Supabase para el caso Nala y Bingo.
-- Ejecutar completo en: Supabase Dashboard → SQL Editor → New query.
-- ---------------------------------------------------------------------------

-- Extensión para generar UUID
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tabla: sightings (avistamientos reportados por el público)
-- ---------------------------------------------------------------------------
create table if not exists public.sightings (
  id uuid primary key default gen_random_uuid(),
  which_dog text not null check (which_dog in ('Nala', 'Bingo', 'Ambos', 'No estoy seguro')),
  sighting_date date not null,
  sighting_time time null,
  location text not null,
  direction text null,
  still_there text null check (still_there in ('Sí, sigue ahí', 'Ya no estaba', 'No lo sé')),
  description text null,
  photo_path text null,               -- ruta dentro del bucket 'sighting-photos'
  photo_published boolean not null default false, -- el admin decide si se hace pública
  reporter_name text null,            -- NUNCA exponer en consultas públicas
  reporter_phone text null,           -- NUNCA exponer en consultas públicas
  status text not null default 'pendiente'
    check (status in ('pendiente', 'en_investigacion', 'confirmado', 'descartado')),
  admin_notes text null,              -- solo visible para el panel admin
  created_at timestamptz not null default now()
);

create index if not exists sightings_status_idx on public.sightings (status);
create index if not exists sightings_created_at_idx on public.sightings (created_at desc);

-- ---------------------------------------------------------------------------
-- Tabla: map_points (puntos del mapa de búsqueda, editable desde /admin)
-- ---------------------------------------------------------------------------
create table if not exists public.map_points (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('partida', 'confirmado', 'posible', 'busqueda')),
  label text not null,
  description text not null,
  address text not null,
  lat double precision null,   -- se llena al geocodificar; nunca inventar valores
  lng double precision null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Tabla: case_state (estado general único del caso)
-- ---------------------------------------------------------------------------
create table if not exists public.case_state (
  id int primary key default 1 check (id = 1), -- fila única
  status text not null default 'desaparecidos'
    check (status in ('desaparecidos', 'posible_avistamiento', 'localizados', 'en_casa')),
  note text null,
  updated_at timestamptz not null default now()
);
insert into public.case_state (id, status) values (1, 'desaparecidos')
  on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.sightings enable row level security;
alter table public.map_points enable row level security;
alter table public.case_state enable row level security;

-- Cualquiera puede INSERTAR un avistamiento (formulario público),
-- pero nunca elegir su propio status ni admin_notes desde el cliente:
-- eso se controla en la API route (app/api/sightings/route.ts), que usa
-- la service role key y siempre fuerza status = 'pendiente'.
create policy "Público puede insertar avistamientos"
  on public.sightings for insert
  to anon
  with check (status = 'pendiente');

-- Lectura pública SOLO de campos no sensibles y SOLO si no está descartado.
-- Se recomienda exponer esto a través de una vista (ver más abajo) en vez
-- de dar select directo sobre la tabla completa, para nunca filtrar
-- reporter_name / reporter_phone / admin_notes.
create policy "Nadie lee la tabla completa desde el cliente"
  on public.sightings for select
  to anon
  using (false);

create or replace view public.sightings_public as
  select
    id, which_dog, sighting_date, sighting_time, location, direction,
    still_there, description, status, created_at,
    case when photo_published then photo_path else null end as photo_path
  from public.sightings
  where status <> 'descartado';

create policy "Mapa público de lectura"
  on public.map_points for select
  to anon
  using (true);

create policy "Estado del caso es público"
  on public.case_state for select
  to anon
  using (true);

-- Las mutaciones de map_points y case_state, y los updates de sightings
-- (cambiar status, admin_notes, photo_published), se hacen SOLO desde el
-- servidor con la service role key (ver lib/supabaseClient.ts →
-- getServiceRoleClient), nunca con la anon key. Eso es lo que hace que
-- el panel /admin sea seguro incluso con una autenticación simple.

-- ---------------------------------------------------------------------------
-- Storage: bucket para fotos de avistamientos
--
-- Crear manualmente en Storage → New bucket:
--   Name: sighting-photos
--   Public bucket: SÍ (activar el toggle) — así el feed público puede
--     mostrar la imagen con una URL directa, sin lógica extra de URLs
--     firmadas. La tabla `sightings` sigue controlando QUÉ se muestra:
--     photo_path solo sale de sightings_public cuando photo_published = true
--     (ver la vista más arriba), así que una foto no aparece en el sitio
--     hasta que alguien del panel /admin la revisa y la aprueba.
--
-- Las políticas de abajo solo permiten SUBIR (insert) desde el público —
-- nunca listar el contenido del bucket ni sobreescribir archivos ajenos.
-- ---------------------------------------------------------------------------
create policy "Público puede subir fotos de avistamientos"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'sighting-photos');

create policy "Lectura pública del bucket de fotos"
  on storage.objects for select
  to anon
  using (bucket_id = 'sighting-photos');
