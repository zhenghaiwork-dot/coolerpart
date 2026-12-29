import type { Locale } from '~/i18n/utils';

export const V_BELT_TOOL_PATH = '/tools/v-belt-length-check';

export const BELT_TOOL_PRODUCT_SLUGS = new Set([
  'v-belt-a-type-classic',
  'blower-pulley-a-60mm-2a-14mm',
  'motor-pulley-60-2a-16',
  'motor-pulley-80-2a-24',
]);

export interface BeltSectionSpec {
  id: 'A' | 'AX' | '4L' | 'B' | 'Z' | 'SPZ' | 'SPA';
  label: string;
  /** Reference offset: Ld = Li + ldOffset (mm) */
  ldOffset: number;
  /** Reference offset: La = Li + laOffset (mm) */
  laOffset: number;
  supportsUsCode: boolean;
  mapsToClassicA: boolean;
  note: Record<Locale, string>;
}

/**
 * Reference length conversion offsets from Optibelt / Keiper / PIX catalogs.
 * All converted values are approximate reference numbers — never guaranteed tolerances.
 */
export const BELT_SECTIONS: Record<BeltSectionSpec['id'], BeltSectionSpec> = {
  A: {
    id: 'A',
    label: 'A (13 × 8 mm)',
    ldOffset: 30,
    laOffset: 50,
    supportsUsCode: true,
    mapsToClassicA: true,
    note: {
      en: 'Classic A-section reference: Ld ≈ Li + 30 mm, La ≈ Li + 50 mm (Optibelt / Keiper / PIX).',
      es: 'Referencia clásica A: Ld ≈ Li + 30 mm, La ≈ Li + 50 mm.',
      ar: 'مرجع المقطع الكلاسيكي A: Ld ≈ Li + 30 مم، La ≈ Li + 50 مم.',
    },
  },
  AX: {
    id: 'AX',
    label: 'AX (Cogged A)',
    ldOffset: 30,
    laOffset: 50,
    supportsUsCode: true,
    mapsToClassicA: true,
    note: {
      en: 'Same reference offsets as A-section, but cogged AX allows smaller min pulley diameter (63 vs 71 mm). Confirm AX availability on quote.',
      es: 'Misma conversión que A; AX dentada admite menor diámetro mínimo de polea (63 vs 71 mm). Confirmar disponibilidad.',
      ar: 'نفس التحويل التقريبي للمقطع A، لكن AX المسنن يقبل قطر بكرة أصغر (63 مقابل 71 مم). يؤكد عند الطلب.',
    },
  },
  '4L': {
    id: '4L',
    label: '4L (US FHP, 1/2″)',
    ldOffset: 30,
    laOffset: 50,
    supportsUsCode: true,
    mapsToClassicA: true,
    note: {
      en: 'Length aligns closely with A-section (A code ≈ 4L ÷ 10 − 2, e.g. 4L480 ≈ A46). Note: 4L is fractional-HP and carries a lower power rating than classic A belts.',
      es: 'Longitud similar a A (A ≈ 4L ÷ 10 − 2, ej. 4L480 ≈ A46). Ojo: 4L es fraccionaria (menor potencia que A clásica).',
      ar: 'الطول قريب من المقطع A (رمز A ≈ 4L ÷ 10 − 2 مثل 4L480 ≈ A46)، لكن 4L بقدرة أقل من سير A الكلاسيكي.',
    },
  },
  B: {
    id: 'B',
    label: 'B (17 × 11 mm)',
    ldOffset: 40,
    laOffset: 69,
    supportsUsCode: false,
    mapsToClassicA: false,
    note: {
      en: 'B-section reference: Ld ≈ Li + 40 mm (Optibelt/Keiper; PIX lists +43 mm), La ≈ Li + 69 mm. Do NOT substitute an A-type belt.',
      es: 'Referencia B: Ld ≈ Li + 40 mm (PIX +43 mm), La ≈ Li + 69 mm. NO sustituir por correa A.',
      ar: 'مرجع المقطع B: Ld ≈ Li + 40 مم (PIX يذكر +43 مم)، La ≈ Li + 69 مم. لا يُستبدل بسير A.',
    },
  },
  Z: {
    id: 'Z',
    label: 'Z (10 × 6 mm)',
    ldOffset: 22,
    laOffset: 38,
    supportsUsCode: false,
    mapsToClassicA: false,
    note: {
      en: 'Z-section reference: Ld ≈ Li + 22 mm, La ≈ Li + 38 mm. Do NOT substitute an A-type belt.',
      es: 'Referencia Z: Ld ≈ Li + 22 mm, La ≈ Li + 38 mm. NO sustituir por correa A.',
      ar: 'مرجع المقطع Z: Ld ≈ Li + 22 مم، La ≈ Li + 38 مم. لا يُستبدل بسير A.',
    },
  },
  SPZ: {
    id: 'SPZ',
    label: 'SPZ (Wedge)',
    ldOffset: 38,
    laOffset: 51,
    supportsUsCode: false,
    mapsToClassicA: false,
    note: {
      en: 'SPZ wedge reference: Li ≈ Ld − 38 mm, La ≈ Li + 51 mm. Different groove geometry — NEVER install in a classic A groove.',
      es: 'Cuña SPZ: Li ≈ Ld − 38 mm, La ≈ Li + 51 mm. Perfil de ranura distinto — NO instalar en polea A.',
      ar: 'سير SPZ الضيق: Li ≈ Ld − 38 مم، La ≈ Li + 51 مم. هندسة المجرى مختلفة — لا يُركّب في بكرة A.',
    },
  },
  SPA: {
    id: 'SPA',
    label: 'SPA (Wedge)',
    ldOffset: 45,
    laOffset: 63,
    supportsUsCode: false,
    mapsToClassicA: false,
    note: {
      en: 'SPA wedge reference: Li ≈ Ld − 45 mm, La ≈ Li + 63 mm. Different groove geometry — NEVER install in a classic A groove.',
      es: 'Cuña SPA: Li ≈ Ld − 45 mm, La ≈ Li + 63 mm. Perfil de ranura distinto — NO instalar en polea A.',
      ar: 'سير SPA الضيق: Li ≈ Ld − 45 مم، La ≈ Li + 63 مم. هندسة المجرى مختلفة — لا يُركّب في بكرة A.',
    },
  },
};

export interface VBeltToolCopy {
  kicker: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDesc: string;
  modeMark: string;
  modeMeasure: string;
  modeMissing: string;
  markLabel: string;
  markPlaceholder: string;
  markExamples: string;
  parseHint: string;
  ambiguousPrompt: string;
  ambiguous4LPick: string;
  sectionLabel: string;
  basisLabel: string;
  basisLi: string;
  basisLd: string;
  basisLa: string;
  basisUnsure: string;
  measureLengthLabel: string;
  measureLengthPlaceholder: string;
  measureUnitLabel: string;
  measureBasisLabel: string;
  measureOutside: string;
  measureInside: string;
  measureUnsure: string;
  stretchedLabel: string;
  stretchedNote: string;
  missingTitle: string;
  missingBody: string;
  missingCta: string;
  symptomLabel: string;
  symptomLinksTitle: string;
  symptomBearingsCol: string;
  symptomBearingsBlog: string;
  qtyLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  resultsTitle: string;
  resultsNote: string;
  colMetric: string;
  colMm: string;
  colInch: string;
  rowLi: string;
  rowLd: string;
  rowLa: string;
  rowUsA: string;
  rowUs4L: string;
  inputEcho: string;
  emptyResult: string;
  needBasis: string;
  refBeltTitle: string;
  refBeltLabel: string;
  refBeltNoteA: string;
  refBeltNoteAX: string;
  refBeltNote4L: string;
  refNonAMsg: string;
  refPulleysTitle: string;
  refPulleysNote: string;
  primaryCta: string;
  copyCta: string;
  copiedCta: string;
  summaryTitle: string;
  summaryNote: string;
  whyNoCenterDistTitle: string;
  whyNoCenterDistItems: string[];
  openFullTool: string;
  findPartCta: string;
  bannerBadge: string;
  bannerTitle: string;
  bannerDesc: string;
  bannerCta: string;
  specHeader: string;
  specMarking: string;
  specSection: string;
  specMeasured: string;
  specStretched: string;
  specConverted: string;
  specSymptom: string;
  specQty: string;
  specNotes: string;
  specDisclaimer: string;
  resetBtn: string;
}

export const V_BELT_TOOL_COPY: Record<Locale, VBeltToolCopy> = {
  en: {
    kicker: 'Belt Length & Marking Check',
    title: 'Evaporative Cooler V-Belt Length Check & Quote',
    lead: 'Decode your old belt marking (metric Li / Ld / La or US A / 4L codes) into approximate reference lengths, flag stretched or non-A belts, and send exact specs straight into an inquiry.',
    metaTitle: 'Evaporative Cooler V-Belt Length Check (Li / Ld / La, A / 4L) | EVAPFit',
    metaDesc: 'Convert evaporative and swamp cooler V-belt markings between Li, Ld, La (mm/inch) and US A / 4L codes as reference values, check groove compatibility and request a quote.',
    modeMark: 'Old belt marking is readable',
    modeMeasure: 'Marking worn off (measure belt)',
    modeMissing: 'Belt missing / cannot measure',
    markLabel: 'Printed marking on old belt',
    markPlaceholder: 'e.g. A700Li, A46, 4L480, B1200Li',
    markExamples: 'Try:',
    parseHint: 'Recognizes metric codes (A700Li, A730Ld, A750La, B1200Li, Z600Li, SPZ1000, SPA1250) and US codes (A46, AX46, 4L480).',
    ambiguousPrompt: 'Ambiguous length baseline — select whether the number is Li (inside), Ld (datum/pitch) or La (outside) below.',
    ambiguous4LPick: '2-digit 4L code detected (e.g. 4L42 = 42″ outside, not 4.2″). Verify your belt outside circumference.',
    sectionLabel: 'Belt section',
    basisLabel: 'Length reference',
    basisLi: 'Li — Inside length',
    basisLd: 'Ld — Datum / pitch length',
    basisLa: 'La — Outside length',
    basisUnsure: 'Not sure',
    measureLengthLabel: 'Measured loop length',
    measureLengthPlaceholder: 'e.g. 1220 or 48',
    measureUnitLabel: 'Unit',
    measureBasisLabel: 'What did you measure? (Required)',
    measureOutside: 'Outside circumference (La)',
    measureInside: 'Inside circumference (Li)',
    measureUnsure: 'Not sure',
    stretchedLabel: 'Old belt is visibly stretched, cracked or broken',
    stretchedNote: 'We keep your exact measured value without subtracting an arbitrary stretch percentage — mention stretch when confirming final belt length.',
    missingTitle: 'Belt missing? Do not guess from pulley OD alone',
    missingBody: 'Take photos of both pulleys, the groove profile with calipers, shaft center distance (with motor slot travel) and motor nameplate, then use Can’t Find Your Part.',
    missingCta: 'Go to Can’t Find Your Part',
    symptomLabel: 'Repeated belt breaks, squealing/noise or visible pulley groove wear?',
    symptomLinksTitle: 'Check pulley alignment & bearings too',
    symptomBearingsCol: 'Browse pillow block bearings (drive-transmission)',
    symptomBearingsBlog: 'UCP204-12 vs UCP204 & 6204RS/2RZ guide',
    qtyLabel: 'Quantity (pcs)',
    notesLabel: 'Pulley OD, bore, motor slot or notes',
    notesPlaceholder: 'e.g. 2A double groove, 60 mm OD / 14 mm bore, delivery country',
    resultsTitle: 'Reference length conversions',
    resultsNote: 'Approximate reference values only (Optibelt / Keiper / PIX offsets) — confirm final length against the original belt brand and motor tension travel.',
    colMetric: 'Reference',
    colMm: 'mm (approx.)',
    colInch: 'inch (approx.)',
    rowLi: 'Li (Inside)',
    rowLd: 'Ld (Datum / Pitch)',
    rowLa: 'La (Outside)',
    rowUsA: 'Nominal US A-code',
    rowUs4L: 'Nominal US 4L-code',
    inputEcho: 'Entered value (kept verbatim):',
    emptyResult: 'Enter a belt marking or measured length above to calculate reference Li / Ld / La values.',
    needBasis: 'Select whether your value is Li (inside), Ld (datum/pitch) or La (outside) before converting.',
    refBeltTitle: 'Catalog reference & related parts',
    refBeltLabel: 'A-Type Classic Wrapped V-Belt (GB/T 1171-2017)',
    refBeltNoteA: 'Classic A-section reference — length quoted on request (specify Li / Ld / La).',
    refBeltNoteAX: 'Note: AX cogged belts allow smaller pulley diameters than classic A — request AX explicitly on quote.',
    refBeltNote4L: 'Note: 4L is fractional-HP (lower power rating than classic A). Confirm duty rating before substituting.',
    refNonAMsg: 'No standalone B / Z / SPZ / SPA product page is listed yet. We never substitute an A-type belt for a different groove — submit your exact code for a sourcing quote.',
    refPulleysTitle: 'Catalog 2A double-groove pulley references (check bore, keyway & set screw)',
    refPulleysNote: 'Listed by outer diameter (OD) only — pitch diameter and keyway width confirmed on quote. Not selected by belt length.',
    primaryCta: 'Request quote for this V-belt spec',
    copyCta: 'Copy spec summary',
    copiedCta: 'Copied',
    summaryTitle: 'V-belt quote summary',
    summaryNote: 'Category: Drive & Transmission (V-Belts). Keep original belt suffix and stretched status in your quote.',
    whyNoCenterDistTitle: 'Why v1 excludes the 2-pulley center-distance formula',
    whyNoCenterDistItems: [
      'Standard pulley center-distance formulas (e.g. Optibelt) require pitch/datum diameters, not outer diameters (OD).',
      'Our 3 published pulleys list outer diameter only — plugging OD into the formula yields the wrong belt length.',
      'Cooler motors sit on adjustable tension slots, so final length must match the original belt marking or verified travel range.',
    ],
    openFullTool: 'Open belt check tool',
    findPartCta: 'Send photos via Can’t Find Your Part',
    bannerBadge: 'Belt Length Tool',
    bannerTitle: 'Checking an old belt code (A / 4L / Li / Ld / La)?',
    bannerDesc: 'Convert metric Li/Ld/La and US A / 4L markings into approximate reference values, flag stretched belts and request a quote.',
    bannerCta: 'Check belt length',
    specHeader: 'Drive & Transmission — V-Belt Request',
    specMarking: 'Original marking',
    specSection: 'Belt section',
    specMeasured: 'Measured length',
    specStretched: 'Stretched / broken flag',
    specConverted: 'Reference conversions (approx.)',
    specSymptom: 'Repeat breaks / noise / wear',
    specQty: 'Quantity',
    specNotes: 'Pulley / notes',
    specDisclaimer: 'Note: All Li/Ld/La and A/4L conversions are approximate reference values (Optibelt/Keiper/PIX). Confirm exact section, length basis and groove fit before ordering.',
    resetBtn: 'Reset',
  },
  es: {
    kicker: 'Verificador de largo y código de correa',
    title: 'Verificación de longitud de correa en V y cotización',
    lead: 'Decodifica el código de tu correa (Li / Ld / La métrico o A / 4L EE. UU.) en valores de referencia aproximados y envía la especificación a cotización.',
    metaTitle: 'Verificación de correa en V (Li / Ld / La, A / 4L) | EVAPFit',
    metaDesc: 'Convierte códigos de correas para enfriadores evaporativos entre Li, Ld, La (mm/pulg) y A / 4L como valores de referencia.',
    modeMark: 'Código legible en la correa',
    modeMeasure: 'Sin código (medir correa)',
    modeMissing: 'Correa perdida / sin medir',
    markLabel: 'Código impreso en la correa',
    markPlaceholder: 'ej. A700Li, A46, 4L480, B1200Li',
    markExamples: 'Probar:',
    parseHint: 'Reconoce códigos métricos (A700Li, A730Ld, B1200Li, Z600Li, SPZ1000, SPA1250) y EE. UU. (A46, AX46, 4L480).',
    ambiguousPrompt: 'Base de longitud ambigua: selecciona si el número es Li (interior), Ld (primitiva) o La (exterior).',
    ambiguous4LPick: 'Código 4L de 2 dígitos detectado (ej. 4L42 = 42″ exterior, no 4.2″). Verifica la medida.',
    sectionLabel: 'Perfil / sección',
    basisLabel: 'Referencia de longitud',
    basisLi: 'Li — Longitud interior',
    basisLd: 'Ld — Longitud primitiva (datum)',
    basisLa: 'La — Longitud exterior',
    basisUnsure: 'No sé',
    measureLengthLabel: 'Longitud medida',
    measureLengthPlaceholder: 'ej. 1220 o 48',
    measureUnitLabel: 'Unidad',
    measureBasisLabel: '¿Qué mediste? (Obligatorio)',
    measureOutside: 'Circunferencia exterior (La)',
    measureInside: 'Circunferencia interior (Li)',
    measureUnsure: 'No sé',
    stretchedLabel: 'La correa vieja está estirada, agrietada o rota',
    stretchedNote: 'Conservamos el valor medido sin restar porcentajes arbitrarios; indica el estiramiento al confirmar.',
    missingTitle: '¿Falta la correa? No adivines solo por DE de polea',
    missingBody: 'Envía fotos de ambas poleas, ranura con calibrador y distancia entre centros vía Buscar pieza.',
    missingCta: 'Ir a Buscar pieza',
    symptomLabel: '¿Roturas repetidas, ruido o desgaste de ranura?',
    symptomLinksTitle: 'Revisa también alineación y rodamientos',
    symptomBearingsCol: 'Ver unidades chumacera (drive-transmission)',
    symptomBearingsBlog: 'Guía UCP204-12 vs UCP204 y 6204RS/2RZ',
    qtyLabel: 'Cantidad (pzas)',
    notesLabel: 'DE de polea, eje o notas',
    notesPlaceholder: 'ej. doble ranura 2A, DE 60 / eje 14 mm, país destino',
    resultsTitle: 'Conversiones de referencia',
    resultsNote: 'Valores aproximados (Optibelt / Keiper / PIX); confirma el largo final con el fabricante y el rango de tensión.',
    colMetric: 'Referencia',
    colMm: 'mm (aprox.)',
    colInch: 'pulg (aprox.)',
    rowLi: 'Li (Interior)',
    rowLd: 'Ld (Primitiva)',
    rowLa: 'La (Exterior)',
    rowUsA: 'Código A (EE. UU.)',
    rowUs4L: 'Código 4L (EE. UU.)',
    inputEcho: 'Valor ingresado (tal cual):',
    emptyResult: 'Ingresa un código o longitud medida para ver los valores de referencia Li / Ld / La.',
    needBasis: 'Selecciona si tu valor es Li (interior), Ld (primitiva) o La (exterior).',
    refBeltTitle: 'Referencia de catálogo y piezas relacionadas',
    refBeltLabel: 'Correa en V clásica tipo A (GB/T 1171-2017)',
    refBeltNoteA: 'Referencia clásica A — largo bajo cotización (indica Li / Ld / La).',
    refBeltNoteAX: 'Nota: AX dentada admite polea más pequeña que A — solicita AX al cotizar.',
    refBeltNote4L: 'Nota: 4L es fraccionaria (menor capacidad que A clásica). Confirma antes de sustituir.',
    refNonAMsg: 'Aún no publicamos correas B / Z / SPZ / SPA. Nunca sustituimos por correa A; envía tu código para cotizar.',
    refPulleysTitle: 'Poleas 2A de referencia (verificar eje, chavetero y prisionero)',
    refPulleysNote: 'Publicadas solo por diámetro exterior (DE), no se eligen según largo de correa.',
    primaryCta: 'Cotizar esta correa en V',
    copyCta: 'Copiar resumen',
    copiedCta: 'Copiado',
    summaryTitle: 'Resumen de correa',
    summaryNote: 'Categoría: Transmisión por correa (V-Belts).',
    whyNoCenterDistTitle: 'Por qué esta versión omite la fórmula por distancia entre centros',
    whyNoCenterDistItems: [
      'La fórmula estándar exige diámetros primitivos, no diámetros exteriores.',
      'Nuestras 3 poleas solo publican DE; sustituir DE daría un largo incorrecto.',
      'La corredera del motor permite ajuste: confirma siempre contra el código original.',
    ],
    openFullTool: 'Abrir verificador de correa',
    findPartCta: 'Enviar fotos en Buscar pieza',
    bannerBadge: 'Herramienta de correa',
    bannerTitle: '¿Verificas una correa vieja (A / 4L / Li / Ld / La)?',
    bannerDesc: 'Convierte códigos métricos y EE. UU. a valores aproximados de referencia y cotiza sin errores.',
    bannerCta: 'Verificar correa',
    specHeader: 'Transmisión por correa — Solicitud de correa en V',
    specMarking: 'Código original',
    specSection: 'Sección',
    specMeasured: 'Longitud medida',
    specStretched: 'Estirada / rota',
    specConverted: 'Conversiones de referencia (aprox.)',
    specSymptom: 'Roturas / ruido / desgaste',
    specQty: 'Cantidad',
    specNotes: 'Polea / notas',
    specDisclaimer: 'Nota: Conversiones aproximadas (Optibelt/Keiper/PIX). Confirma perfil y base de largo antes de pedir.',
    resetBtn: 'Limpiar',
  },
  ar: {
    kicker: 'أداة فحص طول ورمز السير',
    title: 'التحقق من طول سير المبرد (V-Belt) وعرض السعر',
    lead: 'حوّل رمز السير القديم (Li / Ld / La المتري أو A / 4L الأمريكي) إلى قيم مرجعية تقريبية مع تنبيه التمدد وتوافق المجرى، ثم أرسل الطلب مباشرة.',
    metaTitle: 'فحص طول سير المبرد (Li / Ld / La و A / 4L) | EVAPFit',
    metaDesc: 'تحويل مرجعي لأطوال السيور بين Li وLd وLa والرموز الأمريكية A / 4L مع تحذير المقاطع غير المتوافقة وطلب السعر.',
    modeMark: 'الرمز مطبوع ومقروء',
    modeMeasure: 'الرمز ممسوح (قياس السير)',
    modeMissing: 'السير مفقود / لا يمكن قياسه',
    markLabel: 'الرمز المطبوع على السير القديم',
    markPlaceholder: 'مثال: A700Li، A46، 4L480، B1200Li',
    markExamples: 'أمثلة:',
    parseHint: 'يتعرف على الرموز المترية (A700Li، A730Ld، B1200Li، Z600Li، SPZ1000، SPA1250) والأمريكية (A46، AX46، 4L480).',
    ambiguousPrompt: 'مرجع الطول غير محدد — اختر هل الرقم يمثل Li (داخلي) أم Ld (مرجعي) أم La (خارجي).',
    ambiguous4LPick: 'تم رصد رمز 4L من رقمين (مثل 4L42 = 42 بوصة خارجي وليس 4.2 بوصة). تأكد من القياس.',
    sectionLabel: 'مقطع السير',
    basisLabel: 'مرجع الطول',
    basisLi: 'Li — الطول الداخلي',
    basisLd: 'Ld — الطول المرجعي / الخطوة',
    basisLa: 'La — الطول الخارجي',
    basisUnsure: 'غير متأكد',
    measureLengthLabel: 'طول الحلقة المقاس',
    measureLengthPlaceholder: 'مثال: 1220 أو 48',
    measureUnitLabel: 'الوحدة',
    measureBasisLabel: 'ما الذي قسته؟ (مطلوب)',
    measureOutside: 'المحيط الخارجي (La)',
    measureInside: 'المحيط الداخلي (Li)',
    measureUnsure: 'غير متأكد',
    stretchedLabel: 'السير القديم متمدد أو متشقق أو مقطوع',
    stretchedNote: 'نحتفظ بالقيمة المقاسة كما هي دون خصم نسبة عشوائية؛ اذكر التمدد عند تأكيد الطول النهائي.',
    missingTitle: 'السير مفقود؟ لا تخمّن من قطر البكرة الخارجي وحده',
    missingBody: 'صوّر البكرتين وعرض المجرى والمسافة بين المركزين وأرسلها عبر طلب قطعة.',
    missingCta: 'الانتقال إلى طلب قطعة',
    symptomLabel: 'تقطع متكرر للسير أو ضجيج أو تآكل المجرى؟',
    symptomLinksTitle: 'افحص أيضًا المحاذاة والمحامل',
    symptomBearingsCol: 'تصفح وحدات المحامل ذات القاعدة',
    symptomBearingsBlog: 'دليل UCP204-12 مقابل UCP204 و6204RS/2RZ',
    qtyLabel: 'الكمية',
    notesLabel: 'قطر البكرة والمحور والملاحظات',
    notesPlaceholder: 'مثال: مجريان 2A، خارجي 60 مم / محور 14 مم، بلد التسليم',
    resultsTitle: 'قيم التحويل المرجعية',
    resultsNote: 'قيم تقريبية فقط (وفق مراجع Optibelt / Keiper / PIX) — أكد الطول النهائي وفق السير الأصلي ومجال الشد.',
    colMetric: 'المرجع',
    colMm: 'مم (تقريبي)',
    colInch: 'بوصة (تقريبي)',
    rowLi: 'Li (داخلي)',
    rowLd: 'Ld (مرجعي)',
    rowLa: 'La (خارجي)',
    rowUsA: 'الرمز الأمريكي A',
    rowUs4L: 'الرمز الأمريكي 4L',
    inputEcho: 'القيمة المدخلة (كما هي):',
    emptyResult: 'أدخل رمز السير أو الطول المقاس أعلاه لعرض القيم المرجعية Li / Ld / La.',
    needBasis: 'حدد هل القيمة Li (داخلي) أم Ld (مرجعي) أم La (خارجي) قبل التحويل.',
    refBeltTitle: 'مرجع الكتالوج والقطع المرتبطة',
    refBeltLabel: 'سير V كلاسيكي مقطع A (GB/T 1171-2017)',
    refBeltNoteA: 'مرجع مقطع A الكلاسيكي — يُسعّر الطول حسب الطلب (اذكر Li / Ld / La).',
    refBeltNoteAX: 'ملاحظة: سير AX المسنن يقبل بكرات أصغر من A — اطلب AX صراحة.',
    refBeltNote4L: 'ملاحظة: 4L بقدرة أقل من سير A الكلاسيكي؛ تحقق من الحمل قبل الاستبدال.',
    refNonAMsg: 'لا تتوفر صفحة مستقلة لسيور B / Z / SPZ / SPA حاليًا. لا نستبدلها بسير A — أرسل الرمز لطلب سعر.',
    refPulleysTitle: 'مراجع بكرات 2A مزدوجة المجرى (تحقق من المحور والخابور)',
    refPulleysNote: 'القطر المنشور خارجي (OD) فقط — لا يتم اختيارها حسب طول السير.',
    primaryCta: 'اطلب عرض سعر لهذا السير',
    copyCta: 'نسخ الملخص',
    copiedCta: 'تم النسخ',
    summaryTitle: 'ملخص طلب السير',
    summaryNote: 'الفئة: نقل الحركة (السيور).',
    whyNoCenterDistTitle: 'لماذا لا تتضمن النسخة الأولى معادلة المسافة بين المركزين؟',
    whyNoCenterDistItems: [
      'معادلات المسافة بين المركزين تتطلب القطر المرجعي وليس القطر الخارجي.',
      'البكرات الثلاث المنشورة تذكر القطر الخارجي فقط، ما قد يعطي طولًا خاطئًا.',
      'قاعدة المحرك قابلة للانزلاق والشد، لذا يجب التأكيد وفق الرمز الأصلي.',
    ],
    openFullTool: 'فتح أداة السير',
    findPartCta: 'إرسال الصور عبر طلب قطعة',
    bannerBadge: 'أداة طول السير',
    bannerTitle: 'تفحص رمز سير قديم (A / 4L / Li / Ld / La)؟',
    bannerDesc: 'حوّل الرموز المترية والأمريكية إلى قيم مرجعية تقريبية مع تحذير التمدد والمجرى.',
    bannerCta: 'فحص طول السير',
    specHeader: 'نقل الحركة — طلب سير V-Belt',
    specMarking: 'الرمز الأصلي',
    specSection: 'المقطع',
    specMeasured: 'الطول المقاس',
    specStretched: 'متمدد / مقطوع',
    specConverted: 'التحويلات المرجعية (تقريبية)',
    specSymptom: 'تقطع / ضجيج / تآكل',
    specQty: 'الكمية',
    specNotes: 'البكرة / ملاحظات',
    specDisclaimer: 'ملاحظة: جميع التحويلات تقريبية (Optibelt/Keiper/PIX). أكد المقطع والطول قبل الطلب.',
    resetBtn: 'مسح',
  },
};
