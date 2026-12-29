// Keep taxonomy IDs stable for filters, translations and product data.
const systems = new Set(['water-system', 'evaporation-system', 'air-system', 'electrical-controls', 'structure-mounting', 'maintenance-consumables', 'drive-transmission']);
const slugs: Record<string, string> = {
  'water-pump-power': 'air-cooler-pumps',
  'cooling-media': 'air-cooler-cooling-pads',
  'motors-drive': 'air-cooler-motors',
  'motor-capacitor': 'air-cooler-capacitors',
  'control-board': 'air-cooler-control-boards',
  'float-valve': 'air-cooler-float-valves',
  'caster-wheel': 'air-cooler-caster-wheels',
  'hoses-pipes': 'air-cooler-water-pipes',
  'centrifugal-fan-wheel': 'air-cooler-blower-wheels'
};

export function collectionSlug(id: string) {
  return slugs[id] ?? id;
}

export function catalogPath(path: string): string {
  const [pathname] = path.split(/[?#]/);
  const parts = pathname.split('/').filter(Boolean);
  if (!systems.has(parts[0]) || parts.length > 3) return path;
  return '/collections/' + collectionSlug(parts[parts.length - 1]) + path.slice(pathname.length);
}
