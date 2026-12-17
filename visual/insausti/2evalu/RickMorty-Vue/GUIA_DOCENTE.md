# Guía docente de Rick and Morty

Cada etapa es un proyecto independiente para 2.º de DAW. En clase, parte de la carpeta anterior y compara el resultado con la carpeta de la etapa que estás explicando. Ejecuta `npm ci` y `npm run dev` desde esa carpeta. Usa la pestaña Red del navegador para seguir las peticiones de Axios.

## 01 · Axios

**Partida.** Reconstrucción del ejemplo del apartado 4.3.5 de los apuntes.

**Concepto y cambios.** En `src/App.vue`, guarda el listado, el nombre, la carga y el error con `ref`. Usa `onMounted` para la primera petición. El formulario enlaza el nombre con `v-model` y construye la URL de búsqueda con `encodeURIComponent`. Lee `respuesta.data.results` después de `await axios.get(url)` y recorre el array con `v-for`.

**Comprobación.** Busca `Rick` y localiza `name=Rick` en Red. Prueba un nombre con espacios o un `&` y comprueba cómo se codifica. Busca un nombre inventado para ver el mensaje de lista vacía. La API devuelve 404 en ese caso.

## 02 · Componentes básicos

**Partida.** `01-axios`.

**Concepto y cambios.** Divide la plantilla en `src/components/Cabecera.vue`, `Personajes.vue` y `PiePagina.vue`. Mueve también el script del catálogo a `Personajes.vue`. Importa y usa los tres componentes en `src/App.vue`.

**Comprobación.** Repite la búsqueda de 01 y localiza qué componente contiene el formulario y realiza la petición.

## 02B · Tarjeta reutilizable

**Partida.** `02-componentes`.

**Concepto y cambios.** Extrae la plantilla de cada tarjeta a `src/components/PersonajeCard.vue` y declara `defineProps(['personaje'])`. En `src/components/Personajes.vue`, usa `v-for` para crear las instancias, `:key` para identificarlas y `:personaje` para pasar los datos a cada tarjeta.

**Comprobación.** Añade el ID temporalmente al marcado de la tarjeta. El cambio se refleja en todas las instancias.

## 03 · Filtro local con computed

**Partida.** `02b-personaje-card`.

**Concepto y cambios.** En `src/components/Personajes.vue`, enlaza el selector de estado y calcula `personajesFiltrados` con `computed`. Usa ese array para las tarjetas y su longitud para el contador.

**Comprobación.** Busca `Rick` y observa el GET. Cambia entre Vivo, Muerto y Todos y comprueba que cambian las tarjetas y el contador a partir de la respuesta ya descargada.

## 04 · Paginación de la API

**Partida.** `03-computed`.

**Concepto y cambios.** En `src/components/Personajes.vue`, envía juntos `name` y `page` con la opción `params` de Axios. Guarda el número de página y `respuesta.data.info`. Los botones usan `info.prev` e `info.next`; el indicador usa `info.pages`. `buscar()` aplica el nombre y vuelve a la página 1. `anterior()` y `siguiente()` usan el nombre de la última búsqueda enviada.

**Comprobación.** Avanza a la página 2, escribe un nombre en el campo y pulsa Anterior sin enviarlo. La petición conserva la búsqueda aplicada. Pulsa Buscar para aplicar el texto nuevo en la página 1. Compara el número de tarjetas visibles con `info.count`, que cuenta todas las coincidencias en la API.

## 05 · Rutas simples con Vue Router

**Partida.** `04-paginacion`.

**Concepto y cambios.** Crea el router en `src/router/index.js` con `createRouter` y `createWebHistory`. Asocia `/`, `/personajes` y `/acerca-de` a sus componentes de `src/views/`. Registra el router en `src/main.js`. Sitúa `RouterView` en `src/App.vue` y añade los enlaces `RouterLink` a `src/components/Cabecera.vue`. `PersonajesView.vue` incorpora el catálogo de 04.

**Comprobación.** Cambia de vista y observa la URL y la cabecera. Recarga `/personajes` y repite la búsqueda y la paginación.

## 06 · Parámetro de ruta y detalle

**Partida.** `05-router-rutas-simples`.

**Concepto y cambios.** Añade `/personajes/:id` en `src/router/index.js` y el enlace con el ID en `src/components/PersonajeCard.vue`. En `src/views/DetalleView.vue`, toma el identificador de `route.params.id` con `useRoute()` y pide el personaje con Axios al montar la vista. Añade el enlace Volver al catálogo.

**Comprobación.** Abre una ficha, compara el ID de la ruta con el de la petición y vuelve al catálogo. Abre una URL de detalle directamente, por ejemplo `/personajes/2`, y recárgala.

## 07A · Búsquedas mediante enlaces

**Partida.** `06-router-params`.

**Concepto y cambios.** En `src/components/Personajes.vue`, sustituye el campo de búsqueda por tres `RouterLink` que llevan a `/personajes?nombre=rick`, `/personajes?nombre=morty` y `/personajes`. Usa `useRoute()` y observa solo `route.query.nombre`. Con `immediate: true`, la lista se carga también al entrar directamente por la URL. Cada nuevo nombre empieza en la página 1. Conserva la paginación local del catálogo y el filtro de estado con `computed`.

En `src/components/PersonajeCard.vue` y `src/views/DetalleView.vue`, pasa la consulta en ambos enlaces para conservar el nombre al visitar una ficha.

**Comprobación.** Pulsa Rick, Morty y Todos los nombres. Relaciona el cambio en la URL con la petición en Red. Cambia de página y aplica el filtro de estado. La consulta conserva el nombre. Abre una ficha y vuelve al catálogo para recuperar esa búsqueda.

## 07B · Formulario y paginación en la URL

**Partida.** `07a-router-query-basico`.

**Concepto y cambios.** En `src/components/Personajes.vue`, sigue la ejecución en este orden:

1. Buscar, Anterior y Siguiente llaman a `router.push()`. Buscar aplica el formulario desde la página 1. Al paginar, los filtros se toman de la URL.
2. Un solo `watch(() => route.query, ...)` lee la nueva consulta y actualiza `nombre`, `estado` y `pagina`. Los filtros ausentes se dejan vacíos y la página predeterminada es 1. `Number()` convierte su valor cuando llega como texto.
3. El watcher llama a `cargarPersonajes()`. Axios envía `name`, `status` y `page`. Guarda `results` e `info` para mostrar las tarjetas y habilitar los botones.

Los enlaces del catálogo y de la ficha conservan la consulta completa.

**Comprobación.** Busca personajes vivos y avanza a la página 2. Edita el nombre sin enviar el formulario y cambia de página. Observa que Axios sigue usando el nombre aplicado. Recarga, abre una ficha y vuelve al catálogo. Comprueba que se recuperan los dos filtros y la página. Prueba también Atrás y Adelante.

## Diferencias entre 07A y 07B

| Acción | 07A | 07B |
| --- | --- | --- |
| Aplicar el nombre | `RouterLink` con un valor predefinido | Formulario enviado con `router.push()` |
| Observar la URL | `route.query.nombre` | `route.query` completa |
| Filtrar por estado | El navegador filtra los personajes descargados | La API recibe `status` al pulsar Buscar |
| Paginar | El catálogo guarda la página localmente | La página se guarda en `route.query.pagina` |
| Recuperar la búsqueda al recargar o volver desde una ficha | Se conserva el nombre y se vuelve a la página 1 | Se conservan el nombre, el estado y la página |

En 06, `/personajes/2` identifica un recurso mediante `route.params.id`. En 07A, `/personajes?nombre=rick` añade un criterio de búsqueda. En 07B, la consulta puede describir el catálogo completo, por ejemplo `/personajes?nombre=rick&estado=alive&pagina=2`.

Consulta [VALIDACION.md](VALIDACION.md) para ver las comprobaciones realizadas.
