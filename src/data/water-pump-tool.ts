import type { Locale } from '~/i18n/utils';

export const WATER_PUMP_TOOL_PATH = '/tools/water-pump-match';

export const PUMP_TOOL_PRODUCT_SLUGS = new Set([
  'cooler-water-pump-10w-kf110',
  'cooler-water-pump-18w-1000lph',
  'cooler-water-pump-45w-ad1800c',
  'cooler-water-pump-45w-sh664',
  'replacement-water-pump-110v',
  'replacement-water-pump-220v',
]);

export interface PumpSpecRecord {
  slug: string;
  href: string;
  name: Record<Locale, string>;
  /** Confirmed published voltage bucket(s); null = unpublished, confirm on quote */
  voltages: string[] | null;
  voltageDisplay: Record<Locale, string>;
  /** Confirmed published frequency in Hz; null = unpublished, confirm on quote */
  freqHz: number[] | null;
  freqDisplay: Record<Locale, string>;
  powerW: number;
  maxFlowLph: number;
  maxHeadM: number;
  /** 'threaded' | 'barb' | 'push-fit' | null (unpublished) */
  outletType: 'threaded' | 'barb' | null;
  /** Normalized size keys matching user dropdown: 'half_inch', '13', '19' */
  outletSizes: string[] | null;
  outletDisplay: Record<Locale, string>;
  dimsDisplay: Record<Locale, string>;
  extraNote: Record<Locale, string>;
}

/**
 * Ground-truth catalog fields ONLY (matching src/content/products/*.mdx).
 * Unconfirmed / inferred values are intentionally kept null so the matcher
 * flags them as "Unpublished — confirm on quote" rather than guessing.
 */
export const PUMP_CATALOG_RECORDS: PumpSpecRecord[] = [
  {
    slug: 'cooler-water-pump-10w-kf110',
    href: '/products/cooler-water-pump-10w-kf110',
    name: {
      en: 'KF-110 10W Submersible Pump, 600 L/h',
      es: 'Bomba sumergible KF-110 de 10 W y 600 L/h',
      ar: 'مضخة غاطسة KF-110 بقدرة 10 واط و600 لتر/ساعة',
    },
    voltages: null,
    voltageDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    freqHz: null,
    freqDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    powerW: 10,
    maxFlowLph: 600,
    maxHeadM: 1.2,
    outletType: null,
    outletSizes: null,
    outletDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    dimsDisplay: { en: '~70 × 54 × 88 mm class (confirm)', es: '~70 × 54 × 88 mm ref. (confirmar)', ar: 'حوالي 70×54×88 مم (يؤكد)' },
    extraNote: {
      en: 'Include voltage, frequency, hose size and plug type when requesting a quote.',
      es: 'Indique voltaje, frecuencia, diámetro de manguera y enchufe al cotizar.',
      ar: 'اذكر الجهد والتردد ومقاس الخرطوم ونوع القابس عند طلب السعر.',
    },
  },
  {
    slug: 'cooler-water-pump-18w-1000lph',
    href: '/products/cooler-water-pump-18w-1000lph',
    name: {
      en: '220V 18W Cooler Water Pump, 1000 L/h',
      es: 'Bomba de agua de 220 V y 18 W, 1000 L/h',
      ar: 'مضخة مياه 220 فولت 18 واط و1000 لتر/ساعة',
    },
    voltages: ['220'],
    voltageDisplay: { en: '220 V', es: '220 V', ar: '220 فولت' },
    freqHz: null,
    freqDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    powerW: 18,
    maxFlowLph: 1000,
    maxHeadM: 1.8,
    outletType: null,
    outletSizes: null,
    outletDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    dimsDisplay: { en: 'Confirm sump clearance', es: 'Confirmar espacio', ar: 'يؤكد مقاس الخزان' },
    extraNote: {
      en: 'Confirm 50 vs 60 Hz, outlet diameter and plug standard before ordering.',
      es: 'Confirme frecuencia 50/60 Hz, diámetro de salida y enchufe antes de pedir.',
      ar: 'أكد التردد 50 أو 60 هرتز وقطر المخرج ونوع القابس قبل الطلب.',
    },
  },
  {
    slug: 'cooler-water-pump-45w-ad1800c',
    href: '/products/cooler-water-pump-45w-ad1800c',
    name: {
      en: 'AD-1800C 45W Water Pump, 2000 L/h',
      es: 'Bomba AD-1800C de 45 W y 2000 L/h',
      ar: 'مضخة AD-1800C بقدرة 45 واط و2000 لتر/ساعة',
    },
    voltages: ['220'],
    voltageDisplay: { en: 'AC 220–240 V', es: 'AC 220–240 V', ar: '220–240 فولت تيار متردد' },
    freqHz: [50],
    freqDisplay: { en: '50 Hz', es: '50 Hz', ar: '50 هرتز' },
    powerW: 45,
    maxFlowLph: 2000,
    maxHeadM: 2.5,
    outletType: 'barb',
    outletSizes: ['19'],
    outletDisplay: { en: '19 mm barb', es: 'Espiga 19 mm', ar: 'مخرج خرطوم 19 مم' },
    dimsDisplay: { en: '150 × 110 × 92 mm · IPX8 · 1.0 m cable', es: '150 × 110 × 92 mm · IPX8 · cable 1.0 m', ar: '150 × 110 × 92 مم · IPX8 · كابل 1.0 م' },
    extraNote: {
      en: 'Bottom nameplate reads AD-1800. Related AD-2020D / AD-2020D Plus (and 380V inquiries) can be noted in your quote request.',
      es: 'La placa inferior indica AD-1800. Puede consultar también AD-2020D / Plus o versión 380 V.',
      ar: 'اللوحة السفلية تحمل AD-1800. يمكن الاستفسار أيضًا عن AD-2020D / Plus أو نسخة 380 فولت.',
    },
  },
  {
    slug: 'cooler-water-pump-45w-sh664',
    href: '/products/cooler-water-pump-45w-sh664',
    name: {
      en: 'SH-664 45W Water Pump, 2000 L/h',
      es: 'Bomba SH-664 de 45 W y 2000 L/h',
      ar: 'مضخة SH-664 بقدرة 45 واط و2000 لتر/ساعة',
    },
    voltages: null,
    voltageDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    freqHz: null,
    freqDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    powerW: 45,
    maxFlowLph: 2000,
    maxHeadM: 2.5,
    outletType: 'barb',
    outletSizes: ['13', '19'],
    outletDisplay: { en: '13 / 19 mm barb options', es: 'Opciones espiga 13 / 19 mm', ar: 'خيارات مخرج 13 / 19 مم' },
    dimsDisplay: { en: '105 × 65 × 93 mm ref. (confirm)', es: '105 × 65 × 93 mm ref. (confirmar)', ar: '105×65×93 مم مرجع (يؤكد)' },
    extraNote: {
      en: 'Specify exact SH-664 variant, outlet diameter (13 vs 19 mm), voltage and frequency on quote.',
      es: 'Especifique versión SH-664, salida (13 o 19 mm), voltaje y frecuencia.',
      ar: 'حدد إصدار SH-664 وقطر المخرج (13 أو 19 مم) والجهد والتردد عند الطلب.',
    },
  },
  {
    slug: 'replacement-water-pump-110v',
    href: '/products/replacement-water-pump-110v',
    name: {
      en: 'Replacement Water Pump 110V, 15W',
      es: 'Bomba de agua de reemplazo 110 V, 15 W',
      ar: 'مضخة مياه بديلة 110 فولت، 15 واط',
    },
    voltages: ['110'],
    voltageDisplay: { en: '110 V', es: '110 V', ar: '110 فولت' },
    freqHz: [60],
    freqDisplay: { en: '60 Hz', es: '60 Hz', ar: '60 هرتز' },
    powerW: 15,
    maxFlowLph: 2000,
    maxHeadM: 2.5,
    outletType: 'threaded',
    outletSizes: ['half_inch'],
    outletDisplay: { en: '1/2″ thread', es: 'Rosca 1/2″', ar: 'سن 1/2 بوصة' },
    dimsDisplay: { en: 'Confirm dimensions & plug', es: 'Confirmar medidas y enchufe', ar: 'يؤكد المقاس والقابس' },
    extraNote: {
      en: 'Confirm thread standard, plug type and mounting clearance before ordering.',
      es: 'Confirme tipo de rosca, enchufe y espacio de montaje antes de pedir.',
      ar: 'أكد معيار السن ونوع القابس وخلوص التثبيت قبل الطلب.',
    },
  },
  {
    slug: 'replacement-water-pump-220v',
    href: '/products/replacement-water-pump-220v',
    name: {
      en: 'Replacement Water Pump 220V, 15W',
      es: 'Bomba de agua de reemplazo 220 V, 15 W',
      ar: 'مضخة مياه بديلة 220 فولت، 15 واط',
    },
    voltages: ['220'],
    voltageDisplay: { en: '220 V', es: '220 V', ar: '220 فولت' },
    freqHz: [50],
    freqDisplay: { en: '50 Hz', es: '50 Hz', ar: '50 هرتز' },
    powerW: 15,
    maxFlowLph: 2000,
    maxHeadM: 2.5,
    outletType: 'threaded',
    outletSizes: ['half_inch'],
    outletDisplay: { en: '1/2″ thread', es: 'Rosca 1/2″', ar: 'سن 1/2 بوصة' },
    dimsDisplay: { en: 'Confirm dimensions & plug', es: 'Confirmar medidas y enchufe', ar: 'يؤكد المقاس والقابس' },
    extraNote: {
      en: 'Confirm thread standard, plug type and mounting clearance before ordering.',
      es: 'Confirme tipo de rosca, enchufe y espacio de montaje antes de pedir.',
      ar: 'أكد معيار السن ونوع القابس وخلوص التثبيت قبل الطلب.',
    },
  },
];

export interface PumpToolCopy {
  kicker: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDesc: string;
  step1Title: string;
  roleCirculation: string;
  roleCirculationDesc: string;
  rolePurge: string;
  rolePurgeDesc: string;
  roleUnsure: string;
  roleUnsureDesc: string;
  purgeNoticeTitle: string;
  purgeNoticeBody: string;
  checkTitle: string;
  checkItems: string[];
  step2Title: string;
  modeLabel: string;
  modeModel: string;
  modeNoLabel: string;
  modeLabelHint: string;
  voltageLabel: string;
  voltageAny: string;
  voltage110: string;
  voltage220: string;
  voltage380: string;
  voltageDc: string;
  freqLabel: string;
  freqAny: string;
  freq50: string;
  freq60: string;
  outletTypeLabel: string;
  outletAny: string;
  outletThreaded: string;
  outletBarb: string;
  outletPushfit: string;
  outletSizeLabel: string;
  outletSizeAny: string;
  outletSizeHalf: string;
  outletSize13: string;
  outletSize16: string;
  outletSize19: string;
  outletSizeOther: string;
  liftLabel: string;
  liftPlaceholder: string;
  liftHint: string;
  powerLabel: string;
  powerPlaceholder: string;
  flowLabel: string;
  flowPlaceholder: string;
  qtyLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  coolerModelLabel: string;
  coolerModelPlaceholder: string;
  coolerCfmLabel: string;
  coolerCfmPlaceholder: string;
  coolerTypeLabel: string;
  coolerTypePlaceholder: string;
  coolerNotice: string;
  noLabelTitle: string;
  noLabelBody: string;
  noLabelCta: string;
  step3Title: string;
  step3Subtitle: string;
  badgeMatch: string;
  badgeConfirm: string;
  badgeExcluded: string;
  colVoltage: string;
  colFreq: string;
  colPower: string;
  colFlowHead: string;
  colOutlet: string;
  colDims: string;
  statusMatch: string;
  statusConfirm: string;
  statusConflict: string;
  headOkNote: string;
  headConflictNote: string;
  noCandidatesTitle: string;
  noCandidatesBody: string;
  specialVoltageNote: string;
  viewProduct: string;
  quoteThisModel: string;
  primaryCta: string;
  copyCta: string;
  copiedCta: string;
  summaryTitle: string;
  summaryNote: string;
  relatedTitle: string;
  relatedStrainer: string;
  relatedDistributor: string;
  relatedNozzleGuide: string;
  relatedSeal: string;
  relatedImpeller: string;
  relatedNote: string;
  boundariesTitle: string;
  boundaries: string[];
  openFullTool: string;
  bannerBadge: string;
  bannerTitle: string;
  bannerDesc: string;
  bannerCta: string;
  specHeader: string;
  specRole: string;
  specVoltage: string;
  specFreq: string;
  specOutlet: string;
  specLift: string;
  specPower: string;
  specFlow: string;
  specQty: string;
  specCandidate: string;
  specCooler: string;
  specNotes: string;
  specDisclaimer: string;
  resetFilters: string;
}

export const PUMP_TOOL_COPY: Record<Locale, PumpToolCopy> = {
  en: {
    kicker: 'Pump Nameplate Match Tool',
    title: 'Cooler Water Pump Match & Quote',
    lead: 'Compare your existing pump nameplate against published catalog fields across our 6 circulation pumps — with unpublished specs clearly flagged for confirmation, never guessed.',
    metaTitle: 'Evaporative Cooler Water Pump Match & Quote | EVAPFit',
    metaDesc: 'Check voltage, 50/60 Hz frequency, outlet type/size and vertical lift against published evaporative cooler circulation pump specifications, then request a quote.',
    step1Title: '1. What does this pump do?',
    roleCirculation: 'Circulation pump',
    roleCirculationDesc: 'Sends sump water up to the cooling pads.',
    rolePurge: 'Purge / flush / dump pump',
    rolePurgeDesc: 'Periodically drains mineral-rich water.',
    roleUnsure: 'Not sure (30-sec check)',
    roleUnsureDesc: 'Dry pads are not always a bad pump.',
    purgeNoticeTitle: 'No dedicated purge pump SKU listed yet',
    purgeNoticeBody: 'Circulation pumps and purge/flush pumps are not interchangeable. (Note: our OPT-A is a timed auto drain valve, not a pump.) Submit your purge pump nameplate or request a quote below.',
    checkTitle: 'Quick 30-second water-flow check before replacing',
    checkItems: [
      'Pump hums, no water: turn off power first — check sump water level, clogged pump inlet strainer and kinked hose.',
      'Only one side of the pad is wet: check the top distributor bar holes and distribution tubing before blaming the pump.',
      'Pump is silent or trips protection: do not repeatedly restart; disconnect power and have a technician inspect it.',
    ],
    step2Title: '2. What information do you have?',
    modeLabel: 'I have the old pump / nameplate',
    modeModel: 'I only know cooler model / CFM',
    modeNoLabel: 'No label or specs',
    modeLabelHint: 'All fields are optional — fill whatever you can read on the old pump label to narrow catalog references.',
    voltageLabel: 'Voltage',
    voltageAny: 'Any / Not sure',
    voltage110: '110–120 V',
    voltage220: '220–240 V',
    voltage380: '380 V (3-phase, quote only)',
    voltageDc: '12 V / 24 V DC (quote only)',
    freqLabel: 'Frequency',
    freqAny: 'Any / Not sure',
    freq50: '50 Hz',
    freq60: '60 Hz',
    outletTypeLabel: 'Outlet connection type',
    outletAny: 'Any / Not sure',
    outletThreaded: 'Threaded',
    outletBarb: 'Hose barb',
    outletPushfit: 'Push-fit (quote only)',
    outletSizeLabel: 'Outlet size',
    outletSizeAny: 'Any / Not sure',
    outletSizeHalf: '1/2″ thread',
    outletSize13: '13 mm',
    outletSize16: '16 mm (confirm)',
    outletSize19: '19 mm',
    outletSizeOther: 'Other size',
    liftLabel: 'Vertical lift (sump waterline → top distributor, m)',
    liftPlaceholder: 'e.g. 1.5',
    liftHint: 'Max head is zero-flow shut-off height, not working flow. Entries ≥ published max head are excluded.',
    powerLabel: 'Old pump power (W, optional)',
    powerPlaceholder: 'e.g. 15 or 45',
    flowLabel: 'Old pump flow (L/h, optional)',
    flowPlaceholder: 'e.g. 2000',
    qtyLabel: 'Quantity (pcs)',
    notesLabel: 'Plug / cable / sump size / notes',
    notesPlaceholder: 'e.g. US plug, bare leads, sump depth 180 mm, delivery country',
    coolerModelLabel: 'Cooler brand & model',
    coolerModelPlaceholder: 'e.g. Portable cabinet cooler',
    coolerCfmLabel: 'Rated airflow (CFM / m³/h, optional)',
    coolerCfmPlaceholder: 'e.g. 4000 CFM',
    coolerTypeLabel: 'Cooler type',
    coolerTypePlaceholder: 'e.g. Portable / Desert / Industrial rooftop',
    coolerNotice: 'Our 6 catalog pumps are not rated by cooler CFM. Do not rely on generic CFM charts as a fit guarantee — send your cooler details and we will verify options on quote.',
    noLabelTitle: 'No label? Send a photo instead',
    noLabelBody: 'Take a photo of the pump body, outlet next to a ruler, and the power plug. Use Can’t Find Your Part to start a matching request.',
    noLabelCta: 'Go to Can’t Find Your Part',
    step3Title: '3. Catalog reference comparison',
    step3Subtitle: 'Transparent field-by-field check against published specs only — never a fit guarantee.',
    badgeMatch: 'Matches entered fields',
    badgeConfirm: 'Confirm unpublished fields',
    badgeExcluded: 'Excluded (conflict)',
    colVoltage: 'Voltage',
    colFreq: 'Frequency',
    colPower: 'Power',
    colFlowHead: 'Max flow / Max head',
    colOutlet: 'Outlet',
    colDims: 'Dimensions / notes',
    statusMatch: 'Match',
    statusConfirm: 'Confirm',
    statusConflict: 'Conflict',
    headOkNote: 'Lift is below published zero-flow max head — verify delivered flow at working height.',
    headConflictNote: 'Measured vertical lift meets or exceeds published max head.',
    noCandidatesTitle: 'No catalog reference matches all entered filters',
    noCandidatesBody: 'We do not force a mismatched pump. Send your specs for a sourcing quote, or upload details via Can’t Find Your Part.',
    specialVoltageNote: 'No 380 V, 12/24 V DC or push-fit circulation pump page is published yet. Submit your request below for quote-only sourcing.',
    viewProduct: 'View page',
    quoteThisModel: 'Quote this reference',
    primaryCta: 'Request quote for this pump spec',
    copyCta: 'Copy spec summary',
    copiedCta: 'Copied',
    summaryTitle: 'Pump quote summary',
    summaryNote: 'Catalog references only — verify plug type, thread standard, mounting footprint and working flow before ordering.',
    relatedTitle: 'Related parts & checks',
    relatedStrainer: 'Pump inlet strainer (40 mesh)',
    relatedDistributor: 'Pad water distributor bar',
    relatedNozzleGuide: 'Nozzle & distribution clogging guide',
    relatedSeal: 'Pump shaft seal kit (6 / 8 mm)',
    relatedImpeller: '6-blade pump impeller',
    relatedNote: 'Note: anti-clogging mesh is for cooling pads, not the pump inlet.',
    boundariesTitle: 'Rules built into this matcher',
    boundaries: [
      'No 50 Hz / 60 Hz cross-matching — mismatched frequency changes pump speed, power and lifespan.',
      'No thread-to-barb guessing — 1/2″ threaded ports are never treated as interchangeable with 13 / 19 mm barb outlets.',
      'No fixed 20–30% pipe-loss formula — we only exclude when vertical lift ≥ published zero-flow max head.',
      'No hidden assumptions — any blank field on a SKU (such as SH-664 voltage or KF-110 outlet) is labeled Confirm, not Match.',
    ],
    openFullTool: 'Open full pump matcher',
    bannerBadge: 'Pump Match Tool',
    bannerTitle: 'Replacing a cooler pump? Check nameplate specs first',
    bannerDesc: 'Compare voltage, 50/60 Hz frequency, outlet type/size and lift against our 6 circulation pumps — with unpublished fields flagged clearly.',
    bannerCta: 'Match a pump',
    specHeader: 'Evaporative Cooler Water Pump Request',
    specRole: 'Pump role',
    specVoltage: 'Voltage',
    specFreq: 'Frequency',
    specOutlet: 'Outlet',
    specLift: 'Vertical lift',
    specPower: 'Old pump power',
    specFlow: 'Old pump flow',
    specQty: 'Quantity',
    specCandidate: 'Selected reference SKU',
    specCooler: 'Cooler model / CFM',
    specNotes: 'Plug / sump / notes',
    specDisclaimer: 'Note: Confirm exact voltage/frequency, plug type, outlet standard, mounting dimensions and working flow before ordering.',
    resetFilters: 'Reset filters',
  },
  es: {
    kicker: 'Comparador por placa de bomba',
    title: 'Compatibilidad y cotización de bombas de agua',
    lead: 'Compara la placa de tu bomba actual con los campos publicados de nuestras 6 bombas de circulación. Los datos no publicados se marcan para confirmar.',
    metaTitle: 'Compatibilidad y cotización de bombas evaporativas | EVAPFit',
    metaDesc: 'Verifica voltaje, frecuencia 50/60 Hz, salida y altura vertical frente a nuestras 6 bombas de circulación antes de cotizar.',
    step1Title: '1. ¿Qué función cumple la bomba?',
    roleCirculation: 'Bomba de circulación',
    roleCirculationDesc: 'Sube agua del depósito a los paneles.',
    rolePurge: 'Bomba de purga / drenaje',
    rolePurgeDesc: 'Drena periódicamente el agua con sales.',
    roleUnsure: 'No estoy seguro (revisión 30 s)',
    roleUnsureDesc: 'Un panel seco no siempre es bomba dañada.',
    purgeNoticeTitle: 'Aún no listamos una bomba de purga dedicada',
    purgeNoticeBody: 'Las bombas de circulación y de purga no son intercambiables (OPT-A es una válvula de drenaje temporizada, no una bomba). Envía tu placa abajo para cotizar.',
    checkTitle: 'Revisión rápida antes de reemplazar la bomba',
    checkItems: [
      'La bomba zumba pero no sube agua: desconecta la energía y revisa nivel, filtro de entrada y manguera doblada.',
      'Solo un lado del panel se moja: revisa la barra distribuidora y los tubos superiores antes de cambiar la bomba.',
      'Está en silencio o dispara protección: no insistas en encenderla; solicita revisión técnica.',
    ],
    step2Title: '2. ¿Qué datos tienes?',
    modeLabel: 'Tengo la bomba vieja / placa',
    modeModel: 'Solo conozco modelo / CFM',
    modeNoLabel: 'Sin placa ni datos',
    modeLabelHint: 'Todos los campos son opcionales; ingresa lo legible en la placa para acotar referencias.',
    voltageLabel: 'Voltaje',
    voltageAny: 'Cualquiera / No sé',
    voltage110: '110–120 V',
    voltage220: '220–240 V',
    voltage380: '380 V (trifásico, cotizar)',
    voltageDc: '12 V / 24 V DC (cotizar)',
    freqLabel: 'Frecuencia',
    freqAny: 'Cualquiera / No sé',
    freq50: '50 Hz',
    freq60: '60 Hz',
    outletTypeLabel: 'Tipo de salida',
    outletAny: 'Cualquiera / No sé',
    outletThreaded: 'Roscada',
    outletBarb: 'Espiga para manguera',
    outletPushfit: 'Acople rápido (cotizar)',
    outletSizeLabel: 'Medida de salida',
    outletSizeAny: 'Cualquiera / No sé',
    outletSizeHalf: 'Rosca 1/2″',
    outletSize13: '13 mm',
    outletSize16: '16 mm (confirmar)',
    outletSize19: '19 mm',
    outletSizeOther: 'Otra medida',
    liftLabel: 'Altura vertical (nivel de agua → distribuidor, m)',
    liftPlaceholder: 'ej. 1.5',
    liftHint: 'La altura máxima es caudal cero. Si la altura real ≥ altura máxima publicada, se excluye.',
    powerLabel: 'Potencia actual (W, opc.)',
    powerPlaceholder: 'ej. 15 o 45',
    flowLabel: 'Caudal actual (L/h, opc.)',
    flowPlaceholder: 'ej. 2000',
    qtyLabel: 'Cantidad (pzas)',
    notesLabel: 'Enchufe / cable / depósito / notas',
    notesPlaceholder: 'ej. enchufe tipo A, cable libre, fondo 180 mm, país destino',
    coolerModelLabel: 'Marca y modelo',
    coolerModelPlaceholder: 'ej. Enfriador portátil de gabinete',
    coolerCfmLabel: 'Flujo de aire (CFM / m³/h, opc.)',
    coolerCfmPlaceholder: 'ej. 4000 CFM',
    coolerTypeLabel: 'Tipo de enfriador',
    coolerTypePlaceholder: 'ej. Portátil / Industrial',
    coolerNotice: 'Nuestras 6 bombas no están clasificadas por CFM. Envía los datos del equipo para confirmar opciones al cotizar.',
    noLabelTitle: '¿Sin placa? Envía una foto',
    noLabelBody: 'Toma foto del cuerpo de la bomba, la salida junto a una regla y el enchufe.',
    noLabelCta: 'Ir a Buscar pieza',
    step3Title: '3. Comparación de referencias del catálogo',
    step3Subtitle: 'Revisión campo por campo frente a datos publicados; no garantiza ajuste exacto.',
    badgeMatch: 'Coincide con lo ingresado',
    badgeConfirm: 'Confirmar datos pendientes',
    badgeExcluded: 'Excluida (conflicto)',
    colVoltage: 'Voltaje',
    colFreq: 'Frecuencia',
    colPower: 'Potencia',
    colFlowHead: 'Caudal máx. / Altura máx.',
    colOutlet: 'Salida',
    colDims: 'Dimensiones / notas',
    statusMatch: 'Coincide',
    statusConfirm: 'Confirmar',
    statusConflict: 'Conflicto',
    headOkNote: 'Altura inferior al máximo publicado (caudal cero); verifica caudal real a tu altura.',
    headConflictNote: 'La altura vertical iguala o supera la altura máxima publicada.',
    noCandidatesTitle: 'Ninguna referencia coincide con todos los filtros',
    noCandidatesBody: 'No forzamos bombas incompatibles. Envía tus datos para cotizar o usa Buscar pieza.',
    specialVoltageNote: 'Aún no publicamos bombas 380 V, 12/24 V DC ni acople rápido. Envía tu solicitud para cotización.',
    viewProduct: 'Ver ficha',
    quoteThisModel: 'Cotizar esta referencia',
    primaryCta: 'Cotizar con estos datos de bomba',
    copyCta: 'Copiar resumen',
    copiedCta: 'Copiado',
    summaryTitle: 'Resumen de bomba',
    summaryNote: 'Solo referencias del catálogo: confirma enchufe, rosca, espacio y caudal real antes de pedir.',
    relatedTitle: 'Piezas y guías relacionadas',
    relatedStrainer: 'Filtro de entrada para bomba (malla 40)',
    relatedDistributor: 'Barra distribuidora para panel',
    relatedNozzleGuide: 'Guía de obstrucción de boquillas',
    relatedSeal: 'Sello mecánico de eje (6 / 8 mm)',
    relatedImpeller: 'Impulsor de 6 álabes',
    relatedNote: 'Nota: la malla antiobstrucción es para paneles, no para la entrada de la bomba.',
    boundariesTitle: 'Reglas de esta herramienta',
    boundaries: [
      'No mezcla 50 Hz y 60 Hz.',
      'No asume equivalencia entre rosca 1/2″ y espigas 13 / 19 mm.',
      'No aplica porcentajes fijos de pérdida; excluye si altura ≥ altura máxima.',
      'Cualquier dato no publicado aparece como Confirmar, nunca como Coincide.',
    ],
    openFullTool: 'Abrir comparador completo',
    bannerBadge: 'Comparador de bombas',
    bannerTitle: '¿Reemplazas una bomba? Verifica la placa primero',
    bannerDesc: 'Compara voltaje, frecuencia 50/60 Hz, salida y altura vertical frente a nuestras 6 bombas de circulación.',
    bannerCta: 'Comparar bomba',
    specHeader: 'Solicitud de bomba de agua para enfriador evaporativo',
    specRole: 'Función',
    specVoltage: 'Voltaje',
    specFreq: 'Frecuencia',
    specOutlet: 'Salida',
    specLift: 'Altura vertical',
    specPower: 'Potencia actual',
    specFlow: 'Caudal actual',
    specQty: 'Cantidad',
    specCandidate: 'SKU de referencia',
    specCooler: 'Equipo / CFM',
    specNotes: 'Enchufe / notas',
    specDisclaimer: 'Nota: Confirma voltaje, frecuencia, enchufe, rosca, medidas y caudal real antes de pedir.',
    resetFilters: 'Limpiar filtros',
  },
  ar: {
    kicker: 'أداة مطابقة لوحة المضخة',
    title: 'مطابقة مضخة مياه المبرد وطلب عرض سعر',
    lead: 'قارن بيانات لوحة المضخة القديمة مع المواصفات المنشورة لمضخات التدوير الست لدينا، مع تمييز البيانات غير المنشورة بوضوح للتأكيد.',
    metaTitle: 'مطابقة مضخة مياه المبرد التبخيري وعرض السعر | EVAPFit',
    metaDesc: 'تحقق من الجهد وتردد 50/60 هرتز ونوع المخرج وارتفاع الضخ أمام مضخات التدوير الست المنشورة قبل طلب عرض السعر.',
    step1Title: '1. ما وظيفة هذه المضخة؟',
    roleCirculation: 'مضخة تدوير رئيسية',
    roleCirculationDesc: 'ترفع الماء من الخزان إلى وسادات التبريد.',
    rolePurge: 'مضخة تفريغ / غسيل (Purge)',
    rolePurgeDesc: 'تصرّف الماء المحمّل بالأملاح دوريًا.',
    roleUnsure: 'غير متأكد (فحص 30 ثانية)',
    roleUnsureDesc: 'جفاف الوسادات لا يعني دائمًا تلف المضخة.',
    purgeNoticeTitle: 'لا توجد مضخة تفريغ مخصصة مدرجة حاليًا',
    purgeNoticeBody: 'مضخات التدوير والتفريغ غير قابلة للاستبدال ببعضها (OPT-A صمام تصريف مؤقّت وليس مضخة). أرسل بيانات لوحة المضخة أدناه للعرض.',
    checkTitle: 'فحص سريع قبل استبدال المضخة',
    checkItems: [
      'المضخة تصدر طنينًا دون صعود ماء: افصل الكهرباء أولًا وافحص مستوى الماء ومصفاة الدخول والخرطوم المثني.',
      'جانب واحد فقط من الوسادة رطب: افحص موزع الماء العلوي وأنابيب التوزيع قبل تغيير المضخة.',
      'المضخة صامتة أو تفصل الحماية: لا تكرر تشغيلها واطلب فحصًا فنيًا.',
    ],
    step2Title: '2. ما المعلومات المتوفرة لديك؟',
    modeLabel: 'لدي المضخة القديمة أو لوحتها',
    modeModel: 'أعرف فقط موديل المبرد / CFM',
    modeNoLabel: 'لا توجد لوحة أو بيانات',
    modeLabelHint: 'جميع الحقول اختيارية — أدخل ما يمكنك قراءته لتضييق المراجع.',
    voltageLabel: 'الجهد الكهربائي',
    voltageAny: 'أي قيمة / غير متأكد',
    voltage110: '110–120 فولت',
    voltage220: '220–240 فولت',
    voltage380: '380 فولت (ثلاثي الطور، بالطلب)',
    voltageDc: '12 / 24 فولت تيار مستمر (بالطلب)',
    freqLabel: 'التردد',
    freqAny: 'أي قيمة / غير متأكد',
    freq50: '50 هرتز',
    freq60: '60 هرتز',
    outletTypeLabel: 'نوع المخرج',
    outletAny: 'أي نوع / غير متأكد',
    outletThreaded: 'سن لولبي',
    outletBarb: 'مخرج خرطوم (Barb)',
    outletPushfit: 'توصيل سريع (بالطلب)',
    outletSizeLabel: 'مقاس المخرج',
    outletSizeAny: 'أي مقاس / غير متأكد',
    outletSizeHalf: 'سن 1/2 بوصة',
    outletSize13: '13 مم',
    outletSize16: '16 مم (يؤكد)',
    outletSize19: '19 مم',
    outletSizeOther: 'مقاس آخر',
    liftLabel: 'الارتفاع العمودي (سطح الماء → أعلى الموزع، متر)',
    liftPlaceholder: 'مثال: 1.5',
    liftHint: 'أقصى ارتفاع ضغط يقاس عند تدفق صفري؛ يُستبعد أي طراز إذا كان الارتفاع ≥ الحد المنشور.',
    powerLabel: 'قدرة المضخة القديمة (واط، اختياري)',
    powerPlaceholder: 'مثال: 15 أو 45',
    flowLabel: 'التدفق القديم (لتر/ساعة، اختياري)',
    flowPlaceholder: 'مثال: 2000',
    qtyLabel: 'الكمية',
    notesLabel: 'القابس / السلك / مقاس الخزان / ملاحظات',
    notesPlaceholder: 'مثال: نوع القابس، عمق الخزان، بلد التسليم',
    coolerModelLabel: 'ماركة وموديل المبرد',
    coolerModelPlaceholder: 'مثال: مبرد صحراوي متنقل',
    coolerCfmLabel: 'تدفق الهواء (CFM / m³/h، اختياري)',
    coolerCfmPlaceholder: 'مثال: 4000 CFM',
    coolerTypeLabel: 'نوع المبرد',
    coolerTypePlaceholder: 'مثال: منزلي / صناعي',
    coolerNotice: 'مضخاتنا الست غير مصنفة حسب CFM؛ أرسل بيانات المبرد لتأكيد الخيارات المناسبة عند التسعير.',
    noLabelTitle: 'لا توجد لوحة؟ أرسل صورة',
    noLabelBody: 'صوّر جسم المضخة والمخرج بجوار مسطرة والقابس عبر صفحة طلب قطعة.',
    noLabelCta: 'الانتقال إلى طلب قطعة',
    step3Title: '3. مقارنة مراجع الكتالوج',
    step3Subtitle: 'تحقق شفاف حقلًا بحقل أمام البيانات المنشورة فقط — لا يضمن تطابقًا نهائيًا.',
    badgeMatch: 'يطابق الحقول المدخلة',
    badgeConfirm: 'يحتاج تأكيد بيانات غير منشورة',
    badgeExcluded: 'مستبعد (تعارض)',
    colVoltage: 'الجهد',
    colFreq: 'التردد',
    colPower: 'القدرة',
    colFlowHead: 'أقصى تدفق / ارتفاع',
    colOutlet: 'المخرج',
    colDims: 'الأبعاد / ملاحظات',
    statusMatch: 'مطابق',
    statusConfirm: 'تأكيد',
    statusConflict: 'تعارض',
    headOkNote: 'الارتفاع أقل من الحد الأقصى المنشور — يجب تأكيد التدفق الفعلي عند ارتفاع العمل.',
    headConflictNote: 'الارتفاع العمودي يساوي أو يتجاوز الحد الأقصى المنشور.',
    noCandidatesTitle: 'لا يوجد مرجع يطابق جميع الفلاتر',
    noCandidatesBody: 'لا نعرض مضخات متعارضة. أرسل بياناتك لطلب عرض سعر أو استخدم طلب قطعة.',
    specialVoltageNote: 'لا توجد حاليًا مضخات منشورة بجهد 380 فولت أو تيار مستمر أو توصيل سريع. أرسل الطلب للتسعير.',
    viewProduct: 'عرض الصفحة',
    quoteThisModel: 'طلب سعر لهذا المرجع',
    primaryCta: 'اطلب عرض سعر لهذه المواصفات',
    copyCta: 'نسخ الملخص',
    copiedCta: 'تم النسخ',
    summaryTitle: 'ملخص طلب المضخة',
    summaryNote: 'مراجع كتالوج فقط — أكد القابس والسن والأبعاد والتدفق الفعلي قبل الطلب.',
    relatedTitle: 'قطع وفحوصات ذات صلة',
    relatedStrainer: 'مصفاة دخول المضخة (40 شبكة)',
    relatedDistributor: 'موزع مياه الوسادة',
    relatedNozzleGuide: 'دليل انسداد الفوهات والتوزيع',
    relatedSeal: 'طقم مانع تسرب محور المضخة (6 / 8 مم)',
    relatedImpeller: 'دافعة مضخة 6 ريش',
    relatedNote: 'ملاحظة: شبكة منع الانسداد مخصصة لوسادات التبريد وليست لمدخل المضخة.',
    boundariesTitle: 'قواعد هذه الأداة',
    boundaries: [
      'لا تخلط بين 50 هرتز و60 هرتز.',
      'لا تفترض تكافؤ سن 1/2 بوصة مع مخرج خرطوم 13 / 19 مم.',
      'لا تضيف نسب فاقد ثابتة؛ تستبعد فقط إذا كان الارتفاع ≥ الحد الأقصى المنشور.',
      'أي مواصفة غير منشورة تُعلّم بـ «تأكيد» وليس «مطابق».',
    ],
    openFullTool: 'فتح الأداة الكاملة',
    bannerBadge: 'أداة مطابقة المضخة',
    bannerTitle: 'تستبدل مضخة مبرد؟ طابق بيانات اللوحة أولًا',
    bannerDesc: 'قارن الجهد والتردد 50/60 هرتز ونوع المخرج والارتفاع أمام مضخات التدوير الست المنشورة.',
    bannerCta: 'مطابقة مضخة',
    specHeader: 'طلب مضخة مياه لمبرد تبخيري',
    specRole: 'الوظيفة',
    specVoltage: 'الجهد',
    specFreq: 'التردد',
    specOutlet: 'المخرج',
    specLift: 'الارتفاع العمودي',
    specPower: 'قدرة القديمة',
    specFlow: 'تدفق القديمة',
    specQty: 'الكمية',
    specCandidate: 'المرجع المختار',
    specCooler: 'المبرد / CFM',
    specNotes: 'القابس / ملاحظات',
    specDisclaimer: 'ملاحظة: أكد الجهد والتردد والقابس ونوع المخرج والأبعاد والتدفق الفعلي قبل الطلب.',
    resetFilters: 'مسح الفلاتر',
  },
};
