# 07B · Formulario y paginación en la URL

## Punto de partida

[07A](../07a-router-query-basico/README.md), que aplica búsquedas predefinidas por nombre mediante enlaces.

## Qué vas a aprender

Usar `router.push()` para aplicar el formulario y cambiar de página, y un único `watch()` para cargar los datos a partir de la URL.

## Archivos y cambios

El cambio se concentra en `src/components/Personajes.vue`:

1. `buscar()` escribe en la URL el nombre, el estado y la página 1. `anterior()` y `siguiente()` toman los filtros aplicados de `route.query` y cambian la página. Las tres funciones llaman a `router.push()`.
2. `watch(() => route.query, ...)` se ejecuta al entrar gracias a `immediate: true` y reacciona a cada cambio de consulta. Recupera `nombre`, `estado` y `pagina`, con valores predeterminados de texto vacío y página 1. `Number()` convierte la página de la URL para poder sumarle o restarle 1.
3. El watcher llama a `cargarPersonajes()`. Axios envía `name`, `status` y `page`. La respuesta actualiza las tarjetas y la información que habilita Anterior y Siguiente.

Los enlaces entre tarjeta, ficha y catálogo conservan la consulta, que ahora contiene los dos filtros y la página.

## Ejecutar y comprobar

Desde esta carpeta, ejecuta:

```bash
npm ci
npm run dev
```

Busca `Rick`, elige Vivo y aplica la búsqueda. Avanza a la página 2. Escribe otro nombre sin pulsar Buscar y vuelve a la página anterior. La petición conserva el nombre aplicado en la URL. Recarga, abre una ficha y vuelve al catálogo. Comprueba que se recuperan los filtros y la página.

Para compilar la etapa, ejecuta `npm run build`.
