/** Einstieg Maschenregeln. */
const { PATTERN_REGISTRY, PATTERN_MAP } = require('./stitch-rules');
const { parseCustomPattern, generateCustomAnleitung } = require('./custom-pattern');

/** Reihenzeilen für ein eingebautes Muster. */
function builtinRows(patternId, stitches, rows) {
  const pattern = PATTERN_MAP[patternId];
  const lines = [];
  for (let reihe = 1; reihe <= rows; reihe++) {
    lines.push('Row ' + reihe + ': ' + pattern.getRowInstruction(reihe, stitches));
  }
  return lines;
}

module.exports = { PATTERN_REGISTRY, PATTERN_MAP, parseCustomPattern, generateCustomAnleitung, builtinRows };
