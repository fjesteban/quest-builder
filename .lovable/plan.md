
# Editor de historias guiadas (panel admin)

Primera fase: solo el panel de administrador para diseñar la historia mediante un canvas de workflow con Drawflow. Sin backend, todo en localStorage. Una única historia. Reglas D20 simplificadas (definidas para que los nodos sepan qué configurar, aunque el modo jugador llegará en una fase posterior).

## Alcance de esta fase

Incluye:
- Panel admin con canvas Drawflow y paleta lateral de nodos arrastrables.
- Tres tipos de nodo: Situación, Combate, Fin de partida.
- Edición de propiedades de cada nodo en un panel lateral derecho.
- Gestión de enemigos (catálogo reutilizable) para nodos de Combate.
- Configuración global de la historia (título, atributos iniciales del jugador, vida inicial).
- Guardado/carga automática en localStorage + import/export JSON.
- Marcar un nodo como "inicio" de la historia.

No incluye (fase posterior):
- Modo jugador, tiradas en vivo, sistema de combate jugable, autenticación, multi-historia.

## Reglas D20 (sólo para configurar nodos ahora)

- Atributos: Fuerza, Agilidad, Carisma, Inteligencia (rango 1–10, modificador = atributo − 5).
- Vida (HP): valor entero, configurable en la historia.
- Tirada de chequeo: 1d20 + modificador del atributo elegido vs Dificultad (DC, 5–25).
- Combate por turnos: ataque = 1d20 + Fuerza vs Defensa enemigo; daño = 1d6 + modificador. Huida = 1d20 + Agilidad vs DC del enemigo.

## Tipos de nodo y campos

- Situación
  - Texto descriptivo.
  - Imagen opcional (URL).
  - ¿Requiere tirada? (sí/no). Si sí: atributo (Fuerza/Agilidad/Carisma/Inteligencia) + DC.
  - Lista de Opciones (mín. 1). Cada opción tiene: etiqueta + un puerto de salida que enlaza al siguiente nodo. Si hay tirada, las opciones se etiquetan también como “éxito” / “fallo” (2 salidas fijas) en lugar de lista libre — el admin elige el modo al crear.

- Combate
  - Selector de enemigo del catálogo (nombre, HP, Fuerza, Defensa, daño, DC de huida).
  - Texto introductorio.
  - 3 salidas fijas: Victoria, Derrota, Huida.

- Fin de partida
  - Texto del desenlace.
  - Tipo: victoria / derrota / neutro (sólo cosmético).
  - Sin salidas.

## Layout del panel admin

```text
+-------------------------------------------------------------+
| Header: título historia · Guardar · Exportar · Importar     |
+----------+--------------------------------------+-----------+
| Paleta   | Canvas Drawflow                       | Inspector|
| nodos    | (zoom, pan, conexiones)               | del nodo |
| + tabs:  |                                       | seleccion|
| Enemigos |                                       | ado      |
| Ajustes  |                                       |          |
+----------+--------------------------------------+-----------+
```

- Paleta izquierda: 3 cards arrastrables (Situación, Combate, Fin) + pestañas para Enemigos y Ajustes de historia.
- Canvas: Drawflow ocupa el centro, fondo cuadriculado, controles de zoom.
- Inspector derecho: aparece al seleccionar un nodo; edita sus campos. Cambios se reflejan en la caja del canvas (título + resumen).

## Persistencia

- `localStorage` claves:
  - `story:current` → JSON con `{ meta, attributes, hp, enemies[], drawflow }` (drawflow se serializa con `editor.export()`).
  - Autosave con debounce al editar.
- Botones Exportar (descarga JSON) e Importar (carga JSON).

## Detalles técnicos

- Dependencia: `bun add drawflow` + tipos comunitarios `@types/drawflow` (si no, declaración manual en `src/types/drawflow.d.ts`).
- Drawflow requiere su CSS: importarlo en el componente del editor.
- TanStack Start: ruta única `src/routes/admin.tsx` (editor) y `src/routes/index.tsx` redirige o muestra landing simple con enlace a `/admin`.
- Componentes:
  - `src/components/admin/StoryEditor.tsx` (orquesta Drawflow + estado).
  - `src/components/admin/NodePalette.tsx`.
  - `src/components/admin/NodeInspector.tsx`.
  - `src/components/admin/EnemyManager.tsx`.
  - `src/components/admin/StorySettings.tsx`.
- Estado: store ligero (Zustand o `useState` + context) con la lista de nodos por id y la metadata extendida que Drawflow no cubre nativamente.
- Drawflow se inicializa en `useEffect` sobre un `ref`; los nodos se registran como HTML simple con `data-node-id`. La info rica (texto, opciones, enemigo) vive en nuestro store, indexada por id de Drawflow.
- Conexiones: cada salida es un puerto Drawflow; el nº de puertos de salida se actualiza al cambiar opciones (Situación) o queda fijo (Combate=3, Fin=0).
- Validaciones suaves: avisar si hay nodos sin conectar, si no hay nodo de inicio, o si una salida queda vacía.
- Diseño: usar tokens semánticos de `src/styles.css` y componentes shadcn (Button, Card, Tabs, Input, Textarea, Select, Dialog).

## Criterios de aceptación

- Puedo arrastrar los 3 tipos de nodo desde la paleta al canvas y conectarlos.
- Puedo editar cada nodo en el inspector y los cambios se guardan automáticamente.
- Puedo crear/editar/borrar enemigos y asignarlos en nodos de Combate.
- Puedo recargar la página y la historia sigue ahí.
- Puedo exportar la historia a JSON y reimportarla.
- Puedo marcar un nodo como inicio.
