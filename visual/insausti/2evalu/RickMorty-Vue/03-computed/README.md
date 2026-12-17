# 03 · Filtro local con computed

## Punto de partida

`02b-personaje-card`.

## Qué vas a aprender

Derivar la lista visible con `computed` a partir de los datos descargados y el estado seleccionado.

## Archivos y cambios

1. Añade en `src/components/Personajes.vue` un selector enlazado a `estado` con `v-model`.
2. Define `personajesFiltrados` con `computed` y `.filter()`. Usa ese array en `v-for` y su longitud en el contador.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Busca `Rick` y observa la petición en Red. Cambia el selector a Vivo y luego a Todos. Las tarjetas y el contador cambian a partir de los datos que ya están en el navegador, sin otra petición de listado.

Para compilar la etapa, ejecuta `npm run build`.
