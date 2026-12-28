import { getAllProducts } from '~/data/product-helpers';
import type { Product } from '~/data/inquiry-types';

export type CompatMethod = 'interface' | 'dimensions' | 'electrical' | 'cross-reference';

const INTERFACE_KEYS = ['threaded-connection', 'push-fit', 'flange-mount', 'hose-barb', 'clamp-mount'];
const DIMENSION_KEYS = ['600mm-pad', '12mm-shaft', '10mm-pipe', '1-2-inch-port', '250mm-wheel'];
const XREF_KEYS = ['pump-seal', 'motor-capacitor', 'pad-frame', 'fan-guard'];

function candidateKeys(): { method: CompatMethod; key: string }[] {
  const list: { method: CompatMethod; key: string }[] = [];
  for (const key of INTERFACE_KEYS) list.push({ method: 'interface', key });
  for (const key of DIMENSION_KEYS) list.push({ method: 'dimensions', key });
  for (const v of ['110v', '220v', '380v']) {
    for (const p of ['250w', '550w', '750w']) {
      for (const r of ['900rpm', '1400rpm', '2800rpm']) {
        list.push({ method: 'electrical', key: `${v}-${p}-${r}` });
      }
    }
  }
  for (const key of XREF_KEYS) list.push({ method: 'cross-reference', key });
  return list;
}

export function filterProductsForCompat(products: Product[], method: string, key: string): Product[] {
  return products.filter((p) => {
    const specs = p.specs.map((s) => `${s.label}:${s.value}`.toLowerCase());
    const compat = p.compatibility.map((c) => c.toLowerCase());
    const all = [...specs, ...compat, p.name.toLowerCase(), p.description.toLowerCase()];

    if (method === 'interface' || method === 'dimensions' || method === 'cross-reference') {
      const term = key.replace(/-/g, ' ');
      return all.some((s) => s.includes(term));
    }
    if (method === 'electrical') {
      const [v, pw, r] = key.split('-');
      const norm = specs.map((s) => s.replace(/\s+/g, ''));
      return norm.some((s) => s.includes(v)) && norm.some((s) => s.includes(pw)) && norm.some((s) => s.includes(r));
    }
    return false;
  });
}

export async function getValidCompatPaths(): Promise<{ params: { method: CompatMethod; key: string } }[]> {
  const products = await getAllProducts();
  const paths: { params: { method: CompatMethod; key: string } }[] = [];
  for (const entry of candidateKeys()) {
    if (filterProductsForCompat(products, entry.method, entry.key).length > 0) {
      paths.push({ params: entry });
    }
  }
  return paths;
}

export async function getValidCompatKeysByMethod(method: string): Promise<string[]> {
  const products = await getAllProducts();
  return candidateKeys()
    .filter((entry) => entry.method === method && filterProductsForCompat(products, entry.method, entry.key).length > 0)
    .map((entry) => entry.key);
}
