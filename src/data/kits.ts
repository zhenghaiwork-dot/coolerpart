import type { Locale } from '~/i18n/utils';

export type KitPriority = 'P0' | 'P1';

export interface KitItemSpec {
  slug: string;
  defaultChecked: boolean;
  defaultQty: number;
  group?: 'main' | 'spring' | 'fall';
  checkNote: Record<Locale, string>;
}

export interface KitDefinition {
  slug: string;
  priority: KitPriority;
  heroImage: string;
  title: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  lead: Record<Locale, string>;
  metaTitle: Record<Locale, string>;
  metaDesc: Record<Locale, string>;
  verifyTitle: Record<Locale, string>;
  verifyPoints: Record<Locale, string[]>;
  relatedLinks: Array<{ href: string; label: Record<Locale, string> }>;
  items: KitItemSpec[];
  hasCoolerFitBridge?: boolean;
  excludedNote?: Record<Locale, string>;
}

/**
 * Grouped Quote Sets built strictly from existing verified catalog SKUs.
 * These are NOT pre-boxed retail kits; every item is checked individually,
 * added to the Inquiry List with its own quantity, and verified before ordering.
 */
export const KITS: KitDefinition[] = [
  {
    slug: 'water-pump-replacement-kit',
    priority: 'P0',
    heroImage: '/images/products/cooler-water-pump-45w-ad1800c.webp',
    title: {
      en: 'Water Pump Replacement & Plumbing Checklist Set',
      es: 'Juego de reemplazo de bomba y revisión de tubería',
      ar: 'مجموعة استبدال المضخة ومراجعة التمديدات',
    },
    shortDesc: {
      en: 'Pick one matching pump plus strainer, hose, couplings, elbows and seals — with port-size checks next to each item.',
      es: 'Elige una bomba compatible más filtro, manguera, acoples, codos y sellos, verificando cada conexión.',
      ar: 'اختر مضخة مطابقة مع المصفاة والخرطوم والوصلات وموانع التسرب مع التحقق من مقاس كل منفذ.',
    },
    lead: {
      en: 'Avoid replacing a pump twice because of a mismatched hose, clogged strainer or leaking fitting. Select the single pump voltage/outlet that matches your nameplate, then check the plumbing items you want quoted together.',
      es: 'Evita comprar una bomba dos veces por manguera incompatible o filtro tapado. Selecciona la bomba según tu placa y marca los accesorios de tubería para cotizarlos juntos.',
      ar: 'تجنب شراء المضخة مرتين بسبب اختلاف الخرطوم أو انسداد المصفاة. اختر المضخة المطابقة للوحة الجهاز ثم حدد قطع التمديدات لطلب سعر مجمّع.',
    },
    metaTitle: {
      en: 'Water Pump Replacement & Plumbing Quote Set | EVAPFit',
      es: 'Juego de reemplazo de bomba evaporativa | EVAPFit',
      ar: 'مجموعة استبدال مضخة المبرد التبخيري | EVAPFit',
    },
    metaDesc: {
      en: 'Bundle a replacement evaporative cooler water pump with strainer, hose, couplings and seal kit in one inquiry. Confirm voltage, 50/60 Hz and outlet diameter before ordering.',
      es: 'Combina bomba de repuesto con filtro, manguera, acoples y sello en una sola cotización. Confirma voltaje, frecuencia y salida.',
      ar: 'اجمع المضخة البديلة مع المصفاة والخرطوم والوصلات وطقم مانع التسرب في استفسار واحد مع تأكيد الجهد والمخرج.',
    },
    verifyTitle: {
      en: 'Check these interface mismatches before adding to your quote',
      es: 'Revisa estas diferencias de conexión antes de cotizar',
      ar: 'تحقق من فروق المنافذ قبل إرسال الطلب',
    },
    verifyPoints: {
      en: [
        'Do not mix pump outlets and hose IDs: 110V/220V 15W pumps use 1/2″ thread; AD-1800C uses 19 mm barb; SH-664 offers 13 or 19 mm barb; our standard flexible hose is 12 mm ID (does not slip directly onto 19 mm barb).',
        'Voltage & frequency are not interchangeable: match 110V/60Hz vs 220V/50Hz against the old pump label.',
        'Not a pre-boxed kit — uncheck any part you do not need and confirm thread/barb compatibility when requesting a quote.',
      ],
      es: [
        'No mezcles salidas ni diámetros: las bombas de 15W llevan rosca 1/2″; AD-1800C usa espiga 19 mm; SH-664 ofrece 13 o 19 mm; la manguera estándar es 12 mm DI (no entra directo en 19 mm).',
        'Voltaje y frecuencia no son intercambiables: verifica 110V/60Hz vs 220V/50Hz.',
        'No es una caja preempacada: desmarca lo que no necesites y confirma cada medida al cotizar.',
      ],
      ar: [
        'لا تخلط المخارج مع أقطار الخرطوم: مضختا 15 واط بسن 1/2 بوصة؛ AD-1800C بمخرج 19 مم؛ SH-664 بخيار 13 أو 19 مم؛ الخرطوم القياسي قطر داخلي 12 مم ولا يركب مباشرة على 19 مم.',
        'الجهد والتردد غير قابلين للاستبدال ببعضهما: طابق 110V/60Hz أو 220V/50Hz مع اللوحة.',
        'هذه ليست علبة جاهزة — ألغِ تحديد ما لا تحتاجه وأكد تطابق الوصلات عند طلب السعر.',
      ],
    },
    relatedLinks: [
      {
        href: '/tools/water-pump-match',
        label: {
          en: 'Open Pump Nameplate Match Tool',
          es: 'Abrir comparador de bombas',
          ar: 'فتح أداة مطابقة المضخة',
        },
      },
      {
        href: '/guides/replace-water-pump',
        label: {
          en: 'Step-by-step pump replacement guide',
          es: 'Guía de reemplazo de bomba',
          ar: 'دليل استبدال المضخة خطوة بخطوة',
        },
      },
    ],
    items: [
      {
        slug: 'replacement-water-pump-110v',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'Select if old pump is 110 V / 60 Hz with 1/2″ thread.',
          es: 'Elige si la bomba actual es 110 V / 60 Hz y rosca 1/2″.',
          ar: 'اخترها إذا كانت المضخة 110V / 60Hz بسن 1/2 بوصة.',
        },
      },
      {
        slug: 'replacement-water-pump-220v',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'Select if old pump is 220 V / 50 Hz with 1/2″ thread.',
          es: 'Elige si la bomba actual es 220 V / 50 Hz y rosca 1/2″.',
          ar: 'اخترها إذا كانت المضخة 220V / 50Hz بسن 1/2 بوصة.',
        },
      },
      {
        slug: 'cooler-water-pump-45w-ad1800c',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '220–240 V / 50 Hz, 19 mm barb (needs 19 mm hose, not 12 mm).',
          es: '220–240 V / 50 Hz, espiga 19 mm (requiere manguera 19 mm).',
          ar: '220–240V / 50Hz بمخرج 19 مم (يحتاج خرطوم 19 مم).',
        },
      },
      {
        slug: 'cooler-water-pump-45w-sh664',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '13 / 19 mm barb options — confirm voltage & frequency on quote.',
          es: 'Opciones 13 / 19 mm — confirmar voltaje y frecuencia.',
          ar: 'خيار 13 أو 19 مم — يؤكد الجهد والتردد عند الطلب.',
        },
      },
      {
        slug: 'cooler-water-pump-18w-1000lph',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '220 V, 18 W — confirm 50/60 Hz and outlet size on quote.',
          es: '220 V, 18 W — confirmar frecuencia y salida.',
          ar: '220V و18 واط — يؤكد التردد ومقاس المخرج.',
        },
      },
      {
        slug: 'cooler-water-pump-10w-kf110',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'Small 10 W pump — confirm voltage, frequency & outlet size.',
          es: 'Bomba 10 W — confirmar voltaje, frecuencia y salida.',
          ar: 'مضخة صغيرة 10 واط — يؤكد الجهد والتردد والمخرج.',
        },
      },
      {
        slug: 'water-strainer-filter',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '40-mesh strainer — confirm inlet fitting size with pump.',
          es: 'Filtro malla 40 — confirmar conexión con la bomba.',
          ar: 'مصفاة 40 شبكة — يؤكد مقاس التوصيل مع المضخة.',
        },
      },
      {
        slug: 'hose-flexible-standard',
        defaultChecked: true,
        defaultQty: 2,
        checkNote: {
          en: '12 mm ID PVC hose (qty = meters or pcs, confirm on quote). Not for 19 mm barb.',
          es: 'Manguera 12 mm DI (confirmar metros). No apta para espiga 19 mm.',
          ar: 'خرطوم 12 مم داخلي (لا يناسب مخرج 19 مم).',
        },
      },
      {
        slug: 'coupling-connector-set',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '12 mm push-fit straight couplings — confirm tubing OD.',
          es: 'Acoples rectos 12 mm push-fit — confirmar DE del tubo.',
          ar: 'وصلات مستقيمة 12 مم — يؤكد القطر الخارجي للأنبوب.',
        },
      },
      {
        slug: 'elbow-tee-connector-kit',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '90° elbows & tees for 10 / 12 mm tubing.',
          es: 'Codos 90° y tees para tubería 10 / 12 mm.',
          ar: 'أكواع 90° وتيهات لأنابيب 10 / 12 مم.',
        },
      },
      {
        slug: 'pump-seal-kit',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'Optional spare mechanical seal (6 / 8 mm shaft) for pump servicing.',
          es: 'Sello mecánico opcional (eje 6 / 8 mm) para reparación.',
          ar: 'مانع تسرب اختياري (محور 6 / 8 مم) لصيانة المضخة.',
        },
      },
    ],
  },
  {
    slug: 'water-distribution-maintenance-kit',
    priority: 'P0',
    heroImage: '/images/products/float-valve-dn20-long-arm.webp',
    title: {
      en: 'Water Distribution & Scale-Control Quote Set',
      es: 'Juego de distribución de agua y control de sarro',
      ar: 'مجموعة توزيع المياه ومقاومة الترسبات',
    },
    shortDesc: {
      en: 'Float valves, distribution tubing, top distributor bars, nozzles, drain plugs and optional timed drain valve.',
      es: 'Flotadores, tubos distribuidores, barra superior, boquillas, tapones y válvula temporizada opcional.',
      ar: 'صمامات عوامة وأنابيب توزيع وموزع علوي وفوهات وسدادات تصريف وصمام تصريف مؤقت اختياري.',
    },
    lead: {
      en: 'When pads dry unevenly, tanks overflow or hard water clogs top headers, buyers usually need several small water-control parts at once. Combine float valves, tubing, distributor bars and drainage parts into one quote.',
      es: 'Cuando los paneles se mojan de forma desigual o el sarro obstruye la línea, conviene cotizar flotadores, tubería, distribuidor y drenaje juntos.',
      ar: 'عند جفاف الوسادات بشكل غير متساوٍ أو انسداد الفتحات بالأملاح، اجمع العوامة والأنابيب والموزع وقطع التصريف في طلب واحد.',
    },
    metaTitle: {
      en: 'Water Distribution, Float Valve & Scale-Control Set | EVAPFit',
      es: 'Juego de distribución de agua y válvulas flotador | EVAPFit',
      ar: 'مجموعة توزيع المياه وصمام العوامة للمبرد | EVAPFit',
    },
    metaDesc: {
      en: 'Group evaporative cooler float valves, distribution tubes, distributor bars, spray nozzles, drain plugs and timed auto drain valves into one RFQ.',
      es: 'Agrupa válvulas flotador, tubos de distribución, boquillas, tapones y válvula automática en una cotización.',
      ar: 'اجمع صمامات العوامة وأنابيب التوزيع والفوهات وسدادات التصريف في طلب عرض سعر واحد.',
    },
    verifyTitle: {
      en: 'Key checks for water-line, bleed-off & spider distribution parts',
      es: 'Verificaciones para línea de agua, purga y distribución',
      ar: 'فحوصات مهمة للتغذية والتصريف والتوزيع',
    },
    verifyPoints: {
      en: [
        'Float valves vary by thread & mounting direction: confirm DN15 (1/2″) vs DN20 (3/4″), side vs top inlet, and tank arm clearance.',
        'Timed auto drain valve (OPT-A, 220 VAC, 1/2″ brass) is NOT the same as a passive continuous bleed-off tee kit. Choose the drain method that fits your wiring and water pressure.',
        'Verify tube OD (10 mm) vs nozzle/distributor ports before ordering bulk quantities.',
      ],
      es: [
        'Los flotadores varían en rosca y montaje: confirma DN15 (1/2″) vs DN20 (3/4″), entrada lateral o superior y espacio.',
        'La válvula temporizada OPT-A (220 VAC, 1/2″) NO equivale a una tee continua de purga (bleed-off).',
        'Verifica diámetro del tubo (10 mm) frente a boquillas y barra distribuidora.',
      ],
      ar: [
        'تختلف صمامات العوامة حسب السن واتجاه الدخول: أكد DN15 (1/2″) أو DN20 (3/4″) ومدخل جانبي أو علوي.',
        'صمام التصريف المؤقّت OPT-A (220VAC، نحاس 1/2″) يختلف عن وصلة التصريف المستمر (bleed-off).',
        'تأكد من قطر أنبوب التوزيع (10 مم) مع الفوهات والموزع العلوي.',
      ],
    },
    relatedLinks: [
      {
        href: '/blog/float-valve-vs-auto-drain-valve-guide',
        label: {
          en: 'Float valve vs auto drain valve guide',
          es: 'Guía: flotador vs válvula de drenaje',
          ar: 'دليل الفرق بين العوامة وصمام التصريف',
        },
      },
      {
        href: '/guides/nozzle-clogging',
        label: {
          en: 'Fix clogged distribution nozzles',
          es: 'Solución a boquillas obstruidas',
          ar: 'إصلاح انسداد الفوهات',
        },
      },
    ],
    items: [
      {
        slug: 'float-valve-universal',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'Universal mechanical float — confirm thread & arm length.',
          es: 'Flotador mecánico universal — confirmar rosca y brazo.',
          ar: 'عوامة ميكانيكية — يؤكد السن وطول الذراع.',
        },
      },
      {
        slug: 'float-valve-dn20-long-arm',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'DN20 (3/4″) long-arm float — check tank clearance.',
          es: 'Flotador DN20 (3/4″) brazo largo — revisar espacio.',
          ar: 'عوامة DN20 بذراع طويل — تأكد من سعة الخزان.',
        },
      },
      {
        slug: 'float-valve-half-inch-top-inlet',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '1/2″ top-inlet float — confirm thread standard & material.',
          es: 'Flotador 1/2″ entrada superior — confirmar rosca.',
          ar: 'عوامة 1/2 بوصة مدخل علوي — يؤكد نوع السن.',
        },
      },
      {
        slug: 'distribution-tube-standard',
        defaultChecked: true,
        defaultQty: 2,
        checkNote: {
          en: '10 mm OD flexible PVC distribution tubing.',
          es: 'Tubo flexible PVC 10 mm DE.',
          ar: 'أنبوب توزيع PVC مرن قطر خارجي 10 مم.',
        },
      },
      {
        slug: 'pad-water-distributor-standard',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '600 mm PVC distributor bar (25 mm hole spacing).',
          es: 'Barra distribuidora PVC 600 mm.',
          ar: 'موزع مياه PVC بطول 600 مم.',
        },
      },
      {
        slug: 'nozzle-evap-side',
        defaultChecked: true,
        defaultQty: 4,
        checkNote: {
          en: '150° spray nozzle (1.5 L/min) — check fit with header.',
          es: 'Boquilla 150° — revisar ajuste.',
          ar: 'فوهة رش 150° — تأكد من توافقها مع الأنبوب.',
        },
      },
      {
        slug: 'auto-drain-valve-opt-a-220v',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '220 VAC timed drain valve (1/2″ brass) — not for 110 V.',
          es: 'Válvula temporizada 220 VAC (1/2″) — no usar en 110 V.',
          ar: 'صمام تصريف مؤقت 220VAC نحاس 1/2″ — لا يعمل على 110V.',
        },
      },
      {
        slug: 'drain-plug-replacement-pack',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: 'Pack of 5 drain plugs (1/2″ NPT + O-ring).',
          es: 'Paquete de 5 tapones (1/2″ NPT + junta).',
          ar: 'عبوة 5 سدادات تصريف (1/2″ NPT).',
        },
      },
      {
        slug: 'sealing-gasket-ring-set',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: 'Assorted silicone/EPDM gaskets (6–20 mm).',
          es: 'Juego de juntas silicona/EPDM (6–20 mm).',
          ar: 'طقم جوانات سيليكون/EPDM (6–20 مم).',
        },
      },
    ],
  },
  {
    slug: 'seasonal-maintenance-kit',
    priority: 'P0',
    heroImage: '/images/products/cleaning-kit-standard.webp',
    hasCoolerFitBridge: true,
    title: {
      en: 'Seasonal Startup & Winter Shutdown Maintenance Set',
      es: 'Juego de arranque de temporada e hibernación',
      ar: 'مجموعة صيانة بدء الموسم وإغلاق الشتاء',
    },
    shortDesc: {
      en: 'Spring startup consumables (pads, cleaner, mesh, seals) and fall shutdown parts — paired with CoolerFit outdoor weather covers.',
      es: 'Consumibles de arranque de verano y cierre de invierno, con enlace a fundas exteriores CoolerFit.',
      ar: 'مستلزمات بدء الصيف وإغلاق الشتاء مع رابط مباشر لأغطية الحماية الخارجية من CoolerFit.',
    },
    lead: {
      en: 'Group the routine consumables you replace each cooling season into one order — and when shutting down for winter, pair internal draining/cleaning with a proper outdoor weather cover from CoolerFit.',
      es: 'Agrupa los consumibles de cada temporada en un solo pedido y, al cerrar para el invierno, protégelo por fuera con una funda CoolerFit.',
      ar: 'اجمع مستلزمات كل موسم في طلب واحد، وعند إغلاق المبرد في الشتاء أضف غطاء حماية خارجيًا من CoolerFit.',
    },
    metaTitle: {
      en: 'Spring Startup & Winterize Cooler Maintenance Set | EVAPFit',
      es: 'Mantenimiento de temporada e hibernación | EVAPFit',
      ar: 'صيانة بدء الموسم وإغلاق الشتاء للمبرد | EVAPFit',
    },
    metaDesc: {
      en: 'Prepare evaporative coolers for peak summer or winter shutdown with cleaning kits, anti-clogging mesh, sealing strips, drain plugs and CoolerFit weather covers.',
      es: 'Prepara enfriadores evaporativos para verano o invierno con kits de limpieza, malla, burletes, tapones y fundas CoolerFit.',
      ar: 'جهز المبردات التبخيرية للصيف أو الشتاء مع أطقم التنظيف والشبك وشرائط العزل وسدادات التصريف وأغطية CoolerFit.',
    },
    verifyTitle: {
      en: 'Before ordering seasonal consumables',
      es: 'Antes de pedir consumibles de temporada',
      ar: 'قبل طلب المستلزمات الموسمية',
    },
    verifyPoints: {
      en: [
        'Pad size check: the sample cooling pad below is 600 × 300 × 50 mm reference only. For any other size, use the Cooling Pad Size Check & Custom Cut Quote tool.',
        'Anti-clogging mesh is for cooling pads/air intake — NOT the pump inlet strainer.',
        'Outdoor winter/weather covers are sold separately on our sister site CoolerFit (aircoolercover.com).',
      ],
      es: [
        'Medida del panel: el panel abajo (600 × 300 × 50 mm) es solo referencia. Para otras medidas usa la herramienta de corte a medida.',
        'La malla antiobstrucción es para paneles/entrada de aire, NO para la bomba.',
        'Las fundas exteriores de invierno se ofrecen en nuestro sitio hermano CoolerFit (aircoolercover.com).',
      ],
      ar: [
        'مقاس الوسادة: الوسادة أدناه (600×300×50 مم) للمرجعية فقط. لأي مقاس آخر استخدم أداة المقاسات والقص الخاص.',
        'شبكة منع الانسداد مخصصة للوسادات وليس لمدخل المضخة.',
        'الأغطية الخارجية للشتاء متوفرة على موقعنا الشقيق CoolerFit (aircoolercover.com).',
      ],
    },
    relatedLinks: [
      {
        href: '/tools/cooling-pad-size-quote',
        label: {
          en: 'Cooling Pad Size Check & Custom Cut Quote',
          es: 'Verificación de medidas de paneles',
          ar: 'أداة مقاسات وسادات التبريد',
        },
      },
      {
        href: '/blog/how-to-measure-evaporative-cooler-pads',
        label: {
          en: 'How to measure cooler pads',
          es: 'Cómo medir paneles evaporativos',
          ar: 'كيفية قياس وسادات التبريد',
        },
      },
    ],
    items: [
      {
        slug: 'cooling-pad-standard',
        group: 'spring',
        defaultChecked: false,
        defaultQty: 3,
        checkNote: {
          en: '600 × 300 × 50 mm reference — measure your frame first.',
          es: 'Referencia 600 × 300 × 50 mm — mide tu marco primero.',
          ar: 'مرجع 600×300×50 مم — قس الإطار أولًا.',
        },
      },
      {
        slug: 'anti-clogging-mesh-standard',
        group: 'spring',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: 'Cooling pad debris mesh (not for pump inlet).',
          es: 'Malla para paneles (no para entrada de bomba).',
          ar: 'شبكة لحماية الوسادات (ليست لمدخل المضخة).',
        },
      },
      {
        slug: 'cleaning-kit-standard',
        group: 'spring',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: 'Quarterly cleaner, brushes & cloths.',
          es: 'Limpiador, cepillos y paños de mantenimiento.',
          ar: 'منظف وفرش وأقمشة صيانة.',
        },
      },
      {
        slug: 'sealing-strip-replacement-3m',
        group: 'fall',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '3 m EPDM sealing strip roll to stop leaks & drafts.',
          es: 'Rollo EPDM 3 m para sellar fugas y corrientes.',
          ar: 'شريط عزل EPDM بطول 3 م لمنع التسرب والتيارات.',
        },
      },
      {
        slug: 'drain-plug-replacement-pack',
        group: 'fall',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '5 pcs drain plugs (1/2″ NPT + O-ring) for fall draining.',
          es: '5 tapones (1/2″ NPT) para drenado de invierno.',
          ar: '5 سدادات تصريف (1/2″ NPT) لتفريغ الشتاء.',
        },
      },
    ],
  },
  {
    slug: 'motor-capacitor-kit',
    priority: 'P1',
    heroImage: '/images/products/replacement-motor-220v.webp',
    title: {
      en: 'Motor & Run Capacitor Matching Quote Set',
      es: 'Juego de motor y capacitor de marcha (verificación)',
      ar: 'مجموعة المحرك ومكثف التشغيل (للمطابقة)',
    },
    shortDesc: {
      en: 'Pair replacement cooler motors with CBB61 run capacitors, thermal overload protectors, terminal blocks and speed controllers.',
      es: 'Combina motores con capacitores CBB61, protectores térmicos, borneras y controladores.',
      ar: 'اجمع المحركات البديلة مع مكثفات CBB61 وواقيات الحرارة وموصلات الأسلاك ومنظمات السرعة.',
    },
    lead: {
      en: 'When replacing a cooler motor, buyers often need a fresh run capacitor, terminal block or thermal protector in the same shipment. Pick only the parts verified against your motor nameplate.',
      es: 'Al cambiar un motor conviene revisar capacitor, bornera y protector térmico en el mismo envío. Elige solo las piezas verificadas con la placa.',
      ar: 'عند استبدال المحرك غالبًا يلزم مكثف تشغيل جديد وواقي حراري وموصل أسلاك في نفس الشحنة. اختر القطع المطابقة للوحة المحرك فقط.',
    },
    metaTitle: {
      en: 'Air Cooler Motor & CBB61 Capacitor Quote Set | EVAPFit',
      es: 'Juego de motor y capacitor CBB61 | EVAPFit',
      ar: 'مجموعة محرك المبرد ومكثف CBB61 | EVAPFit',
    },
    metaDesc: {
      en: 'Quote evaporative cooler motors with CBB61 capacitors (6 / 8 µF), thermal overload protectors and speed controllers. Always verify µF, voltage and terminal type from the motor nameplate.',
      es: 'Cotiza motores con capacitores CBB61 (6 / 8 µF), protectores térmicos y controladores verificando la placa.',
      ar: 'اطلب عرض سعر لمحركات المبرد مع مكثفات CBB61 وواقيات الحرارة مع تأكيد القيم من اللوحة.',
    },
    verifyTitle: {
      en: 'Electrical safety & nameplate checks (do not guess)',
      es: 'Verificaciones eléctricas de placa (no adivinar)',
      ar: 'فحوصات اللوحة الكهربائية (لا تخمّن)',
    },
    verifyPoints: {
      en: [
        'Always match capacitance (µF), rated AC voltage, tolerance (±5% vs ±20%) and terminal style (lead wire vs spade lug) to the motor nameplate.',
        'Mounting types differ: 220V 750W is B5 (flange mount); 110V 550W is B3 (foot mount). Verify shaft diameter & rotation.',
        'Do not pair a motor with an unverified capacitor. Unsure? Send a clear photo of the motor and capacitor labels via Can’t Find Your Part.',
      ],
      es: [
        'Iguala siempre µF, voltaje AC, tolerancia (±5% vs ±20%) y terminal (cables vs faston) según la placa.',
        'Los montajes varían: 220V 750W es B5 (brida); 110V 550W es B3 (patas).',
        'No combines un capacitor sin confirmar. Si dudas, envía foto de ambas placas.',
      ],
      ar: [
        'طابق السعة (µF) والجهد والتفاوت (±5% أو ±20%) ونوع الأطراف (سلك أو شفرة) مع لوحة المحرك.',
        'نوع التثبيت يختلف: 220V 750W بفلنجة B5؛ و110V 550W بقاعدة B3.',
        'لا تجمع محركًا مع مكثف غير مؤكد — عند الشك أرسل صورة واضحة للوحتين.',
      ],
    },
    excludedNote: {
      en: 'Note: our 1.1 kW industrial motor listing is intentionally excluded from this preset while its nameplate voltage marking (220 V single-phase photo vs 380 V title) is confirmed.',
      es: 'Nota: el motor industrial de 1.1 kW queda fuera de este conjunto mientras se confirma el voltaje de su placa (220 V vs 380 V).',
      ar: 'ملاحظة: تم استبعاد المحرك الصناعي 1.1 kW مؤقتًا لحين تأكيد جهد لوحة البيانات (220V مقابل 380V).',
    },
    relatedLinks: [
      {
        href: '/blog/cbb61-air-cooler-capacitor-selection-guide',
        label: {
          en: 'CBB61 capacitor selection guide',
          es: 'Guía de selección de capacitor CBB61',
          ar: 'دليل اختيار مكثف CBB61',
        },
      },
      {
        href: '/guides/replace-motor',
        label: {
          en: 'Motor replacement guide',
          es: 'Guía de reemplazo de motor',
          ar: 'دليل استبدال المحرك',
        },
      },
    ],
    items: [
      {
        slug: 'replacement-motor-220v',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '220 V / 50 Hz, 750 W, B5 flange mount — calls for 8 µF capacitor.',
          es: '220 V / 50 Hz, 750 W, brida B5 — requiere capacitor 8 µF.',
          ar: '220V / 50Hz بقدرة 750 واط وفلنجة B5 — يتطلب 8 µF.',
        },
      },
      {
        slug: 'cbb61-run-capacitor-8uf-spade',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '8 µF ±5%, 450 VAC, spade terminals — confirm terminal style.',
          es: '8 µF ±5%, 450 VAC, terminales faston — confirmar terminal.',
          ar: '8 µF ±5% و450VAC بأطراف شفرة — أكد نوع الطرف.',
        },
      },
      {
        slug: 'cbb61-run-capacitor-8uf',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '8 µF, 450 VAC — confirm lead type & tolerance on quote.',
          es: '8 µF, 450 VAC — confirmar terminales y tolerancia.',
          ar: '8 µF و450VAC — يؤكد نوع الأطراف والتفاوت.',
        },
      },
      {
        slug: 'replacement-motor-110v',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '110 V / 60 Hz, 550 W, B3 foot mount — verify required µF.',
          es: '110 V / 60 Hz, 550 W, base B3 — verificar µF.',
          ar: '110V / 60Hz بقدرة 550 واط وقاعدة B3 — تحقق من µF.',
        },
      },
      {
        slug: 'motor-capacitor-6uf',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: '6 µF, 450 VAC — match strictly against motor label.',
          es: '6 µF, 450 VAC — coincidir con la placa del motor.',
          ar: '6 µF و450VAC — يجب المطابقة مع لوحة المحرك.',
        },
      },
      {
        slug: 'thermal-overload-protector',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '120 °C auto-reset, 10 A / 250 V — confirm motor amps.',
          es: '120 °C reinicio auto, 10 A / 250 V — confirmar amperaje.',
          ar: '120°C إعادة تلقائية 10A/250V — أكد أمبير المحرك.',
        },
      },
      {
        slug: 'terminal-block-standard',
        defaultChecked: true,
        defaultQty: 1,
        checkNote: {
          en: '12-position, 14–22 AWG, 15 A / 300 V.',
          es: '12 polos, 14–22 AWG, 15 A / 300 V.',
          ar: '12 نقطة، 14–22 AWG، 15A/300V.',
        },
      },
      {
        slug: 'motor-speed-controller-universal',
        defaultChecked: false,
        defaultQty: 1,
        checkNote: {
          en: 'Max 750 W, 110–240 V rotary — confirm motor load & wiring.',
          es: 'Máx 750 W, 110–240 V — confirmar carga y cableado.',
          ar: 'أقصى حمل 750 واط، 110–240V — أكد الحمل والتوصيل.',
        },
      },
    ],
  },
];

export function getKitBySlug(slug: string): KitDefinition | undefined {
  return KITS.find((k) => k.slug === slug);
}

export const COOLERFIT_URL = 'https://aircoolercover.com';
