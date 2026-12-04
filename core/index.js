/**
 * Mustergenerator (Kern): kein DOM, keine Dateien, kein Netz, deterministisch.
 * Setzt Regeln, Größen und Ausgabe zusammen.
 */
const rules = require('./rules');
const { validateSizes } = require('./sizes');
const { formatOutput, buildHeader } = require('./export');

function validateInput(maschenanzahl, reihenanzahl, mustertyp, customPatternText) {
  const sizes = validateSizes(maschenanzahl, reihenanzahl);
  if (sizes.error) return { error: sizes.error };
  const { m, r } = sizes;

  if (mustertyp === 'custom') {
    const parsed = rules.parseCustomPattern(customPatternText);
    if (parsed.error) return parsed;
    return { valid: true, m, r, custom: parsed };
  }
  if (!rules.PATTERN_MAP[mustertyp]) return { error: 'Invalid pattern type.' };
  return { valid: true, m, r };
}

function generateAnleitung(maschenanzahl, reihenanzahl, mustertyp, customPatternText) {
  const validation = validateInput(maschenanzahl, reihenanzahl, mustertyp, customPatternText);
  if (validation.error) return { error: validation.error };
  const { m, r, custom } = validation;

  const label = mustertyp === 'custom'
    ? 'Custom (' + (customPatternText || '').trim() + ')'
    : rules.PATTERN_MAP[mustertyp].name;

  const rowLines = mustertyp === 'custom' && custom
    ? rules.generateCustomAnleitung(m, r, custom.steps, custom.rapportSize)
    : rules.builtinRows(mustertyp, m, r);

  return { text: formatOutput(buildHeader(m, r, label), rowLines, []) };
}

module.exports = {
  generateAnleitung,
  validateInput,
  PATTERN_REGISTRY: rules.PATTERN_REGISTRY,
  PATTERN_MAP: rules.PATTERN_MAP,
  parseCustomPattern: rules.parseCustomPattern
};
