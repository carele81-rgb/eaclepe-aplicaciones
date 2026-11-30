## Dependencias y atribuciones externas

### Bibliotecas CDN fijadas (requieren conectividad HTTPS)
- Leaflet `1.9.4` (BSD-2-Clause) — `https://unpkg.com/leaflet@1.9.4/dist/leaflet.{css,js}`
- Chart.js `4.4.1` (MIT, versión fijada en Fase II) — `https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js`
- Google Fonts: Inter & Outfit (SIL Open Font License 1.1).

### Mapas base y atribuciones obligatorias
- **Oscuro**: `© OpenStreetMap contributors` (ODbL, `https://tile.openstreetmap.org/` con filtro oscuro CSS `.pot-dark-tiles`; reemplaza CARTO `dark_all` que requería API key).
- **Satélite**: `Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community` (reemplaza endpoint no documentado `mt1.google.com`).

## Licencias y exclusiones de seguridad
- Autoría académica: **Edwin Alberto Castillo Lepe**.
- **Seguridad S1 cumplida**: `android_apk/` y `potencialidades-debug.keystore` fueron excluidos por completo del espacio de trabajo y del paquete de publicación.
