## Dependencias de compilación y ejecución

### Runtime del usuario final (navegador)
- Navegador moderno con soporte ES2020+, IndexedDB y Blob download (para informe parcial PDF).
- **Cero dependencias CDN externas en producción**: todo el bundle (React, Dexie, jsPDF, Tailwind CSS, Workbox) se incluye en `produccion/assets/`.
- Soporte offline mediante PWA Workbox (`sw.js`, `cacheId: pobreza-clases-gt`).

### Dependencias de compilación (reconstrucción desde fuente)
- Node.js `v24.22.1` y `pnpm 11.25.0`.
- React `^19.1.1` (MIT), React Router DOM `^7.8.2` (MIT), Zustand `^5.0.8` (MIT).
- Dexie `^4.2.1` (Apache-2.0), Zod `^4.1.5` (MIT), React Hook Form `^7.62.0` (MIT).
- jsPDF `^4.2.1` (MIT), jsPDF-AutoTable `^5.0.8` (MIT), Lucide React `^0.468.0` (ISC).
- Vite `^6.1.0` (MIT), `vite-plugin-pwa` `^1.0.3` (MIT), Vitest `^3.2.4` (MIT).
- Nota de compilación web: usar `pnpm run build:web` (no inlinear JS con `make-standalone.mjs` para publicación HTTP, garantizando la carga dinámica de chunks `jsPDF`).

## Licencias y atribuciones
- Autoría académica y propuesta metodológica: **Edwin Alberto Castillo Lepe** (2025).
- Paquete web estrictamente separado del APK Android; no incluye binarios ni firmas.
- Bibliotecas de terceros bajo licencias MIT / ISC / Apache-2.0.
