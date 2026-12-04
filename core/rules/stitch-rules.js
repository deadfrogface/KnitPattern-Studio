/** Maschenregeln: eingebaute Muster. Rein, ohne DOM/Dateien. */
const PATTERN_REGISTRY = [
  {
    id: 'glatt-rechts',
    name: 'Stockinette',
    getRowInstruction: (row, stitches) =>
      row % 2 === 1
        ? 'knit all ' + stitches + ' stitches.'
        : 'purl all ' + stitches + ' stitches.'
  },
  {
    id: 'kraus-rechts',
    name: 'Garter',
    getRowInstruction: (row, stitches) => 'knit all ' + stitches + ' stitches (every row same).'
  },
  {
    id: 'rippe-1x1',
    name: '1x1 Rib',
    getRowInstruction: () => '* k1, p1 * to end of row (work as they appear).'
  },
  {
    id: 'rippe-2x2',
    name: '2x2 Rib',
    getRowInstruction: () => '* k2, p2 * to end of row (work as they appear).'
  },
  {
    id: 'perlmuster',
    name: 'Seed stitch',
    getRowInstruction: (row) =>
      row % 2 === 1
        ? '* k1, p1 * to end of row.'
        : '* p1, k1 * to end of row.'
  },
  {
    id: 'halbpatent',
    name: 'Reverse stockinette',
    getRowInstruction: (row, stitches) =>
      row % 2 === 1
        ? 'purl all ' + stitches + ' stitches.'
        : 'knit all ' + stitches + ' stitches.'
  }
];

const PATTERN_MAP = Object.fromEntries(PATTERN_REGISTRY.map((p) => [p.id, p]));

module.exports = { PATTERN_REGISTRY, PATTERN_MAP };
