## Dependencias y atribuciones

### Runtime del usuario final (navegador)
- Chart.js `4.4.1` (MIT) vía CDN: `https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js`
- Respaldo local integrado: `js/chart-fallback.js` y motor `BasicChart` en `js/app.js` en caso de ausencia temporal de CDN.
- 13 archivos JSON locales en `produccion/data/demo/` y respaldo embebido `js/demo-data.js`.

### Exclusiones de seguridad (S3 y S4)
- **Backend FastAPI (`backend/`) y base SQLite (`database/observatorio_local.db`) excluidos** del paquete de publicación pública.
- Eliminado el sondeo automático a `http://127.0.0.1:8000`; la consulta API solo se activa si el administrador inyecta explícitamente `window.DASHBOARD_GT_CONFIG = { apiBaseUrl: "https://..." }` tras desplegar un backend protegido.
- En la copia de trabajo fuente (`proyectos/P16_Observatorio_Economico_HTML/backend/main.py`) se dejó endurecido el backend con CORS restringido (`OBSERVATORIO_ALLOWED_ORIGINS`), `allow_credentials=False` y token obligatorio (`OBSERVATORIO_SYNC_TOKEN`) para `POST /api/sincronizar`.

## Licencias y atribuciones
- Autoría: **Edwin Alberto Castillo Lepe** (EACLepe). Licencia base del proyecto conservada (`LICENSE` incluida si existe).
- Fuentes oficiales futuras previstas (no conectadas en esta edición estática): Banguat, INE, SAT, MINFIN, IGSS, MEM y Banco Mundial.
