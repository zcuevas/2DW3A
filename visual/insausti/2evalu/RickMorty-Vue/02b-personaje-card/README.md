# 02B · Tarjeta reutilizable

## Punto de partida

`02-componentes`.

## Qué vas a aprender

Pasar datos del componente padre al hijo mediante una prop.

## Archivos y cambios

1. Extrae el `<li>` de la tarjeta de `src/components/Personajes.vue` a `src/components/PersonajeCard.vue`.
2. Declara `defineProps(['personaje'])` en la tarjeta.
3. Importa la tarjeta en el listado y crea una instancia por personaje con `v-for`, `:key="personaje.id"` y `:personaje="personaje"`.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Repite la búsqueda de 02. Cada tarjeta sigue mostrando los datos de su personaje. Si añades el ID en la plantilla de `PersonajeCard.vue`, aparece en todas las tarjetas.

Para compilar la etapa, ejecuta `npm run build`.
