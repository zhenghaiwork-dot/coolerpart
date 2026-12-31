import type { APIRoute } from 'astro';
import { getAllProducts } from '~/data/product-helpers';
import { getCompanionSlugs } from '~/data/companions';
import { getPartReferenceSheet } from '~/data/part-reference-sheets';
import { getProductTypeName, getSystemName, getAreaName } from '~/i18n/utils';

const BASE_URL = 'https://aircoolerparts.com';

export const GET: APIRoute = async () => {
  const allProducts = await getAllProducts();

  const products = allProducts.map((p) => {
    const typeName = getProductTypeName(p.productTypeSlug, 'en');
    const systemName = getSystemName(p.systemSlug, 'en');
    const areaName = getAreaName(p.areaSlug, 'en');
    const imageUrl = p.image
      ? /^https?:\/\//.test(p.image)
        ? p.image
        : `${BASE_URL}${p.image.startsWith('/') ? '' : '/'}${p.image}`
      : '';
    const productUrl = `${BASE_URL}/products/${p.slug}`;
    const rfqUrl = `${BASE_URL}/inquiry?source=ai-catalog&model=${encodeURIComponent(p.slug)}`;

    const specsObject: Record<string, string> = {};
    for (const s of p.specs || []) {
      if (s.label && s.value) specsObject[s.label] = s.value;
    }

    const refSheet = getPartReferenceSheet(p.slug);
    // Strict B2B public data contract: omit unverified prices, certifications,
    // procurement costs, or internal supplier details.
    return {
      mpn: p.slug,
      name: p.name,
      category: typeName,
      system: systemName,
      subcategory: areaName,
      description: p.description,
      moq: p.moq || 'On request',
      lead_time: 'On request',
      certifications: '',
      oem_odm: null,
      url: productUrl,
      image: imageUrl,
      ...(refSheet
        ? {
            reference_drawings: {
              dimension_drawing: `${BASE_URL}${refSheet.dimensionDrawing}`,
              terminal_reference: `${BASE_URL}${refSheet.terminalReference}`,
              basis: 'Reference only (supplier datasheets and standard tables — verify on sample).',
            },
          }
        : {}),
      rfq_url: rfqUrl,
      specs: specsObject,
      compatibility: p.compatibility || [],
      best_for: `Replacement and maintenance sourcing for ${areaName.toLowerCase()} in evaporative air coolers when matching listed interface and dimension specs.`,
      not_for:
        'Ordering solely by cooler brand or model name without confirming voltage, frequency, thread/flange geometry, shaft diameter, or mounting dimensions.',
      required_companions: getCompanionSlugs(p.slug),
      ai_summary: `${p.name} (${typeName}) — ${p.description} MOQ: ${p.moq || 'On request'}. Match by technical interface specifications before ordering.`,
    };
  });

  const payload = {
    schema_version: '1.0',
    brand: 'EVAPFit',
    website: BASE_URL,
    contact: {
      email: 'rfq@aircoolerparts.com',
      whatsapp: '+86-156-0868-0459',
      origin: 'Southern Business District, Yinzhou, Ningbo, Zhejiang, China',
    },
    pricing_note: 'Quote-based wholesale & replacement sourcing only. No public retail prices or GMC Feed.',
    count: products.length,
    products,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
