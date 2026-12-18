# Resumen del Módulo de Mapas Territoriales · Región Trifinio (SIGET)

Documentación de las tecnologías, fuentes de datos, capas geoespaciales, funcionalidades interactivas y mejoras de interfaz implementadas en el visor territorial del Plan Trifinio.

---

## 1. Arquitectura y Archivos Principales

- **[TrifinioTerritorioMapa.tsx](file:///Users/mac/Documents/Plan%20Trifinio/SIGET/src/components/(base)/(home)/TrifinioTerritorioMapa.tsx)**: componente principal del visor cartográfico, manejo de estado, consultas climáticas/atmosféricas, capas GeoJSON/base, animación de viento, paneles laterales y vistas responsivas.
- **[globals.css](file:///Users/mac/Documents/Plan%20Trifinio/SIGET/src/app/globals.css)**: animación CSS `@keyframes siget-rio-flujo` para el flujo continuo de corriente en los ríos y reglas globales de mapas Leaflet.
- **Datos geográficos locales (`public/geo/`)**:
  - `trifinio-municipios.geojson`: polígonos y datos censales/proyectados de los 45 municipios (Guatemala, El Salvador y Honduras).
  - `trifinio-paises.geojson`: trazos fronterizos por país para la vista macro de la Región Trifinio.
  - `trifinio-hidrografia.geojson`: geometrías de ríos y cuerpos de agua (incluyendo el Lago de Güija).

---

## 2. Stack Tecnológico

| Tecnología | Uso en el módulo |
|---|---|
| **Next.js (App Router) + React + TypeScript** | Renderizado cliente (`"use client"`), tipado estricto y carga dinámica del mapa. |
| **Leaflet + React-Leaflet** | Motor cartográfico interactivo (`MapContainer`, `TileLayer`, `GeoJSON`, `Marker`, `Popup`). |
| **TanStack Query (`useQuery`)** | Gestión de caché, estados de carga y revalidación para GeoJSON, clima, calidad del aire y promedios mensuales. |
| **Tailwind CSS** | Estilizado adaptable a **modo claro y oscuro**, diseño responsivo móvil/escritorio y superficies opacas/translúcidas. |
| **Framer Motion** | Transiciones suaves de apertura/cierre de paneles laterales y despliegue de explicaciones (`AnimatePresence`, `motion.div`). |
| **Morphicons (`MorphHoverIcon`) + Lucide** | Iconografía interactiva y controles del visor. |
| **HTML5 Canvas + `requestAnimationFrame`** | Simulación fluida de partículas de viento (`CapaVientoAnimado`) sobre el mapa. |

---

## 3. Fuentes de Datos y Servicios Externos

### Mapas Base y Referencias Cartográficas
- **Modo Satélite:** imágenes satelitales base (`World_Imagery`) con capas de referencia vial y límites administrativos de ArcGIS (`World_Transportation`, `World_Boundaries_and_Places`).
- **Modo Calles:** OpenStreetMap (`tile.openstreetmap.org`).

### Climatología, Calidad del Aire e Hidrología
- **Open-Meteo (Tiempo real):** temperatura, sensación térmica, humedad relativa, nubosidad, precipitación actual, presión atmosférica, velocidad/dirección del viento y ráfagas por municipio, departamento, cuerpo de agua y región.
- **Calidad del aire (`air-quality-api.open-meteo.com`):** Índice de Calidad del Aire (**ICA**) y material particulado **PM2.5** en tiempo real y en promedio mensual.
- **Histórico y promedios mensuales (`archive-api.open-meteo.com` y `forecast`):** precipitación acumulada de los últimos 30 días y **promedios mensuales** de los últimos 12 meses (temperatura media, humedad/nubosidad media, lluvia total del mes y viento máximo medio).
- **INSIVUMEH:** referencia de región climática para municipios de Guatemala (*Valles de Oriente*).

---

## 4. Funcionalidades Implementadas

### 1. Capas Territoriales y Zoom Inteligente
- **Vista multinivel según el zoom:**
  - En zoom alejado muestra la insignia institucional de la **Región Trifinio** y la división limpia por países (**Guatemala** en celeste, **El Salvador** en azul y **Honduras** en morado).
  - En zoom intermedio muestra etiquetas resumidas por **departamento** (población estimada y clima actual).
  - Al acercar muestra los **45 municipios** individuales con popups detallados.
- **Control de zoom** por pellizco o `Shift`/`Ctrl`/`Cmd` + rueda (`ZoomConPellizcoOShift`) para no interferir con el scroll vertical de la página.
- **Botones de zoom `-` / `+`** horizontales centrados en la parte inferior del visor.

### 2. Animación de Viento e Hidrografía
- **Corrientes de viento (`CapaVientoAnimado`):** partículas animadas en Canvas ubicadas dentro de `mapPane` (`zIndex: 450`, encima de tiles/ríos y debajo de marcadores/popups), coloreadas según velocidad real en km/h.
- **Hidrografía activada por defecto (`mostrarHidrografia = true`):**
  - Ríos con doble trazo y animación CSS de corriente de agua (`siget-rio-flujo`, `1.8s` por ciclo).
  - Tooltips al pasar el cursor y cálculo automático de longitud aproximada, tramos, países y municipios que cruza cada río o lago.
  - Popups posicionados en el extremo norte del cuerpo de agua (`anclaNorte`) para no tapar el río seleccionado.

### 3. Paneles Laterales y Selector Mensual
- **Paneles laterales de Mapa y Climatología y Territorio** en el lateral izquierdo (colapsados al inicio para priorizar el mapa).
- **Selector de mes promedio (últimos 12 meses):** consulta y muestra los promedios mensuales climáticos y de calidad del aire por municipio y región.

### 4. Experiencia Móvil
- **Modo móvil optimizado:** vista previa inicial bloqueada con el aviso *Toca para herramientas avanzadas*, transición a pantalla completa real (`z-[9990]`, bloqueo de scroll del documento y activación imperativa de gestos táctiles mediante `ControlInteraccionMovil`).
- **Tarjetas móviles adaptadas al tema** (claro/oscuro, sin transparencia y a ancho completo).
