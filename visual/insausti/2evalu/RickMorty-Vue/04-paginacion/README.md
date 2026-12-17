# 04 · Paginación de la API

## Punto de partida

`03-computed`.

## Qué vas a aprender

Pedir una página concreta y utilizar los datos de `respuesta.data.info`.

## Archivos y cambios

1. En `src/components/Personajes.vue`, usa la opción `params` de Axios para enviar juntos `name` y `page`. Guarda el número de página y el nombre de la última búsqueda enviada.
2. Guarda `respuesta.data.info`. Muestra `info.pages` y usa `info.prev` e `info.next` para habilitar los botones.
3. Haz que `anterior()` y `siguiente()` cambien la página y carguen los datos. En `buscar()`, guarda el nombre y vuelve a la página 1 antes de pedir el listado.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Avanza a la página 2 y vuelve. Comprueba en Red el valor de `page` y los botones disponibles. Desde la página 2, busca `Rick` y comprueba que vuelves a la 1. Cambia el estado para filtrar localmente esa página.

Para compilar la etapa, ejecuta `npm run build`.
