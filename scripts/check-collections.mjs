import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync('dist/' + file, 'utf8');
const sitemap = new Set([...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
const collections = new Set([...sitemap].filter((p) => /^\/(?:ar\/|es\/)?collections(?:\/|$)/.test(p)));
const rules = [...read('.htaccess').matchAll(/^\s*RewriteRule (\S+) (\S+) \[R=301,L,NE\]/gm)]
  .map(([, pattern, target]) => ({ pattern: new RegExp(pattern), target }));
const migrated = new Set();
for (const { pattern, target } of rules) {
  if (!target.startsWith('/$1collections')) continue;
  const old = pattern.source.replaceAll('\\/', '/').replace('^(ar/|es/)?', '').replace('(?:systems/)?', '').replace('/?$', '');
  for (const prefix of ['', 'ar/', 'es/']) {
    const path = prefix + old;
    const dest = path.replace(pattern, target);
    assert(!sitemap.has('/' + path), path);
    assert(collections.has(dest), dest);
    assert(!migrated.has(dest), dest);
    migrated.add(dest);
    for (const variant of [path, path + '/']) {
      const matching = rules.filter((r) => r.pattern.test(variant));
      assert.equal(matching.length, 1, variant);
      assert.equal(variant.replace(matching[0].pattern, matching[0].target), dest);
    }
  }
}
assert(migrated.size >= 288, 'Missing legacy redirects');
for (const path of collections) {
  const html = read(path.slice(1) + '/index.html');
  assert(html.includes('rel="canonical" href="https://aircoolerparts.com' + path + '"'), path);
  assert(html.includes('"@type":"CollectionPage"'), path);
  const base = path.replace(/^\/(ar|es)\//, '/');
  for (const lang of ['en', 'ar', 'es', 'x-default']) {
    const url = 'https://aircoolerparts.com' + (['ar', 'es'].includes(lang) ? '/' + lang : '') + base;
    assert(html.includes('hreflang="' + lang + '" href="' + url + '"'), path + ' ' + lang);
  }
}
console.log(migrated.size, 'redirects and', collections.size, 'collection pages verified');
