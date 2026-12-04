/** Ausgabe: Text der Anleitung zusammensetzen. Rein. */
function formatOutput(headerLines, rowLines, footerLines) {
  const all = [
    '=== Knitting Pattern ===',
    '',
    ...headerLines,
    '',
    '--- Instructions ---',
    '',
    ...rowLines,
    '',
    '=== End of pattern ==='
  ];
  return all.join('\n').replace(/\n{3,}/g, '\n\n');
}

function buildHeader(m, r, patternLabel) {
  return [
    'Parameters:',
    '  Stitch count: ' + m,
    '  Row count:    ' + r,
    '  Pattern:      ' + patternLabel
  ];
}

module.exports = { formatOutput, buildHeader };
