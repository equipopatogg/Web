# Memoria — Landing PactoGG

Bitácora de decisiones de la landing (SDD). Se actualiza en cada cambio.

## Estado
- Versión 1.2.0 preparada para despliegue en Azure Static Web Apps (`black-river-065cb1710`). GA4 `G-JZR6RB7KX8` activo tras consentimiento.
- Specs: `specs/001-landing` (spec, plan y tareas).
- Pruebas: 28 pruebas de contrato/configuración y 10 E2E con Playwright/axe-core; Lighthouse CI y OWASP ZAP automatizados.
- Pendiente externo: la ficha `com.pactogg.app` en Google Play responde 404 hasta que la app salga de prueba cerrada; el botón ya apunta a esa URL.

## Decisiones
| ID | Decisión | Fecha |
|---|---|---|
| W-D1 | Hosting en Azure Static Web Apps (gratis) con despliegue desde GitHub Actions | 2026-11 |
| W-D2 | GA4 solo con consentimiento explícito y `anonymize_ip`; el Measurement ID se inyecta como variable del repositorio | 2026-11 |
| W-D3 | Página `/verificar-correo` para el enlace del correo de verificación del backend (F2-D75) | 2026-11-16 |
| W-D4 | Aviso de privacidad en `/privacidad` con la misma fuente que la app y el documento Word; la app lo abre desde `BuildConfig.PRIVACY_URL` | 2026-11-19 |
| W-D5 | Botón de Google Play con la ficha `com.pactogg.app` por defecto | 2026-11-19 |
| W-D6 | Cabeceras de seguridad globales y dependencias con versión exacta | 2026-11-19 |
| W-D7 | Service worker propio (sin Workbox, sin dependencias nuevas): caché primero para recursos con huella y red primero para páginas; versión en `VERSION` para invalidar | 2026-11-26 |
| W-D8 | `npm audit` (alto/crítico rompe) y CodeQL como SAST de la landing | 2026-11-26 |
| W-D9 | Playwright prueba los recorridos públicos en escritorio y móvil; axe-core bloquea impactos serios o críticos | 2026-12-03 |
| W-D10 | OWASP ZAP valida dinámicamente el sitio publicado y Gitleaks evita secretos en el historial | 2026-12-03 |
| W-D11 | Las acciones de terceros quedan fijadas por SHA y Dependabot propone actualizaciones controladas | 2026-12-03 |
| W-D12 | Application Insights es observabilidad opcional, sin cookies y condicionada al mismo consentimiento que GA4 | 2026-12-03 |

## Pendiente operativo
- Configurar `VITE_APPINSIGHTS_CONNECTION_STRING` y comprobar la llegada de telemetría en Azure. La ausencia de esta variable deja la integración desactivada y no afecta GA4 ni el sitio.
- Confirmar en GitHub que seguridad, calidad, despliegue y DAST concluyen correctamente antes de declarar la entrega aceptada.
