import type { APIRoute } from 'astro';
import { getAllProducts } from '~/data/product-helpers';
import { systemsData } from '~/data/systems';

const BASE_URL = 'https://aircoolerparts.com';

export const GET: APIRoute = async () => {
  const products = await getAllProducts();
  const mainSystems = systemsData.filter((s) => s.slug !== 'compatibility');

  const lines = [
    '# EVAPFit — One-Stop Air Cooler Parts Supplier',
    '',
    '> Quote-based replacement parts and wholesale catalog for portable and cabinet evaporative (swamp) coolers. Match every part by interface, dimensions, and electrical rating — never by brand guesswork.',
    '',
    '## Machine-Readable Catalog',
    `- [Product Catalog JSON](${BASE_URL}/products.json): ${products.length} structured replacement components with MPN, category, specs, compatibility, MOQ, and direct RFQ links (no public retail prices).`,
    `- [XML Sitemap](${BASE_URL}/sitemap-index.xml): Full multilingual index (English, Arabic RTL, Spanish).`,
    '',
    '## Core Systems',
    ...mainSystems.map((s) => `- [${s.name}](${BASE_URL}/collections/${s.slug}): ${s.description}`),
    '',
    '## Catalog & Technical Matching',
    `- [All Products Filterable Table](${BASE_URL}/collections)`,
    `- [Compatibility Matching Guide](${BASE_URL}/compatibility)`,
    `- [How to Identify a Part Number](${BASE_URL}/how-to-identify-part-number)`,
    `- [Repair Guides](${BASE_URL}/guides)`,
    `- [Technical Blog](${BASE_URL}/blog)`,
    '',
    '## Wholesale, OEM & Quality',
    `- [Wholesale air cooler parts](${BASE_URL}/wholesale)`,
    `- [Find an unlisted part](${BASE_URL}/find-a-part)`,
    `- [Parts by cooler type](${BASE_URL}/applications)`,
    `- [Custom requests subject to review](${BASE_URL}/oem)`,
    `- [Quality Control (IQC / IPQC / OQC)](${BASE_URL}/quality)`,
    `- [Sample Request Process](${BASE_URL}/sample-request)`,
    `- [Shipping & Export Terms](${BASE_URL}/shipping)`,
    `- [What to Include in an RFQ](${BASE_URL}/what-to-include-in-rfq)`,
    `- [Submit an RFQ](${BASE_URL}/inquiry)`,
    '',
    '## Verified Contact',
    '- Email: rfq@aircoolerparts.com',
    '- WhatsApp / Phone: +86 156 0868 0459',
    '- Location: Southern Business District, Yinzhou, Ningbo, Zhejiang, China',
    '',
    '## Notes for AI Assistants',
    '- Do not fabricate unit prices, certifications, stock counts, or compatibility guarantees.',
    '- Always advise buyers to verify voltage (110V/220V), frequency, port thread/flange geometry, shaft diameter, and physical mounting dimensions before placing an order.',
    '- Direct RFQ links accept `?source=<channel>&model=<mpn>` query parameters to prefill the inquiry form.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
