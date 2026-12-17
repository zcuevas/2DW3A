# Validación de las etapas

Pruebas del 16 de diciembre de 2026 con Node.js 24.16.0, npm 12.2.3 y Brave (Chromium). Cada etapa se instaló desde su propio archivo de bloqueo en una copia limpia con `npm ci --offline` y se compiló con `npm run build`.

| Etapa | Instalación y compilación | Comprobación en navegador con respuestas controladas | Comprobación con la API pública |
| --- | --- | --- | --- |
| 01 Axios | Correctas | Carga, búsqueda codificada y lista vacía | Carga y búsqueda |
| 02 Componentes | Correctas | Catálogo y búsqueda tras separar los componentes | Carga y búsqueda |
| 02B Tarjeta | Correctas | Tarjetas con datos distintos y una petición inicial de listado | Carga y búsqueda |
| 03 Computed | Correctas | Filtro de estado y contador sin otra petición | Carga y búsqueda |
| 04 Paginación | Correctas | Límites, búsqueda aplicada al cambiar de página, vuelta a la 1 y reintento | Carga y búsqueda |
| 05 Rutas simples | Correctas | Navegación entre las vistas y uso del catálogo | Carga y búsqueda |
| 06 Params | Correctas | Enlace desde la tarjeta, apertura directa por ID y vuelta al catálogo | Carga y búsqueda |
| 07A Query básico | Correctas | Enlaces, acceso directo, recarga, filtro y página locales, vuelta desde la ficha | Búsquedas por nombre desde la URL y desde un enlace |
| 07B Query completo | Correctas | Una petición por cambio de consulta, búsqueda, paginación con los filtros de la URL, recarga, historial, detalle, error y reintento | Búsqueda paginada, ficha y vuelta con filtros y página |

Se comprobaron 07A y 07B al dividir la etapa 07 original. Se verificó mediante sumas SHA-256 que los archivos de 01 a 06 coinciden con los de la revisión anterior.

En la revisión anterior hubo fallos intermitentes de acceso a la API pública. Las comprobaciones de 07A y 07B con la API se completaron correctamente. Las respuestas controladas se usaron solo durante la validación del navegador.
