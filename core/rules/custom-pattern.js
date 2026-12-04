/** Eigenes Muster („k2 p2“): lesen und auf eine Reihe ausdehnen. */

/**
 * k = knit, p = purl, Zahl = Wiederholungen.
 */
function parseCustomPattern(input) {
  if (typeof input !== 'string') return { error: 'Custom pattern cannot be empty.' };
  const trimmed = input.trim();
  if (trimmed.length === 0) return { error: 'Please enter a custom pattern (e.g. k2 p2).' };

  const steps = [];
  const tokenRe = /([kp])(\d*)/gi;
  let match;
  while ((match = tokenRe.exec(trimmed)) !== null) {
    const type = match[1].toLowerCase();
    const count = match[2] === '' ? 1 : parseInt(match[2], 10);
    if (type !== 'k' && type !== 'p') continue;
    if (!Number.isInteger(count) || count < 1) return { error: 'Invalid repeat count at ' + match[0] + '.' };
    steps.push({ type: type === 'k' ? 'k' : 'p', count });
  }

  if (steps.length === 0) return { error: 'No valid pattern found. Use k (knit) and p (purl) with optional number (e.g. k2 p2).' };

  const rapportSize = steps.reduce((sum, s) => sum + s.count, 0);
  return { steps, rapportSize };
}

function expandRow(steps, stitches) {
  const parts = [];
  let remaining = stitches;
  while (remaining > 0) {
    for (const { type, count } of steps) {
      const n = Math.min(count, remaining);
      if (n > 0) parts.push((n > 1 ? type + n : type));
      remaining -= n;
      if (remaining <= 0) break;
    }
  }
  return parts.join(' ');
}

function generateCustomAnleitung(stitches, rows, steps, rapportSize) {
  const lines = [];
  const divisible = stitches % rapportSize === 0;
  if (!divisible) {
    lines.push('Note: Stitch count is not divisible by pattern repeat (' + rapportSize + '). Pattern is still applied across the row.');
    lines.push('');
  }
  for (let row = 1; row <= rows; row++) {
    lines.push('Row ' + row + ': ' + expandRow(steps, stitches));
  }
  return lines;
}

module.exports = { parseCustomPattern, expandRow, generateCustomAnleitung };
