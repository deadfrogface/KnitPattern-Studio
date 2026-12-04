// Abhängigkeitsregeln (siehe ARCHITECTURE.md): verbotene Importe melden.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : p.endsWith('.js') ? [p] : [];
  });
}
function requires(file) {
  const src = fs.readFileSync(file, 'utf8');
  return [...src.matchAll(/require\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]);
}

test('core importiert nur Node-freie eigene Dateien (kein fs, electron, Adapter, UI)', () => {
  for (const f of files(path.join(root, 'core'))) {
    for (const r of requires(f)) {
      assert.ok(r.startsWith('.'), f + ' importiert ' + r);
      const target = path.resolve(path.dirname(f), r);
      assert.ok(target.startsWith(path.join(root, 'core')), f + ' greift aus core heraus: ' + r);
    }
  }
});

test('core nutzt weder DOM noch Dateien noch Netz', () => {
  for (const f of files(path.join(root, 'core'))) {
    const src = fs.readFileSync(f, 'utf8');
    assert.ok(!/\b(document|window|navigator|fetch|process)\b/.test(src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')), f);
  }
});

test('Regeln, Größen und Ausgabe kennen sich nicht untereinander', () => {
  for (const sys of ['rules', 'sizes', 'export']) {
    for (const f of files(path.join(root, 'core', sys))) {
      for (const r of requires(f)) {
        const target = path.resolve(path.dirname(f), r);
        assert.ok(target.startsWith(path.join(root, 'core', sys)), f + ' greift in anderes System: ' + r);
      }
    }
  }
});

test('adapters importieren nicht core oder UI', () => {
  for (const f of files(path.join(root, 'adapters'))) {
    for (const r of requires(f)) assert.ok(!/core|renderer/.test(r), f + ' importiert ' + r);
  }
});

test('Oberfläche (renderer.js, preload.js) importiert nichts aus core/adapters', () => {
  for (const f of ['renderer.js', 'preload.js']) {
    for (const r of requires(path.join(root, f))) assert.ok(!/core|adapters/.test(r), f + ' importiert ' + r);
  }
});

test('Electron-Grundschutz in main.js', () => {
  const src = fs.readFileSync(path.join(root, 'main.js'), 'utf8');
  for (const s of ['contextIsolation: true', 'nodeIntegration: false', 'sandbox: true', 'will-navigate', 'setWindowOpenHandler']) {
    assert.ok(src.includes(s), s + ' fehlt');
  }
  assert.ok(fs.readFileSync(path.join(root, 'index.html'), 'utf8').includes('Content-Security-Policy'));
});
