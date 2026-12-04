/** Größen: Maschen- und Reihenzahl prüfen. Rein. */
function parseSize(value, emptyMsg, badMsg) {
  if (value === '' || value === null || value === undefined) return { error: emptyMsg };
  const n = parseInt(value, 10);
  if (!Number.isInteger(n) || n < 1) return { error: badMsg };
  return { n };
}

function validateSizes(maschenanzahl, reihenanzahl) {
  const m = parseSize(maschenanzahl, 'Please enter stitch count.', 'Stitch count must be a positive whole number.');
  if (m.error) return m;
  const r = parseSize(reihenanzahl, 'Please enter row count.', 'Row count must be a positive whole number.');
  if (r.error) return r;
  return { m: m.n, r: r.n };
}

module.exports = { validateSizes };
