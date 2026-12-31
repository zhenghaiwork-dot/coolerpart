# Tool Specs & Traffic-Value Filter

Generated: 2026-12-31 | Workflow: `dataforseo-serp` Workflow B (`traffic_value = cpc × search_volume`)  
Rule: `cpc >= $3 & vol >= 300 → BUILD`; `0.5 <= cpc < 3 & feeds core RFQ action → BUILD`; `cpc < 0.5 → REJECT` unless direct zero-friction catalog conversion; `vol < 300 → REJECT` unless high-ticket B2B or feeds core RFQ.

## 1. Existing 4 Live Tools (Audit Verdict)

| Tool Route | Primary Keyword | US Vol | CPC (High Bid) | Traffic Value/mo | SERP Wants Tool? | Verdict |
|---|---|---:|---:|---:|---|---|
| `/tools/v-belt-length-check` | `v belt length calculator` | 210 (Apr 320) | `$0.71` (`$0.80`) | `$149.10` | **YES — 8/10 Top-10 are calculators** | **KEEP & UPGRADE** (`WebApplication` JSON-LD, remove `border-s-4`/`text-[10px]`, direct RFQ handoff) |
| `/tools/motor-capacitor-check` | `capacitor size calculator` (+ `cbb61 capacitor` 1,900/mo @ `$0.70`) | 90 (head cluster 2,020) | n/a (`$0.70` head) | `$1,330` (cluster) | Mixed (retail + test video + lookup) | **KEEP & UPGRADE** — win via CBB61 cluster cross-links (`6µF / 8µF / 12µF` SKU match!) |
| `/tools/cooling-pad-size-quote` | `swamp cooler pad size calculator` | null (long-tail B2B RFQ) | n/a | RFQ conversion asset | Mixed (formula guides, fallback web search) | **KEEP & UPGRADE** — high-ticket multi-panel custom-size RFQ builder (`H × W × D × Qty → m² / m³`) |
| `/tools/water-pump-match` | `evaporative cooler pump calculator` (+ `swamp cooler pump replacement` 100/mo) | null / 90–100 | n/a | RFQ conversion asset | Mixed (retail + DIY guides) | **KEEP & UPGRADE** — high-intent nameplate match preventing wrong voltage/head/outlet returns |

## 2. High-Value New Tool Candidate (DataForSEO Discovered!)

### Pillow Block & Ball Bearing Cross-Reference Lookup (PRIORITY BUILD — Next Sprint)
- **Keywords**: `ucp204-12` (70/mo, **`$5.85` CPC**, **`$7.87` high bid**), `6200-2rs bearing` (110/mo, **`$3.05` CPC**), `6204rs bearing` (320/mo, **`$1.36` CPC**), `evaporative cooler bearings` (720/mo, **`$0.34` CPC**)
- **Cluster traffic value**: **`$1,425.30/mo`** (highest CPC cluster in the entire dataset!)
- **Proposed route**: `/tools/bearing-shaft-lookup` (trilingual EN/ES/AR)
- **Inputs**: stamped code (`UCP204-12`, `6204RS`, `6200-2RS`, `6204-2RZ`, `KP002`), shaft bore (`19.05 mm / 3/4"`, `20 mm`, `10 mm`), seal type (`2RS` / `2RZ` / cast pillow block), qty
- **Output**: verified bore / OD / width match against EVAPFit catalog SKUs (`pillow-block-ucp204-12`, `ball-bearing-6204rs`, `ball-bearing-6200-2rs`, `ball-bearing-6204-2rz`) + honest "confirm shaft corrosion & collar type" warning + direct Inquiry List handoff
- **SERP format**: Top-10 are SKF, Timken, BearingsDirect, AMI Bearings, Global Industrial, PartsTown — **all spec-table / dimension lookup pages**, NOT long blog essays. Build as a compact lookup + comparison matrix above the fold.

### Float Valve & Drain Thread Matcher (CANDIDATE — Verify SERP First)
- **Keywords**: `evaporative cooler float valve` / `swamp cooler float valve` (1,300/mo, peak 2,900/mo, CPC `$0.42`, **high bid `$1.70`**)
- **Cluster traffic value**: `$546/mo` (at `$0.42` avg; up to `$2,210/mo` at high bid!)
- **Proposed approach**: Start by adding an interactive **thread/arm comparison table** directly on `/collections/air-cooler-float-valves` (DN15 / DN20 / 1/2" top inlet / universal) rather than spinning up a separate thin tool URL, because the float-valve SERP is 100% product/category pages (0 calculators in Top 10).

## 3. Rejected / Downgraded Candidates (Evidence)
- **Generic `cooling tower / HVAC load calculator`**: Out of scope (EVAPFit sells evaporative air cooler replacement parts, not chilled-water HVAC design).
- **`swamp cooler belt squealing` / `pump buzzing` / `pads smell` calculators**: `null` volume in Google Ads — better handled as FAQ / troubleshooting sections inside existing blog posts & guides, not standalone tool routes.
- **Standalone `hex / unit converter` vanity tools**: Zero buyer intent; rejected.
