# 02 · Componentes básicos

## Punto de partida

`01-axios`.

## Qué vas a aprender

Crear, importar y utilizar componentes de Vue.

## Archivos y cambios

1. Separa la cabecera y el pie de `src/App.vue` en `src/components/Cabecera.vue` y `src/components/PiePagina.vue`.
2. Mueve el formulario, el listado y su script a `src/components/Personajes.vue`.
3. Importa los tres componentes en `App.vue` y colócalos en la plantilla.

## Ejecutar y comprobar

Abre un terminal en esta carpeta. Necesitas Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior, npm y conexión a Internet para consultar la API.

```bash
npm ci
npm run dev
```

Abre la URL que indica Vite. Repite en 02 la búsqueda de 01 y compara el resultado. Localiza en `App.vue` las tres etiquetas de componentes y abre el archivo que corresponde a cada una.

Para compilar la etapa, ejecuta `npm run build`.
