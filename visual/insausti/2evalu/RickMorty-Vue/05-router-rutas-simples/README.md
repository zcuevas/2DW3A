# 05 · Rutas simples con Vue Router

## Punto de partida

`04-paginacion`.

## Qué vas a aprender

Asociar URL a vistas y navegar entre ellas con Vue Router.

## Archivos y cambios

1. Añade Vue Router 4 y define las rutas `/`, `/personajes` y `/acerca-de` con `createRouter` y `createWebHistory` en `src/router/index.js`. Crea las vistas correspondientes en `src/views/`.
2. Registra el router con `.use(router)` en `src/main.js` y coloca `RouterView` en `src/App.vue`.
3. Añade los `RouterLink` en `src/components/Cabecera.vue` y coloca `Personajes` dentro de `src/views/PersonajesView.vue`.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Navega por Inicio, Personajes y Acerca de. Observa que cambia la URL y la cabecera sigue visible. Recarga `/personajes` y prueba el buscador, el filtro local y la paginación.

Para compilar la etapa, ejecuta `npm run build`.
