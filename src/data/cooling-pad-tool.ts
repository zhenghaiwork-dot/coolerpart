import type { Locale } from '~/i18n/utils';

export const COOLING_PAD_TOOL_PATH = '/tools/cooling-pad-size-quote';

export const PAD_TOOL_PRODUCT_SLUGS = new Set([
  'cooling-pad-7090-150mm',
  'cooling-pad-7090-670x770x100',
  'cooling-pad-7090-aluminum-frame',
  'cooling-pad-standard',
  'cooling-pad-replacement-set',
  'cooling-pad-frame',
]);

export interface PadReferenceItem {
  id: string;
  href: string;
  label: Record<Locale, string>;
  note: Record<Locale, string>;
  badge: Record<Locale, string>;
  /** Declarative match condition evaluated by the client script */
  match: {
    depthMinMm?: number;
    depthMaxMm?: number;
    frames?: string[];
    excludeFrames?: string[];
    separateFrame?: 'yes';
  };
}

/**
 * Declarative reference style rules. Adding future SKUs (e.g. 5090 or galvanized-frame
 * products) only requires adding an entry here — no changes to the tool UI code.
 */
export const PAD_REFERENCE_RULES: PadReferenceItem[] = [
  {
    id: 'pad-7090-150mm',
    href: '/products/cooling-pad-7090-150mm',
    label: {
      en: '7090 Honeycomb Cooling Pad, 150 mm',
      es: 'Panel evaporativo 7090 de 150 mm',
      ar: 'وسادة تبريد خلوية 7090 بسماكة 150 مم',
    },
    note: {
      en: 'Frameless 7090 media reference (150 mm depth). Send exact H × W and panel count.',
      es: 'Referencia de panel 7090 sin marco (150 mm). Envíe alto × ancho y cantidad exactos.',
      ar: 'مرجع لوسادة 7090 بدون إطار (سماكة 150 مم). أرسل الارتفاع × العرض والعدد الدقيق.',
    },
    badge: { en: '7090 · 150 mm', es: '7090 · 150 mm', ar: '7090 · 150 مم' },
    match: { depthMinMm: 135, depthMaxMm: 165, excludeFrames: ['aluminum', 'galvanized', 'stainless'] },
  },
  {
    id: 'pad-7090-100mm',
    href: '/products/cooling-pad-7090-670x770x100',
    label: {
      en: '7090 Honeycomb Cooling Pad, 670 × 770 × 100 mm',
      es: 'Panel evaporativo 7090 de 670 × 770 × 100 mm',
      ar: 'وسادة تبريد خلوية 7090 مقاس 670 × 770 × 100 مم',
    },
    note: {
      en: '100 mm frameless 7090 media reference. Confirm orientation before ordering.',
      es: 'Referencia de panel 7090 de 100 mm sin marco. Confirme orientación antes de pedir.',
      ar: 'مرجع لوسادة 7090 بسماكة 100 مم بدون إطار. تأكد من الاتجاه قبل الطلب.',
    },
    badge: { en: '7090 · 100 mm', es: '7090 · 100 mm', ar: '7090 · 100 مم' },
    match: { depthMinMm: 85, depthMaxMm: 115 },
  },
  {
    id: 'pad-7090-alu-frame',
    href: '/products/cooling-pad-7090-aluminum-frame',
    label: {
      en: '7090 Cooling Pad with Aluminum Frame, 150 mm',
      es: 'Panel 7090 de 150 mm con marco de aluminio',
      ar: 'وسادة 7090 بإطار ألومنيوم وسماكة 150 مم',
    },
    note: {
      en: 'Aluminum alloy frame reference. Include both overall frame size and opening size.',
      es: 'Referencia con marco de aluminio. Indique medida exterior del marco y abertura.',
      ar: 'مرجع بإطار ألومنيوم. اذكر المقاس الخارجي للإطار ومقاس الفتحة معًا.',
    },
    badge: { en: 'Aluminum frame', es: 'Marco aluminio', ar: 'إطار ألومنيوم' },
    match: { frames: ['aluminum'] },
  },
  {
    id: 'pad-standard-50mm',
    href: '/products/cooling-pad-standard',
    label: {
      en: 'Standard Cooling Pad, 600 × 300 × 50 mm',
      es: 'Panel de enfriamiento estándar 600 × 300 × 50 mm',
      ar: 'وسادة تبريد قياسية 600 × 300 × 50 مم',
    },
    note: {
      en: '50 mm cabinet/portable pad reference. Not a fit guarantee for a specific cooler.',
      es: 'Referencia de 50 mm para equipo portátil/gabinete. No garantiza ajuste sin medir.',
      ar: 'مرجع بسماكة 50 مم للمبردات المنزلية أو المحمولة. لا يضمن التطابق دون قياس.',
    },
    badge: { en: '50 mm media', es: '50 mm', ar: '50 مم' },
    match: { depthMinMm: 35, depthMaxMm: 65 },
  },
  {
    id: 'pad-replacement-set',
    href: '/products/cooling-pad-replacement-set',
    label: {
      en: 'Cooling Pad Replacement Set, 600 × 300 × 50 mm',
      es: 'Juego de repuesto de paneles 600 × 300 × 50 mm',
      ar: 'طقم استبدال وسادات التبريد 600 × 300 × 50 مم',
    },
    note: {
      en: 'Multi-piece replacement set reference for 50 mm cabinet coolers.',
      es: 'Referencia de juego de repuesto para paneles de 50 mm.',
      ar: 'مرجع لطقم استبدال متعدد القطع بسماكة 50 مم.',
    },
    badge: { en: '50 mm set', es: 'Juego 50 mm', ar: 'طقم 50 مم' },
    match: { depthMinMm: 35, depthMaxMm: 65 },
  },
  {
    id: 'pad-frame-holder',
    href: '/products/cooling-pad-frame',
    label: {
      en: 'Cooling Pad Frame / Holder (600 × 300 mm ref.)',
      es: 'Marco / soporte para panel (ref. 600 × 300 mm)',
      ar: 'إطار / حامل وسادة تبريد (مرجع 600 × 300 مم)',
    },
    note: {
      en: 'Separate holder reference — listed for 600 × 300 mm pads. Specify custom frame sizes in notes.',
      es: 'Referencia de soporte para paneles de 600 × 300 mm. Indique medidas especiales en notas.',
      ar: 'مرجع لحامل مستقل لمقاس 600 × 300 مم. اذكر المقاسات الخاصة في الملاحظات.',
    },
    badge: { en: 'Separate frame', es: 'Marco aparte', ar: 'إطار منفصل' },
    match: { separateFrame: 'yes' },
  },
];

export interface PadToolCopy {
  kicker: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDesc: string;
  basisLegend: string;
  basisOldPad: string;
  basisOpening: string;
  basisDrawing: string;
  basisOpeningHint: string;
  basisRequired: string;
  rowsTitle: string;
  rowsHint: string;
  colPosition: string;
  colHeight: string;
  colWidth: string;
  colDepth: string;
  colUnit: string;
  colQty: string;
  colArea: string;
  colVolume: string;
  colFrameOuter: string;
  colFrameOpening: string;
  positionPlaceholder: string;
  frameOuterPlaceholder: string;
  frameOpeningPlaceholder: string;
  addRow: string;
  removeRow: string;
  unitHint: string;
  constructionTitle: string;
  gradeLabel: string;
  grade7090: string;
  grade5090: string;
  gradeMatch: string;
  gradeUnsure: string;
  frameLabel: string;
  frameNone: string;
  frameAluminum: string;
  frameGalvanized: string;
  frameStainless: string;
  frameOther: string;
  frameUnsure: string;
  coatingLabel: string;
  coatingNo: string;
  coatingBlack: string;
  coatingMatch: string;
  coatingUnsure: string;
  separateFrameLabel: string;
  separateFrameNo: string;
  separateFrameYes: string;
  separateFrameUnsure: string;
  notesLabel: string;
  notesPlaceholder: string;
  photosNote: string;
  warningsTitle: string;
  warnOrientation: string;
  warnMultiSide: string;
  warnThickness: string;
  warnOpeningActive: string;
  summaryTitle: string;
  totalPcs: string;
  totalArea: string;
  totalVolume: string;
  summaryNote: string;
  summaryEmpty: string;
  primaryCta: string;
  copyCta: string;
  copiedCta: string;
  validationBasis: string;
  validationRow: string;
  refsTitle: string;
  refsDisclaimer: string;
  refsEmpty: string;
  note5090: string;
  noteFrameConfirm: string;
  frameCollectionLink: string;
  measureHelp: string;
  measureGuideLink: string;
  findPartLink: string;
  openFullTool: string;
  specHeader: string;
  specBasis: string;
  specGrade: string;
  specFrame: string;
  specCoating: string;
  specSeparateFrame: string;
  specNotes: string;
  specRows: string;
  specTotal: string;
  specUnitNote: string;
  noCalcTitle: string;
  noCalcItems: string[];
  bannerBadge: string;
  bannerTitle: string;
  bannerDesc: string;
  bannerCta: string;
}

export const PAD_TOOL_COPY: Record<Locale, PadToolCopy> = {
  en: {
    kicker: 'Sizing & Custom Quote Tool',
    title: 'Cooling Pad Size Check & Custom Cut Quote',
    lead: 'Check panel measurements before you order, add multiple sizes for different sides of a cooler, and send total pieces, area (m² / ft²) and volume (m³) straight into an inquiry.',
    metaTitle: 'Evaporative Cooler Pad Size Check & Custom Cut Quote | EVAPFit',
    metaDesc: 'Verify cooling pad height × width × thickness, avoid frame-opening and flute-orientation mistakes, calculate m² / ft² / m³ across multiple panels, and request a custom cut quote.',
    basisLegend: '1. What did you measure? (Required)',
    basisOldPad: 'Old pad itself (outside of the media)',
    basisOpening: 'Inside frame opening (old pad missing or damaged)',
    basisDrawing: 'Drawing or specified finished size',
    basisOpeningHint: 'We record these numbers strictly as the frame opening. We do not automatically add or subtract a cutting allowance — please confirm finished pad size with your installer or quote reviewer.',
    basisRequired: 'Select what you measured before submitting your quote request.',
    rowsTitle: '2. Panel dimensions (add one row per size or side)',
    rowsHint: 'Enter Height (H) × Width (W) × Depth/Thickness (D) as installed. Inches accept decimals or fractions like 24 1/2 or 29-3/8.',
    colPosition: 'Side / Label',
    colHeight: 'Height (H)',
    colWidth: 'Width (W)',
    colDepth: 'Depth (D)',
    colUnit: 'Unit',
    colQty: 'Qty (pcs)',
    colArea: 'Area',
    colVolume: 'Volume',
    colFrameOuter: 'Frame outer size (optional)',
    colFrameOpening: 'Opening size (optional)',
    positionPlaceholder: 'e.g. Rear, Left',
    frameOuterPlaceholder: 'H × W × D',
    frameOpeningPlaceholder: 'H × W',
    addRow: 'Add another size / side',
    removeRow: 'Remove row',
    unitHint: 'Exact conversion: 1 inch = 25.4 mm · 1 m² = 10.764 ft².',
    constructionTitle: '3. Media & frame details',
    gradeLabel: 'Media grade',
    grade7090: '7090',
    grade5090: '5090 (custom quote)',
    gradeMatch: 'Match old pad',
    gradeUnsure: 'Not sure',
    frameLabel: 'Frame option',
    frameNone: 'Frameless media',
    frameAluminum: 'Aluminum alloy frame',
    frameGalvanized: 'Galvanized frame (confirm)',
    frameStainless: 'Stainless steel frame (confirm)',
    frameOther: 'Other',
    frameUnsure: 'Not sure',
    coatingLabel: 'Black edge coating',
    coatingNo: 'No',
    coatingBlack: 'Yes (confirm availability)',
    coatingMatch: 'Match old pad',
    coatingUnsure: 'Not sure',
    separateFrameLabel: 'Separate pad frame / holder needed?',
    separateFrameNo: 'No',
    separateFrameYes: 'Yes (specify dimensions)',
    separateFrameUnsure: 'Not sure',
    notesLabel: 'Cutouts, notches or special notes',
    notesPlaceholder: 'e.g. corner notch, angled edge, cabinet model, airflow mark, target delivery country',
    photosNote: 'Have a photo with a tape measure or old label? Send it after submitting via email (rfq@aircoolerparts.com) or WhatsApp.',
    warningsTitle: 'Quick checks to avoid wrong-fit orders',
    warnOrientation: 'Height (H) and Width (W) are not interchangeable — flute orientation affects water runoff and airflow.',
    warnMultiSide: 'One cooler can use different pad sizes on left, right and rear panels. Measure and enter each side separately.',
    warnThickness: 'Changing thickness (D) affects airflow resistance and channel clearance. Confirm before switching depth.',
    warnOpeningActive: 'Frame opening selected: your dimensions will be flagged as opening size, not finished pad size.',
    summaryTitle: 'Specification summary',
    totalPcs: 'Total panels',
    totalArea: 'Total face area',
    totalVolume: 'Total volume',
    summaryNote: 'Geometry only — no unit price, cutting allowance, temperature drop or freight estimate is calculated here. Pricing unit (per piece, m² or m³) is confirmed on quote.',
    summaryEmpty: 'Enter at least one valid row (H, W, D and qty) to calculate area and volume.',
    primaryCta: 'Request quote for these specs',
    copyCta: 'Copy spec summary',
    copiedCta: 'Copied',
    validationBasis: 'Please select what you measured (Step 1) before requesting a quote.',
    validationRow: 'Please enter valid positive H, W, D dimensions and quantity for at least one row.',
    refsTitle: 'Catalog reference styles',
    refsDisclaimer: 'For media grade and frame reference only — not a guaranteed fit for your cooler. Any custom size goes through the quote button above.',
    refsEmpty: 'No catalog reference matches this combination yet. Submit your specs above for a custom cut quote.',
    note5090: 'No standalone 5090 product page is listed yet — custom 5090 cutting can be requested directly in your quote.',
    noteFrameConfirm: 'Galvanized and stainless steel frames are quoted on request after confirming availability, thickness and MOQ.',
    frameCollectionLink: 'Browse pad frames & holders',
    measureHelp: 'Not sure how to measure?',
    measureGuideLink: 'Read the pad measurement guide',
    findPartLink: 'Use Can’t Find Your Part',
    openFullTool: 'Open full sizing & quote tool',
    specHeader: 'Cooling Pad Custom Size Request',
    specBasis: 'Measurement basis',
    specGrade: 'Media grade',
    specFrame: 'Frame',
    specCoating: 'Black edge coating',
    specSeparateFrame: 'Separate holder needed',
    specNotes: 'Notes / cutouts',
    specRows: 'Panel rows (H × W × D)',
    specTotal: 'Totals',
    specUnitNote: 'Note: Quote basis (per piece / m² / m³), MOQ and lead time to be confirmed. Geometry only — no cutting allowance applied.',
    noCalcTitle: 'What this tool intentionally does not estimate',
    noCalcItems: [
      'No instant price — cooling pad quotes depend on media grade, frame, cut tolerances, MOQ and destination.',
      'No auto cutting allowance — never silently adds or subtracts millimeters from your frame opening.',
      'No temperature-drop promise — evaporative cooling output depends on ambient wet-bulb humidity and airflow.',
      'No carton or freight estimate — packing specs vary by cut size and pallet/frame configuration.',
    ],
    bannerBadge: 'Custom Cut Quote Tool',
    bannerTitle: 'Need a different pad size or multiple panels?',
    bannerDesc: 'Check measurement basis, enter H × W × D in mm, cm or inches (with fractions), calculate m² / ft² / m³ and send straight to a quote.',
    bannerCta: 'Size & quote tool',
  },
  es: {
    kicker: 'Herramienta de medidas y cotización',
    title: 'Verificación de medidas y corte a medida para paneles',
    lead: 'Verifica las medidas antes de pedir, agrega varios tamaños para cada lado del enfriador y envía piezas totales, área (m² / ft²) y volumen (m³) directo a la cotización.',
    metaTitle: 'Medidas y cotización a medida para paneles evaporativos | EVAPFit',
    metaDesc: 'Verifica alto × ancho × grosor de paneles evaporativos, evita errores de abertura de marco y orientación, calcula m² / ft² / m³ y solicita cotización.',
    basisLegend: '1. ¿Qué mediste? (Obligatorio)',
    basisOldPad: 'El panel viejo directamente (exterior del medio)',
    basisOpening: 'Abertura interior del marco (falta panel o está dañado)',
    basisDrawing: 'Plano o medida final especificada',
    basisOpeningHint: 'Registramos estas medidas tal cual como abertura del marco. No sumamos ni restamos holgura de corte automáticamente.',
    basisRequired: 'Selecciona qué mediste antes de enviar la solicitud.',
    rowsTitle: '2. Medidas de paneles (una fila por tamaño o lado)',
    rowsHint: 'Ingresa Alto (H) × Ancho (W) × Grosor (D) instalado. En pulgadas se aceptan decimales o fracciones como 24 1/2 o 29-3/8.',
    colPosition: 'Lado / Etiqueta',
    colHeight: 'Alto (H)',
    colWidth: 'Ancho (W)',
    colDepth: 'Grosor (D)',
    colUnit: 'Unidad',
    colQty: 'Cant. (pzas)',
    colArea: 'Área',
    colVolume: 'Volumen',
    colFrameOuter: 'Exterior del marco (opc.)',
    colFrameOpening: 'Abertura (opc.)',
    positionPlaceholder: 'ej. Trasero, Izq.',
    frameOuterPlaceholder: 'H × W × D',
    frameOpeningPlaceholder: 'H × W',
    addRow: 'Agregar otro tamaño / lado',
    removeRow: 'Quitar fila',
    unitHint: 'Conversión exacta: 1 pulgada = 25.4 mm · 1 m² = 10.764 ft².',
    constructionTitle: '3. Detalles del medio y marco',
    gradeLabel: 'Grado del panel',
    grade7090: '7090',
    grade5090: '5090 (cotización especial)',
    gradeMatch: 'Igual al panel actual',
    gradeUnsure: 'No estoy seguro',
    frameLabel: 'Opción de marco',
    frameNone: 'Sin marco',
    frameAluminum: 'Marco de aluminio',
    frameGalvanized: 'Marco galvanizado (confirmar)',
    frameStainless: 'Marco acero inox. (confirmar)',
    frameOther: 'Otro',
    frameUnsure: 'No estoy seguro',
    coatingLabel: 'Recubrimiento negro en borde',
    coatingNo: 'No',
    coatingBlack: 'Sí (confirmar disponibilidad)',
    coatingMatch: 'Igual al panel actual',
    coatingUnsure: 'No estoy seguro',
    separateFrameLabel: '¿Necesitas marco / soporte aparte?',
    separateFrameNo: 'No',
    separateFrameYes: 'Sí (indicar medidas)',
    separateFrameUnsure: 'No estoy seguro',
    notesLabel: 'Cortes, muescas o notas',
    notesPlaceholder: 'ej. muesca en esquina, borde biselado, modelo de equipo, país destino',
    photosNote: '¿Tienes foto con cinta métrica o etiqueta? Puedes enviarla después por correo (rfq@aircoolerparts.com) o WhatsApp.',
    warningsTitle: 'Verificaciones rápidas para evitar errores',
    warnOrientation: 'Alto (H) y Ancho (W) no son intercambiables: la dirección del acanalado afecta el drenaje y flujo de aire.',
    warnMultiSide: 'Un mismo enfriador puede llevar paneles distintos a los lados y atrás. Mide cada lado por separado.',
    warnThickness: 'Cambiar el grosor (D) altera la caída de presión y el ajuste en la guía. Confirma antes de cambiar.',
    warnOpeningActive: 'Abertura de marco seleccionada: tus medidas se marcarán como abertura, no medida final del panel.',
    summaryTitle: 'Resumen de especificación',
    totalPcs: 'Total piezas',
    totalArea: 'Área frontal total',
    totalVolume: 'Volumen total',
    summaryNote: 'Solo cálculo geométrico: no estima precios, holgura de corte, descenso térmico ni flete. La unidad de cobro (pieza, m² o m³) se confirma en cotización.',
    summaryEmpty: 'Ingresa al menos una fila válida (H, W, D y cantidad) para calcular área y volumen.',
    primaryCta: 'Cotizar con estas medidas',
    copyCta: 'Copiar resumen',
    copiedCta: 'Copiado',
    validationBasis: 'Selecciona qué mediste (Paso 1) antes de cotizar.',
    validationRow: 'Ingresa valores positivos de H, W, D y cantidad en al menos una fila.',
    refsTitle: 'Estilos de referencia del catálogo',
    refsDisclaimer: 'Solo referencia de material y marco, no garantiza ajuste exacto. Cualquier medida personalizada se cotiza arriba.',
    refsEmpty: 'Aún no hay una referencia exacta para esta combinación. Envía tus medidas arriba para cotizar.',
    note5090: 'Aún no listamos una página propia de 5090; puedes solicitarlo directamente en esta cotización.',
    noteFrameConfirm: 'Los marcos galvanizados y de acero inoxidable se cotizan bajo confirmación de disponibilidad y MOQ.',
    frameCollectionLink: 'Ver marcos y soportes',
    measureHelp: '¿No sabes cómo medir?',
    measureGuideLink: 'Leer guía de medición',
    findPartLink: 'Usar Buscar pieza',
    openFullTool: 'Abrir herramienta completa',
    specHeader: 'Solicitud de panel evaporativo a medida',
    specBasis: 'Base de medición',
    specGrade: 'Grado',
    specFrame: 'Marco',
    specCoating: 'Recubrimiento negro',
    specSeparateFrame: 'Soporte aparte',
    specNotes: 'Notas / cortes',
    specRows: 'Filas (H × W × D)',
    specTotal: 'Totales',
    specUnitNote: 'Nota: Unidad de precio (pieza / m² / m³), MOQ y plazo por confirmar. Solo geometría, sin holgura aplicada.',
    noCalcTitle: 'Lo que esta herramienta no estima intencionalmente',
    noCalcItems: [
      'Sin precio automático: depende de grado, marco, tolerancia de corte, MOQ y destino.',
      'Sin holgura de corte automática: no altera tus medidas de abertura de marco.',
      'Sin promesa de enfriamiento: el rendimiento depende de la humedad exterior y el caudal de aire.',
      'Sin estimado de empaque ni flete: varía según tamaño de corte y tipo de marco.',
    ],
    bannerBadge: 'Corte a medida',
    bannerTitle: '¿Necesitas otra medida o varios paneles?',
    bannerDesc: 'Verifica cómo medir, ingresa H × W × D en mm, cm o pulgadas (con fracciones), calcula m² / ft² / m³ y envía tu cotización.',
    bannerCta: 'Abrir herramienta',
  },
  ar: {
    kicker: 'أداة المقاسات وعروض القص الخاص',
    title: 'التحقق من مقاسات وسادات التبريد وطلب القص الخاص',
    lead: 'تحقق من قياسات الوسادات قبل الطلب، وأضف عدة مقاسات لجوانب المبرد المختلفة، ثم أرسل إجمالي القطع والمساحة (م² / قدم²) والحجم (م³) مباشرة إلى نموذج الاستفسار.',
    metaTitle: 'التحقق من مقاسات وسادات التبريد وطلب القص الخاص | EVAPFit',
    metaDesc: 'تحقق من الارتفاع × العرض × السماكة، وتجنب أخطاء فتحة الإطار واتجاه التموج، واحسب م² / قدم² / م³ واطلب عرض سعر للقص الخاص.',
    basisLegend: '1. ما الذي قسته؟ (مطلوب)',
    basisOldPad: 'الوسادة القديمة نفسها (المقاس الخارجي)',
    basisOpening: 'فتحة الإطار الداخلية (الوسادة مفقودة أو تالفة)',
    basisDrawing: 'مخطط أو مقاس نهائي محدد',
    basisOpeningHint: 'نُسجّل هذه الأرقام كما هي كفتحة إطار. لا نضيف أو نطرح خلوص قص تلقائيًا.',
    basisRequired: 'اختر ما قمت بقياسه قبل إرسال طلب عرض السعر.',
    rowsTitle: '2. مقاسات الوسادات (صف لكل مقاس أو جانب)',
    rowsHint: 'أدخل الارتفاع (H) × العرض (W) × السماكة (D) كما تُركّب. تقبل البوصة الأرقام العشرية والكسور مثل 24 1/2 أو 29-3/8.',
    colPosition: 'الجانب / التسمية',
    colHeight: 'الارتفاع (H)',
    colWidth: 'العرض (W)',
    colDepth: 'السماكة (D)',
    colUnit: 'الوحدة',
    colQty: 'الكمية',
    colArea: 'المساحة',
    colVolume: 'الحجم',
    colFrameOuter: 'المقاس الخارجي للإطار (اختياري)',
    colFrameOpening: 'مقاس الفتحة (اختياري)',
    positionPlaceholder: 'مثال: خلفي، يمين',
    frameOuterPlaceholder: 'H × W × D',
    frameOpeningPlaceholder: 'H × W',
    addRow: 'إضافة مقاس أو جانب آخر',
    removeRow: 'حذف الصف',
    unitHint: 'تحويل دقيق: 1 بوصة = 25.4 مم · 1 م² = 10.764 قدم².',
    constructionTitle: '3. تفاصيل الوسادة والإطار',
    gradeLabel: 'درجة الورق الخلوي',
    grade7090: '7090',
    grade5090: '5090 (عرض سعر خاص)',
    gradeMatch: 'مطابق للوسادة القديمة',
    gradeUnsure: 'غير متأكد',
    frameLabel: 'خيار الإطار',
    frameNone: 'بدون إطار',
    frameAluminum: 'إطار ألومنيوم',
    frameGalvanized: 'إطار مجلفن (يؤكد)',
    frameStainless: 'إطار ستانلس ستيل (يؤكد)',
    frameOther: 'أخرى',
    frameUnsure: 'غير متأكد',
    coatingLabel: 'طلاء الحافة الأسود',
    coatingNo: 'لا',
    coatingBlack: 'نعم (يؤكد التوفر)',
    coatingMatch: 'مطابق للوسادة القديمة',
    coatingUnsure: 'غير متأكد',
    separateFrameLabel: 'هل تحتاج إطارًا / حاملًا منفصلًا؟',
    separateFrameNo: 'لا',
    separateFrameYes: 'نعم (اذكر المقاس)',
    separateFrameUnsure: 'غير متأكد',
    notesLabel: 'الفتحات الجانبية أو الملاحظات',
    notesPlaceholder: 'مثال: قص زاوية، حافة مائلة، موديل المبرد، بلد التسليم',
    photosNote: 'هل لديك صورة مع شريط قياس أو ملصق قديم؟ أرسلها بعد الطلب عبر البريد (rfq@aircoolerparts.com) أو WhatsApp.',
    warningsTitle: 'فحوصات سريعة لتجنب خطأ المقاس',
    warnOrientation: 'الارتفاع (H) والعرض (W) غير قابلين للتبديل؛ اتجاه التموج يؤثر على تصريف الماء وتدفق الهواء.',
    warnMultiSide: 'قد يستخدم المبرد الواحد مقاسات مختلفة للجوانب والخلف. قس كل جانب وأدخله في صف منفصل.',
    warnThickness: 'تغيير السماكة (D) يؤثر على مقاومة الهواء وخلوص المجرى. تأكد قبل تغيير السماكة.',
    warnOpeningActive: 'تم اختيار فتحة الإطار: ستُرسل مقاساتك كفتحة إطار وليست كمقاس وسادة نهائي.',
    summaryTitle: 'ملخص المواصفات',
    totalPcs: 'إجمالي القطع',
    totalArea: 'إجمالي مساحة الوجه',
    totalVolume: 'إجمالي الحجم',
    summaryNote: 'حساب هندسي فقط — لا يشمل السعر أو خلوص القص أو مقدار التبريد أو الشحن. تؤكد وحدة التسعير (قطعة / م² / م³) في عرض السعر.',
    summaryEmpty: 'أدخل صفًا واحدًا صالحًا على الأقل (H، W، D والكمية) لحساب المساحة والحجم.',
    primaryCta: 'اطلب عرض سعر لهذه المواصفات',
    copyCta: 'نسخ الملخص',
    copiedCta: 'تم النسخ',
    validationBasis: 'يرجى تحديد ما قمت بقياسه (الخطوة 1) قبل طلب عرض السعر.',
    validationRow: 'يرجى إدخال قيم موجبة صالحة للارتفاع والعرض والسماكة والكمية لصف واحد على الأقل.',
    refsTitle: 'نماذج مرجعية من الكتالوج',
    refsDisclaimer: 'للمرجعية في الخامة والإطار فقط — لا يضمن التطابق التام مع مبردك. أي مقاس خاص يُطلب عبر زر عرض السعر أعلاه.',
    refsEmpty: 'لا يوجد نموذج مرجعي مطابق حاليًا. أرسل مواصفاتك أعلاه لطلب عرض سعر للقص الخاص.',
    note5090: 'لا توجد صفحة منتج مستقلة لدرجة 5090 حاليًا؛ يمكنك طلبها مباشرة عبر عرض السعر.',
    noteFrameConfirm: 'الإطارات المجلفنة والستانلس ستيل تُسعّر حسب الطلب بعد تأكيد التوفر والحد الأدنى.',
    frameCollectionLink: 'تصفح إطارات وحوامل الوسادات',
    measureHelp: 'غير متأكد من طريقة القياس؟',
    measureGuideLink: 'اقرأ دليل قياس الوسادات',
    findPartLink: 'استخدم طلب قطعة',
    openFullTool: 'فتح أداة المقاسات الكاملة',
    specHeader: 'طلب قص خاص لوسادات التبريد',
    specBasis: 'أساس القياس',
    specGrade: 'الدرجة',
    specFrame: 'الإطار',
    specCoating: 'طلاء الحافة الأسود',
    specSeparateFrame: 'حامل منفصل',
    specNotes: 'ملاحظات / قصّات',
    specRows: 'الصفوف (H × W × D)',
    specTotal: 'الإجمالي',
    specUnitNote: 'ملاحظة: تؤكد وحدة التسعير (قطعة / م² / م³) والحد الأدنى والمدة عند الرد. حساب هندسي بدون خلوص قص.',
    noCalcTitle: 'ما لا تُقدّره هذه الأداة عمدًا',
    noCalcItems: [
      'لا يوجد سعر فوري — يعتمد السعر على الدرجة والإطار وتفاوت القص والكمية والوجهة.',
      'لا يوجد خلوص قص تلقائي — لا نعدل أرقام فتحة الإطار من تلقاء أنفسنا.',
      'لا يوجد وعد بدرجة تبريد محددة — يعتمد الأداء على رطوبة الجو وتدفق الهواء.',
      'لا يوجد تقدير كرتون أو شحن — يختلف التغليف حسب المقاس والإطار.',
    ],
    bannerBadge: 'أداة القص الخاص',
    bannerTitle: 'تحتاج مقاسًا آخر أو عدة وسادات؟',
    bannerDesc: 'تحقق من طريقة القياس وأدخل H × W × D بوحدة مم أو سم أو بوصة (مع الكسور) واحسب م² / قدم² / م³ وأرسل الطلب مباشرة.',
    bannerCta: 'أداة المقاسات والعرض',
  },
};
