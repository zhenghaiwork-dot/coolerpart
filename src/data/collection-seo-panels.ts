import type { Locale } from '~/i18n/utils';

export interface CollectionMatrixRow {
  skuSlug: string;
  label: string;
  cols: string[];
  note: Record<Locale, string>;
}

export interface CollectionFaq {
  question: string;
  answer: string;
}

export interface CollectionSeoPanelData {
  typeSlug: string;
  metaTitle?: Record<Locale, string>;
  metaDesc?: Record<Locale, string>;
  heading: Record<Locale, string>;
  lead: Record<Locale, string>;
  tableTitle: Record<Locale, string>;
  tableHeaders: Record<Locale, string[]>;
  rows: CollectionMatrixRow[];
  checkTitle: Record<Locale, string>;
  checkItems: Record<Locale, string[]>;
  guideHref: string;
  guideLabel: Record<Locale, string>;
  toolHref?: string;
  toolLabel?: Record<Locale, string>;
  faqTitle: Record<Locale, string>;
  faqs: Record<Locale, CollectionFaq[]>;
}

export const COLLECTION_SEO_PANELS: Record<string, CollectionSeoPanelData> = {
  'motor-capacitor': {
    typeSlug: 'motor-capacitor',
    metaTitle: {
      en: 'CBB61 Air Cooler Capacitors (6 / 8 / 12 µF) | EVAPFit',
      es: 'Capacitores CBB61 para Aire Lavado (6/8/12 µF) | EVAPFit',
      ar: 'مكثفات مكيف صحراوي CBB61 (6/8/12 µF) | EVAPFit',
    },
    metaDesc: {
      en: 'Compare CBB61 450 VAC motor run capacitors (6 µF, 8 µF leads or spade, 12 µF ±5%). Match µF, tolerance, terminals and case size before ordering.',
      es: 'Compara capacitores CBB61 de 450 V CA para aire lavado (6 µF, 8 µF con cable o terminal faston, 12 µF ±5%). Verifica capacitancia y dimensiones.',
      ar: 'قارن مكثفات تشغيل CBB61 بجهد 450 فولت للمكيف الصحراوي (6 و8 و12 ميكروفاراد). طابق السعة والتفاوت ونوع الأطراف والمقاس قبل الطلب.',
    },
    heading: {
      en: 'CBB61 Run Capacitor Quick-Select Guide',
      es: 'Guía rápida para elegir capacitor CBB61 (aire lavado)',
      ar: 'دليل الاختيار السريع لمكثف المكيف الصحراوي CBB61',
    },
    lead: {
      en: 'Never pick a replacement capacitor by motor wattage alone. Always match nominal µF, AC voltage (equal or higher rating), tolerance, terminal style, and mounting bracket dimensions to the original label.',
      es: 'Nunca elijas un capacitor solo por la potencia del motor. Coincide siempre capacitancia (µF), voltaje (igual o mayor), tolerancia, terminales y tamaño de carcasa con la etiqueta original.',
      ar: 'لا تختر المكثف اعتمادًا على واط المحرك فقط. طابق دائمًا السعة (µF) والجهد (مساوٍ أو أعلى) والتفاوت ونوع الأطراف ومقاس الهيكل مع الملصق الأصلي.',
    },
    tableTitle: {
      en: 'Catalog CBB61 / Run Capacitor Comparison',
      es: 'Comparativa de capacitores de marcha en catálogo',
      ar: 'مقارنة مكثفات التشغيل في الكتالوج',
    },
    tableHeaders: {
      en: ['SKU / Rating', 'Voltage / Freq', 'Tolerance', 'Terminals', 'Notes & Verify'],
      es: ['SKU / Valor', 'Voltaje / Frec.', 'Tolerancia', 'Terminales', 'Notas / Verificar'],
      ar: ['الرمز / السعة', 'الجهد / التردد', 'التفاوت', 'الأطراف', 'ملاحظات التحقق'],
    },
    rows: [
      {
        skuSlug: 'motor-capacitor-6uf',
        label: '6 µF Run Cap',
        cols: ['450 VAC', 'Confirm', 'Confirm'],
        note: {
          en: 'Single-phase run circuit; confirm CBB61 series, tolerance & case size.',
          es: 'Circuito de marcha monofásico; confirma serie, tolerancia y carcasa.',
          ar: 'دائرة تشغيل أحادية الطور؛ تأكد من الفئة والتفاوت ومقاس الهيكل.',
        },
      },
      {
        skuSlug: 'cbb61-run-capacitor-8uf',
        label: 'CBB61 · 8 µF (Leads)',
        cols: ['450 VAC', 'Confirm (±5% print)', '2 × wire leads'],
        note: {
          en: 'Verify lead length, gauge & case L×W×H; not interchangeable with 12 µF.',
          es: 'Verifica longitud de cable y carcasa; no sustituir por 12 µF.',
          ar: 'تحقّق من طول السلك ومقاس الهيكل؛ لا يُستبدل بـ 12 µF.',
        },
      },
      {
        skuSlug: 'cbb61-run-capacitor-8uf-spade',
        label: 'CBB61 · 8 µF (Spade)',
        cols: ['450 VAC · 50/60 Hz', '±5%', '2 × spade tabs'],
        note: {
          en: 'Climatic category 40/70/21; verify tab width (6.3 vs 4.8 mm) & pitch.',
          es: 'Categoría 40/70/21; mide ancho de terminal (6.3 vs 4.8 mm) y paso.',
          ar: 'فئة مناخية 40/70/21؛ قِس عرض اللسان (6.3 أم 4.8 مم) والمسافة بينهما.',
        },
      },
      {
        skuSlug: 'cbb61-run-capacitor-12uf',
        label: 'CBB61 · 12 µF (Leads)',
        cols: ['450 VAC', '±5%', '2 × wire leads'],
        note: {
          en: 'Confirm case L×W×H & lead length on sample. Never swap with 8 µF.',
          es: 'Confirma carcasa y longitud de cable. Nunca intercambiar con 8 µF.',
          ar: 'تأكد من أبعاد الهيكل وطول الأسلاك. لا يُبدَّل بمكثف 8 µF.',
        },
      },
    ],
    checkTitle: {
      en: 'Before ordering replacement capacitors',
      es: 'Antes de pedir capacitores de reemplazo',
      ar: 'قبل طلب المكثفات البديلة',
    },
    checkItems: {
      en: [
        'Discharge power and capacitor terminals safely before removing or measuring any capacitor.',
        'Do NOT substitute 8 µF ±20% for 8 µF ±5% — a wider tolerance is not like-for-like.',
        'Do NOT replace a run capacitor (CBB61) with a cylindrical motor start capacitor (CD60).',
      ],
      es: [
        'Desconecta la corriente y descarga las terminales de forma segura antes de medir o retirar.',
        'NO sustituyas 8 µF ±5% por ±20%: una tolerancia más amplia no es equivalente.',
        'NO reemplaces un capacitor de marcha (CBB61) por uno de arranque (CD60).',
      ],
      ar: [
        'افصل الكهرباء وفرّغ شحنة المكثف بأمان قبل الفك أو القياس.',
        'لا تستبدل مكثف ±5% بآخر ±20% لأنه ليس بديلًا مكافئًا.',
        'لا تستبدل مكثف التشغيل (CBB61) بمكثف بدء حركة أسطواني (CD60).',
      ],
    },
    guideHref: '/blog/cbb61-air-cooler-capacitor-selection-guide',
    guideLabel: {
      en: 'Read CBB61 selection guide',
      es: 'Leer guía CBB61',
      ar: 'اقرأ دليل اختيار CBB61',
    },
    toolHref: '/tools/motor-capacitor-check',
    toolLabel: {
      en: 'Open Motor Capacitor Check',
      es: 'Abrir verificador de capacitor',
      ar: 'افتح أداة فحص المكثف',
    },
    faqTitle: {
      en: 'CBB61 Capacitor FAQs',
      es: 'Preguntas frecuentes sobre CBB61',
      ar: 'أسئلة شائعة حول مكثف CBB61',
    },
    faqs: {
      en: [
        {
          question: 'What does a CBB61 capacitor do in an evaporative air cooler?',
          answer:
            'A CBB61 metallized polypropylene film capacitor creates the phase shift needed for single-phase PSC cooler fan motors to start smoothly and run at rated torque and efficiency. When it weakens, the motor may hum without spinning, run slowly, or overheat.',
        },
        {
          question: 'Can I use a different capacitor instead of CBB61?',
          answer:
            'Only if the replacement is a continuous-duty AC run capacitor with the exact same nominal µF, equal or higher VAC voltage rating (e.g., 450 VAC covering 250–370 VAC), matching tolerance, and safe bracket mounting. Never swap a run capacitor for an intermittent start capacitor or a different µF value.',
        },
        {
          question: 'How do you test a CBB61 capacitor?',
          answer:
            'Shut off power, discharge the capacitor across an insulated resistor, disconnect at least one lead, and measure capacitance with a multimeter set to µF mode. A healthy capacitor reads within its stamped tolerance (for example ±5%); replace it if readings fall below tolerance or the case is swollen or cracked.',
        },
        {
          question: 'Are 8 µF spade-terminal and 8 µF wire-lead CBB61 capacitors electrically identical?',
          answer:
            'Yes — electrically both are 8 µF 450 VAC continuous-run capacitors. Confirm physical case dimensions, bracket fit, and whether your harness uses 2 × 6.3 mm (250 series) / 4.8 mm (187 series) spade tabs or wire leads before ordering.',
        },
      ],
      es: [
        {
          question: '¿Para qué sirve un capacitor CBB61 en un enfriador evaporativo o aire lavado?',
          answer:
            'Crea el desfase eléctrico para que los motores monofásicos arranquen suavemente y mantengan torque y eficiencia. Si falla, el motor zumba sin girar, pierde velocidad o se sobrecalienta.',
        },
        {
          question: '¿Puedo usar otro capacitor en lugar de un CBB61?',
          answer:
            'Solo si es un capacitor de marcha continua CA con los mismos µF, voltaje igual o mayor (p. ej. 450 VAC cubre 250–370 VAC) y tolerancia equivalente. Nunca uses uno de arranque ni cambies los µF.',
        },
        {
          question: '¿Cómo se prueba un capacitor CBB61?',
          answer:
            'Desconecta la corriente, descarga las terminales de forma segura, separa al menos un cable y mide en modo µF con multímetro. Si cae fuera de la tolerancia (p. ej. ±5%) o está hinchado, debe reemplazarse.',
        },
        {
          question: '¿Son iguales un CBB61 de 8 µF con cable y uno con terminales faston?',
          answer:
            'Eléctricamente sí (8 µF 450 VAC). Solo confirma el tamaño de la carcasa y el ancho de la terminal (6.3 vs 4.8 mm) o longitud del cable según tu arnés.',
        },
      ],
      ar: [
        {
          question: 'ما وظيفة مكثف CBB61 في المكيف الصحراوي؟',
          answer:
            'يوفّر إزاحة الطور اللازمة لمحركات المروحة أحادية الطور لتبدأ الدوران وتعمل بالعزم والكفاءة المطلوبين. عند ضعفه قد يصدر المحرك أزيزًا دون دوران أو ترتفع حرارته.',
        },
        {
          question: 'هل يمكن استخدام مكثف آخر بدل CBB61؟',
          answer:
            'فقط إذا كان مكثف تشغيل مستمر بنفس السعة (µF) تمامًا وجهد مساوٍ أو أعلى (مثل 450 فولت يغطي 250–370 فولت) وتفاوت مطابق. لا تستبدله بمكثف بدء حركة أو بسعة مختلفة.',
        },
        {
          question: 'كيف يتم فحص مكثف CBB61؟',
          answer:
            'افصل الطاقة وفرّغ المكثف بأمان ثم افصل أحد أطرافه وقِس السعة بجهاز الملتيميتر على وضع µF. إذا انخفضت القراءة عن نسبة التفاوت (مثل ±5%) أو كان الهيكل منتفخًا فيجب استبداله.',
        },
        {
          question: 'هل مكثف 8 µF بأسلاك مطابق كهربائيًا لمكثف 8 µF بأطراف مسطحة؟',
          answer:
            'نعم كهربائيًا كلاهما 8 µF وجهد 450 فولت. تحقّق فقط من مقاس الهيكل وطول الأسلاك أو عرض اللسان (6.3 أو 4.8 مم).',
        },
      ],
    },
  },

  'float-valve': {
    typeSlug: 'float-valve',
    metaTitle: {
      en: 'Evaporative & Swamp Cooler Float Valves | EVAPFit',
      es: 'Flotadores para Aire Lavado (DN15 / DN20 / 1/2″) | EVAPFit',
      ar: 'عوامة مكيف صحراوي وصمامات تعبئة الخزان | EVAPFit',
    },
    metaDesc: {
      en: 'Compare evaporative and swamp cooler float valves (1/4″ universal, 1/2″ top inlet, DN15 mini, DN20 long-arm 63 mm float). Sizing chart and drip fixes.',
      es: 'Compara válvulas de flotador para aire lavado: universal 1/4″, entrada superior 1/2″, compacta DN15 y brazo largo DN20. Guía de roscas y fugas.',
      ar: 'قارن عوامات المكيف الصحراوي: قياسية 1/4 بوصة، مدخل علوي 1/2 بوصة، صغيرة DN15، وذراع طويل DN20. جدول المقاسات وحلول التسريب.',
    },
    heading: {
      en: 'Float Valve Sizing & Drip Troubleshooting',
      es: 'Guía de medidas de flotador y solución de goteos',
      ar: 'دليل مقاسات العوامة ومعالجة التسريب المستمر',
    },
    lead: {
      en: 'Evaporative cooler and swamp cooler float valves are NOT one-size-fits-all. Match inlet thread standard (1/4″ compression, 1/2″, DN15 or DN20), entry angle (side vs top), arm length, and tank clearance — then confirm pressure and water hardness conditions.',
      es: 'Los flotadores para aire lavado NO son todos iguales. Coincide la rosca (1/4″, 1/2″, DN15 o DN20), entrada (lateral o superior), largo de brazo y espacio libre dentro del depósito.',
      ar: 'ليست جميع عوامات المكيف الصحراوي بمقاس واحد. طابق مقاس السن (1/4″ أو 1/2″ أو DN15 أو DN20) واتجاه المدخل وطول الذراع والمساحة داخل الخزان قبل الطلب.',
    },
    tableTitle: {
      en: 'Float Valve Thread, Material & Tank-Fit Matrix',
      es: 'Tabla de rosca, material y montaje de flotadores',
      ar: 'جدول مقارنة السن والمادة والأبعاد للعوامات',
    },
    tableHeaders: {
      en: ['SKU / Style', 'Inlet / Size', 'Body / Float', 'Length / Float Ø', 'Key Check'],
      es: ['SKU / Estilo', 'Entrada / Medida', 'Cuerpo / Boya', 'Largo / Ø Boya', 'Revisión clave'],
      ar: ['الرمز / النوع', 'المدخل / المقاس', 'الجسم / العوامة', 'الطول / قطر الكرة', 'فحص أساسي'],
    },
    rows: [
      {
        skuSlug: 'float-valve-universal',
        label: 'Universal Mechanical',
        cols: ['1/4″ Thread', 'Brass / Plastic', 'Adjustable arm'],
        note: {
          en: 'Standard mechanical sump fill; confirm thread standard & seal.',
          es: 'Llenado mecánico estándar; confirma rosca y empaque.',
          ar: 'تعبئة ميكانيكية قياسية؛ تأكد من نوع السن والحشية.',
        },
      },
      {
        skuSlug: 'float-valve-mini-tank-dn15',
        label: 'DN15 Mini Tank',
        cols: ['DN15', 'POM / Silicone float', '155 mm mounting'],
        note: {
          en: 'Compact sumps; verify wall clearance from tank drawing.',
          es: 'Depósitos compactos; verifica espacio libre en el tanque.',
          ar: 'خزانات صغيرة؛ تحقّق من الخلوص الداخلي بالرسم.',
        },
      },
      {
        skuSlug: 'float-valve-half-inch-top-inlet',
        label: '1/2″ Top Inlet',
        cols: ['1/2″ · Top inlet', 'Confirm on quote', 'Confirm on quote'],
        note: {
          en: 'Top-entry mounting; confirm BSP/NPT thread & material.',
          es: 'Entrada superior; confirma rosca BSP/NPT y material.',
          ar: 'تركيب علوي؛ تأكد من معيار السن (BSP/NPT) والخامة.',
        },
      },
      {
        skuSlug: 'float-valve-dn20-long-arm',
        label: 'DN20 Long-Arm',
        cols: ['DN20 (~25 mm OD)', 'ABS / PE · Silicone', '265 mm · Ø63 mm'],
        note: {
          en: '0.1–1.2 MPa, 0–70 °C; 237–240 mm mounting excl. thread.',
          es: '0.1–1.2 MPa, 0–70 °C; 237–240 mm sin rosca.',
          ar: 'ضغط 0.1–1.2 MPa، حتى 70 °م؛ طول التركيب 237–240 مم.',
        },
      },
    ],
    checkTitle: {
      en: 'Quick checks when a cooler overflows or drips',
      es: 'Revisiones rápidas si el flotador gotea o desborda',
      ar: 'فحوصات سريعة عند فيضان الخزان أو التنقيط المستمر',
    },
    checkItems: {
      en: [
        'Inspect the silicone/rubber seat for mineral scale or grit — hard water prevents full shutoff.',
        'Check that the float ball is not waterlogged or rubbing against the pump or tank wall.',
        'Verify supply pressure matches the valve rating; high line pressure can force a worn seat open.',
        'Want automatic periodic flushing against hard-water scale? Compare manual float valves with timed auto-drain valves.',
      ],
      es: [
        'Revisa el asiento de silicón/goma por sarro o arena: el agua dura impide el cierre total.',
        'Comprueba que la boya no tenga agua ni roce con la bomba o la pared del depósito.',
        'Verifica que la presión de red no supere el rango nominal de la válvula.',
        'Si sufres acumulación de sarro, evalúa combinar con una válvula de drenaje automático temporizado.',
      ],
      ar: [
        'افحص قاعدة الإغلاق من الترسبات الكلسية أو الرمل لأن الماء العسر يمنع الإغلاق الكامل.',
        'تأكد من عدم تسرب الماء داخل كرة العوامة وعدم احتكاكها بالمضخة أو جدار الخزان.',
        'تحقّق من توافق ضغط خط المياه مع نطاق تشغيل الصمام.',
        'لتقليل تراكم الأملاح فكّر في إضافة صمام تصريف تلقائي بمؤقت زمني.',
      ],
    },
    guideHref: '/blog/float-valve-vs-auto-drain-valve-guide',
    guideLabel: {
      en: 'Float valve vs auto-drain guide',
      es: 'Comparativa flotador vs drenaje auto.',
      ar: 'مقارنة العوامة وصمام التصريف التلقائي',
    },
    toolHref: '/collections/drain-valve',
    toolLabel: {
      en: 'Browse drain valves',
      es: 'Ver válvulas de drenaje',
      ar: 'تصفح صمامات التصريف',
    },
    faqTitle: {
      en: 'Float Valve FAQs',
      es: 'Preguntas frecuentes sobre flotadores',
      ar: 'أسئلة شائعة حول عوامة المكيف الصحراوي',
    },
    faqs: {
      en: [
        {
          question: 'How do I know if my evaporative cooler float valve is bad?',
          answer:
            'Common signs are water constantly running out of the overflow pipe, a continuous drip inside the pan even when you lift the float arm by hand, or a dry sump because the valve plunger is seized shut with mineral scale.',
        },
        {
          question: 'Are all swamp cooler float valves the same size?',
          answer:
            'No. Residential units frequently use 1/4″ compression/thread brass-plastic valves, while portable and larger cabinet coolers use 1/2″, DN15 compact, or DN20 long-arm valves. Always measure thread OD, entry angle, and total length inside the tank.',
        },
        {
          question: 'What is the purpose of the float valve?',
          answer:
            'It mechanically regulates incoming make-up water as pads evaporate moisture, keeping the sump deep enough to prevent the water pump from sucking air and running dry without requiring electricity.',
        },
        {
          question: 'Why does a float valve keep dripping even after adjusting the arm?',
          answer:
            'Usually mineral scale or grit is trapped on the valve seat, the silicone/rubber washer is cracked, the float ball has taken on water, or supply water pressure exceeds the valve rating. Cleaning or replacing the seal (or valve assembly) restores shutoff.',
        },
      ],
      es: [
        {
          question: '¿Cómo saber si la válvula de flotador está dañada?',
          answer:
            'Si sale agua continuamente por el rebosadero, gotea aunque levantes el brazo a mano, o la charola queda seca porque el émbolo se pegó por sarro.',
        },
        {
          question: '¿Todas las válvulas de flotador para aire lavado tienen el mismo tamaño?',
          answer:
            'No. Existen de 1/4″ universal, entrada superior de 1/2″, compactas DN15 y de brazo largo DN20. Mide siempre rosca, ángulo de entrada y espacio interior.',
        },
        {
          question: '¿Cuál es la función del flotador?',
          answer:
            'Mantiene automáticamente el nivel de agua sin electricidad conforme se evapora, evitando que la bomba aspire aire o trabaje en seco.',
        },
        {
          question: '¿Por qué sigue goteando aunque ajuste el brazo?',
          answer:
            'Generalmente hay sarro o basura en el asiento, el sello está dañado, la boya tiene agua o la presión de entrada supera la nominal.',
        },
      ],
      ar: [
        {
          question: 'كيف أعرف أن عوامة المكيف الصحراوي تالفة؟',
          answer:
            'من أبرز العلامات خروج الماء باستمرار من أنبوب الفائض، أو استمرار التنقيط حتى عند رفع ذراع العوامة يدويًا، أو جفاف الخزان بسبب التصاق الإبرة بالترسبات.',
        },
        {
          question: 'هل جميع عوامات المكيف الصحراوي بنفس المقاس؟',
          answer:
            'لا. تتوفر بمقاسات 1/4 بوصة قياسية، و1/2 بوصة مدخل علوي، وDN15 صغيرة، وDN20 بذراع طويل. قِس قطر السن وطول التركيب داخل الخزان دائمًا.',
        },
        {
          question: 'ما وظيفة صمام العوامة؟',
          answer:
            'تنظيم دخول الماء تلقائيًا دون كهرباء لتعويض الماء المتبخر والحفاظ على مستوى آمن يمنع المضخة من سحب الهواء أو العمل جافة.',
        },
        {
          question: 'لماذا يستمر التنقيط رغم تعديل ذراع العوامة؟',
          answer:
            'غالبًا بسبب تراكم الكلس أو الرمل على قاعدة السداد، أو تشقق الجلدة، أو امتلاء الكرة بالماء، أو ارتفاع ضغط خط الإمداد فوق الحد المسموح.',
        },
      ],
    },
  },
};

export function getCollectionSeoPanel(typeSlug: string): CollectionSeoPanelData | undefined {
  return COLLECTION_SEO_PANELS[typeSlug];
}
