# 07A · Búsquedas mediante enlaces

## Punto de partida

`06-router-params`.

## Qué vas a aprender

Añadir una consulta a un `RouterLink` y leerla con `useRoute()` y `route.query.nombre`.

## Archivos y cambios

1. En `src/components/Personajes.vue`, sustituye el campo de texto por tres enlaces. Rick lleva a `/personajes?nombre=rick`, Morty a `/personajes?nombre=morty` y Todos los nombres vuelve a `/personajes`.
2. Observa `route.query.nombre` con `watch()` e `immediate: true`. Al entrar o cambiar de nombre, carga la primera página. Axios envía el nombre de la URL y el número de página local. El estado sigue filtrando las tarjetas descargadas en el navegador.
3. En `src/components/PersonajeCard.vue` y `src/views/DetalleView.vue`, conserva la consulta en los enlaces de ida y vuelta para recuperar el nombre aplicado.

## Ejecutar y comprobar

Desde esta carpeta, ejecuta:

```bash
npm ci
npm run dev
```

En Personajes, pulsa Rick, Morty y Todos los nombres. Observa cómo cambia la URL y revisa el parámetro `name` en la pestaña Red. Abre directamente `/personajes?nombre=rick` y recarga. Avanza una página y cambia el estado. Ambos valores se gestionan dentro del catálogo. Abre una ficha y vuelve para recuperar la búsqueda por nombre en la primera página.

Para compilar la etapa, ejecuta `npm run build`.

En [07B](../07b-router-query-completo/README.md), el formulario y los botones de página escribirán en la consulta.
