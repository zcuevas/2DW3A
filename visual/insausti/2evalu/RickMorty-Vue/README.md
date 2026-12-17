# Rick and Morty · Vue paso a paso

Ejemplo de aula de DWC (2.º DAW). Nueve proyectos completos e independientes que evolucionan el ejemplo del apartado 4.3.5 de los apuntes de Vue.

> La etapa 01 reconstruye el ejemplo del apartado 4.3.5 de los apuntes. La búsqueda construye la URL con `encodeURIComponent`. La opción `params` de Axios se introduce en la etapa 04, al añadir la paginación.

| Carpeta | Aprendizaje principal |
| --- | --- |
| [01-axios](01-axios/README.md) | Axios — punto de partida |
| [02-componentes](02-componentes/README.md) | Componentes — separar responsabilidades |
| [02b-personaje-card](02b-personaje-card/README.md) | Componentes — una tarjeta reutilizable por personaje |
| [03-computed](03-computed/README.md) | Computed — filtrar lo que ya tenemos |
| [04-paginacion](04-paginacion/README.md) | Paginación — consultar otras páginas |
| [05-router-rutas-simples](05-router-rutas-simples/README.md) | Vue Router — rutas simples |
| [06-router-params](06-router-params/README.md) | Vue Router — params y ficha |
| [07a-router-query-basico](07a-router-query-basico/README.md) | Vue Router — búsquedas predefinidas mediante enlaces |
| [07b-router-query-completo](07b-router-query-completo/README.md) | Vue Router — formulario y paginación en la URL |


## Empezar en cualquier paso

1. Descomprime el ZIP.
2. En VS Code abre la carpeta de la etapa que quieras explicar. Cada carpeta tiene un `package.json` y su propio `package-lock.json`.
3. Abre el terminal en esa carpeta. Por ejemplo, desde la carpeta raíz del material:

```bash
cd 03-computed
npm ci
npm run dev
```

4. Abre la URL real que imprime Vite (por defecto `http://localhost:5173`). Detén el servidor con `Ctrl+C` cuando cambies de etapa.

Node.js: versión 20.19+ en la rama 20 o 22.12+; se recomienda 22/24 LTS. El proyecto utiliza Vue 3, Composition API, `<script setup>`, JavaScript, Vite, Axios y Vue Router 4 desde la etapa 5. Las etapas 01 y 02 no utilizan props. A partir de 02B se usa una sola prop, `personaje`, para la tarjeta. No se utiliza Pinia, emits, TypeScript, Tailwind ni JSON Server. La conexión a Internet es necesaria para que la app consuma datos e imágenes de la API pública.

## Material docente

Consulta [GUIA_DOCENTE.md](GUIA_DOCENTE.md) para comparar etapas y preparar las demostraciones. Cada proyecto tiene su propio README. Las nueve carpetas son soluciones funcionales, no ejercicios vacíos. La etapa 02 se conserva para comparar la composición básica con la reutilización de tarjetas en 02B. Cópialas si quieres experimentar en clase; los originales quedan como puntos de partida y soluciones de referencia.

## Referencias

- [Apuntes de Vue, 4.3](https://daw-resources-fptxurdinaga.github.io/Vuejs_Apuntes_es-eu/4-http/4.3-axios/)
- [Rick and Morty API](https://rickandmortyapi.com/documentation)
- [Vue Router — parámetros dinámicos](https://router.vuejs.org/guide/essentials/dynamic-matching.html)
- [Vue Router — Composition API](https://router.vuejs.org/guide/advanced/composition-api.html)
