## Dependencias y atribuciones externas

### Bibliotecas CDN fijadas (requieren conectividad HTTPS)
- Leaflet `1.9.4` (BSD-2-Clause) — `https://unpkg.com/leaflet@1.9.4/dist/leaflet.{css,js}`
- Leaflet.Draw `1.0.4` (MIT) — `https://cdnjs.cloudflare.com/ajax/libs/leaflet.draw/1.0.4/leaflet.draw.{css,js}`
- Chart.js `4.4.1` (MIT, versión fijada en Fase II) — `https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js`
- Google Fonts: Inter & Outfit (SIL Open Font License 1.1).

### Mapas base y atribuciones obligatorias (conservadas en el control de Leaflet)
- **Mapa Oscuro / Terreno OSM / Calles**: `© OpenStreetMap contributors` (ODbL, `https://tile.openstreetmap.org/`). Se reemplazó el tile CARTO `dark_all` que exigía API Key por OSM con filtro oscuro CSS (`.nav10-dark-tiles`).
- **Satelital**: `Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community` (Esri World Imagery).
- **Relieve (panel de capas)**: OpenTopoMap (`© OpenStreetMap contributors, SRTM | CC-BY-SA`).

## Licencias y exclusiones de seguridad
- Autoría académica: **Edwin Alberto Castillo Lepe**.
- Excluidos del paquete web: `windows_exe/`, ejecutables `.exe`, `*.keystore` y respaldos.
- Privacidad: equipos de campo y geometrías se guardan exclusivamente en `localStorage` del navegador.
