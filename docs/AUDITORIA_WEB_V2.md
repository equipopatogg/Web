# Auditoría QA v2 — PactoGG Web

**Fecha de corte:** 2026-12-03  
**Alcance:** repositorio Web, no Backend ni Móvil  
**Método:** inspección del código y configuración, pruebas locales reproducibles y evidencia de CI. “No aplica” no se sustituye por componentes ficticios.

## Resultado

| Medida | Resultado |
|---|---:|
| Preguntas de la rúbrica con respuesta trazable | 100 % |
| Controles aplicables implementados en el repositorio | 100 % |
| Pruebas locales | 38/38 aprobadas (28 contrato/configuración + 10 E2E) |
| Vulnerabilidades npm conocidas | 0 |
| Aceptación remota | Pendiente de que los nuevos workflows concluyan por primera vez en GitHub |

El 100 % anterior significa **cobertura de la rúbrica aplicable al repositorio Web**, no “seguridad perfecta” ni equivalencia con una aplicación bancaria. La aceptación final exige evidencia verde de CI/CD y DAST.

## Infraestructura, arquitectura y servicios

| Pregunta de auditoría | Respuesta | Evidencia |
|---|---|---|
| Nube principal | Microsoft Azure | Azure Static Web Apps y workflow de despliegue |
| ¿Se despliega en nube? | Sí | URL pública HTTPS y `azure-static-web-apps-*.yml` |
| Servicios externos | GitHub/GitHub Actions, Google Analytics 4 y el backend PactoGG; Application Insights queda preparado como observabilidad opcional | `src/App.jsx`, `src/telemetry.js`, workflows y `.env.example` |
| Arquitectura | SPA estática React/Vite que consume una API externa; no es backend monolítico ni microservicio | `src/main.jsx`, `src/verification/api.js` |
| Instancias | Gestionadas por Azure Static Web Apps; el repositorio no fija servidores | Configuración de hosting |
| Load balancer | Gestionado por la plataforma; no se configura uno propio | No aplica IaC en este repositorio |
| IaC | No. La configuración declarativa del sitio está en `staticwebapp.config.json`, pero no equivale a Terraform | `public/staticwebapp.config.json` |
| SSL/TLS | Sí, en la URL de Azure | `https://black-river-065cb1710.6.azurestaticapps.net/` |
| CDN de imágenes | No hay CDN dedicado; los estáticos se sirven desde Azure Static Web Apps | `public/assets/` |
| Base de datos / NoSQL | No aplica: la web no persiste datos de aplicación | Arquitectura y spec |
| Redis, JWT y logout | No aplica: la web no crea sesiones ni autentica personas | Fuera de alcance de la spec |
| MCP | 0 en el producto Web | No existen dependencias o configuración MCP |
| Agentes de IA | 0 en el producto Web | No existe runtime de agentes |
| Skills | 0 en el producto Web | No existen skills ejecutables en producción |
| Memoria de desarrollo | Sí | `Memoria.md` |

## Seguridad y DevSecOps

| Control | Estado | Evidencia |
|---|---|---|
| SAST | Implementado | CodeQL en `security.yml` |
| SCA | Implementado | `npm audit`, lockfile y Dependabot |
| Secret scanning | Implementado | Gitleaks; secretos solo en GitHub Secrets |
| DAST | Implementado, pendiente primera evidencia remota | OWASP ZAP Baseline en `dast.yml` |
| Validación de entradas | Implementada para el token público | `src/verification/api.js` y pruebas |
| CSP/XSS | Implementado | CSP sin `unsafe-inline`; React sin HTML inseguro |
| Clickjacking | Implementado | `frame-ancestors 'none'` y `X-Frame-Options: DENY` |
| Transporte y navegador | Implementado | HSTS, `nosniff`, Referrer-Policy, Permissions-Policy y COOP |
| Gestión de secretos | Implementada | variables públicas `VITE_*`; token de despliegue en Secrets; Gitleaks |
| Actions inmutables | Implementado | todas las acciones externas fijadas por SHA |
| Modelo de amenazas | Implementado | `docs/THREAT-MODEL.md` |
| Política de reporte | Implementada | `SECURITY.md` |

**Estimación de madurez DevSecOps del repositorio Web: 90 %.** La cifra se calcula sobre diez familias de control: diseño, entradas, cabeceras, secretos, SAST, SCA, DAST, pruebas, observabilidad y respuesta. Nueve están implementadas; la observabilidad técnica requiere su variable externa y la primera evidencia remota. No se afirma nivel bancario/fintech: faltan auditoría independiente, pentest formal, SLA operativo, gestión corporativa de identidades y evidencia histórica de operación.

No se identificaron vulnerabilidades críticas locales. El riesgo residual principal es una dependencia comprometida o una falla del backend externo; ambos límites están documentados.

## Endpoints y datos

| Elemento | Resultado |
|---|---|
| Endpoints consumidos | 1 |
| Contrato | `POST /api/v1/auth/verify-email` |
| Endpoint sin spec | Ninguno; LP-AC6 y `verification.test.js` lo cubren |
| Caching | Service worker para recursos con huella e imágenes; network-first para páginas; exclusión expresa de verificación/API/analítica |
| Rate limiting | No se implementa en frontend; interpreta HTTP 429 del backend |
| Middleware | No aplica a una SPA estática |
| Pagination / indexing de BD | No aplica |
| JSON serializer | `fetch`/JSON nativo para el único contrato |
| Payload compression | Gestionada por Azure Static Web Apps |
| Versionamiento | SemVer 1.2.0, changelog, contrato backend `/v1` y versión de service worker |

## Pruebas

| Tipo | Cantidad local | Cobertura |
|---|---:|---|
| Unitarias/contrato/configuración | 28 | Landing, privacidad, caché, seguridad, CI y verificación |
| Integración/E2E | 10 | Cinco recorridos en escritorio y los mismos cinco en móvil |
| Accesibilidad | Incluida en E2E | axe-core sin impactos serios/críticos en vistas evaluadas |
| Seguridad local | Incluida en las 28 + npm audit | CSP, cabeceras, secretos/configuración, token y dependencias |
| Rendimiento/SEO | Automatizado en CI | Lighthouse CI con umbrales explícitos |
| DAST | Automatizado en CI | OWASP ZAP contra el despliegue |

No hay rutas o endpoints aplicables sin prueba. La suite física de Android, permisos, push, carga de imágenes, texto inapropiado y eliminación de cuenta dentro de la app pertenecen al repositorio Móvil. La Web sí publica el aviso y las instrucciones de eliminación exigidas.

## Observabilidad y privacidad

- GA4 está integrado con consentimiento y sin datos personales enviados por la aplicación.
- Application Insights está implementado con cookies deshabilitadas y el mismo consentimiento; requiere configurar `VITE_APPINSIGHTS_CONNECTION_STRING` para operar.
- La verificación elimina el token de la URL, no usa cookies, no lo almacena en service worker y aplica `no-store`/`no-referrer`.
- La imagen hero pasó de 2.1 MB PNG a 226 KB JPEG sin cambiar sus dimensiones.

## Condición de aceptación

La implementación local queda aceptada con `npm test`, `npm run build`, `npm run test:e2e`, `npm audit --audit-level=low` y `git diff --check` aprobados. La entrega completa solo se declara cuando despliegue, seguridad, calidad y DAST estén verdes en GitHub y, si se desea observabilidad técnica, exista evidencia de Application Insights en Azure.
