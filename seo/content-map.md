# Content Map — DataForSEO Keyword Clusters

Generated: 2026-12-31 | Markets: US (`en`), Mexico (`es`), Saudi Arabia (`ar`), India (`en`)  
Source: [summary.json](file:///d:/Dev/CoolerPartsNew/coolerparts/seo/data/serp/summary.json) + [keyword-clusters.json](file:///d:/Dev/CoolerPartsNew/coolerparts/seo/keyword-clusters.json)

| Cluster Head | Market | Keywords | Monthly Vol | Peak Vol | Head CPC / High Bid | Dominant SERP Format | Primary Target URL | Action |
|---|---|---:|---:|---|---:|---|---|---|
| `cbb61 capacitor` | US | 5 | 2,020 | Jul 2,900 | `$0.70` | Product + test video + tool | `/collections/air-cooler-capacitors` | **upgrade** — add CBB61 µF/VAC quick-filter table linking `/tools/motor-capacitor-check` & 6/8/12µF SKUs |
| `evaporative cooler float valve` | US | 2 | 1,300* | Jun–Jul 2,900 | `$0.42` / **`$1.70`** | Product + adjust PDF + YouTube | `/collections/air-cooler-float-valves` | **upgrade** — merge `swamp cooler float valve` copy into same URL (no split!), add thread/arm sizing table & PAA FAQ |
| `evaporative cooler bearings` | US | 7 | 1,260 | Jul 1,900 | **`$5.85`** / **`$7.87`** (`ucp204-12`) | Product spec sheets (SKF, Timken, BearingsDirect) | `/collections/bearings-shafts` | **upgrade** — prioritize exact MPN specs (`UCP204-12` 3/4" bore, `6204RS`, `6200-2RS` `$3.05` CPC, `6204-2RZ`) with cross-dimension table |
| `swamp cooler belt replacement` | US | 1 | 260 | Jul 1,000 | `$0.11` (LOW comp 27) | Video + retail + Reddit (#5!) | `/blog/evaporative-cooler-v-belt-pulley-guide` | **upgrade** — add "Why belts shake/squeal after replacement" section + embed `/tools/v-belt-length-check` banner |
| `v belt length calculator` | US | 1 | 210 | Apr 320 | **`$0.71`** / `$0.80` (LOW comp 12) | **8/10 Interactive Calculators** | `/tools/v-belt-length-check` | **upgrade** — add `WebApplication` JSON-LD, keep tool above fold, concise formula explainer below |
| `mastercool replacement pads` | US | 3 | 130 | Jul 210 | `$0.59` (`hessaire`) | Product + sizing spec pages | `/tools/cooling-pad-size-quote` | **create (after Phase 1)** — write honest aftermarket *dimension-match* guide (no OEM affiliation claim, cite exact H×W×D measurement workflow) |
| `swamp cooler pump replacement` | US | 3 | 100 | Jul 260 | n/a | Retail + DIY guide + YouTube | `/tools/water-pump-match` | **upgrade** — link directly to `/guides/replace-water-pump`, `/kits/water-pump-replacement-kit`, and 110V/220V pump PDPs |
| `refacciones para aire lavado` | MX (`es`) | 8 | 1,800 | Jun–Aug 2× | `$0.04–$0.34` (LOW comp 10–19) | Product (local vocabulary!) | `/es/collections/*` | **localize titles** — ensure `aire lavado` + `flotador` (480) + `bomba` (720) + `banda` (90) + `polea` (70) appear naturally in ES H1/titles |
| `قطع غيار مكيف صحراوي` | SA (`ar`) | 8 | 1,970 | May–Jul 2.5× | `$0.11–$0.23` (LOW comp 9–15) | Product (local vocabulary!) | `/ar/collections/*` | **localize titles** — prioritize `عوامة مكيف صحراوي` (320), `مروحة` (320), `دينمو` (260 LOW), `مضخة` / `طرمبة` (210 each), `سير` (140 LOW) |
| `cooler water pump` | IN (`en`) | 10 | 17,100 | **Apr–May 54,000+** | `$0.01–$0.03` | Retail/marketplace | `/wholesale` | **keep wholesale-only** — low CPC means high retail bounce; position for bulk MOQ distributors/assemblers before the March pre-season buy |

`*` `evaporative cooler float valve` and `swamp cooler float valve` reported identical 1,300/mo, $0.42 CPC, and monthly curves (Google Ads close-variant grouping). Never create two separate pages for them.

## Cannibalization & Structural Rules Checked
- **Zero accidental URL collisions**: All 7 saved DataForSEO SERP heads have `0` shared non-YouTube URLs (once `?v=` IDs are preserved).
- **One `/tools` hub**: Previously missing `src/pages/tools/index.astro` (and `/ar/tools`, `/es/tools`). Added in Step C to consolidate internal link equity across all 4 calculators and `/kits`.
- **No fabricated specs or OEM claims**: For `mastercool replacement pads` / `hessaire replacement pads`, never claim official OEM status — frame strictly around H×W×D rigid-media dimension matching and measurement verification.
