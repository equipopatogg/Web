let telemetryPromise;

/**
 * Inicializa observabilidad técnica sin cookies ni datos personales.
 * La cadena de conexión de Application Insights es pública por diseño.
 */
export function startOperationalTelemetry(connectionString) {
  if (!connectionString) return Promise.resolve(null);
  if (telemetryPromise) return telemetryPromise;

  telemetryPromise = import('@microsoft/applicationinsights-web').then(({ ApplicationInsights }) => {
    const insights = new ApplicationInsights({
      config: {
        connectionString,
        disableCookiesUsage: true,
        enableAutoRouteTracking: true,
        enableUnhandledPromiseRejectionTracking: true,
        autoTrackPageVisitTime: true,
      },
    });
    insights.loadAppInsights();
    insights.trackPageView({ name: document.title, uri: location.pathname });
    return insights;
  });

  return telemetryPromise;
}
