/** Search within this catalog using regional names and nameplate units. */
export function normalizePartText(text: string) {
  return text.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/(\d)\s*[µμu]f\b/g, '$1uf')
    .replace(/\b(kf|sh)[ -]?(\d+)\b/g, '$1$2')
    .replace(/\buv[ -]?c\b/g, 'uvc')
    .replace(/(\d)\s+(v|vac|hz|mm|w)\b/g, '$1$2')
    .replace(/[^\p{L}\p{N}.]+/gu, ' ')
    .trim();
}

export function searchTerms(text: string) {
  return normalizePartText(text)
    .replace(/\b(?:(?:evaporative|desert|swamp) )?(?:air )?coolers?\b/g, ' ')
    .replace(/\b(?:spare parts?|parts?|spares|refacciones|repuestos|para|de|aire lavado|enfriadores? de aire)\b/g, ' ')
    .replace(/قطع غيار|المكيف الصحراوي|مكيف صحراوي|مبردات الهواء/g, ' ')
    .replace(/\b(pump|motor|pad|valve|capacitor|filter|fan|bearing)s\b/g, '$1')
    .split(/\s+/).filter(Boolean);
}

export const partAliases: Record<string, string> = {
  'replacement-water-pump': 'bomba bombas de agua مضخة طرمبة مضخة مياه',
  'replacement-motor': 'motor motores محرك موتور',
  'cooling-pad': 'cooling pad paneles filtros celulosa وسادات تبريد',
  'cooling-pad-replacement': 'cooling pad paneles وسادات تبريد',
  'motor-capacitor': 'capacitor condensador مكثف',
  'float-valve': 'válvula flotador عوامة',
};

// A request for a complete unit should not return every part mentioning that unit.
export function requestedType(terms: string[]) {
  const words = terms.filter((term) => !/^\d+(v|hz|w)$/.test(term)).join(' ');
  if (['pump', 'water pump', 'replacement water pump', 'bomba', 'bombas', 'bomba agua', 'طرمبة', 'مضخة'].includes(words)) {
    return 'replacement-water-pump';
  }
  if (['motor', 'motores', 'محرك', 'موتور'].includes(words)) return 'replacement-motor';
  return '';
}
