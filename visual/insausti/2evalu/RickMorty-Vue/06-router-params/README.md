# 06 · Parámetro de ruta y detalle

## Punto de partida

`05-router-rutas-simples`.

## Qué vas a aprender

Leer un identificador de una ruta dinámica con `useRoute()` y `route.params.id`.

## Archivos y cambios

1. En `src/router/index.js`, añade la ruta `/personajes/:id` y asóciala a `src/views/DetalleView.vue`.
2. En `src/components/PersonajeCard.vue`, enlaza a esa ruta con `params: { id: personaje.id }`.
3. En `DetalleView.vue`, usa `onMounted` para pedir el personaje con Axios y el ID de la ruta. Muestra la ficha con `respuesta.data` y añade el enlace Volver al catálogo.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Abre una ficha desde su tarjeta y localiza el ID en la URL y en la petición. Abre `/personajes/2` directamente, recarga y vuelve al catálogo con el enlace de la ficha.

Para compilar la etapa, ejecuta `npm run build`.
