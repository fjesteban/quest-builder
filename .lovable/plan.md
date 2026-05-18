
# Autenticación y persistencia multiusuario en Supabase

Activar Lovable Cloud y mover todos los datos del editor (historias, items, enemigos) al backend, con login por email/contraseña, biblioteca personal de items/enemigos, publicación de historias y valoraciones 1–5.

## 1. Backend (Lovable Cloud)

Activar Lovable Cloud. Habilitar Auth con email/contraseña (sin confirmación de email para facilitar pruebas; activable después).

### Esquema

- `profiles` — `id (uuid, FK auth.users, PK)`, `display_name text`, `avatar_url text`, `created_at`. Trigger `on_auth_user_created` inserta fila automáticamente.
- `items` — `id uuid PK`, `owner_id uuid (auth.users)`, `name`, `type`, `description`, `modifiers jsonb`, `hp_modifier int`, `consumable bool`, `image text`, `created_at`.
- `enemies` — `id uuid PK`, `owner_id`, `name`, `hp`, `strength`, `defense`, `damage`, `flee_dc`, `image`, `created_at`.
- `stories` — `id uuid PK`, `owner_id`, `title`, `meta jsonb` (initialHp, atributos, inventario inicial, startNodeId), `nodes jsonb`, `drawflow jsonb`, `enemy_ids uuid[]`, `item_ids uuid[]` (los referenciados desde nodos), `is_published bool default false`, `published_at`, `updated_at`.
- `story_ratings` — `story_id`, `user_id`, `rating int 1..5`, `created_at`. PK compuesta `(story_id, user_id)`. Vista materializada o columnas calculadas en `stories` actualizadas por trigger para `avg_rating` y `rating_count`.

### RLS

- `profiles`: select público (para mostrar autor); update solo propio.
- `items`, `enemies`: select/insert/update/delete solo `owner_id = auth.uid()`. Además select público cuando se accede vía una historia publicada (se resuelve sirviendo los items/enemigos embebidos en la respuesta del runtime de juego, ver §3).
- `stories`: owner CRUD completo; select público cuando `is_published = true`.
- `story_ratings`: select público; insert/update/delete solo del propio `user_id`; check `rating between 1 and 5`. Trigger recalcula agregados en `stories`.

## 2. Cambios en la app

### Rutas nuevas

- `/login`, `/signup`, `/account` (editar nombre/avatar/logout).
- `/_authenticated.tsx` layout con `beforeLoad` redirige a `/login` si no hay sesión.
- `/admin` y `/admin/stories/$id` pasan bajo `_authenticated` (lista de historias del usuario + editor por id).
- `/play/$id` público: carga historia publicada por id.
- `/explore`: catálogo público de historias publicadas con búsqueda y media de valoración.
- `/` landing actualizada con CTA login/registro y enlace a explorar.

### Editor (admin)

- Selector de historia activa o creación de nueva (ya no historia única).
- `ItemManager` y `EnemyManager` operan sobre la biblioteca global del usuario (Supabase) en vez de localStorage. El selector dentro de nodos lista todos los items/enemigos del usuario.
- Botón "Publicar / Despublicar" en el editor.
- Al guardar, se recogen los `itemId`/`enemyId` referenciados por los nodos y se almacenan en `item_ids`/`enemy_ids` para servir el snapshot al jugar.

### Play mode

- `/play/$id` carga la historia + items + enemigos referenciados en una sola query (server function con `supabaseAdmin` filtrando por `is_published`).
- Bajo la ficha del personaje, widget de valoración 1–5 estrellas (solo para usuarios autenticados; muestra media siempre).

### Estado

- `story-store.ts` deja de ser singleton localStorage. Se reescribe como hook por historia: `useStoryEditor(storyId)` con TanStack Query (`getStory`, `updateStory` con debounce). Se mantienen los tipos en `story-types.ts`.
- Migración: se descarta el contenido de localStorage al primer login (se borra `story:current`).

## 3. Server functions

- `src/lib/stories.functions.ts`: `listMyStories`, `getStoryForEdit`, `createStory`, `updateStory`, `deleteStory`, `publishStory`, `unpublishStory`, `getPublishedStory` (público, incluye items/enemigos embebidos), `listPublishedStories`.
- `src/lib/library.functions.ts`: CRUD `items` y `enemies` del usuario actual (middleware `requireSupabaseAuth`).
- `src/lib/ratings.functions.ts`: `rateStory({storyId, rating})`, `getMyRating(storyId)`.

## 4. Pasos de implementación

1. Activar Lovable Cloud y configurar auth email/password.
2. Crear esquema + RLS + triggers de profile y agregados de rating.
3. Generar clientes Supabase y middleware de auth.
4. Crear `/login`, `/signup`, `/account` y layout `_authenticated`.
5. Crear server functions de stories, library y ratings.
6. Refactor de `story-store` → hooks con TanStack Query.
7. Adaptar `StoryEditor`, `ItemManager`, `EnemyManager`, `NodeInspector` al nuevo modelo.
8. Lista de historias `/admin`, edición `/admin/stories/$id`, publicación.
9. `/play/$id` y `/explore` con valoraciones.
10. Pulir landing y navegación con sesión.

## Notas técnicas

- Drawflow se serializa tal cual en `drawflow jsonb`.
- Avatar se guarda como URL (storage de Supabase opcional en una segunda iteración; primera versión acepta URL en el formulario de cuenta).
- Sin confirmación de email para acelerar pruebas (configurable después).
- Sin migración desde localStorage: al loguearse por primera vez se limpia.
