import type { Locale } from '~/i18n/utils';

export const BEARING_LOOKUP_TOOL_PATH = '/tools/bearing-shaft-lookup';

export type BearingKind = 'pillow_block' | 'ball_bearing';
export type SealKind = '2rs' | 'rs' | '2rz' | 'mounted_insert';

export interface BearingCatalogRecord {
  slug: string;
  href: string;
  code: string;
  aliases: string[];
  kind: BearingKind;
  name: Record<Locale, string>;
  boreMm: number;
  boreDisplay: Record<Locale, string>;
  odMm: number | null;
  widthMm: number | null;
  dimsVerifiedInCatalog: boolean;
  housingOrSeal: Record<Locale, string>;
  sealKind: SealKind;
  lockStyle: Record<Locale, string>;
  weightDisplay: string | null;
  note: Record<Locale, string>;
}

export const BEARING_CATALOG_RECORDS: BearingCatalogRecord[] = [
  {
    slug: 'pillow-block-ucp204-12',
    href: '/products/pillow-block-ucp204-12',
    code: 'UCP204-12',
    aliases: ['UCP204-12', 'UCP 204-12', 'UC204-12', 'P204', '3/4'],
    kind: 'pillow_block',
    name: {
      en: 'UCP204-12 Pillow Block Bearing Unit (3/4″ Bore)',
      es: 'Unidad de chumacera UCP204-12 (eje de 3/4″)',
      ar: 'وحدة محمل كرسي UCP204-12 (قطر داخلي 3/4 بوصة)',
    },
    boreMm: 19.05,
    boreDisplay: {
      en: '3/4″ (19.05 mm)',
      es: '3/4″ (19.05 mm)',
      ar: '3/4″ (19.05 mm)',
    },
    odMm: null,
    widthMm: null,
    dimsVerifiedInCatalog: true,
    housingOrSeal: {
      en: 'Cast iron P204 housing',
      es: 'Carcasa P204 de hierro fundido',
      ar: 'هيكل P204 من الحديد الزهر',
    },
    sealKind: 'mounted_insert',
    lockStyle: {
      en: 'NSK P204 ref: H 33.3 · L 127 · J 96 · A 38 · N 13 (2× M10) · H1 13 · H2 65 · S 8 mm',
      es: 'Ref. NSK P204: H 33.3 · L 127 · J 96 · A 38 · N 13 (2× M10) · H1 13 · H2 65 · S 8 mm',
      ar: 'مرجع NSK P204: H 33.3 · L 127 · J 96 · A 38 · N 13 (2× M10) · H1 13 · H2 65 · S 8 مم',
    },
    weightDisplay: null,
    note: {
      en: 'Inch shaft only (19.05 mm). NOT interchangeable with metric UCP204 (20 mm) or UCP204-11 (11/16″). Pitch varies 95–96 mm between makers — check frame.',
      es: 'Solo eje en pulgadas (19.05 mm). NO intercambiable con UCP204 métrico (20 mm) ni UCP204-11 (11/16″). Distancia J 95–96 mm según fabricante.',
      ar: 'لعمود إنش فقط (19.05 مم). غير قابل للتبديل مع UCP204 المتري (20 مم) أو UCP204-11 (11/16″). مسافة الفتحات J تتراوح 95–96 مم.',
    },
  },
  {
    slug: 'pillow-block-kp002-15mm',
    href: '/products/pillow-block-kp002-15mm',
    code: 'KP002',
    aliases: ['KP002', 'KP 002', 'KP-002'],
    kind: 'pillow_block',
    name: {
      en: 'KP002 Pillow Block Bearing Unit (15 mm Bore, Zinc Alloy)',
      es: 'Unidad de chumacera KP002 (eje de 15 mm, aleación de zinc)',
      ar: 'وحدة محمل كرسي KP002 (قطر داخلي 15 مم، سبيكة زنك)',
    },
    boreMm: 15,
    boreDisplay: { en: '15 mm', es: '15 mm', ar: '15 mm' },
    odMm: null,
    widthMm: null,
    dimsVerifiedInCatalog: true,
    housingOrSeal: {
      en: 'Zinc alloy compact housing',
      es: 'Carcasa compacta de aleación de zinc',
      ar: 'هيكل مدمج من سبيكة الزنك',
    },
    sealKind: 'mounted_insert',
    lockStyle: {
      en: 'Nom. H 22 · L 80 mm — pitch J & hole Ø not published (VERIFY)',
      es: 'Nom. H 22 · L 80 mm — paso J y Ø de barreno sin publicar (VERIFICAR)',
      ar: 'اسمي H 22 · L 80 مم — المسافة J وقطر الفتحة غير منشورين (تحقق)',
    },
    weightDisplay: null,
    note: {
      en: 'Compact vertical pillow block for lighter 15 mm shafts; compare against SKP002 for high-moisture duty.',
      es: 'Chumacera vertical compacta para ejes de 15 mm; evalúa SKP002 si hay alta humedad.',
      ar: 'محمل كرسي مدمج لأعمدة 15 مم؛ قارنه مع SKP002 في البيئات عالية الرطوبة.',
    },
  },
  {
    slug: 'pillow-block-skp002-304-15mm',
    href: '/products/pillow-block-skp002-304-15mm',
    code: 'SKP002',
    aliases: ['SKP002', 'SKP 002', 'SKP-002', 'SSKP002'],
    kind: 'pillow_block',
    name: {
      en: 'SKP002 Pillow Block Bearing Unit (15 mm Bore, 304 Stainless)',
      es: 'Unidad de chumacera SKP002 (eje de 15 mm, acero inox. 304)',
      ar: 'وحدة محمل كرسي SKP002 (قطر داخلي 15 مم، ستانلس ستيل 304)',
    },
    boreMm: 15,
    boreDisplay: { en: '15 mm', es: '15 mm', ar: '15 mm' },
    odMm: null,
    widthMm: null,
    dimsVerifiedInCatalog: true,
    housingOrSeal: {
      en: '304 stainless steel housing',
      es: 'Carcasa de acero inoxidable 304',
      ar: 'هيكل ستانلس ستيل 304 مقاوم للتآكل',
    },
    sealKind: 'mounted_insert',
    lockStyle: {
      en: 'Confirm bolt-hole spacing, center height & seal type',
      es: 'Confirmar barrenos, altura al centro y tipo de sello',
      ar: 'تأكد من الفتحات وارتفاع المركز ونوع العازل',
    },
    weightDisplay: null,
    note: {
      en: 'Corrosion-resistant 304 stainless option (15 mm). Uses same stock photo as KP002 — request material certificate or SP002 mark before ordering.',
      es: 'Opción en inox. 304 (15 mm). Usa la misma foto que KP002 — solicita certificado de material o marca SP002.',
      ar: 'خيار ستانلس ستيل 304 (15 مم). يستخدم نفس صورة KP002 — اطلب شهادة المادة أو علامة SP002 قبل الطلب.',
    },
  },
  {
    slug: 'bearing-block-standard',
    href: '/products/bearing-block-standard',
    code: 'UC201',
    aliases: ['UC201', 'UCP201', 'UC 201', '12MM BLOCK'],
    kind: 'pillow_block',
    name: {
      en: 'Bearing Block Unit Standard (UC201, 12 mm Shaft)',
      es: 'Unidad de chumacera estándar (UC201, eje de 12 mm)',
      ar: 'وحدة محمل كرسي قياسية (UC201، عمود 12 مم)',
    },
    boreMm: 12,
    boreDisplay: { en: '12 mm', es: '12 mm', ar: '12 mm' },
    odMm: null,
    widthMm: null,
    dimsVerifiedInCatalog: true,
    housingOrSeal: {
      en: 'Pillow block w/ grease fitting (UC201 insert)',
      es: 'Chumacera con grasera (inserto UC201)',
      ar: 'محمل كرسي مع فتحة تشحيم (إنسرت UC201)',
    },
    sealKind: 'mounted_insert',
    lockStyle: {
      en: 'Confirm base bolt spacing against existing frame',
      es: 'Confirmar distancia de barrenos con el bastidor actual',
      ar: 'تأكد من المسافة بين فتحات القاعدة مقارنة بالإطار',
    },
    weightDisplay: null,
    note: {
      en: 'Standard light-duty centrifugal fan shaft support (12 mm bore). Confirm exact price & MOQ on quote.',
      es: 'Soporte estándar para eje de ventilador centrífugo ligero (12 mm). Confirmar precio y MOQ al cotizar.',
      ar: 'دعامة عمود قياسية للمراوح الطاردة المركزية الخفيفة (12 مم). يُؤكد السعر والكمية عند الطلب.',
    },
  },
  {
    slug: 'ball-bearing-6204rs',
    href: '/products/ball-bearing-6204rs',
    code: '6204RS',
    aliases: ['6204RS', '6204-RS', '6204 RS', '6204-2RS', '62042RS'],
    kind: 'ball_bearing',
    name: {
      en: '6204RS Deep Groove Ball Bearing, 20 × 47 × 14 mm',
      es: 'Rodamiento rígido de bolas 6204RS, 20 × 47 × 14 mm',
      ar: 'محمل كروي 6204RS مقاس 20 × 47 × 14 مم',
    },
    boreMm: 20,
    boreDisplay: { en: '20 mm', es: '20 mm', ar: '20 mm' },
    odMm: 47,
    widthMm: 14,
    dimsVerifiedInCatalog: true,
    housingOrSeal: {
      en: 'Double contact rubber seal (RS)',
      es: 'Doble sello de goma de contacto (RS)',
      ar: 'مانع تسرب مطاطي مزدوج بالتماس (RS)',
    },
    sealKind: 'rs',
    lockStyle: {
      en: 'Press fit onto shaft seat / motor end-bell',
      es: 'Ajuste a presión en eje / tapa del motor',
      ar: 'تركيب بالضغط على مقعد العمود / غطاء المحرك',
    },
    weightDisplay: '0.103 kg',
    note: {
      en: 'Strong moisture & mineral-dust sealing; confirm steel grade, clearance (C3 vs CN) & exact RS vs 2RS suffix.',
      es: 'Buen sellado contra humedad y polvo mineral; confirma grado de acero, juego (C3/CN) y sufijo RS vs 2RS.',
      ar: 'حماية قوية من الرطوبة والأتربة المعدنية؛ أكد نوع الفولاذ والخلوص (C3/CN) ولاحقة RS مقابل 2RS.',
    },
  },
  {
    slug: 'ball-bearing-6204-2rz',
    href: '/products/ball-bearing-6204-2rz',
    code: '6204-2RZ',
    aliases: ['6204-2RZ', '62042RZ', '6204 2RZ', '6204RZ'],
    kind: 'ball_bearing',
    name: {
      en: '6204-2RZ Ball Bearing, 20 × 47 × 14 mm',
      es: 'Rodamiento 6204-2RZ de 20 × 47 × 14 mm',
      ar: 'محمل كروي 6204-2RZ مقاس 20 × 47 × 14 مم',
    },
    boreMm: 20,
    boreDisplay: { en: '20 mm', es: '20 mm', ar: '20 mm' },
    odMm: 47,
    widthMm: 14,
    dimsVerifiedInCatalog: true,
    housingOrSeal: {
      en: 'Dual non-contact low-friction rubber seal (2RZ)',
      es: 'Doble sello de goma sin contacto / baja fricción (2RZ)',
      ar: 'مانع تسرب مطاطي مزدوج منخفض الاحتكاك (2RZ)',
    },
    sealKind: '2rz',
    lockStyle: {
      en: 'Press fit onto shaft seat / motor end-bell',
      es: 'Ajuste a presión en eje / tapa del motor',
      ar: 'تركيب بالضغط على مقعد العمود / غطاء المحرك',
    },
    weightDisplay: null,
    note: {
      en: 'Same 20 × 47 × 14 mm size as 6204RS with lower friction & heat at higher motor RPM; verify exact seal suffix.',
      es: 'Mismo tamaño 20 × 47 × 14 mm que 6204RS con menor fricción a altas RPM; verifica el sufijo exacto.',
      ar: 'نفس مقاس 6204RS (20 × 47 × 14 مم) باحتكاك وحرارة أقل للسرعات العالية؛ تأكد من لاحقة العازل.',
    },
  },
  {
    slug: 'ball-bearing-6200-2rs',
    href: '/products/ball-bearing-6200-2rs',
    code: '6200-2RS',
    aliases: ['6200-2RS', '62002RS', '6200 2RS', '6200RS', '6200'],
    kind: 'ball_bearing',
    name: {
      en: '6200-2RS Deep Groove Ball Bearing',
      es: 'Rodamiento rígido de bolas 6200-2RS',
      ar: 'محمل كروي ذو مجرى عميق 6200-2RS',
    },
    boreMm: 10,
    boreDisplay: {
      en: '10 mm (ISO ref — confirm)',
      es: '10 mm (ref. ISO — confirmar)',
      ar: '10 mm (مرجع ISO — تأكد)',
    },
    odMm: 30,
    widthMm: 9,
    dimsVerifiedInCatalog: false,
    housingOrSeal: {
      en: 'GCr15 steel · dual contact rubber seal (2RS)',
      es: 'Acero GCr15 · doble sello de goma (2RS)',
      ar: 'فولاذ GCr15 · مانع تسرب مطاطي مزدوج (2RS)',
    },
    sealKind: '2rs',
    lockStyle: {
      en: 'Press fit (compact motors & guide rollers)',
      es: 'Ajuste a presión (motores compactos y poleas guía)',
      ar: 'تركيب بالضغط (محركات صغيرة وبكرات توجيه)',
    },
    weightDisplay: null,
    note: {
      en: 'Catalog lists GCr15 steel & code 6200-2RS; verify 10 × 30 × 9 mm (ISO 6200 standard) against your original part.',
      es: 'El catálogo indica acero GCr15 y código 6200-2RS; verifica 10 × 30 × 9 mm (norma ISO 6200) en tu pieza original.',
      ar: 'الكتالوج يذكر فولاذ GCr15 والرمز 6200-2RS؛ تأكد من مقاس 10 × 30 × 9 مم (معيار ISO) على القطعة الأصلية.',
    },
  },
];

export interface PrefixRefRow {
  code: string;
  housing: Record<Locale, string>;
  bore: string;
  inCatalog: boolean;
  notes: Record<Locale, string>;
}

export const BEARING_PREFIX_REF: PrefixRefRow[] = [
  {
    code: 'UCP204-12',
    housing: { en: '2-bolt cast-iron pillow block', es: 'Chumacera de hierro fundido 2 barrenos', ar: 'محمل كرسي حديد زهر بمسمارين' },
    bore: '3/4″ (19.05 mm)',
    inCatalog: true,
    notes: {
      en: 'Common North American belt-driven swamp cooler blower shaft bearing.',
      es: 'Muy común en ejes de enfriadores evaporativos de banda (medida en pulgadas).',
      ar: 'شائع في أعمدة المبردات الصحراوية ذات السير (بالمقاس الإنش).',
    },
  },
  {
    code: 'UCP204',
    housing: { en: '2-bolt cast-iron pillow block', es: 'Chumacera de hierro fundido 2 barrenos', ar: 'محمل كرسي حديد زهر بمسمارين' },
    bore: '20 mm (metric)',
    inCatalog: false,
    notes: {
      en: '0.95 mm LARGER bore than UCP204-12 — NOT a drop-in swap! Request metric quote.',
      es: '0.95 mm MÁS GRANDE que UCP204-12 — NO intercambiable directamente.',
      ar: 'أوسع بـ 0.95 مم من UCP204-12 — غير قابل للتبديل المباشر.',
    },
  },
  {
    code: 'UCFL204-12',
    housing: { en: '2-bolt oval flange unit', es: 'Brida ovalada de 2 barrenos', ar: 'محمل شفة بيضاوية بمسمارين' },
    bore: '3/4″ (19.05 mm)',
    inCatalog: false,
    notes: {
      en: 'Same UC204-12 insert bore as UCP204-12, but mounts vertically onto a side panel instead of a flat base.',
      es: 'Mismo diámetro interior 3/4″, pero se fija a un panel lateral en vez de base plana.',
      ar: 'نفس قطر العمود 3/4 بوصة، لكنه يُثبّت على جدار جانبي بدل قاعدة أفقية.',
    },
  },
  {
    code: 'SA204-12',
    housing: { en: 'Eccentric-collar insert only', es: 'Inserto con collar excéntrico', ar: 'إنسرت داخلي بطوق لا مركزي' },
    bore: '3/4″ (19.05 mm)',
    inCatalog: false,
    notes: {
      en: 'Uses an eccentric locking collar (not standard dual set screws). Confirm collar & outer spherical seat.',
      es: 'Usa collarín excéntrico en lugar de prisioneros dobles. Confirma el anillo antes de cotizar.',
      ar: 'يستخدم طوق قفل لا مركزي بدل براغي التثبيت المزدوجة.',
    },
  },
  {
    code: 'UCP214',
    housing: { en: 'Heavy-duty 2-bolt pillow block', es: 'Chumacera industrial pesada', ar: 'محمل كرسي صناعي ثقيل' },
    bore: '70 mm (approx.)',
    inCatalog: false,
    notes: {
      en: 'Much larger industrial shaft unit — not used in standard residential or portable air coolers.',
      es: 'Unidad industrial mucho más grande; no se usa en enfriadores evaporativos estándar.',
      ar: 'وحدة صناعية أكبر بكثير؛ لا تُستخدم في المبردات السكنية أو المحمولة القياسية.',
    },
  },
  {
    code: 'KP002 / SKP002',
    housing: { en: 'Compact vertical pillow block', es: 'Chumacera vertical compacta', ar: 'محمل كرسي مدمج رأسي' },
    bore: '15 mm',
    inCatalog: true,
    notes: {
      en: 'KP002 = zinc alloy; SKP002 = 304 stainless steel for wet/corrosive cooler sumps.',
      es: 'KP002 = aleación de zinc; SKP002 = inox. 304 para ambientes húmedos.',
      ar: 'KP002 = سبيكة زنك؛ SKP002 = ستانلس ستيل 304 لمقاومة الصدأ والرطوبة.',
    },
  },
  {
    code: '6204RS / 6204-2RZ',
    housing: { en: 'Standalone deep groove bearing', es: 'Rodamiento rígido independiente', ar: 'محمل كروي مستقل' },
    bore: '20 × 47 × 14 mm',
    inCatalog: true,
    notes: {
      en: 'RS = contact rubber seal (better moisture/dust barrier); 2RZ = low-friction non-contact rubber seal.',
      es: 'RS = sello de contacto (mejor barrera humedad/polvo); 2RZ = menor fricción a altas RPM.',
      ar: 'RS = عازل مطاطي بالتماس (أفضل للرطوبة)؛ 2RZ = احتكاك أقل للسرعات العالية.',
    },
  },
  {
    code: '6200-2RS',
    housing: { en: 'Standalone deep groove bearing', es: 'Rodamiento rígido independiente', ar: 'محمل كروي مستقل' },
    bore: '10 × 30 × 9 mm (ISO ref)',
    inCatalog: true,
    notes: {
      en: 'GCr15 bearing steel in catalog; confirm exact stamped dimensions before ordering.',
      es: 'Acero GCr15 en catálogo; confirma dimensiones grabadas antes de pedir.',
      ar: 'فولاذ GCr15 في الكتالوج؛ تأكد من المقاس الفعلي على القطعة قبل الطلب.',
    },
  },
];

interface BearingFaq {
  question: string;
  answer: string;
}

export const BEARING_TOOL_COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    title: string;
    lead: string;
    openFullTool: string;
    modeCode: string;
    modeBore: string;
    modeMissing: string;
    resetBtn: string;
    codeLabel: string;
    codePlaceholder: string;
    codeExamples: string;
    parseHint: string;
    kindLabel: string;
    kindAny: string;
    kindPillow: string;
    kindBall: string;
    boreLabel: string;
    boreAny: string;
    qtyLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    missingTitle: string;
    missingBody: string;
    missingCta: string;
    alertMetricUcp204Title: string;
    alertMetricUcp204Body: string;
    alertNonStockTitle: string;
    alertNonStockUcfl: string;
    alertNonStockSa: string;
    alertNonStockUcp214: string;
    alert6204NoSuffix: string;
    alertNoMatch: string;
    resultsTitle: string;
    resultsSubtitle: string;
    badgeCatalog: string;
    badgeConfirmIso: string;
    colCode: string;
    colBore: string;
    colOdWidth: string;
    colHousing: string;
    colLock: string;
    viewProduct: string;
    quoteThisSku: string;
    summaryTitle: string;
    primaryCta: string;
    copyCta: string;
    copiedCta: string;
    summaryNote: string;
    beltCrossTitle: string;
    beltCrossBody: string;
    beltCrossCta: string;
    tableTitle: string;
    tableLead: string;
    thCode: string;
    thHousing: string;
    thBore: string;
    thStatus: string;
    thNotes: string;
    statusStocked: string;
    statusOnRequest: string;
    checklistTitle: string;
    checklistItems: string[];
    faqTitle: string;
    faqs: BearingFaq[];
    specHeader: string;
    specCode: string;
    specKind: string;
    specBore: string;
    specQty: string;
    specCandidate: string;
    specNotes: string;
    specDisclaimer: string;
  }
> = {
  en: {
    metaTitle: 'Bearing & Shaft Lookup (UCP204-12, 6204RS) | EVAPFit',
    metaDesc:
      'Cross-reference UCP204-12 vs metric UCP204, UCFL204-12, KP002, SKP002, 6204RS, 6204-2RZ, and 6200-2RS cooler bearings by code or shaft bore.',
    kicker: 'Bearing & Shaft Lookup',
    title: 'Evaporative Cooler Bearing Cross-Reference',
    lead: 'Check stamped bearing codes or shaft bores against catalog pillow blocks and deep groove ball bearings — catch the 0.95 mm UCP204-12 vs UCP204 mismatch before quoting.',
    openFullTool: 'Open full bearing lookup',
    modeCode: 'Search by stamped code',
    modeBore: 'Filter by bore & housing',
    modeMissing: 'Code unreadable / rusted',
    resetBtn: 'Reset',
    codeLabel: 'Stamped bearing code (inner ring, seal, or housing)',
    codePlaceholder: 'e.g. UCP204-12, UCP204, KP002, 6204RS, 6200-2RS',
    codeExamples: 'Try:',
    parseHint: 'Handles spaces, dashes, and common variants (e.g. UCP 204-12, 6204 2RS, 62042RZ).',
    kindLabel: 'Bearing style',
    kindAny: 'All styles',
    kindPillow: 'Mounted pillow block (UCP / KP / SKP / UC201)',
    kindBall: 'Standalone ball bearing (6200 / 6204)',
    boreLabel: 'Shaft bore diameter',
    boreAny: 'Any bore',
    qtyLabel: 'Qty (pcs)',
    notesLabel: 'Bolt spacing / center height / seal notes',
    notesPlaceholder: 'e.g. 95 mm bolt center, 33.3 mm center height, 2-bolt base',
    missingTitle: 'Can’t read the bearing code?',
    missingBody:
      'Rusted swamp cooler blower bearings often lose their engraved markings. Measure the clean shaft diameter with digital calipers (to catch 19.05 mm vs 20 mm), bolt-hole center distance, and base-to-shaft height — or OD × width for motor bearings — and submit photos via Find a Part.',
    missingCta: 'Submit photos to Find a Part',
    alertMetricUcp204Title: 'CRITICAL: Metric UCP204 (20 mm) ≠ Inch UCP204-12 (19.05 mm)',
    alertMetricUcp204Body:
      'Our catalog stocks inch UCP204-12 (3/4″ / 19.05 mm). Do NOT order UCP204-12 if calipers read 20.0 mm — request a metric UCP204 quote via Find a Part instead.',
    alertNonStockTitle: 'Reference match — not stocked as an exact catalog SKU',
    alertNonStockUcfl:
      'UCFL204-12 uses the same 3/4″ (19.05 mm) insert bore as UCP204-12, but mounts via a 2-bolt oval side flange instead of a flat pillow-block base. Send flange bolt spacing on RFQ.',
    alertNonStockSa:
      'SA204-12 is an eccentric-collar locking insert bearing (3/4″ bore), whereas standard UCP204-12 uses dual set screws. Confirm housing & collar lock style before ordering.',
    alertNonStockUcp214:
      'UCP214 is a heavy industrial ~70 mm bore pillow block — far larger than standard evaporative cooler blower bearings (12–20 mm). Submit exact shaft dimensions if sourcing industrial hardware.',
    alert6204NoSuffix:
      'Confirm the exact seal suffix on your original 6204 bearing (RS, 2RS contact rubber seal, or 2RZ low-friction seal).',
    alertNoMatch:
      'No exact catalog SKU matched that code or bore. Submit your stamped code or caliper measurements via Find a Part for sourcing.',
    resultsTitle: 'Matching catalog bearings',
    resultsSubtitle: 'Catalog specifications only — unknown housing bolt spacings are flagged for confirmation on quote.',
    badgeCatalog: 'Catalog SKU',
    badgeConfirmIso: 'Verify ISO dims',
    colCode: 'Code',
    colBore: 'Bore (ID)',
    colOdWidth: 'OD × Width',
    colHousing: 'Housing / Seal',
    colLock: 'Mounting check',
    viewProduct: 'View SKU',
    quoteThisSku: 'Quote this SKU',
    summaryTitle: 'Bearing RFQ brief',
    primaryCta: 'Request bearing quote',
    copyCta: 'Copy spec brief',
    copiedCta: 'Copied',
    summaryNote: 'MOQ, lead time, bolt-hole spacing (J), and steel grade are confirmed before order.',
    beltCrossTitle: 'Replacing a squealing belt or shaking blower?',
    beltCrossBody: 'Over-tightened belts ruin pillow block bearings fast. Check belt marking codes (Li / Ld / La / 4L) alongside bearings.',
    beltCrossCta: 'Open V-Belt Length Check',
    tableTitle: 'Bearing Prefix & Dimension Cross-Reference',
    tableLead: 'Compare standard evaporative cooler bearing codes side by side — including common look-alikes that are NOT interchangeable.',
    thCode: 'Bearing Code',
    thHousing: 'Mounting / Style',
    thBore: 'Shaft Bore / Dims',
    thStatus: 'Catalog Status',
    thNotes: 'Key Compatibility Note',
    statusStocked: 'In catalog',
    statusOnRequest: 'On request',
    checklistTitle: 'Before ordering replacement bearings',
    checklistItems: [
      'Measure the clean shaft with digital calipers: 19.05 mm (3/4″) vs 20.0 mm looks identical by eye.',
      'For pillow blocks (UCP / KP / SKP), note bolt-hole center distance (J) and shaft center height (H).',
      'For standalone ball bearings (6200 / 6204), record ID × OD × width and the exact seal suffix (RS, 2RS, 2RZ).',
      'Inspect the blower shaft for deep pitting or rust grooves — a corroded shaft destroys a new bearing quickly.',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'What are the dimensions of the UC204-12 / UCP204-12 bearing?',
        answer:
          'UCP204-12 uses an inch-series 3/4″ (19.05 mm) shaft bore in a cast-iron P204 housing. Per NSK UCP204 reference data, housing dimensions are H 33.3 mm, L 127 mm, J 96 mm (some makers 95–96 mm), A 38 mm, N 13 mm (2× M10), H1 13 mm, H2 65 mm, and S 8 mm. Do not confuse it with metric UCP204 (20 mm) or UCP204-11 (11/16″).',
      },
      {
        question: 'What is the difference between UCP204-12, UCFL204-12, and SA204-12?',
        answer:
          'All three share a 3/4″ (19.05 mm) inch shaft bore, but mount differently: UCP204-12 is a flat-base 2-bolt pillow block, UCFL204-12 is a 2-bolt oval side-flange unit, and SA204-12 is an insert bearing using an eccentric locking collar rather than standard set screws.',
      },
      {
        question: 'What is a UCP214 bearing?',
        answer:
          'UCP214 is a large heavy-duty industrial pillow block unit (~70 mm bore), far larger than the 12 mm to 20 mm blower bearings used in residential and portable evaporative air coolers.',
      },
      {
        question: 'Should I choose 6204RS or 6204-2RZ for an evaporative cooler motor?',
        answer:
          'Both measure 20 × 47 × 14 mm. 6204RS uses contact rubber seals for stronger moisture and mineral-dust protection inside humid coolers, while 6204-2RZ uses low-friction non-contact rubber seals for cooler running at higher motor speeds. Match the original seal suffix unless upgrading for heavy moisture.',
      },
    ],
    specHeader: '[Bearing & Shaft Inquiry — EVAPFit]',
    specCode: 'Searched code',
    specKind: 'Style',
    specBore: 'Shaft bore',
    specQty: 'Qty',
    specCandidate: 'Candidate SKU',
    specNotes: 'Notes / dimensions',
    specDisclaimer: 'Confirm exact bore, bolt-hole spacing (J), center height (H), clearance & seal suffix on quote.',
  },
  es: {
    metaTitle: 'Buscador de rodamientos UCP204-12 y 6204RS | EVAPFit',
    metaDesc:
      'Consulta rodamientos y chumaceras para aire lavado: UCP204-12 vs UCP204, UCFL204-12, KP002, SKP002, 6204RS, 6204-2RZ y 6200-2RS por código o eje.',
    kicker: 'Buscador de baleros y ejes',
    title: 'Tabla cruzada de rodamientos y chumaceras',
    lead: 'Verifica códigos grabados o diámetro del eje contra chumaceras y baleros del catálogo — evita confundir UCP204-12 (19.05 mm) con UCP204 métrico (20 mm).',
    openFullTool: 'Abrir buscador completo',
    modeCode: 'Buscar por código grabado',
    modeBore: 'Filtrar por eje y tipo',
    modeMissing: 'Código ilegible / oxidado',
    resetBtn: 'Reiniciar',
    codeLabel: 'Código grabado (aro interior, sello o carcasa)',
    codePlaceholder: 'ej. UCP204-12, UCP204, KP002, 6204RS, 6200-2RS',
    codeExamples: 'Prueba:',
    parseHint: 'Acepta espacios, guiones y variantes comunes (ej. UCP 204-12, 6204 2RS).',
    kindLabel: 'Tipo de unidad',
    kindAny: 'Todos los tipos',
    kindPillow: 'Chumacera de pedestal (UCP / KP / SKP / UC201)',
    kindBall: 'Balero rígido independiente (6200 / 6204)',
    boreLabel: 'Diámetro interior / eje',
    boreAny: 'Cualquier diámetro',
    qtyLabel: 'Cant. (pzas)',
    notesLabel: 'Distancia entre barrenos / altura / notas',
    notesPlaceholder: 'ej. 95 mm entre barrenos, altura al centro 33.3 mm',
    missingTitle: '¿No se lee el código del balero?',
    missingBody:
      'Los rodamientos oxidados pierden el grabado con frecuencia. Mide el eje limpio con vernier (para detectar 19.05 mm vs 20 mm), distancia entre barrenos y altura al centro — o diámetro ext. × ancho en motores — y envía fotos en Buscar pieza.',
    missingCta: 'Enviar fotos en Buscar pieza',
    alertMetricUcp204Title: 'CRÍTICO: UCP204 métrico (20 mm) ≠ UCP204-12 en pulgadas (19.05 mm)',
    alertMetricUcp204Body:
      'El catálogo maneja UCP204-12 de 3/4″ (19.05 mm). NO pidas UCP204-12 si tu eje mide 20.0 mm — solicita UCP204 métrico en Buscar pieza.',
    alertNonStockTitle: 'Referencia técnica — no existe como SKU exacto en catálogo',
    alertNonStockUcfl:
      'UCFL204-12 comparte eje de 3/4″ (19.05 mm) con UCP204-12, pero usa brida ovalada de montaje lateral en vez de base plana.',
    alertNonStockSa:
      'SA204-12 usa inserto con collarín excéntrico (3/4″), mientras UCP204-12 usa prisioneros dobles. Confirma el tipo de fijación.',
    alertNonStockUcp214:
      'UCP214 es una chumacera industrial pesada (~70 mm), mucho mayor que las usadas en enfriadores evaporativos estándar (12–20 mm).',
    alert6204NoSuffix:
      'Confirma el sufijo de sello exacto en tu balero 6204 original (RS, 2RS de contacto o 2RZ de baja fricción).',
    alertNoMatch:
      'Ningún SKU exacto coincide con ese código o eje. Envía el código o medidas con vernier en Buscar pieza.',
    resultsTitle: 'Rodamientos compatibles en catálogo',
    resultsSubtitle: 'Solo datos verificados en catálogo — medidas de carcasa no listadas se confirman al cotizar.',
    badgeCatalog: 'SKU catálogo',
    badgeConfirmIso: 'Verificar ISO',
    colCode: 'Código',
    colBore: 'Eje (ID)',
    colOdWidth: 'OD × Ancho',
    colHousing: 'Carcasa / Sello',
    colLock: 'Revisión de montaje',
    viewProduct: 'Ver SKU',
    quoteThisSku: 'Cotizar este SKU',
    summaryTitle: 'Resumen de cotización',
    primaryCta: 'Cotizar rodamientos',
    copyCta: 'Copiar ficha',
    copiedCta: 'Copiado',
    summaryNote: 'MOQ, tiempo de entrega, distancia entre barrenos y grado de acero se confirman al cotizar.',
    beltCrossTitle: '¿Cambiando correa que chilla o vibra?',
    beltCrossBody: 'Una banda demasiado tensa daña rápidamente las chumaceras. Verifica códigos Li / Ld / La / 4L.',
    beltCrossCta: 'Abrir calculadora de correas',
    tableTitle: 'Tabla cruzada de prefijos y dimensiones',
    tableLead: 'Compara los códigos más comunes en aire lavado y enfriadores evaporativos, incluyendo piezas similares NO intercambiables.',
    thCode: 'Código',
    thHousing: 'Montaje / Tipo',
    thBore: 'Eje / Medidas',
    thStatus: 'Estado',
    thNotes: 'Nota de compatibilidad',
    statusStocked: 'En catálogo',
    statusOnRequest: 'Bajo pedido',
    checklistTitle: 'Antes de pedir baleros o chumaceras',
    checklistItems: [
      'Mide el eje limpio con vernier: 19.05 mm (3/4″) y 20.0 mm lucen iguales a simple vista.',
      'En chumaceras (UCP / KP / SKP), anota distancia entre barrenos (J) y altura al centro (H).',
      'En baleros rígidos (6200 / 6204), registra ID × OD × ancho y el sufijo exacto (RS, 2RS, 2RZ).',
      'Revisa si el eje tiene desgaste u óxido profundo antes de instalar un rodamiento nuevo.',
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        question: '¿Qué medidas tiene la chumacera UCP204-12?',
        answer:
          'UCP204-12 usa eje de 3/4″ (19.05 mm) en carcasa P204 de hierro fundido con 2 barrenos. Confirma distancia entre barrenos y altura al centro, y no la confundas con UCP204 métrico (20 mm).',
      },
      {
        question: '¿Cuál es la diferencia entre UCP204-12, UCFL204-12 y SA204-12?',
        answer:
          'Las tres tienen eje de 3/4″ (19.05 mm), pero cambia el montaje: UCP204-12 es chumacera de base plana, UCFL204-12 es brida ovalada lateral y SA204-12 usa collarín excéntrico.',
      },
      {
        question: '¿Qué es un rodamiento UCP214?',
        answer:
          'Es una chumacera industrial pesada (~70 mm de eje), mucho más grande que los rodamientos de 12–20 mm de los enfriadores evaporativos comunes.',
      },
      {
        question: '¿Conviene 6204RS o 6204-2RZ?',
        answer:
          'Ambos miden 20 × 47 × 14 mm. 6204RS tiene sello de contacto para mejor protección contra humedad y polvo; 6204-2RZ tiene sello sin contacto de menor fricción para mayores RPM.',
      },
    ],
    specHeader: '[Consulta de rodamientos y ejes — EVAPFit]',
    specCode: 'Código buscado',
    specKind: 'Tipo',
    specBore: 'Eje',
    specQty: 'Cantidad',
    specCandidate: 'SKU candidato',
    specNotes: 'Notas / medidas',
    specDisclaimer: 'Confirmar eje exacto, barrenos (J), altura al centro (H), juego y sufijo de sello al cotizar.',
  },
  ar: {
    metaTitle: 'دليل محامل المكيف الصحراوي UCP204-12 و6204RS | EVAPFit',
    metaDesc:
      'مطابقة رمان بلي ومحامل الكرسي للمكيف الصحراوي: UCP204-12 مقابل UCP204، UCFL204-12، KP002، SKP002، 6204RS، 6204-2RZ و6200-2RS حسب الرمز أو قطر العمود.',
    kicker: 'مطابقة الرمان بلي والأعمدة',
    title: 'أداة مطابقة محامل ورمان بلي المكيف الصحراوي',
    lead: 'طابق الرمز المحفور أو قطر العمود مع محامل الكرسي والرمان بلي في الكتالوج — لتفادي خطأ 0.95 مم بين UCP204-12 وUCP204 المتري.',
    openFullTool: 'افتح أداة المطابقة',
    modeCode: 'البحث بالرمز المحفور',
    modeBore: 'التصفية بقطر العمود والنوع',
    modeMissing: 'الرمز غير مقروء / صدئ',
    resetBtn: 'إعادة تعيين',
    codeLabel: 'الرمز المحفور (الحلقة الداخلية أو العازل أو الهيكل)',
    codePlaceholder: 'مثال: UCP204-12، UCP204، KP002، 6204RS، 6200-2RS',
    codeExamples: 'جرّب:',
    parseHint: 'يقبل المسافات والشرطات والصيغ الشائعة (مثل UCP 204-12 و6204 2RS).',
    kindLabel: 'نوع المحمل',
    kindAny: 'جميع الأنواع',
    kindPillow: 'محمل كرسي (UCP / KP / SKP / UC201)',
    kindBall: 'محمل كروي مستقل (6200 / 6204)',
    boreLabel: 'قطر العمود الداخلي',
    boreAny: 'أي قطر',
    qtyLabel: 'الكمية',
    notesLabel: 'المسافة بين الفتحات / ارتفاع المركز / ملاحظات',
    notesPlaceholder: 'مثال: مسافة الفتحات 95 مم، ارتفاع المركز 33.3 مم',
    missingTitle: 'الرمز غير واضح أو تآكل بالصدأ؟',
    missingBody:
      'تفقد المحامل القديمة نقوشها بسبب الرطوبة والصدأ. قِس العمود بالفرجار الرقمي (للتمييز بين 19.05 مم و20 مم)، وسجل المسافة بين فتحات القاعدة وارتفاع المركز — أو القطر الخارجي × العرض لمحامل المحرك — وأرسل الصور عبر صفحة البحث عن قطعة.',
    missingCta: 'إرسال الصور للبحث عن قطعة',
    alertMetricUcp204Title: 'تنبيه حرج: UCP204 المتري (20 مم) ≠ UCP204-12 إنش (19.05 مم)',
    alertMetricUcp204Body:
      'الكتالوج يوفر UCP204-12 بقطر 3/4 بوصة (19.05 مم). لا تطلب UCP204-12 إذا كان قياس العمود 20.0 مم — اطلب عرض سعر للمقاس المتري عبر صفحة البحث عن قطعة.',
    alertNonStockTitle: 'مرجع فني — غير مدرج كـ SKU مطابق في الكتالوج',
    alertNonStockUcfl:
      'يحمل UCFL204-12 نفس قطر العمود 3/4 بوصة مثل UCP204-12، لكنه يُثبّت بشفة بيضاوية جانبية بدل قاعدة أفقية.',
    alertNonStockSa:
      'يستخدم SA204-12 طوق قفل لا مركزي (3/4 بوصة)، بينما يستخدم UCP204-12 براغي تثبيت مزدوجة. أكد نوع القفل قبل الطلب.',
    alertNonStockUcp214:
      'وحدة UCP214 محمل صناعي ثقيل (~70 مم)، أكبر بكثير من محامل المبردات التبخيرية القياسية (12–20 مم).',
    alert6204NoSuffix:
      'تأكد من لاحقة العازل الدقيقة على محمل 6204 الأصلي (RS أو 2RS بالتماس أو 2RZ منخفض الاحتكاك).',
    alertNoMatch:
      'لا يوجد SKU مطابق تمامًا لهذا الرمز أو القطر. أرسل الرمز أو القياس عبر صفحة البحث عن قطعة.',
    resultsTitle: 'المحامل المطابقة في الكتالوج',
    resultsSubtitle: 'بيانات الكتالوج الفعلية فقط — الأبعاد غير المدرجة تُؤكد في عرض السعر.',
    badgeCatalog: 'متوفر بالكتالوج',
    badgeConfirmIso: 'تأكد من مقاس ISO',
    colCode: 'الرمز',
    colBore: 'القطر الداخلي',
    colOdWidth: 'الخارجي × العرض',
    colHousing: 'الهيكل / العازل',
    colLock: 'فحص التثبيت',
    viewProduct: 'عرض القطعة',
    quoteThisSku: 'اطلب تسعير هذه القطعة',
    summaryTitle: 'ملخص طلب المحامل',
    primaryCta: 'طلب عرض سعر للمحامل',
    copyCta: 'نسخ المواصفات',
    copiedCta: 'تم النسخ',
    summaryNote: 'تُؤكد الكمية الدنيا وموعد التسليم ومسافة الفتحات ونوع الفولاذ عند التسعير.',
    beltCrossTitle: 'تستبدل سيرًا يصدر صفيرًا أو اهتزازًا؟',
    beltCrossBody: 'شدّ السير الزائد يتلف محامل الكرسي بسرعة. تحقق من رموز السير (Li / Ld / La / 4L) مع المحامل.',
    beltCrossCta: 'افتح أداة طول السير',
    tableTitle: 'جدول مرجعي لرموز وأبعاد المحامل',
    tableLead: 'قارن أشهر رموز محامل المكيفات الصحراوية والمقاسات المتشابهة غير القابلة للتبديل.',
    thCode: 'رمز المحمل',
    thHousing: 'النوع / التثبيت',
    thBore: 'قطر العمود / الأبعاد',
    thStatus: 'حالة الكتالوج',
    thNotes: 'ملاحظة التوافق',
    statusStocked: 'في الكتالوج',
    statusOnRequest: 'عند الطلب',
    checklistTitle: 'قبل طلب محامل بديلة',
    checklistItems: [
      'قِس العمود بالفرجار الرقمي: الفرق بين 19.05 مم (3/4″) و20.0 مم لا يُرى بالعين المجردة.',
      'لمحامل الكرسي (UCP / KP / SKP) سجّل المسافة بين الفتحات (J) وارتفاع المركز (H).',
      'للمحامل الكروية المستقلة (6200 / 6204) سجّل الداخلي × الخارجي × العرض ولاحقة العازل (RS / 2RS / 2RZ).',
      'افحص العمود من التآكل أو الصدأ العميق قبل تركيب محمل جديد.',
    ],
    faqTitle: 'الأسئلة الشائعة',
    faqs: [
      {
        question: 'ما مقاس محمل UCP204-12؟',
        answer:
          'يأتي UCP204-12 بقطر داخلي 3/4 بوصة (19.05 مم) مع هيكل حديد زهر بمسمارين P204. تأكد من المسافة بين الفتحات وارتفاع المركز ولا تخلط بينه وبين UCP204 المتري (20 مم).',
      },
      {
        question: 'ما الفرق بين UCP204-12 وUCFL204-12 وSA204-12؟',
        answer:
          'جميعها لعمود 3/4 بوصة (19.05 مم) لكن طريقة التثبيت تختلف: UCP204-12 بقاعدة أفقية، وUCFL204-12 بشفة بيضاوية جانبية، وSA204-12 بطوق قفل لا مركزي.',
      },
      {
        question: 'ما هو محمل UCP214؟',
        answer:
          'محمل كرسي صناعي ثقيل بقطر يقارب 70 مم، وهو أكبر بكثير من محامل المكيفات الصحراوية المنزلية والمحمولة (12–20 مم).',
      },
      {
        question: 'أيهما أنسب: 6204RS أم 6204-2RZ؟',
        answer:
          'كلاهما بمقاس 20 × 47 × 14 مم. يستخدم 6204RS عازلًا مطاطيًا بالتماس لحماية أقوى من الرطوبة والغبار، بينما يوفر 6204-2RZ احتكاكًا أقل للسرعات العالية.',
      },
    ],
    specHeader: '[طلب تسعير محامل وأعمدة — EVAPFit]',
    specCode: 'الرمز المطلوب',
    specKind: 'النوع',
    specBore: 'قطر العمود',
    specQty: 'الكمية',
    specCandidate: 'SKU المقترح',
    specNotes: 'ملاحظات / أبعاد',
    specDisclaimer: 'تأكيد قطر العمود الدقيق ومسافة الفتحات (J) وارتفاع المركز (H) والخلوص ولاحقة العازل في عرض السعر.',
  },
};
