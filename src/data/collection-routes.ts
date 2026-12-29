import { systemsData } from './systems';
import { getAllProducts } from './product-helpers';
import { collectionSlug } from './collection-paths';
import type { System, SystemArea } from './inquiry-types';

export interface Collection {
  system: System;
  area?: SystemArea;
  typeSlug?: string;
}

export async function getCollectionPaths() {
  const products = await getAllProducts();
  const routes = new Map<string, Collection>();
  function register(props: Collection) {
    const slug = collectionSlug(props.typeSlug ?? props.area?.slug ?? props.system.slug);
    if (routes.has(slug)) throw new Error('Duplicate collection slug: ' + slug);
    routes.set(slug, props);
  }
  for (const system of systemsData) {
    if (system.slug === 'compatibility') continue;
    register({ system });
    for (const area of system.areas) {
      register({ system, area });
      const types = products
        .filter((p) => p.systemSlug === system.slug && p.areaSlug === area.slug)
        .map((p) => p.productTypeSlug);
      for (const typeSlug of new Set(types)) register({ system, area, typeSlug });
    }
  }
  return Array.from(routes, ([slug, props]) => ({ params: { slug }, props }));
}
