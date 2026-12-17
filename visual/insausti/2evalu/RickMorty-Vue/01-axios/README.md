# 01 · Axios

## Punto de partida

Reconstruimos el ejemplo del apartado 4.3.5 de los apuntes en `src/App.vue`.

## Qué vas a aprender

Pedir datos con `axios.get` y `async/await`, guardarlos en un `ref` y mostrarlos con `v-for`.

## Archivos y cambios

1. Crea los `ref` para el listado, el nombre, la carga y el error. Enlaza el campo de búsqueda con `v-model`.
2. Construye la URL con `?name=` y `encodeURIComponent`. Guarda `respuesta.data.results` en el listado.
3. Llama a la misma función desde `onMounted` y al enviar el formulario.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Abre el catálogo y comprueba que aparecen los primeros personajes. Busca `Rick & Morty` y revisa en la pestaña Red del navegador que el nombre completo viaja como un solo parámetro. Prueba también con `Rick` y con un nombre sin coincidencias.

Para compilar la etapa, ejecuta `npm run build`.
