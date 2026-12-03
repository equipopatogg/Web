# Plan 001 — Landing page

- **Stack:** React 19 + Vite 8, sin enrutador: `main.jsx` elige la página por `location.pathname` y Azure Static Web Apps reescribe las rutas a `index.html` (`navigationFallback`).
- **Aviso:** `src/privacy/content.js` es la misma fuente del aviso de la app y del documento Word; `Privacy.jsx` lo muestra.
- **Configuración:** `src/content.js` lee `VITE_*` al compilar y tiene valores por defecto públicos (URL de Play). GA4 y Application Insights se configuran como variables del repositorio.
- **Seguridad:** cabeceras globales en `public/staticwebapp.config.json`, dependencias exactas, SAST con CodeQL, SCA con npm audit/Dependabot, detección de secretos con Gitleaks y DAST con OWASP ZAP.
- **Calidad:** pruebas de contrato con `node:test`, recorridos E2E en escritorio y móvil con Playwright, accesibilidad con axe-core y presupuestos Lighthouse.
- **Observabilidad:** GA4 para comportamiento y Application Insights para errores/rendimiento; ambos requieren consentimiento y no reciben datos personales desde la aplicación.
- **CI/CD:** los workflows ejecutan pruebas, build y controles de calidad antes o después del despliegue. Las acciones externas están fijadas por SHA.
