import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('la CSP evita estilos inline y permite la ingesta declarada de Application Insights', () => {
  const config = JSON.parse(read('public/staticwebapp.config.json'));
  const csp = config.globalHeaders['Content-Security-Policy'];
  assert.match(csp, /style-src 'self'/);
  assert.doesNotMatch(csp, /unsafe-inline/);
  assert.match(csp, /applicationinsights\.azure\.com/);
  for (const path of ['src/components/sections.jsx', 'src/components/ui.jsx']) {
    assert.doesNotMatch(read(path), /style=|style\.setProperty/);
  }
});

test('la telemetría técnica no usa cookies ni inicia sin configuración', () => {
  const telemetry = read('src/telemetry.js');
  assert.match(telemetry, /disableCookiesUsage: true/);
  assert.match(telemetry, /if \(!connectionString\) return Promise\.resolve\(null\)/);
  assert.match(telemetry, /enableUnhandledPromiseRejectionTracking: true/);
});

test('todas las acciones de terceros están fijadas por SHA', () => {
  for (const path of [
    '.github/workflows/azure-static-web-apps-black-river-065cb1710.yml',
    '.github/workflows/security.yml',
    '.github/workflows/quality.yml',
    '.github/workflows/dast.yml',
  ]) {
    const workflow = read(path);
    const references = [...workflow.matchAll(/uses:\s*[^\s]+@([^\s#]+)/g)].map((match) => match[1]);
    assert.ok(references.length > 0, `${path} debe declarar acciones`);
    for (const reference of references) assert.match(reference, /^[0-9a-f]{40}$/, `${path}: ${reference}`);
  }
});

test('CI cubre E2E, accesibilidad, Lighthouse, DAST y secretos', () => {
  const quality = read('.github/workflows/quality.yml');
  const dast = read('.github/workflows/dast.yml');
  const security = read('.github/workflows/security.yml');
  assert.match(quality, /test:e2e/);
  assert.match(quality, /google-chrome --version/);
  assert.match(quality, /lighthouse-ci-action/);
  assert.match(dast, /zaproxy\/action-baseline/);
  assert.match(dast, /fail_action: true/);
  assert.match(security, /gitleaks\/gitleaks-action/);
});

test('Dependabot supervisa npm y GitHub Actions', () => {
  const config = read('.github/dependabot.yml');
  assert.match(config, /package-ecosystem: npm/);
  assert.match(config, /package-ecosystem: github-actions/);
});

test('todos los recursos declarados por la aplicación existen', () => {
  const content = read('src/content.js');
  const worker = read('public/sw.js');
  assert.match(content, /assets\/tournament-hero\.jpg/);
  assert.match(worker, /assets\/tournament-hero\.jpg/);
  assert.ok(existsSync(new URL('../public/assets/tournament-hero.jpg', import.meta.url)));
  assert.match(read('index.html'), /rel="preload" as="image" href="\/assets\/tournament-hero\.jpg"/);
});

test('Azure publica el build ya validado y Lighthouse aplica solo los umbrales acordados', () => {
  const deploy = read('.github/workflows/azure-static-web-apps-black-river-065cb1710.yml');
  const lighthouse = JSON.parse(read('.lighthouserc.json'));
  assert.match(deploy, /app_location: "dist"/);
  assert.match(deploy, /skip_app_build: true/);
  assert.equal(lighthouse.ci.assert.preset, undefined);
  assert.equal(lighthouse.ci.assert.assertions['categories:performance'][1].minScore, 0.75);
});
