/**
 * part-reference-sheets.ts — Auto-generated sanitized engineering reference sheets
 * for 15 core EVAPFit SKUs (Sheet A dimension drawings, Sheet B terminal/hole refs,
 * confidence-tiered dimension tables, and replacement compatibility matrices).
 *
 * IMPORTANT:
 * - Supplier platform identifiers, offer IDs, internal vendor names, batch tags,
 *   and CNY pricing are strictly stripped before generation.
 * - Nothing here claims physical sample measurement or certified tolerances.
 */

export type DimConfidence = 'confirmed' | 'reference' | 'verify';

export interface ReferenceDimensionRow {
  parameter: string;
  symbol: string;
  value: string;
  unit: string;
  sourceLabel: string;
  confidence: DimConfidence;
}

export interface ReplacementCrossRefRow {
  candidate: string;
  relation: string;
  canSwapWhen: string;
  cannotSwapWhen: string;
  verifyBeforeOrdering: string;
}

export interface PartReferenceSheet {
  slug: string;
  model: string;
  dimensionDrawing: string;
  terminalReference: string;
  keyDimensions: string;
  verifyOnSample: string;
  note: string;
  dimensions: ReferenceDimensionRow[];
  replacements: ReplacementCrossRefRow[];
}

export const PART_REFERENCE_SHEETS: Record<string, PartReferenceSheet> = {
  "cooler-water-pump-45w-ad1800c": {
    "slug": "cooler-water-pump-45w-ad1800c",
    "model": "AD-1800C",
    "dimensionDrawing": "/images/drawings/cooler-water-pump-45w-ad1800c-dim.webp",
    "terminalReference": "/images/drawings/cooler-water-pump-45w-ad1800c-ref.webp",
    "keyDimensions": "150 × 110 × 92 mm overall · outlet Ø19 mm · 1.0 m lead · 45 W · 2000 L/h · 2.5 m",
    "verifyOnSample": "water temp 35 vs 45 °C; plug type; nameplate reads AD-1800",
    "note": "Photo = AD-1800 body; carton 500×320×455, 32 pcs, 19 kg (supplier)",
    "dimensions": [
      {
        "parameter": "Overall size (W × D × H)",
        "symbol": "",
        "value": "150 × 110 × 92",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Outlet diameter",
        "symbol": "Ø",
        "value": "19 (replaceable)",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Cable length",
        "symbol": "",
        "value": "1.0",
        "unit": "m",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Unit weight",
        "symbol": "",
        "value": "0.6",
        "unit": "kg",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Power / flow / head",
        "symbol": "",
        "value": "45 W · 2000 L/h · 2.5 m",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Carton (qty · size · gross weight)",
        "symbol": "",
        "value": "32 pcs · 500 × 320 × 455 · 19 kg",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Max water temperature",
        "symbol": "",
        "value": "35 °C label vs 45 °C housing",
        "unit": "°C",
        "sourceLabel": "Supplier reference",
        "confidence": "verify"
      },
      {
        "parameter": "Nameplate model",
        "symbol": "",
        "value": "AD-1800 (not AD-1800C)",
        "unit": "",
        "sourceLabel": "Product label print",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "AD-2020D (same series maker)",
        "relation": "Conditional swap",
        "canSwapWhen": "Same maker and 45 W class: 220 V, Ø19 mm removable outlet, 1.0 m lead, ceramic shaft, bottom inlet with strainer; listed 2000–2300 L/h, 2.5 m head.",
        "cannotSwapWhen": "Not a like-for-like match on flow (up to 2300 L/h); MOQ 24 pcs; confirm body envelope and price before switching.",
        "verifyBeforeOrdering": "Body dimensions, flow curve, 50/60 Hz, plug type"
      },
      {
        "candidate": "AD-2020D Plus (70 W · 3.2 m · 3000 L/h)",
        "relation": "Conditional swap",
        "canSwapWhen": "Only where the pump relay / control board is rated for 70 W and the distributor can pass 3000 L/h.",
        "cannotSwapWhen": "Do not drop into a 45 W circuit expecting the same current; higher flow can overwhelm the water distributor.",
        "verifyBeforeOrdering": "Relay rating, distributor capacity, body size"
      },
      {
        "candidate": "\"D2 Classic\" compatible pump (3rd-party)",
        "relation": "Conditional swap",
        "canSwapWhen": "Third-party pump marketed for AD-1800C / AD-2020D / DP30-1: 220 V, 45 W, Ø19 mm outlet, ceramic shaft, 155×110×92 mm body.",
        "cannotSwapWhen": "Not the OEM pump: confirm flow curve and max water temperature; body length 155 mm vs 150 mm.",
        "verifyBeforeOrdering": "Flow curve, max water temp, plug type, inlet position"
      },
      {
        "candidate": "SH-664 45 W pump",
        "relation": "Conditional swap",
        "canSwapWhen": "Same class: 45 W, 2000 L/h, 2.5 m, 220 V — order the 19 mm outlet version.",
        "cannotSwapWhen": "Different body (105×65×93 mm) and 13/19 mm outlet options — check sump clearance and hose size; 50/60 Hz to confirm.",
        "verifyBeforeOrdering": "Outlet size, body footprint, voltage / frequency"
      },
      {
        "candidate": "cooler-water-pump-18w-1000lph",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "18 W, 1000 L/h, 1.8 m head, 8.5/13 mm outlet — far below the 2000 L/h @ 2.5 m the AD-1800C delivers.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "cooler-water-pump-10w-kf110",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "10 W, 600 L/h, 1.2 m head — for small units only.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "replacement-water-pump-220v (generic)",
        "relation": "Conditional swap",
        "canSwapWhen": "Generic 220 V pump listed at 2000 L/h / 2.5 m — usable only if you accept 1/2″ threaded ports (adaptor needed) instead of the Ø19 mm spigot.",
        "cannotSwapWhen": "Listed power is 15 W vs 45 W — verify the pump curve before trusting the equal rating; threaded ports, not Ø19 mm spigot.",
        "verifyBeforeOrdering": "Pump curve, port type, dimensions"
      },
      {
        "candidate": "380 V version of AD-1800C",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "380 V supply — never connect to a 220 V cooler; some supplier listings sell both 220 V and 380 V SKUs.",
        "verifyBeforeOrdering": "Voltage marking on nameplate"
      }
    ]
  },
  "cooler-water-pump-45w-sh664": {
    "slug": "cooler-water-pump-45w-sh664",
    "model": "SH-664",
    "dimensionDrawing": "/images/drawings/cooler-water-pump-45w-sh664-dim.webp",
    "terminalReference": "/images/drawings/cooler-water-pump-45w-sh664-ref.webp",
    "keyDimensions": "body 105 × 65 × 93 mm (ref.) · outlet Ø13 or Ø19 mm · 45 W · 2000 L/h",
    "verifyOnSample": "which of the 4 body styles SH-664 is; voltage / frequency",
    "note": "Product photo is a 4-variant collage - not to scale",
    "dimensions": [
      {
        "parameter": "Body size (ref.)",
        "symbol": "",
        "value": "105 × 65 × 93",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "verify"
      },
      {
        "parameter": "Outlet options",
        "symbol": "Ø",
        "value": "13 / 19",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Power / flow / head",
        "symbol": "",
        "value": "45 W · 2000 L/h · 2.5 m",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Voltage / frequency",
        "symbol": "",
        "value": "220 V · 50/60 Hz confirm",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "SH-664 Ø13 mm outlet vs Ø19 mm outlet",
        "relation": "Variant choice",
        "canSwapWhen": "Both are 45 W, 2000 L/h, 2.5 m — only the outlet spigot differs (13 or 19 mm). Pick to match your hose / elbow.",
        "cannotSwapWhen": "A 19 mm hose will not seal on a 13 mm spigot.",
        "verifyBeforeOrdering": "Outlet size of the old pump"
      },
      {
        "candidate": "AD-1800C 45 W pump",
        "relation": "Conditional swap",
        "canSwapWhen": "Same 45 W / 2000 L/h / 2.5 m class, Ø19 mm outlet, 220 V, bottom inlet.",
        "cannotSwapWhen": "Different body (150×110×92 mm vs 105×65×93 mm) — check sump fit and outlet height.",
        "verifyBeforeOrdering": "Body size, outlet, inlet position"
      },
      {
        "candidate": "AD-2020D 45 W pump",
        "relation": "Conditional swap",
        "canSwapWhen": "Same class pump same series: 220 V 45 W, 2000–2300 L/h, 2.5 m, Ø19 mm outlet.",
        "cannotSwapWhen": "Check body envelope and that the flow increase is acceptable.",
        "verifyBeforeOrdering": "Body dimensions, outlet, flow"
      },
      {
        "candidate": "cooler-water-pump-18w-1000lph",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "18 W, 1000 L/h, 1.8 m — under-powered for a 45 W / 2.5 m circuit.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "replacement-water-pump-220v (generic)",
        "relation": "Conditional swap",
        "canSwapWhen": "Only if the 1/2″ threaded ports can be adapted to your hose and the 15 W pump curve is acceptable.",
        "cannotSwapWhen": "Threaded ports instead of a spigot; 15 W listed vs 45 W.",
        "verifyBeforeOrdering": "Pump curve, ports"
      }
    ]
  },
  "cooler-water-pump-10w-kf110": {
    "slug": "cooler-water-pump-10w-kf110",
    "model": "KF-110",
    "dimensionDrawing": "/images/drawings/cooler-water-pump-10w-kf110-dim.webp",
    "terminalReference": "/images/drawings/cooler-water-pump-10w-kf110-ref.webp",
    "keyDimensions": "~70 × 54 × 88 mm (ref.) · 10 W · 600 L/h · 1.2 m",
    "verifyOnSample": "outlet bore; body size; voltage class (220 V)",
    "note": "Miniature immersion pump - no published drawing",
    "dimensions": [
      {
        "parameter": "Body size class (ref.)",
        "symbol": "",
        "value": "~70 × 54 × 88",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "verify"
      },
      {
        "parameter": "Power / flow / head",
        "symbol": "",
        "value": "10 W · 600 L/h · 1.2 m",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Voltage",
        "symbol": "",
        "value": "220 V class",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "verify"
      },
      {
        "parameter": "Outlet bore",
        "symbol": "Ø",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "cooler-water-pump-18w-1000lph",
        "relation": "Conditional swap",
        "canSwapWhen": "More flow and head (18 W, 1000 L/h, 1.8 m) — acceptable if the water tray / distributor can pass 1000 L/h and the outlet (8.5/13 mm class) fits.",
        "cannotSwapWhen": "Not a 10 W / 600 L/h match — extra flow may overflow a small tray; check outlet size.",
        "verifyBeforeOrdering": "Tray overflow behaviour, outlet diameter"
      },
      {
        "candidate": "AD-1800C / SH-664 45 W pumps",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "45 W, 2000 L/h and much larger bodies — wrong duty and footprint for a 10 W pump.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "replacement-water-pump-220v",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "15 W, 2000 L/h, 1/2″ threaded ports vs 10 W, 600 L/h spigot — wrong flow class and ports.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "110 V versions of the same pump",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "Mains voltage differs (220 V class vs 110 V).",
        "verifyBeforeOrdering": "Voltage marking"
      }
    ]
  },
  "cooler-control-board-kv18-kd18": {
    "slug": "cooler-control-board-kv18-kd18",
    "model": "KV18 / KD18",
    "dimensionDrawing": "/images/drawings/cooler-control-board-kv18-kd18-dim.webp",
    "terminalReference": "/images/drawings/cooler-control-board-kv18-kd18-ref.webp",
    "keyDimensions": "control box 280 × 170 × 120 mm · wall panel 120 × 120 × 20 mm · 380 V 3-ph · 1.1–1.5 kW",
    "verifyOnSample": "terminal pin-out; harness / remote contents; panel cut-out",
    "note": "Same model name sold as board + panel set - confirm what is in the box",
    "dimensions": [
      {
        "parameter": "Control box size",
        "symbol": "",
        "value": "280 × 170 × 120",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Wall panel size",
        "symbol": "",
        "value": "120 × 120 × 20",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Rated supply",
        "symbol": "",
        "value": "380 V ±15 % 3-phase",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Motor range",
        "symbol": "",
        "value": "1.1 – 1.5",
        "unit": "kW",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Panel mounting / cut-out",
        "symbol": "",
        "value": "not published — measure on sample",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "control-board-universal (110 V)",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "110 V / 60 Hz single-phase board vs 380 V 3-phase KV18/KD18.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "1.5 kW VFD cooler inverter",
        "relation": "Conditional swap (different technology)",
        "canSwapWhen": "Only if the blower motor is 3-phase 380 V and variable speed is wanted: 220 V input → 380 V 3-phase output, remote supported.",
        "cannotSwapWhen": "Not a board-level replacement — re-wiring, parameter setting and a different panel are required; no plug-in harness.",
        "verifyBeforeOrdering": "Motor phases, wiring, remote pairing"
      },
      {
        "candidate": "contactor-relay-110v · thermal-overload-protector · fuse-holder-standard",
        "relation": "Component, not a substitute",
        "canSwapWhen": "",
        "cannotSwapWhen": "Individual panel components — they do not replace the KV18/KD18 controller board.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "Another KV18 / KD18 set from a different seller",
        "relation": "Same model",
        "canSwapWhen": "Any set that matches: 380 V ±15 % 3-phase, motor 1.1–1.5 kW, box 280×170×120 mm, panel 120×120×20 mm, FX15/LJ18 board, RDF control with overload / under-current protection.",
        "cannotSwapWhen": "Do not mix a board from one set with a panel from another unless the connector and firmware match; confirm remote and harness are included.",
        "verifyBeforeOrdering": "Remote, harness, connector pinout, firmware"
      }
    ]
  },
  "auto-drain-valve-opt-a-220v": {
    "slug": "auto-drain-valve-opt-a-220v",
    "model": "OPT-A",
    "dimensionDrawing": "/images/drawings/auto-drain-valve-opt-a-220v-dim.webp",
    "terminalReference": "/images/drawings/auto-drain-valve-opt-a-220v-ref.webp",
    "keyDimensions": "1/2\" (DN15) both ports · 220 VAC · 15 W · ON 0.5–10 s / OFF 0.5–45 min",
    "verifyOnSample": "thread standard (BSP / NPT); coil connector; overall envelope; 16 bar variant",
    "note": "Split-type timed valve with built-in strainer; blue cap function unknown",
    "dimensions": [
      {
        "parameter": "Port size",
        "symbol": "",
        "value": "1/2″ · DN15 · 15",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Rated voltage / power",
        "symbol": "",
        "value": "220 VAC · 15 W",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Timer range",
        "symbol": "",
        "value": "ON 0.5–10 s · OFF 0.5–45 min",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Max temperature",
        "symbol": "",
        "value": "80",
        "unit": "°C",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Overall dimensions",
        "symbol": "",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "AC 220 V split-type timed drain valve (1/2″ / DN15 brass)",
        "relation": "Conditional swap",
        "canSwapWhen": "Same function & size class: AC 220 V, split timer, 1/2″ (15 mm) brass body, 16 bar, built-in strainer, adjustable discharge / interval.",
        "cannotSwapWhen": "Timer ranges and coil rating differ (verify W); thread may be BSPP (G1/2) — check the mating union; not the OPT-A brand.",
        "verifyBeforeOrdering": "Thread standard, timer range, coil power, flow direction"
      },
      {
        "candidate": "solenoid-valve-110v",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "110 V / 60 Hz coil, 1/4″ tube, normally closed, no timer.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "drain-valve-ball",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "Manual ball valve — no timer; only for manual draining.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "check-valve-standard · float-valve-*",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "Different function (non-return / fill valve).",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "OPT-A DC24V variant",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "24 V DC coil — do not connect to 220 VAC.",
        "verifyBeforeOrdering": "Coil voltage marking"
      }
    ]
  },
  "cbb61-run-capacitor-8uf-spade": {
    "slug": "cbb61-run-capacitor-8uf-spade",
    "model": "CBB61 8 µF · spade",
    "dimensionDrawing": "/images/drawings/cbb61-run-capacitor-8uf-spade-dim.webp",
    "terminalReference": "/images/drawings/cbb61-run-capacitor-8uf-spade-ref.webp",
    "keyDimensions": "8 µF ±5 % · 450 VAC · 50/60 Hz · 2 × spade tab · 40/70/21 · CQC",
    "verifyOnSample": "tab width (6.3 vs 4.8 mm); tab pitch; case L×W×H; mounting-tab hole",
    "note": "Case dimensions not published by the supplier",
    "dimensions": [
      {
        "parameter": "Capacitance / tolerance",
        "symbol": "",
        "value": "8 µF ±5 %",
        "unit": "µF",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Rated voltage / frequency",
        "symbol": "",
        "value": "450 VAC · 50/60 Hz",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Climatic category",
        "symbol": "",
        "value": "40/70/21",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Spade tab width",
        "symbol": "",
        "value": "6.3 (250) or 4.8 (187) — measure",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      },
      {
        "parameter": "Case L × W × H",
        "symbol": "",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "cbb61-run-capacitor-8uf (wire leads)",
        "relation": "Conditional swap",
        "canSwapWhen": "Same 8 µF run capacitor; swap if you can crimp spade connectors / splice the leads and the case fits.",
        "cannotSwapWhen": "Terminals differ (wire leads vs spade tabs); check case size and lead length.",
        "verifyBeforeOrdering": "Case size, tab width, lead length"
      },
      {
        "candidate": "8 µF ±20 % CBB61",
        "relation": "Not like-for-like",
        "canSwapWhen": "",
        "cannotSwapWhen": "Tolerance ±20 % vs ±5 % — a downgrade; use only if the motor spec allows ±20 %.",
        "verifyBeforeOrdering": "Tolerance marking"
      },
      {
        "candidate": "cbb61-run-capacitor-12uf",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "12 µF vs 8 µF — wrong run current; can overheat the motor.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "motor-capacitor-6uf",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "6 µF vs 8 µF — wrong value.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "Any CBB61 8 µF ±5 % 450 VAC",
        "relation": "Same model",
        "canSwapWhen": "Match 8 µF ±5 %, 450 VAC, 50/60 Hz, 40/70/21; case L×W×H and tab width (6.3 mm / 250 or 4.8 mm / 187) must match.",
        "cannotSwapWhen": "Lower voltage (e.g. 250 VAC), different tolerance or case that does not fit the bracket.",
        "verifyBeforeOrdering": "Tab width, tab pitch, case size"
      }
    ]
  },
  "cbb61-run-capacitor-8uf": {
    "slug": "cbb61-run-capacitor-8uf",
    "model": "CBB61 8 µF · lead",
    "dimensionDrawing": "/images/drawings/cbb61-run-capacitor-8uf-dim.webp",
    "terminalReference": "/images/drawings/cbb61-run-capacitor-8uf-ref.webp",
    "keyDimensions": "8 µF ±5 % (print 8.0 µF) · 450 VAC · 50/60 Hz · 2 wire leads · 25/70/21",
    "verifyOnSample": "lead length & gauge; case L×W×H",
    "note": "Wire-lead version = same electrical part as the spade version",
    "dimensions": [
      {
        "parameter": "Capacitance",
        "symbol": "",
        "value": "8 µF",
        "unit": "µF",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Rated voltage",
        "symbol": "",
        "value": "450 VAC",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Tolerance (photo print)",
        "symbol": "",
        "value": "±5 %",
        "unit": "",
        "sourceLabel": "Product label print",
        "confidence": "reference"
      },
      {
        "parameter": "Lead length / case size",
        "symbol": "",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "cbb61-run-capacitor-8uf-spade",
        "relation": "Conditional swap",
        "canSwapWhen": "Same 8 µF 450 VAC capacitor; swap if you add spade connectors and the case fits the bracket.",
        "cannotSwapWhen": "Spade tabs vs wire leads; check case size and clearance.",
        "verifyBeforeOrdering": "Case size, tab width"
      },
      {
        "candidate": "cbb61-run-capacitor-12uf / motor-capacitor-6uf",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "Wrong capacitance.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "8 µF ±20 % CBB61",
        "relation": "Not like-for-like",
        "canSwapWhen": "",
        "cannotSwapWhen": "±20 % tolerance vs ±5 % printed on this part.",
        "verifyBeforeOrdering": "Tolerance marking"
      }
    ]
  },
  "cbb61-run-capacitor-12uf": {
    "slug": "cbb61-run-capacitor-12uf",
    "model": "CBB61 12 µF",
    "dimensionDrawing": "/images/drawings/cbb61-run-capacitor-12uf-dim.webp",
    "terminalReference": "/images/drawings/cbb61-run-capacitor-12uf-ref.webp",
    "keyDimensions": "12 µF ±5 % · 450 VAC · 50/60 Hz · −25…70 °C · 2 wire leads · CQC",
    "verifyOnSample": "case L×W×H; lead length",
    "note": "Notice print reads 12 µF ±5 % (ODM listing) - confirm on sample",
    "dimensions": [
      {
        "parameter": "Capacitance / tolerance",
        "symbol": "",
        "value": "12 µF ±5 %",
        "unit": "µF",
        "sourceLabel": "Product label print",
        "confidence": "confirmed"
      },
      {
        "parameter": "Rated voltage / frequency",
        "symbol": "",
        "value": "450 VAC · 50 Hz (60 Hz)",
        "unit": "",
        "sourceLabel": "Product label print",
        "confidence": "confirmed"
      },
      {
        "parameter": "Temperature range",
        "symbol": "",
        "value": "−25 … 70",
        "unit": "°C",
        "sourceLabel": "Product label print",
        "confidence": "confirmed"
      },
      {
        "parameter": "Certification mark",
        "symbol": "",
        "value": "CQC (CQC0003698A)",
        "unit": "",
        "sourceLabel": "Product label print",
        "confidence": "confirmed"
      },
      {
        "parameter": "Case size / lead length",
        "symbol": "",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "cbb61-run-capacitor-8uf / cbb61-run-capacitor-8uf-spade",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "8 µF vs 12 µF — wrong run current.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "Any CBB61 12 µF ±5 % 450 VAC",
        "relation": "Same model",
        "canSwapWhen": "Match 12 µF ±5 %, 450 VAC, 50/60 Hz, −25…70 °C, CQC; case size and leads must match.",
        "cannotSwapWhen": "Different capacitance, voltage or case size.",
        "verifyBeforeOrdering": "Case size, lead length"
      }
    ]
  },
  "pillow-block-ucp204-12": {
    "slug": "pillow-block-ucp204-12",
    "model": "UCP204-12",
    "dimensionDrawing": "/images/drawings/pillow-block-ucp204-12-dim.webp",
    "terminalReference": "/images/drawings/pillow-block-ucp204-12-ref.webp",
    "keyDimensions": "bore 3/4\" (19.05 mm) · H 33.3 · L 127 · J 96 · A 38 · N 13 (M10) · H1 13 · H2 65 · S 8",
    "verifyOnSample": "bore 19.05 mm (not 20 mm UCP204); bolt pitch 95–96 mm",
    "note": "Housing dims per NSK UCP204 data (same P204 housing); photo shows the family",
    "dimensions": [
      {
        "parameter": "Bore diameter",
        "symbol": "d",
        "value": "19.05 (3/4″)",
        "unit": "mm",
        "sourceLabel": "Standard table",
        "confidence": "confirmed"
      },
      {
        "parameter": "Centre height",
        "symbol": "H",
        "value": "33.3",
        "unit": "mm",
        "sourceLabel": "NSK UCP204 datasheet",
        "confidence": "reference"
      },
      {
        "parameter": "Base length",
        "symbol": "L",
        "value": "127",
        "unit": "mm",
        "sourceLabel": "NSK UCP204 datasheet",
        "confidence": "reference"
      },
      {
        "parameter": "Base width",
        "symbol": "A",
        "value": "38",
        "unit": "mm",
        "sourceLabel": "NSK UCP204 datasheet",
        "confidence": "reference"
      },
      {
        "parameter": "Bolt hole pitch",
        "symbol": "J",
        "value": "96",
        "unit": "mm",
        "sourceLabel": "NSK UCP204 datasheet",
        "confidence": "reference"
      },
      {
        "parameter": "Bolt hole diameter",
        "symbol": "N",
        "value": "13 (2× M10)",
        "unit": "mm",
        "sourceLabel": "NSK UCP204 datasheet",
        "confidence": "reference"
      },
      {
        "parameter": "Foot / slot data",
        "symbol": "N1 · H1 · H2 · S",
        "value": "16 · 13 · 65 · 8",
        "unit": "mm",
        "sourceLabel": "NSK UCP204 datasheet",
        "confidence": "reference"
      }
    ],
    "replacements": [
      {
        "candidate": "UCP204 (metric 20 mm bore)",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "20 mm bore vs 3/4″ = 19.05 mm — the shaft will not fit (same P204 housing otherwise).",
        "verifyBeforeOrdering": "Shaft diameter (19.05 vs 20 mm)"
      },
      {
        "candidate": "UCP204-11 (11/16″ bore)",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "17.46 mm bore — different shaft size.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "UCP204-12 from another maker",
        "relation": "Same model",
        "canSwapWhen": "Match 3/4″ (19.05 mm) bore and P204 housing: H 33.3 · L 127 · A 38 · J 96 · N 13 (2× M10) · N1 16 · H1 13 · H2 65 · S 8 mm (NSK data).",
        "cannotSwapWhen": "Some makers list J = 95–96 mm — check the bolt pitch before drilling.",
        "verifyBeforeOrdering": "Bolt pitch J, hole Ø N, centre height H"
      },
      {
        "candidate": "pillow-block-kp002-15mm / pillow-block-skp002-304-15mm",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "15 mm bore, zinc / stainless compact housing — different shaft and footprint.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "bearing-block-standard (UC201, 12 mm)",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "12 mm shaft, UC201 insert.",
        "verifyBeforeOrdering": ""
      }
    ]
  },
  "pillow-block-kp002-15mm": {
    "slug": "pillow-block-kp002-15mm",
    "model": "KP002",
    "dimensionDrawing": "/images/drawings/pillow-block-kp002-15mm-dim.webp",
    "terminalReference": "/images/drawings/pillow-block-kp002-15mm-ref.webp",
    "keyDimensions": "bore 15 mm · H 22 · L 80 · zinc-alloy housing · self-aligning",
    "verifyOnSample": "bolt pitch J; hole Ø; base thickness (not published)",
    "note": "Light-duty die-cast housing; not for heavy radial loads",
    "dimensions": [
      {
        "parameter": "Bore diameter",
        "symbol": "d",
        "value": "15",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Centre height",
        "symbol": "h",
        "value": "22",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Base length",
        "symbol": "A / L",
        "value": "80",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Bolt hole pitch",
        "symbol": "J",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      },
      {
        "parameter": "Bolt hole diameter",
        "symbol": "N",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      },
      {
        "parameter": "Housing material",
        "symbol": "",
        "value": "zinc alloy, self-aligning",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      }
    ],
    "replacements": [
      {
        "candidate": "pillow-block-skp002-304-15mm",
        "relation": "Conditional swap",
        "canSwapWhen": "Same 15 mm P002 housing family in 304 stainless — use when corrosion resistance matters.",
        "cannotSwapWhen": "Confirm centre height, hole pitch and insert material; metal dust cover vs rubber seal; price ~4× higher.",
        "verifyBeforeOrdering": "H, J, N, insert material, seal type"
      },
      {
        "candidate": "pillow-block-ucp204-12",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "19.05 mm bore, cast-iron UCP housing — different shaft, size and load class.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "bearing-block-standard (UC201)",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "12 mm shaft, UC201 insert.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "KP002 from equivalent suppliers",
        "relation": "Same model",
        "canSwapWhen": "d 15 mm · H 22 mm · base 80 mm · zinc alloy · self-aligning · set screws; compare insert grade, MOQ and price.",
        "cannotSwapWhen": "Hole pitch J and hole Ø are not published — measure on the sample; KP002 is a light-duty unit.",
        "verifyBeforeOrdering": "J, hole Ø, insert grade"
      }
    ]
  },
  "pillow-block-skp002-304-15mm": {
    "slug": "pillow-block-skp002-304-15mm",
    "model": "SKP002",
    "dimensionDrawing": "/images/drawings/pillow-block-skp002-304-15mm-dim.webp",
    "terminalReference": "/images/drawings/pillow-block-skp002-304-15mm-ref.webp",
    "keyDimensions": "bore 15 mm · H 22 / L 80 nominal (KP002 family) · 304 SS declared · metal shield",
    "verifyOnSample": "alloy (304?); hole Ø & pitch; insert material",
    "note": "Same stock photo as KP002 - photo does not prove 304; ask for material cert / SP002 mark",
    "dimensions": [
      {
        "parameter": "Bore diameter",
        "symbol": "d",
        "value": "15",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Housing material",
        "symbol": "",
        "value": "304 stainless steel",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Centre height",
        "symbol": "H",
        "value": "22 (nominal — same P002 housing)",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      },
      {
        "parameter": "Base length",
        "symbol": "L",
        "value": "80 (nominal)",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      },
      {
        "parameter": "Bolt hole pitch / Ø",
        "symbol": "J / N",
        "value": "not published",
        "unit": "mm",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "pillow-block-kp002-15mm (zinc alloy)",
        "relation": "Conditional swap",
        "canSwapWhen": "Same 15 mm P002 housing family; cheaper — use where corrosion resistance is not required.",
        "cannotSwapWhen": "Zinc alloy vs 304 stainless; confirm H/J match and insert material.",
        "verifyBeforeOrdering": "H, J, N, insert material"
      },
      {
        "candidate": "pillow-block-ucp204-12",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "19.05 mm bore cast-iron housing.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "SKP002 from another seller",
        "relation": "Same model",
        "canSwapWhen": "304 stainless housing, 15 mm bore, self-aligning, metal dust cover.",
        "cannotSwapWhen": "Both KP002 and SKP002 pages use the same stock photo — ask for a material certificate / SP002 marking.",
        "verifyBeforeOrdering": "Material cert, insert material, H, J"
      }
    ]
  },
  "ball-bearing-6204-2rz": {
    "slug": "ball-bearing-6204-2rz",
    "model": "6204-2RZ",
    "dimensionDrawing": "/images/drawings/ball-bearing-6204-2rz-dim.webp",
    "terminalReference": "/images/drawings/ball-bearing-6204-2rz-ref.webp",
    "keyDimensions": "20 × 47 × 14 mm · 2RZ non-contact rubber seal · mass ~0.10 kg · P0 (std)",
    "verifyOnSample": "suffix on the old bearing (2RZ vs 2RS vs ZZ); clearance / precision class",
    "note": "Photo shows the bearing family, not the exact 2RZ",
    "dimensions": [
      {
        "parameter": "Bore diameter",
        "symbol": "d",
        "value": "20",
        "unit": "mm",
        "sourceLabel": "Standard table",
        "confidence": "confirmed"
      },
      {
        "parameter": "Outside diameter",
        "symbol": "D",
        "value": "47",
        "unit": "mm",
        "sourceLabel": "Standard table",
        "confidence": "confirmed"
      },
      {
        "parameter": "Width",
        "symbol": "B",
        "value": "14",
        "unit": "mm",
        "sourceLabel": "Standard table",
        "confidence": "confirmed"
      },
      {
        "parameter": "Seal suffix",
        "symbol": "2RZ",
        "value": "non-contact rubber seal, both sides",
        "unit": "",
        "sourceLabel": "Standard table",
        "confidence": "confirmed"
      },
      {
        "parameter": "Mass",
        "symbol": "",
        "value": "≈0.10",
        "unit": "kg",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      }
    ],
    "replacements": [
      {
        "candidate": "ball-bearing-6204rs (2RS)",
        "relation": "Drop-in envelope",
        "canSwapWhen": "Same 20×47×14 mm envelope: 2RS = contact rubber seals both sides — use where dust / moisture is a problem.",
        "cannotSwapWhen": "Contact seals add drag and lower the speed limit vs 2RZ non-contact seals.",
        "verifyBeforeOrdering": "Seal type, clearance, speed"
      },
      {
        "candidate": "6204-ZZ / 6204-2Z (metal shields)",
        "relation": "Drop-in envelope",
        "canSwapWhen": "Same 20×47×14 mm envelope; metal shields — lowest drag, weakest sealing.",
        "cannotSwapWhen": "Not for wet / dusty duty.",
        "verifyBeforeOrdering": "Shield type"
      },
      {
        "candidate": "ball-bearing-6200-2rs",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "6200 = 10×30×9 mm — different size.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "Any 6204-2RZ (20×47×14)",
        "relation": "Same model",
        "canSwapWhen": "Match bore 20, OD 47, width 14, seal suffix 2RZ, clearance (C0 std, C3 for hot running) and precision (P0 std, P6 optional).",
        "cannotSwapWhen": "Wrong suffix (2RS / ZZ) changes friction and sealing; wrong clearance changes fit.",
        "verifyBeforeOrdering": "Suffix, clearance, precision"
      }
    ]
  },
  "motor-pulley-60-2a-16": {
    "slug": "motor-pulley-60-2a-16",
    "model": "60-2A-16",
    "dimensionDrawing": "/images/drawings/motor-pulley-60-2a-16-dim.webp",
    "terminalReference": "/images/drawings/motor-pulley-60-2a-16-ref.webp",
    "keyDimensions": "OD 60 · bore 16 · 2 × A groove (belt 13 × 8) · HT200 · keyway 5 mm std",
    "verifyOnSample": "actual OD (56–60 mm common); whether keyway is cut; set-screw hole",
    "note": "Keyway 5 × 5 per GB/T 1095 for Ø16 shaft",
    "dimensions": [
      {
        "parameter": "Outside diameter",
        "symbol": "OD",
        "value": "60",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Bore diameter",
        "symbol": "d",
        "value": "16",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Grooves",
        "symbol": "",
        "value": "2 × A (for 13 × 8 mm A-belt)",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Keyway (standard for Ø16 shaft)",
        "symbol": "",
        "value": "5 × 5 — confirm cut",
        "unit": "mm",
        "sourceLabel": "GB/T 1095 standard",
        "confidence": "verify"
      },
      {
        "parameter": "Material",
        "symbol": "",
        "value": "HT200 grey cast iron",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Set-screw hole",
        "symbol": "",
        "value": "not stated",
        "unit": "",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "blower-pulley-a-60mm-2a-14mm",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "14 mm bore vs 16 mm bore — will not fit a 16 mm motor shaft (no reaming recommended).",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "motor-pulley-80-2a-24",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "OD 80 and bore 24 — different size and shaft.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "60-2A-16 (HT200 grey-iron variant)",
        "relation": "Same model",
        "canSwapWhen": "OD 60, bore 16, 2× A-groove, HT200 — matches the listing.",
        "cannotSwapWhen": "Keyway width and set-screw hole not stated — confirm before ordering.",
        "verifyBeforeOrdering": "Keyway, set screw"
      },
      {
        "candidate": "60-2A-16 (actual OD 56 mm variant)",
        "relation": "Conditional swap",
        "canSwapWhen": "Cheap same-bore option — but the seller states actual OD 56 mm (not 60).",
        "cannotSwapWhen": "OD 56 changes the speed ratio by ~7 % and the belt length; keyway 5 mm only.",
        "verifyBeforeOrdering": "Actual OD, belt length"
      },
      {
        "candidate": "60-2A-24 · 60-2A-14",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "Bore 24 / 14 mm — wrong shaft size.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "Any 60-2A-16 (A-section, 2 grooves)",
        "relation": "Same model",
        "canSwapWhen": "OD 60, bore 16, 2 × A-groove for 13×8 mm A-belt, keyway 5 mm (std for Ø16 shaft), set screw hole.",
        "cannotSwapWhen": "Nominal 60 mm pulleys are often 56–60 mm actual — confirm OD; confirm keyway is cut.",
        "verifyBeforeOrdering": "OD, keyway, set screw"
      }
    ]
  },
  "motor-pulley-80-2a-24": {
    "slug": "motor-pulley-80-2a-24",
    "model": "80-2A-24",
    "dimensionDrawing": "/images/drawings/motor-pulley-80-2a-24-dim.webp",
    "terminalReference": "/images/drawings/motor-pulley-80-2a-24-ref.webp",
    "keyDimensions": "OD 80 · bore 24 · 2 × A groove (belt 13 × 8) · cast iron · keyway 8 × 7 std",
    "verifyOnSample": "set-screw hole; keyway cut; OD",
    "note": "Fits 1.1 kW cooler motor (24 mm shaft)",
    "dimensions": [
      {
        "parameter": "Outside diameter",
        "symbol": "OD",
        "value": "80",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Bore diameter",
        "symbol": "d",
        "value": "24",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Grooves",
        "symbol": "",
        "value": "2 × A (for 13 × 8 mm A-belt)",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Keyway (standard for Ø24 shaft)",
        "symbol": "",
        "value": "8 × 7 — confirm cut",
        "unit": "mm",
        "sourceLabel": "GB/T 1095 standard",
        "confidence": "verify"
      },
      {
        "parameter": "Material",
        "symbol": "",
        "value": "cast iron",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Set-screw hole",
        "symbol": "",
        "value": "not stated",
        "unit": "",
        "sourceLabel": "To verify on sample",
        "confidence": "verify"
      }
    ],
    "replacements": [
      {
        "candidate": "80-2A-24 (cast-iron variant)",
        "relation": "Same model",
        "canSwapWhen": "OD 80, bore 24, 2× A-groove, cast iron.",
        "cannotSwapWhen": "Keyway and set screw not stated — confirm.",
        "verifyBeforeOrdering": "Keyway, set screw"
      },
      {
        "candidate": "motor-pulley-60-2a-16",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "OD 60 and bore 16 — different size and shaft.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "blower-pulley-a-60mm-2a-14mm",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "OD 60, bore 14 — wrong size.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "Any 80-2A-24 (A-section, 2 grooves)",
        "relation": "Same model",
        "canSwapWhen": "OD 80, bore 24, keyway 8 mm (std for Ø24 shaft), 2 × A-groove, set screw hole. Pairs with the 1.1 kW / 24 mm shaft cooler motor.",
        "cannotSwapWhen": "Confirm keyway and set screw; check OD actual.",
        "verifyBeforeOrdering": "Keyway, set screw, OD"
      }
    ]
  },
  "cooling-pad-7090-670x770x100": {
    "slug": "cooling-pad-7090-670x770x100",
    "model": "7090 pad · 670 × 770 × 100",
    "dimensionDrawing": "/images/drawings/cooling-pad-7090-670x770x100-dim.webp",
    "terminalReference": "/images/drawings/cooling-pad-7090-670x770x100-ref.webp",
    "keyDimensions": "670 × 770 × 100 mm · 7090 grade · frameless cellulose · flutes vertical",
    "verifyOnSample": "flute direction; thickness at delivery (100 vs 150 under same 7090)",
    "note": "Frameless - sits in the cooler's own frame; no fixing holes",
    "dimensions": [
      {
        "parameter": "Width",
        "symbol": "W",
        "value": "670",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Height",
        "symbol": "H",
        "value": "770",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Thickness",
        "symbol": "T",
        "value": "100",
        "unit": "mm",
        "sourceLabel": "Supplier reference",
        "confidence": "reference"
      },
      {
        "parameter": "Media grade",
        "symbol": "",
        "value": "7090 (10 / 15 cm thickness options)",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      },
      {
        "parameter": "Frame",
        "symbol": "",
        "value": "frameless media",
        "unit": "",
        "sourceLabel": "Supplier reference",
        "confidence": "confirmed"
      }
    ],
    "replacements": [
      {
        "candidate": "cooling-pad-7090-150mm",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "150 mm thick vs 100 mm slot — will not sit in a 100 mm frame.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "cooling-pad-7090-aluminum-frame",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "150 mm thick and comes with an aluminium frame.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "cooling-pad-standard / cooling-pad-replacement-set (600×300×50)",
        "relation": "Not interchangeable",
        "canSwapWhen": "",
        "cannotSwapWhen": "600×300×50 mm — far too small and thin.",
        "verifyBeforeOrdering": ""
      },
      {
        "candidate": "7090 670×770×100 mm frameless pads",
        "relation": "Same model",
        "canSwapWhen": "Same size and grade: 7090, 670×770×100 mm, 10 / 15 cm thickness options, custom sizes available.",
        "cannotSwapWhen": "Check thickness actually shipped (10 vs 15 cm), paper grade and edge banding.",
        "verifyBeforeOrdering": "Thickness, paper grade, edge banding"
      },
      {
        "candidate": "7090 pad (unconfirmed size/thickness variant)",
        "relation": "Conditional swap",
        "canSwapWhen": "Same 7090 grade but size / thickness not returned by the platform — confirm 670×770×100 before ordering.",
        "cannotSwapWhen": "Size and thickness unconfirmed; MOQ 10.",
        "verifyBeforeOrdering": "Size, thickness"
      }
    ]
  }
};

export function getPartReferenceSheet(slug: string): PartReferenceSheet | undefined {
  return PART_REFERENCE_SHEETS[slug];
}
