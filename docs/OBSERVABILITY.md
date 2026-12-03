# Observabilidad web

## Señales

- Google Analytics 4: visitas y navegación agregadas.
- Application Insights: carga de páginas, rendimiento, excepciones y promesas rechazadas.
- GitHub Actions: build, pruebas, SAST, secretos, DAST, accesibilidad y Lighthouse.

GA4 y Application Insights solo se cargan después del consentimiento. Application Insights deshabilita cookies y no debe recibir nombres, correos, tokens, frases, apodos ni contenido de grupos.

## Configuración

Definir en GitHub Actions Variables:

- `VITE_GA_MEASUREMENT_ID`
- `VITE_APPINSIGHTS_CONNECTION_STRING`

Ambos valores son públicos y terminan dentro del JavaScript compilado. Nunca colocar secretos en variables `VITE_*`.

## Alertas mínimas recomendadas en Azure

- Excepciones de navegador mayores que cero durante 15 minutos.
- Disponibilidad inferior a 99 % en la última hora.
- Tiempo de carga de página por encima de 4 segundos durante 15 minutos.

La revisión semanal debe registrar incidentes, causa, corrección y prueba de regresión en `Memoria.md`.
