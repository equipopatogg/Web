# Seguridad de PactoGG Web

## Alcance

Este repositorio contiene una SPA pública sin inicio de sesión ni base de datos. Consume un único contrato público para verificar correo y carga analítica únicamente después del consentimiento.

## Reportar una vulnerabilidad

No publiques tokens, credenciales ni datos personales en un issue. Envía el reporte a `equipopatogg@gmail.com` con la ruta afectada, impacto y pasos de reproducción usando datos sintéticos. El equipo confirmará recepción y clasificará la severidad antes de publicar detalles.

## Controles automatizados

- CodeQL para SAST.
- `npm audit` para dependencias.
- Gitleaks para secretos.
- Playwright y axe-core para flujos y accesibilidad.
- Lighthouse CI para rendimiento y buenas prácticas.
- OWASP ZAP Baseline contra el sitio publicado.

Las acciones de terceros están fijadas por SHA. Los secretos de despliegue solo viven en GitHub Secrets. Las variables `VITE_*` se consideran configuración pública incluida en el bundle y nunca deben contener contraseñas ni claves privadas.
