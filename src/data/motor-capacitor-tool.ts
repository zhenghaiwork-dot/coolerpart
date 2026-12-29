import type { Locale } from '~/i18n/utils';

export const MOTOR_CAPACITOR_TOOL_PATH = '/tools/motor-capacitor-check';

export const CAPACITOR_TOOL_PRODUCT_SLUGS = new Set([
  'motor-capacitor-6uf',
  'cbb61-run-capacitor-8uf',
  'cbb61-run-capacitor-8uf-spade',
  'cbb61-run-capacitor-12uf',
  'replacement-motor-110v',
  'replacement-motor-220v',
  'industrial-cooler-motor-1-1kw-24mm',
]);

export interface CapacitorCatalogRecord {
  slug: string;
  href: string;
  name: Record<Locale, string>;
  uf: number;
  voltageVac: number;
  series: string | null;
  seriesDisplay: Record<Locale, string>;
  tolerance: string | null;
  toleranceDisplay: Record<Locale, string>;
  terminal: 'leads' | 'spade' | null;
  terminalDisplay: Record<Locale, string>;
  extraDisplay: Record<Locale, string>;
  caseNote: Record<Locale, string>;
}

/**
 * Ground-truth capacitor catalog ONLY (matching src/content/products/*.mdx).
 * Unpublished fields (series, tolerance, terminal, case dimensions) stay null
 * so the checker marks them "Confirm on quote" instead of guessing.
 */
export const CAPACITOR_CATALOG_RECORDS: CapacitorCatalogRecord[] = [
  {
    slug: 'motor-capacitor-6uf',
    href: '/products/motor-capacitor-6uf',
    name: {
      en: 'Motor Run Capacitor 6 µF, 450 VAC',
      es: 'Capacitor de marcha 6 µF, 450 VAC',
      ar: 'مكثف تشغيل محرك 6 ميكروفاراد، 450 فولت',
    },
    uf: 6,
    voltageVac: 450,
    series: null,
    seriesDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    tolerance: null,
    toleranceDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    terminal: null,
    terminalDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    extraDisplay: { en: 'Metallized polypropylene film', es: 'Película de polipropileno metalizado', ar: 'فيلم بولي بروبيلين ممعدن' },
    caseNote: { en: 'Case size not published — confirm dimensions.', es: 'Tamaño de caja no publicado — confirmar.', ar: 'أبعاد العلبة غير مدرجة — يؤكد.' },
  },
  {
    slug: 'cbb61-run-capacitor-8uf',
    href: '/products/cbb61-run-capacitor-8uf',
    name: {
      en: 'CBB61 8 µF 450 VAC Run Capacitor (Wire Leads)',
      es: 'Capacitor de marcha CBB61 8 µF 450 VAC (cables)',
      ar: 'مكثف تشغيل CBB61 سعة 8 ميكروفاراد 450 فولت (أسلاك)',
    },
    uf: 8,
    voltageVac: 450,
    series: 'CBB61',
    seriesDisplay: { en: 'CBB61', es: 'CBB61', ar: 'CBB61' },
    tolerance: null,
    toleranceDisplay: { en: 'Subject to confirmation', es: 'Por confirmar', ar: 'قيد التأكيد' },
    terminal: 'leads',
    terminalDisplay: { en: 'Wire leads', es: 'Cables flexibles', ar: 'أطراف سلكية' },
    extraDisplay: { en: 'Confirm tolerance & lead length', es: 'Confirmar tolerancia y largo de cable', ar: 'أكد التفاوت وطول السلك' },
    caseNote: { en: 'Case size not published — confirm dimensions.', es: 'Tamaño de caja no publicado — confirmar.', ar: 'أبعاد العلبة غير مدرجة — يؤكد.' },
  },
  {
    slug: 'cbb61-run-capacitor-8uf-spade',
    href: '/products/cbb61-run-capacitor-8uf-spade',
    name: {
      en: 'CBB61 8 µF ±5% 450 VAC Run Capacitor (Spade)',
      es: 'Capacitor CBB61 8 µF ±5% 450 VAC (faston)',
      ar: 'مكثف CBB61 سعة 8 ميكروفاراد ±5% 450 فولت (شفرة)',
    },
    uf: 8,
    voltageVac: 450,
    series: 'CBB61',
    seriesDisplay: { en: 'CBB61', es: 'CBB61', ar: 'CBB61' },
    tolerance: '±5%',
    toleranceDisplay: { en: '±5%', es: '±5%', ar: '±5%' },
    terminal: 'spade',
    terminalDisplay: { en: 'Spade terminals + tab', es: 'Terminales faston + oreja', ar: 'أطراف مسطحة + لسان تثبيت' },
    extraDisplay: { en: '50/60 Hz · Climatic 40/70/21', es: '50/60 Hz · Clima 40/70/21', ar: '50/60 هرتز · 40/70/21' },
    caseNote: { en: 'Case size & blade width not published — confirm.', es: 'Dimensiones y ancho de terminal por confirmar.', ar: 'أبعاد العلبة وعرض الطرف غير مدرجة — يؤكد.' },
  },
  {
    slug: 'cbb61-run-capacitor-12uf',
    href: '/products/cbb61-run-capacitor-12uf',
    name: {
      en: 'CBB61 12 µF ±5% 450 VAC Run Capacitor',
      es: 'Capacitor de marcha CBB61 12 µF ±5% 450 VAC',
      ar: 'مكثف تشغيل CBB61 سعة 12 ميكروفاراد ±5% 450 فولت',
    },
    uf: 12,
    voltageVac: 450,
    series: 'CBB61',
    seriesDisplay: { en: 'CBB61', es: 'CBB61', ar: 'CBB61' },
    tolerance: '±5%',
    toleranceDisplay: { en: '±5%', es: '±5%', ar: '±5%' },
    terminal: null,
    terminalDisplay: { en: 'Not listed (confirm)', es: 'No publicado (confirmar)', ar: 'غير مدرج (يؤكد)' },
    extraDisplay: { en: 'Specify terminal & mounting style', es: 'Indicar terminales y montaje', ar: 'حدد نوع الأطراف والتثبيت' },
    caseNote: { en: 'Case size not published — confirm dimensions.', es: 'Tamaño de caja no publicado — confirmar.', ar: 'أبعاد العلبة غير مدرجة — يؤكد.' },
  },
];

export interface MotorCapacitorMapping {
  motorSlug: string;
  label: Record<Locale, string>;
  /** Confirmed required nominal µF from published motor specs; null = unconfirmed */
  requiredUf: number | null;
  basis: Record<Locale, string>;
}

/**
 * Separated motor -> capacitor table. Only add a non-null requiredUf when backed
 * by a confirmed motor nameplate or published specification.
 */
export const MOTOR_CAPACITOR_MAP: MotorCapacitorMapping[] = [
  {
    motorSlug: 'replacement-motor-110v',
    label: {
      en: 'Replacement Motor 110V 550W (B3)',
      es: 'Motor de repuesto 110V 550W (B3)',
      ar: 'محرك بديل 110 فولت 550 واط (B3)',
    },
    requiredUf: 6,
    basis: {
      en: 'Published product specification calls for 6 µF.',
      es: 'Especificación publicada: requiere 6 µF.',
      ar: 'مواصفة المنتج المنشورة تتطلب 6 µF.',
    },
  },
  {
    motorSlug: 'replacement-motor-220v',
    label: {
      en: 'Replacement Motor 220V 750W (B5)',
      es: 'Motor de repuesto 220V 750W (B5)',
      ar: 'محرك بديل 220 فولت 750 واط (B5)',
    },
    requiredUf: 8,
    basis: {
      en: 'Published product specification calls for 8 µF (confirm terminal style).',
      es: 'Especificación publicada: requiere 8 µF (confirmar terminales).',
      ar: 'مواصفة المنتج المنشورة تتطلب 8 µF (أكد نوع الأطراف).',
    },
  },
  {
    motorSlug: 'industrial-cooler-motor-1-1kw-24mm',
    label: {
      en: '1.1 kW Industrial Cooler Motor (24 mm shaft)',
      es: 'Motor industrial 1.1 kW (eje 24 mm)',
      ar: 'محرك صناعي 1.1 kW (محور 24 مم)',
    },
    requiredUf: null,
    basis: {
      en: 'µF value not yet confirmed on nameplate — do not guess.',
      es: 'Valor µF pendiente de confirmar en placa.',
      ar: 'قيمة µF غير مؤكدة بعد على لوحة البيانات.',
    },
  },
];

export interface CapToolCopy {
  kicker: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDesc: string;
  safetyTitle: string;
  safetyBody: string;
  step1Title: string;
  typeRun: string;
  typeRunDesc: string;
  typeStart: string;
  typeStartDesc: string;
  typeMulti: string;
  typeMultiDesc: string;
  type3Phase: string;
  type3PhaseDesc: string;
  typeNone: string;
  typeNoneDesc: string;
  blockedStart: string;
  blockedMulti: string;
  blocked3Phase: string;
  blockedNone: string;
  step2Title: string;
  motorPresetLabel: string;
  motorPresetNone: string;
  oldUfLabel: string;
  oldUfPlaceholder: string;
  motorUfLabel: string;
  motorUfPlaceholder: string;
  ufConflict: string;
  voltageLabel: string;
  voltageAny: string;
  voltageOver: string;
  voltageNote: string;
  tolLabel: string;
  tolAny: string;
  seriesLabel: string;
  seriesAny: string;
  terminalLabel: string;
  terminalAny: string;
  terminalLeads: string;
  terminalSpade: string;
  wattageLabel: string;
  wattagePlaceholder: string;
  wattageHint: string;
  qtyLabel: string;
  sizeNotesLabel: string;
  sizeNotesPlaceholder: string;
  step3Title: string;
  step3Subtitle: string;
  badgeMatch: string;
  badgeConfirm: string;
  statusMatch: string;
  statusConfirm: string;
  statusConflict: string;
  colSeries: string;
  colVoltage: string;
  colTolerance: string;
  colTerminal: string;
  noUfYet: string;
  noExactMatch: string;
  voltageCoverNote: string;
  viewProduct: string;
  quoteThisSku: string;
  primaryCta: string;
  copyCta: string;
  copiedCta: string;
  summaryTitle: string;
  summaryNote: string;
  rulesTitle: string;
  rules: string[];
  openFullTool: string;
  findPartCta: string;
  bannerBadge: string;
  bannerTitle: string;
  bannerDesc: string;
  bannerCta: string;
  specHeader: string;
  specType: string;
  specUf: string;
  specVoltage: string;
  specTolerance: string;
  specSeries: string;
  specTerminal: string;
  specWattage: string;
  specQty: string;
  specCandidate: string;
  specNotes: string;
  specDisclaimer: string;
  resetBtn: string;
}

export const CAP_TOOL_COPY: Record<Locale, CapToolCopy> = {
  en: {
    kicker: 'Capacitor Label Check Tool',
    title: 'Motor Capacitor Check & Quote',
    lead: 'Check your old capacitor label or motor nameplate CAP µF against our 4 published 450 VAC run capacitors — exact nominal µF only, never guessed from motor wattage.',
    metaTitle: 'Motor Run Capacitor Check & Quote (CBB61) | EVAPFit',
    metaDesc: 'Verify µF, AC voltage, tolerance and terminal style for evaporative cooler run capacitors. Safety discharge reminder, start-vs-run split and direct quote submission.',
    safetyTitle: 'Electrical safety reminder',
    safetyBody: 'Always disconnect power, verify zero voltage and safely discharge the capacitor before touching terminals or removing it. If a motor hums without spinning, also check for seized bearings or jammed wheels.',
    step1Title: '1. What kind of capacitor or motor are you checking?',
    typeRun: 'Single-phase run capacitor',
    typeRunDesc: 'e.g. CBB61 / CBB60 film run capacitor.',
    typeStart: 'Start capacitor (CD60)',
    typeStartDesc: 'Electrolytic start-only capacitor.',
    typeMulti: 'Multi-value / multi-wire CBB61',
    typeMultiDesc: '3+ wires containing multiple µF sections.',
    type3Phase: '3-phase 380 V motor',
    type3PhaseDesc: 'Does not use single-phase run capacitors.',
    typeNone: 'No capacitor found',
    typeNoneDesc: 'Split-phase motor or unsure.',
    blockedStart: 'Start capacitors (CD60 electrolytic, momentary duty) are NOT interchangeable with CBB61/CBB60 continuous film run capacitors. Do not order from the 4 run capacitors below — send a label photo for sourcing.',
    blockedMulti: 'Multi-wire / multi-value CBB61 capacitors combine multiple capacitance sections in one housing and cannot be replaced by a single 6 / 8 / 12 µF capacitor. Send a clear wiring & label photo to quote.',
    blocked3Phase: 'Three-phase 380 V motors do not use single-phase run capacitors. Submit your motor nameplate details if you need electrical parts or a replacement motor quote.',
    blockedNone: 'Not all evaporative cooler motors use an external capacitor (many split-phase motors do not). A humming motor can also mean seized bearings or a jammed wheel. Use Can’t Find Your Part to send photos.',
    step2Title: '2. Enter readable markings (all fields optional)',
    motorPresetLabel: 'EVAPFit motor preset (optional)',
    motorPresetNone: '— Choose a catalog motor or enter markings below —',
    oldUfLabel: 'Old capacitor µF',
    oldUfPlaceholder: 'e.g. 6, 8 or 12',
    motorUfLabel: 'Motor nameplate CAP µF',
    motorUfPlaceholder: 'e.g. 8',
    ufConflict: 'Conflict detected: your old capacitor µF does not match the motor nameplate CAP µF. Do not guess — verify which value is original or send photos of both labels.',
    voltageLabel: 'Original rated voltage (VAC)',
    voltageAny: 'Any / Not sure',
    voltageOver: 'Above 450 VAC (excluded)',
    voltageNote: '450 VAC rating covers equal or lower rated voltages electrically (e.g. 370 / 400 VAC), ONLY after checking case size and mounting clearance. Never drop to a lower voltage rating.',
    tolLabel: 'Original tolerance',
    tolAny: 'Any / Not sure',
    seriesLabel: 'Original series',
    seriesAny: 'Any / Not sure',
    terminalLabel: 'Terminal style',
    terminalAny: 'Any / Not sure',
    terminalLeads: 'Wire leads',
    terminalSpade: 'Spade terminals',
    wattageLabel: 'Motor wattage (notes only — never used to calculate µF)',
    wattagePlaceholder: 'e.g. 550 W or 750 W',
    wattageHint: 'Recorded in your quote notes only. Identical wattage motors can require very different µF values.',
    qtyLabel: 'Quantity (pcs)',
    sizeNotesLabel: 'Case size (L × W × H mm), mounting tab, wire length & notes',
    sizeNotesPlaceholder: 'e.g. 47×28×40 mm, 2-blade spade, delivery country',
    step3Title: '3. Exact-µF run capacitor check',
    step3Subtitle: 'Only identical nominal µF values appear. Unpublished fields are flagged Confirm, never assumed.',
    badgeMatch: 'Matches entered fields',
    badgeConfirm: 'Confirm unpublished fields',
    statusMatch: 'Match',
    statusConfirm: 'Confirm',
    statusConflict: 'Conflict',
    colSeries: 'Series',
    colVoltage: 'Voltage',
    colTolerance: 'Tolerance',
    colTerminal: 'Terminals',
    noUfYet: 'Enter the µF from your old capacitor label or motor nameplate above to check our 4 published run capacitors (6 / 8 / 12 µF).',
    noExactMatch: 'No published catalog capacitor matches that exact nominal µF (we list 6, 8 and 12 µF only). We never substitute a neighboring µF — submit your specs for a sourcing quote.',
    voltageCoverNote: '450 VAC covers lower ratings electrically — still confirm case size & clearance.',
    viewProduct: 'View page',
    quoteThisSku: 'Quote this reference',
    primaryCta: 'Request quote for this capacitor spec',
    copyCta: 'Copy spec summary',
    copiedCta: 'Copied',
    summaryTitle: 'Capacitor quote summary',
    summaryNote: 'Reference check only — confirm case dimensions, mounting tab, lead/blade width and exact tolerance before ordering.',
    rulesTitle: '7 rules enforced by this checker',
    rules: [
      'Always disconnect power and discharge the capacitor safely before handling.',
      'Motor humming ≠ bad capacitor — also check bearings, wheel drag and split-phase motors with no external cap.',
      'Run capacitors (CBB60/61/65) and start capacitors (CD60) are never interchangeable.',
      'Never calculate µF from wattage and never substitute a neighboring µF value.',
      'Tolerance (±5% vs ±20%) is not permission to shift the nominal capacitance.',
      'Higher voltage rating (450 VAC) may cover lower ratings only after checking case size — never downgrade voltage.',
      'Multi-wire multi-value CBB61 and 3-phase 380 V motors are blocked from single-value run cap matching.',
    ],
    openFullTool: 'Open capacitor checker',
    findPartCta: 'Send label photos via Can’t Find Your Part',
    bannerBadge: 'Capacitor Check Tool',
    bannerTitle: 'Replacing a run capacitor? Check the label first',
    bannerDesc: 'Exact nominal µF matching across 6, 8 and 12 µF 450 VAC run capacitors — with start-vs-run, tolerance and terminal checks.',
    bannerCta: 'Check capacitor',
    specHeader: 'Motor Run Capacitor Request',
    specType: 'Type / circuit',
    specUf: 'Required µF',
    specVoltage: 'Original voltage',
    specTolerance: 'Tolerance',
    specSeries: 'Series',
    specTerminal: 'Terminal style',
    specWattage: 'Motor wattage (ref. only)',
    specQty: 'Quantity',
    specCandidate: 'Reference SKU',
    specNotes: 'Case size / notes',
    specDisclaimer: 'Note: Match exact nominal µF, tolerance, terminal style and case dimensions against the original label. Discharge capacitor safely before replacement.',
    resetBtn: 'Reset',
  },
  es: {
    kicker: 'Verificador por etiqueta de capacitor',
    title: 'Verificación y cotización de capacitor de motor',
    lead: 'Verifica la etiqueta del capacitor viejo o el valor CAP µF de la placa frente a nuestros 4 capacitores de marcha de 450 VAC. Solo µF exacto, nunca calculado por watts.',
    metaTitle: 'Verificación de capacitor de marcha CBB61 | EVAPFit',
    metaDesc: 'Verifica µF, voltaje AC, tolerancia y terminales de capacitores de marcha para enfriadores evaporativos con recordatorio de seguridad.',
    safetyTitle: 'Recordatorio de seguridad eléctrica',
    safetyBody: 'Desconecta la energía, confirma ausencia de voltaje y descarga el capacitor de forma segura antes de tocarlo. Si el motor zumba sin girar, revisa también rodamientos o turbina trabada.',
    step1Title: '1. ¿Qué tipo de capacitor o motor estás revisando?',
    typeRun: 'Capacitor de marcha monofásico',
    typeRunDesc: 'ej. película CBB61 / CBB60.',
    typeStart: 'Capacitor de arranque (CD60)',
    typeStartDesc: 'Electrolítico solo para arranque.',
    typeMulti: 'CBB61 multivalor / varios cables',
    typeMultiDesc: '3+ cables con varias secciones µF.',
    type3Phase: 'Motor trifásico 380 V',
    type3PhaseDesc: 'No usa capacitores monofásicos.',
    typeNone: 'Sin capacitor visible',
    typeNoneDesc: 'Motor de fase partida o duda.',
    blockedStart: 'Los capacitores de arranque (CD60) NO son intercambiables con capacitores de marcha CBB61/CBB60. Envía foto de la etiqueta para cotizar.',
    blockedMulti: 'Un CBB61 multivalor no puede reemplazarse por un capacitor simple de 6 / 8 / 12 µF. Envía foto del cableado y etiqueta.',
    blocked3Phase: 'Los motores trifásicos de 380 V no usan capacitores de marcha monofásicos.',
    blockedNone: 'No todos los motores llevan capacitor externo. Revisa también rodamientos y turbina o envía fotos.',
    step2Title: '2. Ingresa los datos legibles (todos opcionales)',
    motorPresetLabel: 'Motor EVAPFit de referencia (opc.)',
    motorPresetNone: '— Elige un motor o ingresa datos abajo —',
    oldUfLabel: 'µF del capacitor viejo',
    oldUfPlaceholder: 'ej. 6, 8 o 12',
    motorUfLabel: 'CAP µF en placa del motor',
    motorUfPlaceholder: 'ej. 8',
    ufConflict: 'Conflicto: el valor µF del capacitor viejo no coincide con la placa del motor. Verifica antes de pedir.',
    voltageLabel: 'Voltaje nominal original (VAC)',
    voltageAny: 'Cualquiera / No sé',
    voltageOver: 'Mayor a 450 VAC (excluido)',
    voltageNote: '450 VAC cubre voltajes iguales o menores (370 / 400 VAC) SOLO tras verificar espacio físico. Nunca bajes el voltaje.',
    tolLabel: 'Tolerancia original',
    tolAny: 'Cualquiera / No sé',
    seriesLabel: 'Serie original',
    seriesAny: 'Cualquiera / No sé',
    terminalLabel: 'Tipo de terminales',
    terminalAny: 'Cualquiera / No sé',
    terminalLeads: 'Cables flexibles',
    terminalSpade: 'Terminales faston',
    wattageLabel: 'Potencia del motor (solo nota, NO calcula µF)',
    wattagePlaceholder: 'ej. 550 W o 750 W',
    wattageHint: 'Solo se agrega como nota. Motores de igual potencia pueden requerir distintos µF.',
    qtyLabel: 'Cantidad (pzas)',
    sizeNotesLabel: 'Medidas de caja (mm), oreja, largo de cable y notas',
    sizeNotesPlaceholder: 'ej. 47×28×40 mm, faston doble, país destino',
    step3Title: '3. Revisión por µF exacto',
    step3Subtitle: 'Solo se muestran capacitores con el mismo µF nominal. Datos no publicados aparecen como Confirmar.',
    badgeMatch: 'Coincide con lo ingresado',
    badgeConfirm: 'Confirmar datos pendientes',
    statusMatch: 'Coincide',
    statusConfirm: 'Confirmar',
    statusConflict: 'Conflicto',
    colSeries: 'Serie',
    colVoltage: 'Voltaje',
    colTolerance: 'Tolerancia',
    colTerminal: 'Terminales',
    noUfYet: 'Ingresa el valor µF de la etiqueta o placa arriba para revisar nuestros capacitores de 6 / 8 / 12 µF.',
    noExactMatch: 'No tenemos ese µF exacto en catálogo (listamos 6, 8 y 12 µF). Nunca sustituimos por un valor cercano; solicita cotización.',
    voltageCoverNote: '450 VAC cubre voltajes menores — confirma tamaño físico.',
    viewProduct: 'Ver ficha',
    quoteThisSku: 'Cotizar esta referencia',
    primaryCta: 'Cotizar con estos datos',
    copyCta: 'Copiar resumen',
    copiedCta: 'Copiado',
    summaryTitle: 'Resumen de capacitor',
    summaryNote: 'Solo referencia: confirma medidas, oreja, terminal y tolerancia antes de pedir.',
    rulesTitle: 'Reglas de seguridad y precisión',
    rules: [
      'Desconecta y descarga el capacitor antes de manipularlo.',
      'Motor que zumba no siempre es capacitor: revisa rodamientos y giro libre.',
      'Marcha (CBB60/61/65) y arranque (CD60) nunca son intercambiables.',
      'Nunca calcules µF por potencia ni sustituyas por valores vecinos.',
      'La tolerancia (±5% vs ±20%) no autoriza cambiar el µF nominal.',
      'Mayor voltaje (450 VAC) solo tras verificar tamaño; nunca bajar voltaje.',
      'Multivalor CBB61 y motores trifásicos 380 V quedan excluidos.',
    ],
    openFullTool: 'Abrir verificador',
    findPartCta: 'Enviar fotos en Buscar pieza',
    bannerBadge: 'Verificador de capacitor',
    bannerTitle: '¿Cambias un capacitor? Verifica la etiqueta primero',
    bannerDesc: 'Coincidencia por µF exacto en capacitores de 6, 8 y 12 µF 450 VAC, con revisión de tolerancia y terminales.',
    bannerCta: 'Verificar capacitor',
    specHeader: 'Solicitud de capacitor de marcha',
    specType: 'Tipo / circuito',
    specUf: 'µF requerido',
    specVoltage: 'Voltaje original',
    specTolerance: 'Tolerancia',
    specSeries: 'Serie',
    specTerminal: 'Terminales',
    specWattage: 'Potencia motor (solo ref.)',
    specQty: 'Cantidad',
    specCandidate: 'SKU referencia',
    specNotes: 'Caja / notas',
    specDisclaimer: 'Nota: Iguala µF exacto, tolerancia, terminales y dimensiones frente a la etiqueta original.',
    resetBtn: 'Limpiar',
  },
  ar: {
    kicker: 'أداة فحص ملصق المكثف',
    title: 'مطابقة مكثف المحرك وطلب عرض سعر',
    lead: 'تحقق من ملصق المكثف القديم أو قيمة CAP µF على لوحة المحرك أمام مكثفات التشغيل الأربعة المنشورة (450 VAC) — مطابقة µF الدقيقة فقط دون تخمين من القدرة.',
    metaTitle: 'فحص ومطابقة مكثف تشغيل المحرك CBB61 | EVAPFit',
    metaDesc: 'تحقق من السعة µF والجهد والتفاوت ونوع الأطراف لمكثفات تشغيل مبردات الهواء مع تنبيه السلامة وتفريغ الشحنة.',
    safetyTitle: 'تنبيه السلامة الكهربائية',
    safetyBody: 'افصل الكهرباء وتأكد من انعدام الجهد وفرّغ شحنة المكثف بأمان قبل لمس الأطراف. إذا كان المحرك يصدر طنينًا دون دوران، افحص أيضًا المحامل وانحشار المروحة.',
    step1Title: '1. ما نوع المكثف أو المحرك؟',
    typeRun: 'مكثف تشغيل أحادي الطور',
    typeRunDesc: 'مثل CBB61 / CBB60 فيلمي.',
    typeStart: 'مكثف بدء تشغيل (CD60)',
    typeStartDesc: 'إلكتروليتي للحظة الإقلاع فقط.',
    typeMulti: 'CBB61 متعدد القيم / متعدد الأسلاك',
    typeMultiDesc: '3 أسلاك أو أكثر لعدة سعات.',
    type3Phase: 'محرك ثلاثي الطور 380 فولت',
    type3PhaseDesc: 'لا يستخدم مكثفات أحادية الطور.',
    typeNone: 'لا يوجد مكثف ظاهر',
    typeNoneDesc: 'محرك طور منقسم أو غير متأكد.',
    blockedStart: 'مكثفات البدء (CD60) غير قابلة للاستبدال بمكثفات التشغيل المستمر (CBB61/CBB60). أرسل صورة الملصق للتسعير.',
    blockedMulti: 'لا يمكن استبدال مكثف CBB61 متعدد القيم بمكثف مفرد 6 / 8 / 12 µF. أرسل صورة الأسلاك والملصق.',
    blocked3Phase: 'المحركات ثلاثية الطور 380 فولت لا تستخدم مكثفات تشغيل أحادية الطور.',
    blockedNone: 'ليست كل محركات المبردات مزودة بمكثف خارجي. افحص المحامل أو أرسل صورة عبر طلب قطعة.',
    step2Title: '2. أدخل القيم المقروءة (جميع الحقول اختيارية)',
    motorPresetLabel: 'اختيار محرك EVAPFit (اختياري)',
    motorPresetNone: '— اختر محركًا أو أدخل البيانات أدناه —',
    oldUfLabel: 'سعة المكثف القديم (µF)',
    oldUfPlaceholder: 'مثال: 6 أو 8 أو 12',
    motorUfLabel: 'سعة لوحة المحرك (CAP µF)',
    motorUfPlaceholder: 'مثال: 8',
    ufConflict: 'تعارض: سعة المكثف القديم لا تطابق سعة لوحة المحرك. تحقق قبل الطلب.',
    voltageLabel: 'الجهد الأصلي (VAC)',
    voltageAny: 'أي جهد / غير متأكد',
    voltageOver: 'أعلى من 450 VAC (مستبعد)',
    voltageNote: 'قد يغطي 450 VAC الجهود الأقل كهربائيًا (مثل 370/400) فقط بعد فحص مقاس العلبة. ممنوع استخدام جهد أقل من الأصلي.',
    tolLabel: 'التفاوت الأصلي',
    tolAny: 'أي قيمة / غير متأكد',
    seriesLabel: 'السلسلة الأصلية',
    seriesAny: 'أي سلسلة / غير متأكد',
    terminalLabel: 'نوع الأطراف',
    terminalAny: 'أي نوع / غير متأكد',
    terminalLeads: 'أطراف سلكية',
    terminalSpade: 'أطراف مسطحة (شفرة)',
    wattageLabel: 'قدرة المحرك (للملاحظة فقط، لا تحسب µF)',
    wattagePlaceholder: 'مثال: 550W أو 750W',
    wattageHint: 'تُسجّل في الملاحظات فقط؛ نفس القدرة قد تتطلب سعة µF مختلفة.',
    qtyLabel: 'الكمية',
    sizeNotesLabel: 'أبعاد العلبة (مم) ولسان التثبيت والملاحظات',
    sizeNotesPlaceholder: 'مثال: 47×28×40 مم، بلد التسليم',
    step3Title: '3. مطابقة السعة µF الدقيقة',
    step3Subtitle: 'تظهر فقط السعة الاسمية المطابقة تمامًا. البيانات غير المنشورة تُعلّم بـ «تأكيد».',
    badgeMatch: 'يطابق الحقول المدخلة',
    badgeConfirm: 'تأكيد بيانات غير منشورة',
    statusMatch: 'مطابق',
    statusConfirm: 'تأكيد',
    statusConflict: 'تعارض',
    colSeries: 'السلسلة',
    colVoltage: 'الجهد',
    colTolerance: 'التفاوت',
    colTerminal: 'الأطراف',
    noUfYet: 'أدخل قيمة µF من الملصق أو لوحة المحرك لمطابقة مكثفات 6 / 8 / 12 µF لدينا.',
    noExactMatch: 'لا يوجد مكثف منشور بنفس هذه السعة الدقيقة (المتاح: 6 و8 و12 µF). لا نستبدل بقيمة قريبة؛ أرسل طلبك للتوفير.',
    voltageCoverNote: 'جهد 450 VAC يغطي الجهود الأقل — أكد أبعاد العلبة أولًا.',
    viewProduct: 'عرض الصفحة',
    quoteThisSku: 'طلب سعر لهذا المرجع',
    primaryCta: 'اطلب عرض سعر لهذه المواصفات',
    copyCta: 'نسخ الملخص',
    copiedCta: 'تم النسخ',
    summaryTitle: 'ملخص طلب المكثف',
    summaryNote: 'مرجع فقط — أكد أبعاد العلبة ولسان التثبيت وعرض الطرف والتفاوت قبل الطلب.',
    rulesTitle: 'قواعد السلامة والدقة',
    rules: [
      'افصل الكهرباء وفرّغ المكثف قبل الفحص أو الفك.',
      'طنين المحرك قد يكون من المحامل وليس المكثف فقط.',
      'مكثف التشغيل (CBB60/61/65) لا يحل محل مكثف البدء (CD60).',
      'لا تحسب µF من القدرة ولا تستخدم قيمة قريبة.',
      'التفاوت (±5% مقابل ±20%) لا يسمح بتغيير السعة الاسمية.',
      'الجهد الأعلى (450 VAC) يتطلب التحقق من المساحة؛ يُمنع خفض الجهد.',
      'يُستبعد CBB61 متعدد القيم ومحركات 380V ثلاثية الطور.',
    ],
    openFullTool: 'فتح أداة المكثف',
    findPartCta: 'إرسال صور الملصق عبر طلب قطعة',
    bannerBadge: 'أداة فحص المكثف',
    bannerTitle: 'تستبدل مكثف تشغيل؟ تحقق من الملصق أولًا',
    bannerDesc: 'مطابقة µF الدقيقة لمكثفات 6 و8 و12 µF 450 VAC مع فحص التفاوت والأطراف.',
    bannerCta: 'فحص المكثف',
    specHeader: 'طلب مكثف تشغيل محرك',
    specType: 'النوع / الدائرة',
    specUf: 'السعة المطلوبة µF',
    specVoltage: 'الجهد الأصلي',
    specTolerance: 'التفاوت',
    specSeries: 'السلسلة',
    specTerminal: 'الأطراف',
    specWattage: 'قدرة المحرك (مرجع فقط)',
    specQty: 'الكمية',
    specCandidate: 'المرجع المختار',
    specNotes: 'أبعاد العلبة / ملاحظات',
    specDisclaimer: 'ملاحظة: طابق السعة الدقيقة والتفاوت والأطراف وأبعاد العلبة مع الملصق الأصلي.',
    resetBtn: 'مسح',
  },
};
