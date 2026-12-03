# Modelo de amenazas — PactoGG Web

## Activos

- Token de verificación recibido por enlace.
- Consentimiento local de analítica.
- Integridad del contenido publicado y del pipeline.
- Disponibilidad de la landing, privacidad y verificación.

## Límites de confianza

1. Navegador del visitante.
2. Azure Static Web Apps.
3. Backend externo de PactoGG.
4. Google Analytics y Microsoft Application Insights, solo con consentimiento.
5. GitHub Actions y dependencias de npm.

## Amenazas y controles

| Amenaza | Control | Riesgo residual |
|---|---|---|
| Token expuesto en historial o referrer | `replaceState`, `no-referrer`, `no-store`, exclusión del service worker | Capturas o extensiones maliciosas del dispositivo |
| Token manipulado o repetido | Longitud, caracteres de control, rechazo de duplicados y backend autoritativo | Abuso distribuido, mitigado en backend |
| XSS o contenido inyectado | React sin HTML inseguro y CSP sin estilos inline | Dependencia comprometida |
| Clickjacking | `frame-ancestors 'none'` y `X-Frame-Options: DENY` | Bajo |
| Dependencia o Action comprometida | Lockfile, npm audit, CodeQL, Dependabot y SHA de Actions | Actualizaciones maliciosas aún requieren revisión |
| Secreto publicado | GitHub Secrets, `.env` ignorado y Gitleaks | Error humano fuera del repositorio |
| Falla silenciosa en producción | Application Insights, Playwright, Lighthouse y ZAP | Telemetría depende de consentimiento |

## Fuera de alcance

Autenticación, JWT, autorización, rate limiting del API, MongoDB, Redis y almacenamiento de imágenes pertenecen al backend o a la app móvil. La web solo debe manejar el enlace público de verificación de forma segura.
