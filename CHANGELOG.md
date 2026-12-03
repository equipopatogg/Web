# Cambios

Formato: versión semántica (mayor.menor.parche). Cada despliegue a `main` publica la versión de `package.json`.

## 1.2.0 — 2026-12-03
- Pruebas E2E responsive con Playwright y accesibilidad automatizada con axe-core.
- Lighthouse CI con umbrales de rendimiento, accesibilidad, buenas prácticas y SEO.
- DAST con OWASP ZAP, detección de secretos con Gitleaks y actualizaciones con Dependabot.
- Acciones externas de GitHub Actions fijadas a commits SHA inmutables.
- Application Insights opcional, sin cookies y activado solo tras consentimiento.
- CSP sin `unsafe-inline`, tipografías locales y eliminación de estilos dinámicos inline.
- Modelo de amenazas, política de seguridad, guía de observabilidad y auditoría QA v2.

## 1.1.1 — 2026-11-27
- Liga para testers de la prueba cerrada de Google Play (`/apps/testing/com.pactogg.app`) mientras la ficha pública da 404.
- Documentación sincronizada: GA4 `G-JZR6RB7KX8` en `.env.example`, README, T8 cerrada, Memoria en 1.1.x y criterios LP-AC8/LP-AC9 (caché y seguridad en CI).

## 1.1.0 — 2026-11-26
- Caché a nivel frontend: service worker (`public/sw.js`) con caché primero para JS/CSS/imágenes, red primero para páginas y copia sin conexión de inicio y `/privacidad`; nunca guarda `/verificar-correo` ni la API.
- Cabeceras de caché por tipo de recurso en Azure (`sw.js` sin caché, `/assets/*` 7 días) y CSP con `worker-src`/`manifest-src`.
- Manifiesto web (`manifest.webmanifest`) enlazado a la app de Google Play `com.pactogg.app`.
- Favicon igual al escudo del encabezado (P + GG).
- Seguridad en CI: `npm audit --audit-level=high` y CodeQL (`.github/workflows/security.yml`).
- Pruebas `tests/cache.test.js`.

## 1.0.0 — 2026-11-19
- Página `/privacidad` con el aviso de privacidad y manejo de datos (misma versión 2026-10-01 que acepta la app) y sección para eliminar la cuenta.
- Botón de Google Play con la ficha oficial `com.pactogg.app` por defecto.
- Cabeceras de seguridad globales (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).
- Dependencias fijadas a versión exacta; favicon, `robots.txt` y `sitemap.xml`.
- Pruebas de la landing (`tests/landing.test.js`).

## 0.2.0 — 2026-11-16
- Página `/verificar-correo` para el enlace de verificación de cuenta, con pruebas.

## 0.1.0 — 2026-11
- Landing inicial, consentimiento de Google Analytics y despliegue en Azure Static Web Apps.
