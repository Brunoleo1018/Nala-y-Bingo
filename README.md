# Buscamos a Nala y Bingo

Centro digital de búsqueda y difusión para Nala y Bingo, dos perros (cruza de
French Poodle con Maltés) desaparecidos el 22 de agosto de 2026 en
Tlalnepantla, Estado de México.

Next.js 14 (App Router) + TypeScript + Tailwind CSS, listo para desplegar en
Vercel y conectar a Supabase.

## 1. Correr en local

```bash
npm install
cp .env.example .env.local   # llena las variables que ya tengas (ver abajo)
npm run dev
```

Abre http://localhost:3000. Sin ninguna variable de entorno configurada, el
sitio funciona igual: el formulario de avistamientos envía por WhatsApp, el
panel /admin pide una contraseña que no existe todavía (avisa en pantalla) y
el feed público muestra un estado vacío explicando que falta conectar la
base de datos.

## 2. Conectar Supabase (base de datos + fotos)

1. Crea un proyecto en https://supabase.com (plan gratuito es suficiente
   para empezar).
2. Ve a **SQL Editor** y corre completo el archivo `supabase/schema.sql` de
   este repo. Crea las tablas `sightings`, `map_points`, `case_state`, la
   vista pública `sightings_public` y las políticas de RLS.
3. Ve a **Storage** y crea un bucket privado llamado `sighting-photos`.
4. Ve a **Project Settings → API** y copia:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (¡nunca la expongas en
     el cliente ni la subas a git!)
5. Pega esos valores en `.env.local` (local) y en Vercel → Project Settings
   → Environment Variables (producción).

Con eso: el formulario público guarda cada reporte con `status: 'pendiente'`,
el feed de la sección "Avistamientos" empieza a mostrar reportes reales, y
`/admin` puede leer y actualizar todo.

## 3. Fotos reales de Nala y Bingo

Ahora mismo se usan siluetas ilustrativas marcadas como "Foto pendiente" —
a propósito, para no inventar fotografías. Instrucciones para reemplazarlas
en `public/images/LEEME.md`.

## 4. Panel administrativo

Define `ADMIN_PASSWORD` en tus variables de entorno y entra en `/admin`.
Desde ahí puedes:

- Ver todos los reportes (incluye datos privados del reportante, que nunca
  se muestran en la página pública).
- Cambiar el estado de cada reporte (Pendiente / En investigación /
  Confirmado / Descartado).
- Agregar notas internas.
- Decidir si la foto de un reporte se publica.
- Eliminar reportes falsos o spam.
- Agregar nuevos puntos al mapa de búsqueda.
- Cambiar el estado general del caso (🔴 Desaparecidos / 🟡 Posible
  avistamiento / 🟢 Localizados / ✅ En casa), que se refleja arriba de
  toda la página.

Es autenticación simple (una sola contraseña compartida), suficiente para
un equipo pequeño de confianza. La arquitectura (`lib/adminAuth.ts`) está
aislada para poder cambiarla por Supabase Auth (magic link o email +
password) sin tocar el resto del panel.

## 5. Desplegar en Vercel

```bash
npm i -g vercel   # si no lo tienes
vercel
```

O conecta el repositorio directamente desde https://vercel.com/new. Agrega
ahí las mismas variables de entorno de `.env.example`. Al terminar, define
`NEXT_PUBLIC_SITE_URL` con tu dominio final — se usa en metadata, OG,
sitemap.xml, robots.txt y el código QR.

## 6. SEO

- `app/layout.tsx`: title, description, keywords, Open Graph y Twitter Card
  ya están optimizados con las variaciones de búsqueda relevantes ("Nala y
  Bingo perdidos", "perros perdidos Tlalnepantla", "perros perdidos
  Tequexquináhuac", etc.).
- `app/sitemap.ts` y `app/robots.ts` se generan automáticamente en
  `/sitemap.xml` y `/robots.txt`.
- Agrega `public/og-image.jpg` (1200×630, con fotos reales) y descomenta
  las líneas `images:` en `app/layout.tsx` para que el preview de
  WhatsApp/Facebook/X se vea completo.
- El JSON-LD (`app/page.tsx` → puedes agregar un `<script type="application/
  ld+json">` con los datos del caso si quieres reforzarlo más allá de la
  metadata nativa de Next.js).

## 7. Estructura

```
app/
  page.tsx              → landing (todas las secciones)
  admin/page.tsx         → panel administrativo
  admin/actions.ts        → server actions (login, cambiar estado, etc.)
  ficha/page.tsx          → ficha imprimible A4, ruta directa
  api/sightings/route.ts  → POST de reportes públicos
  sitemap.ts, robots.ts
components/               → un componente por sección de la página
lib/
  caseData.ts             → única fuente de verdad de los datos del caso
  mapPoints.ts             → puntos del mapa (direcciones, no coordenadas
                              inventadas — se geocodifican en vivo)
  types.ts, shareMessages.ts, supabaseClient.ts, adminAuth.ts
supabase/schema.sql        → esquema completo listo para copiar y pegar
```

## 8. Por qué no hay coordenadas fijas en el mapa

A propósito. Un pin mal ubicado en un caso de búsqueda real puede mandar a
la gente al lugar equivocado. En vez de inventar coordenadas, `SearchMap`
geocodifica las direcciones reales del caso en el navegador de quien visita
la página, contra la API pública de OpenStreetMap Nominatim, y cachea el
resultado. Para más volumen de tráfico, se recomienda geocodificar una vez
en el servidor y guardar `lat`/`lng` directamente en `lib/mapPoints.ts` (o
en la tabla `map_points` de Supabase).
