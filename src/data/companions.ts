// Verified engineering companion relationships for cross-sell & AI catalog output.
// Each pair shares confirmed interface/function adjacency; buyers must still verify
// voltage, frequency, bore, keyway, thread and dimensions before ordering.
export const COMPANION_SLUGS: Record<string, string[]> = {
  // Drive & Transmission
  'v-belt-a-type-classic': [
    'blower-pulley-a-60mm-2a-14mm',
    'motor-pulley-60-2a-16',
    'motor-pulley-80-2a-24',
    'pillow-block-ucp204-12',
  ],
  'blower-pulley-a-60mm-2a-14mm': [
    'v-belt-a-type-classic',
    'motor-pulley-60-2a-16',
    'pillow-block-ucp204-12',
    'pillow-block-kp002-15mm',
  ],
  'motor-pulley-60-2a-16': [
    'v-belt-a-type-classic',
    'blower-pulley-a-60mm-2a-14mm',
    'pillow-block-kp002-15mm',
  ],
  'motor-pulley-80-2a-24': [
    'industrial-cooler-motor-1-1kw-24mm',
    'v-belt-a-type-classic',
    'blower-pulley-a-60mm-2a-14mm',
    'pillow-block-ucp204-12',
  ],
  'pillow-block-ucp204-12': [
    'v-belt-a-type-classic',
    'blower-pulley-a-60mm-2a-14mm',
    'ball-bearing-6204-2rz',
    'ball-bearing-6204rs',
  ],
  'pillow-block-kp002-15mm': [
    'pillow-block-skp002-304-15mm',
    'blower-pulley-a-60mm-2a-14mm',
    'v-belt-a-type-classic',
  ],
  'pillow-block-skp002-304-15mm': [
    'pillow-block-kp002-15mm',
    'blower-pulley-a-60mm-2a-14mm',
    'v-belt-a-type-classic',
  ],

  // Motors & Capacitors
  'replacement-motor-220v': [
    'cbb61-run-capacitor-8uf-spade',
    'cbb61-run-capacitor-8uf',
    'motor-speed-controller-universal',
    'thermal-overload-protector',
  ],
  'replacement-motor-110v': [
    'motor-capacitor-6uf',
    'motor-speed-controller-universal',
    'thermal-overload-protector',
  ],
  'industrial-cooler-motor-1-1kw-24mm': [
    'motor-pulley-80-2a-24',
    'v-belt-a-type-classic',
    'axial-fan-blade-595mm-3blade',
    'cooler-control-board-kv18-kd18',
  ],
  'cbb61-run-capacitor-8uf-spade': [
    'replacement-motor-220v',
    'cbb61-run-capacitor-8uf',
    'terminal-block-standard',
  ],
  'cbb61-run-capacitor-8uf': [
    'replacement-motor-220v',
    'cbb61-run-capacitor-8uf-spade',
    'terminal-block-standard',
  ],

  // Water Pumps & Valves
  'cooler-water-pump-45w-ad1800c': [
    'water-strainer-filter',
    'hose-flexible-standard',
    'auto-drain-valve-opt-a-220v',
    'float-valve-dn20-long-arm',
  ],
  'cooler-water-pump-45w-sh664': [
    'water-strainer-filter',
    'hose-flexible-standard',
    'auto-drain-valve-opt-a-220v',
    'float-valve-dn20-long-arm',
  ],
  'replacement-water-pump-110v': [
    'water-strainer-filter',
    'pump-seal-kit',
    'hose-flexible-standard',
    'float-valve-universal',
  ],
  'replacement-water-pump-220v': [
    'water-strainer-filter',
    'pump-seal-kit',
    'auto-drain-valve-opt-a-220v',
    'float-valve-half-inch-top-inlet',
  ],

  // UV-C Equipment & Consumables
  'uv-c-submersible-tank-lamp': [
    'uv-c-replacement-lamp',
    'uv-c-quartz-sleeve',
    'uv-c-lamp-ballast',
  ],
  'uv-c-inline-sterilizer': [
    'uv-c-replacement-lamp',
    'uv-c-quartz-sleeve',
    'uv-c-lamp-ballast',
    'water-strainer-filter',
  ],
  'uv-c-replacement-lamp': [
    'uv-c-quartz-sleeve',
    'uv-c-lamp-ballast',
    'uv-c-inline-sterilizer',
    'uv-c-submersible-tank-lamp',
  ],

  // Cooling Media & Airflow
  'cooling-pad-7090-670x770x100': [
    'pad-water-distributor-standard',
    'cooling-pad-frame',
    'anti-clogging-mesh-standard',
    'cleaning-kit-standard',
  ],
  'axial-fan-blade-595mm-3blade': [
    'industrial-cooler-motor-1-1kw-24mm',
    'cooler-control-board-kv18-kd18',
    'fan-guard-standard',
  ],
};

export function getCompanionSlugs(slug: string): string[] {
  return COMPANION_SLUGS[slug] ?? [];
}
