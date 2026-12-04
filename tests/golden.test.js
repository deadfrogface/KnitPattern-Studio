const test = require('node:test');
const assert = require('node:assert');
const core = require('../core');

test('Glatt rechts: Beispielanleitung unverändert', () => {
  const { text } = core.generateAnleitung('4', '2', 'glatt-rechts', '');
  assert.strictEqual(text, [
    '=== Knitting Pattern ===', '', 'Parameters:', '  Stitch count: 4', '  Row count:    2',
    '  Pattern:      Stockinette', '', '--- Instructions ---', '',
    'Row 1: knit all 4 stitches.', 'Row 2: purl all 4 stitches.', '', '=== End of pattern ==='
  ].join('\n'));
});

test('Eigenes Muster: Rapport, Hinweis bei Rest', () => {
  assert.deepStrictEqual(core.parseCustomPattern('k2 p2'), { steps: [{ type: 'k', count: 2 }, { type: 'p', count: 2 }], rapportSize: 4 });
  const { text } = core.generateAnleitung(5, 1, 'custom', 'k2 p2');
  assert.match(text, /Note: Stitch count is not divisible by pattern repeat \(4\)/);
  assert.match(text, /Row 1: k2 p2 k/);
});

test('Fehlermeldungen', () => {
  assert.strictEqual(core.generateAnleitung('', '1', 'glatt-rechts', '').error, 'Please enter stitch count.');
  assert.strictEqual(core.generateAnleitung('0', '1', 'glatt-rechts', '').error, 'Stitch count must be a positive whole number.');
  assert.strictEqual(core.generateAnleitung('1', '', 'glatt-rechts', '').error, 'Please enter row count.');
  assert.strictEqual(core.generateAnleitung('1', '-1', 'glatt-rechts', '').error, 'Row count must be a positive whole number.');
  assert.strictEqual(core.generateAnleitung('1', '1', 'x', '').error, 'Invalid pattern type.');
  assert.ok(core.generateAnleitung('1', '1', 'custom', '').error);
});

test('Alle eingebauten Muster erzeugen Text', () => {
  for (const p of core.PATTERN_REGISTRY) {
    const r = core.generateAnleitung(10, 3, p.id, '');
    assert.ok(r.text.includes('Pattern:      ' + p.name), p.id);
  }
});
