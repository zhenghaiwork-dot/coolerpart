export type HubLocale = 'en' | 'ar' | 'es';

export interface HubResourceRef {
  kind: 'guide' | 'post';
  slug: string;
}

export interface HubRichLink {
  label: Record<HubLocale, string>;
  href: string;
}

export interface HubSystemContent {
  bannerTag: Record<HubLocale, string>;
  bannerTitle: Record<HubLocale, string>;
  bannerCutouts: { src: string; alt: string; sizeClass: string }[];
  subheading: Record<HubLocale, string>;
  /** Paragraph 1 & 2 support lightweight inline placeholders: {{link1}}, {{link2}}, {{link3}}, {{link4}} */
  introP1: Record<HubLocale, string>;
  introP2: Record<HubLocale, string>;
  introLinks: Record<string, HubRichLink>;
  compatPath: string;
  primaryGuide: { kind: 'guide' | 'post'; slug: string };
  resources: HubResourceRef[];
  faqs: Record<HubLocale, { question: string; answer: string }[]>;
}

export const systemHubContent: Record<string, HubSystemContent> = {
  'water-system': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Water System\nParts', ar: 'قطع نظام\nالمياه', es: 'Sistema de\nAgua' },
    bannerCutouts: [
      { src: '/images/tiles/water-system.webp', alt: 'Replacement submersible water pump', sizeClass: 'h-36 w-44 sm:h-44 sm:w-52 lg:h-48 lg:w-56' },
      { src: '/images/tiles/filtration.webp', alt: '40 mesh water strainer filter', sizeClass: 'h-32 w-40 sm:h-36 sm:w-44 lg:h-40 lg:w-48 hidden sm:block' },
      { src: '/images/tiles/valves.webp', alt: 'Drain ball valve', sizeClass: 'h-28 w-36 sm:h-32 sm:w-40 lg:h-36 lg:w-44 hidden lg:block' },
    ],
    subheading: {
      en: 'Keep circulation reliable — match pumps, valves, filters & fittings by thread, voltage & flow',
      ar: 'حافظ على استقرار دورة المياه — طابق المضخات والصمامات والفلاتر حسب التوصيل والجهد والتدفق',
      es: 'Mantenga una circulación estable — compare bombas, válvulas, filtros y conexiones por rosca, voltaje y caudal',
    },
    introP1: {
      en: 'A single worn water pump, clogged 40-mesh strainer, or leaking float valve shuts down cooling across an entire evaporative unit. Whether you service portable room coolers or cabinet units, EVAPFit organizes 37 compatible water-side components across 7 sub-categories — from 110V/60Hz and 220V/50Hz submersible pumps (up to 2.5 m head, 2,000 L/h) to 1/4" and 1/2" valves, 50-micron filter cartridges, and 600 mm distribution manifolds.',
      ar: 'توقف مضخة المياه أو انسداد مصفاة 40 شبكة أو تسرب صمام العوامة يوقف التبريد في المبرد بالكامل. توفر EVAPFit 37 قطعة متوافقة ضمن 7 فئات فرعية — من مضخات 110V/60Hz و220V/50Hz (حتى رفع 2.5 م وتدفق 2,000 لتر/ساعة) إلى صمامات 1/4" و1/2" وخراطيش 50 ميكرون ومشعبات توزيع 600 مم.',
      es: 'Una bomba desgastada, un colador de 40 mallas obstruido o una válvula de flotador con fugas detiene el enfriamiento del equipo. EVAPFit reúne 37 piezas compatibles en 7 subcategorías — desde bombas de 110V/60Hz y 220V/50Hz (hasta 2.5 m de altura y 2,000 L/h) hasta válvulas de 1/4" y 1/2", cartuchos de 50 micras y múltiples de 600 mm.',
    },
    introP2: {
      en: 'No OEM model number is required: verify fit using {{link1}}, consult our step-by-step {{link2}}, or compare every SKU in the {{link3}}. Need to validate thread pitch or flow before a bulk run? {{link4}} or send a photo directly to our Ningbo team.',
      ar: 'لا تحتاج إلى رقم موديل الشركة المصنعة: تحقق من التوافق عبر {{link1}}، أو راجع {{link2}}، أو قارن جميع القطع في {{link3}}. هل تريد تجربة قطعة قبل الطلب الكبير؟ {{link4}} أو أرسل صورة مباشرة لفريقنا في نينغبو.',
      es: 'No necesita número de modelo OEM: verifique el ajuste mediante {{link1}}, consulte nuestra {{link2}} o compare cada pieza en la {{link3}}. ¿Necesita validar antes de un pedido por volumen? {{link4}} o envíe una foto a nuestro equipo en Ningbo.',
    },
    introLinks: {
      link1: {
        label: { en: 'interface & thread matching', ar: 'المطابقة حسب الواجهة واللولب', es: 'compatibilidad por interfaz y rosca' },
        href: '/compatibility/interface',
      },
      link2: {
        label: { en: 'water pump replacement guide', ar: 'دليل استبدال مضخة المياه', es: 'guía de reemplazo de bomba' },
        href: '/guides/replace-water-pump',
      },
      link3: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=water-system',
      },
      link4: {
        label: { en: 'Request an evaluation sample', ar: 'اطلب عينة للتقييم', es: 'Solicite una muestra de evaluación' },
        href: '/sample-request',
      },
    },
    compatPath: '/compatibility/interface',
    primaryGuide: { kind: 'guide', slug: 'replace-water-pump' },
    resources: [
      { kind: 'post', slug: 'how-to-choose-replacement-water-pump' },
      { kind: 'post', slug: 'float-valve-vs-auto-drain-valve-guide' },
      { kind: 'guide', slug: 'replace-water-pump' },
      { kind: 'guide', slug: 'nozzle-clogging' },
      { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
    ],
    faqs: {
      en: [
        {
          question: 'Can I match a replacement water pump without knowing the cooler brand or model?',
          answer: 'Yes. Measure the outlet port connection (for example 1/2" threaded or push-fit), confirm voltage and frequency (110V/60Hz vs. 220V/50Hz), check head height and flow rate (such as 2.5 m / 2,000 L/h), and verify pump footprint inside the sump.',
        },
        {
          question: 'What is the difference between the 110V and 220V replacement water pumps?',
          answer: 'The 110V/60Hz model targets North American and similar 110V–120V grids, while the 220V/50Hz model suits 220V–240V markets. Both listed standard pumps deliver 15W, 2.5 m max head, and 2,000 L/h flow — always match your local supply voltage before ordering.',
        },
        {
          question: 'Which strainer or filter cartridge helps prevent nozzle clogging?',
          answer: 'Pair an intake 40-mesh strainer screen on the pump suction side with a replaceable 50-micron PP melt-blown cartridge (250 mm length) in recirculating lines to capture mineral flakes and airborne dust before they reach distribution headers and nozzles.',
        },
        {
          question: 'How do float valves differ from solenoid valves in evaporative coolers?',
          answer: 'A mechanical float valve automatically opens and closes water inlet supply based on tank water level with no power required. A normally closed 110V/60Hz solenoid valve integrates with an electronic control board or level sensor for automated fill and shutoff.',
        },
        {
          question: 'What is the typical MOQ for water system spare parts?',
          answer: 'Minimum order quantities vary by SKU: replacement water pumps and 15L sump tanks start at 10 pcs, distribution manifolds and solenoid valves at 20 pcs, float valves and pump seal kits at 50 pcs, and small fittings or gaskets from 100–500 pcs.',
        },
        {
          question: 'Can I consolidate pumps, valves, hoses, and UV-C modules into one shipment?',
          answer: 'Yes. You can add mixed SKUs across all sub-categories into a single Inquiry List and request a consolidated quotation shipped from Ningbo, Zhejiang, China.',
        },
      ],
      ar: [
        {
          question: 'هل يمكنني مطابقة مضخة مياه بديلة دون معرفة الموديل أو العلامة التجارية؟',
          answer: 'نعم. قم بقياس مخرج المياه (مثل لولب 1/2" أو توصيل دفع)، وتحقق من الجهد والتردد (110V/60Hz أو 220V/50Hz)، وارتفاع الضخ ومعدل التدفق (مثل 2.5 م / 2,000 لتر/ساعة)، وأبعاد القاعدة داخل الخزان.',
        },
        {
          question: 'ما الفرق بين مضخة المياه 110V ومضخة 220V؟',
          answer: 'مضخة 110V/60Hz مخصصة لشبكات 110–120 فولت، بينما 220V/50Hz مخصصة لأسواق 220–240 فولت. كلا الموديلين القياسيين بقدرة 15 واط ورفع أقصى 2.5 م وتدفق 2,000 لتر/ساعة — يجب دائماً مطابقة جهد الكهرباء المحلي.',
        },
        {
          question: 'ما المصفاة أو الفلتر المناسب لمنع انسداد الفوهات؟',
          answer: 'استخدم مصفاة سحب 40 شبكة عند مدخل المضخة مع خرطوشة PP بفلترة 50 ميكرون (طول 250 مم) في خطوط التدوير لحجز الرواسب المعدنية والغبار قبل وصولها إلى الموزع والفوهات.',
        },
        {
          question: 'ما الفرق بين صمام العوامة وصمام الملف اللولبي (Solenoid)؟',
          answer: 'صمام العوامة يعمل ميكانيكياً للحفاظ على مستوى المياه دون كهرباء، بينما الصمام اللولبي 110V/60Hz المغلق طبيعياً يتصل بلوحة التحكم أو حساس المستوى للتحكم الإلكتروني بالتعبئة.',
        },
        {
          question: 'ما هو الحد الأدنى للطلب (MOQ) لقطع نظام المياه؟',
          answer: 'يختلف حسب القطعة: المضخات وخزانات 15 لتر تبدأ من 10 قطع، والمشعبات والصمامات اللولبية من 20 قطعة، وصمامات العوامة وأطقم الموانع من 50 قطعة، والوصلات الصغيرة والحشيات من 100 إلى 500 قطعة.',
        },
        {
          question: 'هل يمكن تجميع المضخات والصمامات والخراطيم ووحدات UV-C في شحنة واحدة؟',
          answer: 'نعم. يمكنك إضافة عدة قطع متنوعة إلى قائمة الاستفسار وطلب عرض سعر مجمّع للشحن من نينغبو، تشجيانغ، الصين.',
        },
      ],
      es: [
        {
          question: '¿Puedo encontrar una bomba de agua compatible sin conocer la marca o el modelo?',
          answer: 'Sí. Mida la conexión de salida (por ejemplo rosca 1/2" o push-fit), confirme voltaje y frecuencia (110V/60Hz frente a 220V/50Hz), verifique altura máxima y caudal (p. ej. 2.5 m / 2,000 L/h) y el espacio en el depósito.',
        },
        {
          question: '¿Cuál es la diferencia entre las bombas de 110V y 220V?',
          answer: 'El modelo 110V/60Hz corresponde a redes de 110–120V y el 220V/50Hz a mercados de 220–240V. Ambas bombas estándar ofrecen 15W, 2.5 m de altura máxima y 2,000 L/h — verifique siempre el voltaje local.',
        },
        {
          question: '¿Qué colador o cartucho ayuda a evitar que se tapen las boquillas?',
          answer: 'Combine un colador de 40 mallas en la succión con un cartucho de polipropileno fundido de 50 micras (250 mm) en la línea de recirculación para retener sedimentos y sarro antes de llegar a las boquillas.',
        },
        {
          question: '¿En qué se diferencia una válvula de flotador de una válvula solenoide?',
          answer: 'La válvula de flotador regula mecánicamente el nivel del depósito sin energía eléctrica. La válvula solenoide normalmente cerrada de 110V/60Hz se conecta a un tablero o sensor de nivel para llenado automatizado.',
        },
        {
          question: '¿Cuál es el MOQ típico para repuestos del sistema de agua?',
          answer: 'Varía según SKU: bombas y tanques de 15 L desde 10 pzas, múltiples y solenoides desde 20 pzas, válvulas de flotador y sellos desde 50 pzas, y conexiones o juntas desde 100–500 pzas.',
        },
        {
          question: '¿Puedo consolidar bombas, válvulas, mangueras y módulos UV-C en un solo envío?',
          answer: 'Sí. Agregue varios SKUs a una sola lista de consulta y solicite una cotización consolidada desde Ningbo, Zhejiang, China.',
        },
      ],
    },
  },

  'evaporation-system': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Evaporation\nSystem Parts', ar: 'قطع نظام\nالتبخير', es: 'Sistema de\nEvaporación' },
    bannerCutouts: [
      { src: '/images/tiles/evaporation-system.webp', alt: 'Cross-fluted cellulose cooling pad', sizeClass: 'h-36 w-48 sm:h-44 sm:w-56 lg:h-48 lg:w-64' },
    ],
    subheading: {
      en: 'Restore airflow & cooling efficiency — match pads, frames, distributors & splash control by size',
      ar: 'استعد كفاءة التبريد وتدفق الهواء — طابق الوسادات والإطارات والموزعات حسب المقاس',
      es: 'Recupere eficiencia de enfriamiento — compare paneles, marcos, distribuidores y deflectores por medida',
    },
    introP1: {
      en: 'Cooling media performance depends on uniform pad wetting, clean flute channels, and reliable splash containment. EVAPFit supplies 11 evaporation-side SKUs spanning 4 sub-categories — led by 600 × 300 × 50 mm cross-fluted cellulose pads (45/45° flute angle), matching pad frames, 600 mm PVC water distributors (25 mm hole spacing), 150° spray nozzles, 40-mesh anti-clog screens, and drift eliminators.',
      ar: 'تعتمد كفاءة التبخير على الترطيب المتساوي للوسادة ونظافة القنوات ومنع تطاير الرذاذ. توفر EVAPFit 11 قطعة ضمن 4 فئات فرعية — منها وسادات السليلوز 600 × 300 × 50 مم (زاوية 45/45°)، وإطارات الوسادات، وموزعات المياه بطول 600 مم (مسافة فتحات 25 مم)، وفوهات الرش 150°، وشبكات 40 شبكة.',
      es: 'La eficiencia evaporativa depende de un humedecimiento uniforme, canales limpios y control de salpicaduras. EVAPFit ofrece 11 SKUs en 4 subcategorías — incluyendo paneles de celulosa de 600 × 300 × 50 mm (ángulo 45/45°), marcos, distribuidores de 600 mm (paso de 25 mm), boquillas de 150° y mallas de 40 mallas.',
    },
    introP2: {
      en: 'Before ordering, follow our {{link1}}, double-check frame clearance via {{link2}}, or diagnose dry streaks using our {{link3}}. All SKUs can be reviewed in the {{link4}}.',
      ar: 'قبل الطلب راجع {{link1}}، وتحقق من مقاسات الإطار عبر {{link2}}، أو عالج ضعف توزيع المياه عبر {{link3}}. يمكنك مقارنة كل القطع في {{link4}}.',
      es: 'Antes de ordenar siga nuestra {{link1}}, verifique holguras con {{link2}} o resuelva rayas secas con nuestra {{link3}}. Compare todo en la {{link4}}.',
    },
    introLinks: {
      link1: {
        label: { en: 'cooling pad measurement guide', ar: 'دليل قياس وسادات التبريد', es: 'guía para medir paneles evaporativos' },
        href: '/blog/how-to-measure-evaporative-cooler-pads',
      },
      link2: {
        label: { en: 'dimension matching', ar: 'المطابقة حسب الأبعاد', es: 'compatibilidad por dimensiones' },
        href: '/compatibility/dimensions',
      },
      link3: {
        label: { en: 'nozzle clogging repair guide', ar: 'دليل علاج انسداد الفوهات', es: 'guía para destapar boquillas' },
        href: '/guides/nozzle-clogging',
      },
      link4: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=evaporation-system',
      },
    },
    compatPath: '/compatibility/dimensions',
    primaryGuide: { kind: 'post', slug: 'how-to-measure-evaporative-cooler-pads' },
    resources: [
      { kind: 'post', slug: 'how-to-measure-evaporative-cooler-pads' },
      { kind: 'guide', slug: 'nozzle-clogging' },
      { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
    ],
    faqs: {
      en: [
        {
          question: 'How do I measure a replacement evaporative cooling pad?',
          answer: 'Measure the old pad inside its frame in millimeters for height, width, and thickness (for example 600 × 300 × 50 mm). Always measure the opening of the frame itself if the old pad has sagged or shrunk.',
        },
        {
          question: 'What does 45/45° flute angle mean on a cellulose pad?',
          answer: 'It describes the symmetric cross-fluted angle that mixes incoming hot air and descending water across the pad thickness for steady wetting and even airflow resistance.',
        },
        {
          question: 'Why are some sections of my cooling pad staying dry?',
          answer: 'Dry streaks usually come from clogged holes in the 600 mm water distributor bar, worn spray nozzles, mineral scale, or low pump flow. Inspect and clean the distributor bar and add a 40-mesh debris screen upstream.',
        },
        {
          question: 'When should I use a water eliminator or splash curtain?',
          answer: 'S-curve PVC drift eliminators stop fine water droplets from entering the blower airflow, while 1 mm PVC splash curtains and snap-fit baffles keep water contained inside the wet section.',
        },
        {
          question: 'Can I request custom pad sizes for bulk OEM orders?',
          answer: 'Yes. Share exact height, width, thickness, frame requirement, and quantity through our Inquiry form or OEM page for custom sizing and quotation from Ningbo.',
        },
        {
          question: 'What is the typical MOQ for evaporation system parts?',
          answer: 'Cooling pad frames, distributors, and eliminators start at 30 pcs; standard cooling pads, baffles, and splash curtains start at 50 pcs; nozzles and 40-mesh screens start at 200 pcs.',
        },
      ],
      ar: [
        {
          question: 'كيف أقيس وسادة التبريد البديلة بشكل صحيح؟',
          answer: 'قم بقياس الارتفاع والعرض والسماكة بالمليمتر (مثل 600 × 300 × 50 مم). إذا كانت الوسادة القديمة منكمشة، قم بقياس فتحة الإطار نفسه مباشرة.',
        },
        {
          question: 'ماذا تعني زاوية القنوات 45/45° في وسادة السليلوز؟',
          answer: 'تشير إلى زاوية التموج المتقاطع التي تضمن تلامساً متساوياً بين الهواء الداخل والمياه الهابطة مع مقاومة هواء متوازنة.',
        },
        {
          question: 'لماذا تبقى أجزاء من وسادة التبريد جافة أثناء التشغيل؟',
          answer: 'غالباً بسبب انسداد فتحات موزع المياه 600 مم أو تآكل الفوهات أو تراكم الأملاح أو ضعف تدفق المضخة. افحص الموزع واستخدم شبكة 40 شبكة أمام المدخل.',
        },
        {
          question: 'متى أحتاج إلى مزيل الرذاذ أو ستارة الرذاذ؟',
          answer: 'يمنع مزيل الرذاذ (S-Curve PVC) خروج قطرات المياه مع تيار الهواء نحو المروحة، بينما تحفظ ستارة PVC بسمك 1 مم المياه داخل حجرة التبخير.',
        },
        {
          question: 'هل يمكن طلب مقاسات وسادات مخصصة لطلبات الجملة OEM؟',
          answer: 'نعم، أرسل الأبعاد الدقيقة والسماكة والكمية عبر صفحة طلب السعر أو OEM للحصول على عرض سعر مخصص.',
        },
        {
          question: 'ما الحد الأدنى للطلب (MOQ) لقطع نظام التبخير؟',
          answer: 'تبدأ الإطارات والموزعات ومزيلات الرذاذ من 30 قطعة، والوسادات القياسية وستائر الرذاذ من 50 قطعة، والفوهات وشبكات منع الانسداد من 200 قطعة.',
        },
      ],
      es: [
        {
          question: '¿Cómo mido un panel de enfriamiento evaporativo de repuesto?',
          answer: 'Mida alto, ancho y espesor en milímetros (p. ej. 600 × 300 × 50 mm). Si el panel anterior está deformado, mida directamente el hueco interior del marco.',
        },
        {
          question: '¿Qué significa el ángulo de flauta 45/45° en un panel de celulosa?',
          answer: 'Indica el ángulo simétrico de las celdas cruzadas que favorece un contacto homogéneo entre el aire entrante y el agua descendente con caída de presión equilibrada.',
        },
        {
          question: '¿Por qué quedan zonas secas en el panel evaporativo?',
          answer: 'Normalmente se debe a orificios tapados en el distribuidor de 600 mm, boquillas obstruidas por sarro o bajo caudal de bomba. Limpie el distribuidor y utilice malla de 40 mallas.',
        },
        {
          question: '¿Cuándo conviene instalar un eliminador de gotas o cortina anti-salpicaduras?',
          answer: 'El eliminador PVC perfil S evita el arrastre de agua hacia el ventilador, mientras que la cortina de 1 mm y el deflector contienen las salpicaduras dentro de la cámara húmeda.',
        },
        {
          question: '¿Pueden fabricar paneles en medidas especiales para OEM?',
          answer: 'Sí. Envíe alto, ancho, espesor y volumen requerido en el formulario de cotización o página OEM.',
        },
        {
          question: '¿Cuál es el MOQ típico del sistema de evaporación?',
          answer: 'Marcos, distribuidores y eliminadores desde 30 pzas; paneles estándar, deflectores y cortinas desde 50 pzas; boquillas y mallas desde 200 pzas.',
        },
      ],
    },
  },

  'air-system': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Air System\nParts', ar: 'قطع نظام\nالهواء', es: 'Sistema de\nAire' },
    bannerCutouts: [
      { src: '/images/tiles/air-system.webp', alt: 'Centrifugal blower wheel', sizeClass: 'h-36 w-44 sm:h-44 sm:w-52 lg:h-48 lg:w-56' },
      { src: '/images/tiles/fan-blowers.webp', alt: 'Fan blower motor 110V', sizeClass: 'h-32 w-40 sm:h-36 sm:w-44 lg:h-40 lg:w-48 hidden sm:block' },
    ],
    subheading: {
      en: 'Restore airflow balance & quiet operation — match wheels, housings, bearings & louvers by bore & size',
      ar: 'استعد توازن تدفق الهواء والهدوء — طابق المراوح والأغلفة والمحامل والفتحات حسب قطر العمود والمقاس',
      es: 'Recupere caudal y silencio — compare ruedas, carcasas, cojinetes y persianas por eje y dimensiones',
    },
    introP1: {
      en: 'Air delivery issues—weak throw, shaft rattle, or cabinet vibration—usually trace back to an out-of-balance blower wheel, worn pillow-block bearing, or mismatched motor mount. EVAPFit offers 11 air-side SKUs across 3 sub-categories, including 250 mm galvanized centrifugal fan wheels (80 mm width, 12 mm bore), volute housings, UC201 bearing blocks, bell-mouth inlet rings, a 250W 110V/60Hz B3 blower motor, 400 mm steel guards, and 400 × 200 mm ABS louvers.',
      ar: 'غالباً ما ترتبط مشاكل ضعف دفع الهواء أو الضوضاء بعجلة مروحة غير متوازنة أو محمل تالف أو محرك غير مطابق. توفر EVAPFit 11 قطعة ضمن 3 فئات فرعية تشمل عجلات مروحة مجلفنة 250 مم (فتحة عمود 12 مم)، وأغلفة حلزونية، ومحامل UC201، وحلقات مدخل 250 مم، ومحرك مروحة 250 واط 110V/60Hz، وواقي 400 مم، ومخرج هواء 400 × 200 مم.',
      es: 'Los problemas de caudal bajo, vibración o ruido suelen originarse en una rueda desbalanceada, un cojinete desgastado o un motor incompatible. EVAPFit ofrece 11 SKUs en 3 subcategorías: ruedas centrífugas galvanizadas de 250 mm (eje 12 mm), volutas, chumaceras UC201, anillos de entrada, motor de 250W 110V/60Hz, rejilla de 400 mm y persiana ABS de 400 × 200 mm.',
    },
    introP2: {
      en: 'Confirm wheel bore, shaft diameter, and opening geometry with {{link1}}, walk through motor swap safety in our {{link2}}, or compare all specifications inside the {{link3}}.',
      ar: 'تحقق من قطر العمود ومقاسات الفتحة عبر {{link1}}، وراجع خطوات استبدال المحرك في {{link2}}، أو قارن جميع المواصفات داخل {{link3}}.',
      es: 'Confirme diámetro de eje y medidas con {{link1}}, siga los pasos de seguridad en la {{link2}} o compare cada especificación en la {{link3}}.',
    },
    introLinks: {
      link1: {
        label: { en: 'dimension compatibility matching', ar: 'المطابقة حسب الأبعاد', es: 'compatibilidad por dimensiones' },
        href: '/compatibility/dimensions',
      },
      link2: {
        label: { en: 'fan motor replacement guide', ar: 'دليل استبدال محرك المروحة', es: 'guía de reemplazo de motor' },
        href: '/guides/replace-motor',
      },
      link3: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=air-system',
      },
    },
    compatPath: '/compatibility/dimensions',
    primaryGuide: { kind: 'guide', slug: 'replace-motor' },
    resources: [
      { kind: 'post', slug: 'axial-fan-blade-diameter-bore-rotation-guide' },
      { kind: 'post', slug: 'ucp204-12-vs-ucp204-6204rs-2rz-bearings' },
      { kind: 'guide', slug: 'replace-motor' },
      { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
    ],
    faqs: {
      en: [
        {
          question: 'Which dimensions must I check before ordering a centrifugal blower wheel?',
          answer: 'Measure outer wheel diameter (e.g. 250 mm), blade width (e.g. 80 mm), shaft bore diameter (e.g. 12 mm), and rotation direction so it clears the existing volute housing and inlet ring.',
        },
        {
          question: 'Does the UC201 bearing block fit a 12 mm blower shaft?',
          answer: 'Yes. The listed pillow-block bearing unit (UC201) is specified for a 12 mm shaft diameter to match the 250 mm centrifugal wheel.',
        },
        {
          question: 'How do I select a replacement fan/blower motor mount?',
          answer: 'Verify mounting pattern (such as B3 foot mount), supply voltage/frequency (110V/60Hz), wattage (250W), RPM (900 rpm), and shaft diameter against the old nameplate and bracket.',
        },
        {
          question: 'Why is a bell-mouth inlet ring important on centrifugal blowers?',
          answer: 'The curved 250 mm galvanized steel inlet ring guides air smoothly into the wheel eye, reducing turbulence, noise, and air bypass around the wheel.',
        },
        {
          question: 'How do I size replacement outlet louvers and fan guards?',
          answer: 'Match the cabinet cutout dimensions for louvers (400 × 200 mm ABS) and outer bolt/ring diameter for steel wire safety guards (400 mm).',
        },
        {
          question: 'What is the typical MOQ for air system parts?',
          answer: 'Fan blower motors and centrifugal housings start at 10 pcs; wheels, inlet rings, and louvers at 20 pcs; bearing blocks and wire guards at 30 pcs.',
        },
      ],
      ar: [
        {
          question: 'ما المقاسات الأساسية قبل طلب عجلة مروحة طاردة مركزية؟',
          answer: 'قم بقياس القطر الخارجي (مثل 250 مم) وعرض الريش (80 مم) وقطر فتحة العمود (12 مم) واتجاه الدوران لضمان التطابق مع الهيكل الحلزوني.',
        },
        {
          question: 'هل تتوافق كتلة المحمل UC201 مع عمود 12 مم؟',
          answer: 'نعم، كتلة المحمل UC201 مخصصة لقطر عمود 12 مم لتتوافق مباشرة مع عجلة المروحة الطاردة المركزية 250 مم.',
        },
        {
          question: 'كيف أختار قاعدة تثبيت محرك المروحة البديل؟',
          answer: 'تحقق من نوع التثبيت (مثل قاعدة B3)، والجهد والتردد (110V/60Hz)، والقدرة (250W)، والسرعة (900 rpm)، وقطر العمود.',
        },
        {
          question: 'ما أهمية حلقة المدخل (Inlet Ring) بقطر 250 مم؟',
          answer: 'توجه الهواء بسلاسة إلى مدخل العجلة لتقليل الاضطراب والضوضاء وتسرب الهواء حول الحافة.',
        },
        {
          question: 'كيف أحدد مقاس فتحات التهوية وواقي المروحة؟',
          answer: 'طابق فتحة الخزانة لشبكة المخرج (400 × 200 مم ABS) وقطر التثبيت الخارجي لواقي السلك الفولاذي (400 مم).',
        },
        {
          question: 'ما الحد الأدنى للطلب (MOQ) لقطع نظام الهواء؟',
          answer: 'تبدأ المحركات والأغلفة الحلزونية من 10 قطع، والعجلات وحلقات المدخل والفتحات من 20 قطعة، والمحامل والواقيات من 30 قطعة.',
        },
      ],
      es: [
        {
          question: '¿Qué medidas debo confirmar antes de pedir una rueda centrífuga?',
          answer: 'Mida diámetro exterior (p. ej. 250 mm), ancho de álabes (80 mm), diámetro de eje (12 mm) y sentido de giro para asegurar ajuste dentro de la voluta.',
        },
        {
          question: '¿La chumacera UC201 es compatible con ejes de 12 mm?',
          answer: 'Sí. El bloque de cojinete UC201 está especificado para eje de 12 mm y coincide con la rueda centrífuga de 250 mm.',
        },
        {
          question: '¿Cómo verifico el montaje de un motor de soplador?',
          answer: 'Confirme base de montaje (p. ej. B3), voltaje/frecuencia (110V/60Hz), potencia (250W), RPM (900 rpm) y diámetro del eje frente a la placa original.',
        },
        {
          question: '¿Para qué sirve el anillo de entrada (bell-mouth) de 250 mm?',
          answer: 'Canaliza el aire de forma suave hacia el ojo de la rueda, reduciendo turbulencia, ruido y recirculación interna.',
        },
        {
          question: '¿Cómo elijo persianas de salida y guardas de ventilador?',
          answer: 'Compare el corte del gabinete para persianas ABS (400 × 200 mm) y el diámetro exterior de montaje para guardas metálicas (400 mm).',
        },
        {
          question: '¿Cuál es el MOQ típico del sistema de aire?',
          answer: 'Motores de soplador y carcasas desde 10 pzas; ruedas, anillos y persianas desde 20 pzas; chumaceras y guardas desde 30 pzas.',
        },
      ],
    },
  },

  'electrical-controls': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Electrical &\nControls', ar: 'الكهرباء\nوالتحكم', es: 'Eléctrico y\nControles' },
    bannerCutouts: [
      { src: '/images/tiles/motors-caps.webp', alt: 'Replacement drive motor 220V', sizeClass: 'h-36 w-44 sm:h-44 sm:w-52 lg:h-48 lg:w-56' },
      { src: '/images/tiles/electrical-controls.webp', alt: 'Universal control board', sizeClass: 'h-32 w-40 sm:h-36 sm:w-44 lg:h-40 lg:w-48 hidden sm:block' },
    ],
    subheading: {
      en: 'Verify voltage, wattage, RPM & mounting before ordering — motors, capacitors, boards, relays & sensors',
      ar: 'تحقق من الجهد والقدرة والسرعة والتثبيت قبل الطلب — محركات ومكثفات ولوحات تحكم ومرحلات وحساسات',
      es: 'Confirme voltaje, potencia, RPM y montaje — motores, capacitores, tableros, relés y sensores',
    },
    introP1: {
      en: 'Electrical replacements leave zero room for guesswork: a mismatched voltage, capacitor rating, or flange pattern prevents installation or damages windings. EVAPFit organizes 18 electrical & control SKUs across 4 sub-categories — covering 110V/60Hz 550W B3 and 220V/50Hz 750W B5 drive motors, 6 µF 450V AC run capacitors, 750W speed controllers, universal control boards, 30A/3P contactors, NTC 10KΩ sensors, reed-switch float sensors, fuses, and pre-crimped wiring harnesses.',
      ar: 'لا مجال للتخمين في القطع الكهربائية لأن اختلاف الجهد أو المكثف أو قاعدة التثبيت قد يتلف المحرك. توفر EVAPFit 18 قطعة ضمن 4 فئات فرعية — تشمل محركات 550W 110V/60Hz B3 و750W 220V/50Hz B5، ومكثفات 6µF 450V، ومتحكمات سرعة 750W، ولوحات تحكم شاملة، وكونتاكتورات 30A/3P، وحساسات NTC 10KΩ، وحزم أسلاك.',
      es: 'Los repuestos eléctricos no admiten suposiciones: un voltaje, capacitor o brida incorrectos pueden dañar el bobinado. EVAPFit organiza 18 SKUs en 4 subcategorías — motores 550W 110V/60Hz B3 y 750W 220V/50Hz B5, capacitores 6 µF 450V, controladores de 750W, tableros universales, contactores 30A/3P, sensores NTC 10KΩ y arneses.',
    },
    introP2: {
      en: 'Cross-check nameplate values via {{link1}}, follow lock-out/tag-out safety in our {{link2}}, or compare every electrical rating side by side inside the {{link3}}. Installation must be performed by qualified personnel.',
      ar: 'طابق بيانات اللوحة عبر {{link1}}، والتزم بإجراءات السلامة في {{link2}}، أو قارن جميع القيم الكهربائية داخل {{link3}}. يجب أن يتم التركيب بواسطة فني مؤهل.',
      es: 'Verifique los datos de placa con {{link1}}, revise la seguridad en nuestra {{link2}} o compare cada parámetro en la {{link3}}. La instalación debe realizarla personal calificado.',
    },
    introLinks: {
      link1: {
        label: { en: 'electrical matching', ar: 'المطابقة الكهربائية', es: 'compatibilidad eléctrica' },
        href: '/compatibility/electrical',
      },
      link2: {
        label: { en: 'motor replacement guide', ar: 'دليل استبدال المحرك', es: 'guía de reemplazo de motor' },
        href: '/guides/replace-motor',
      },
      link3: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=electrical-controls',
      },
    },
    compatPath: '/compatibility/electrical',
    primaryGuide: { kind: 'guide', slug: 'replace-motor' },
    resources: [
      { kind: 'post', slug: 'cbb61-air-cooler-capacitor-selection-guide' },
      { kind: 'guide', slug: 'replace-motor' },
      { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
    ],
    faqs: {
      en: [
        {
          question: 'What is the difference between B3 and B5 motor mounting?',
          answer: 'B3 uses horizontal base feet bolted to a frame bracket (such as the 110V/60Hz 550W motor), while B5 uses a face-mounted circular flange (such as the 220V/50Hz 750W motor). They are not interchangeable without modifying brackets.',
        },
        {
          question: 'Can I replace a run capacitor with a higher or lower µF rating?',
          answer: 'No — match both capacitance (e.g. 6 µF) and voltage rating equal to or above the original (e.g. 450V AC). Incorrect capacitance causes overheating, poor starting torque, or premature motor failure.',
        },
        {
          question: 'What functions does the universal 110V control board support?',
          answer: 'The listed universal 110V/60Hz control board manages pump, fan, and fill outputs with LED status indication. Verify terminal load ratings and wiring diagram before retrofitting an older unit.',
        },
        {
          question: 'How do thermal overload protectors protect evaporative cooler motors?',
          answer: 'Rated at 10A / 250V, the listed auto-reset thermal protector trips at 120°C to interrupt current during locked-rotor or overheating events and resets once cooled.',
        },
        {
          question: 'What sensors are used for water level and temperature monitoring?',
          answer: 'We list a side-mount reed-switch magnetic float sensor with selectable NC/NO output for water level detection, and an NTC 10KΩ thermistor (-40 to 125°C, 1 m cable) for temperature sensing.',
        },
        {
          question: 'Who should install electrical replacement components?',
          answer: 'Motors, capacitors, control boards, contactors, fuses, and harnesses carry mains voltage and must be verified and installed by qualified technicians in compliance with local electrical codes.',
        },
      ],
      ar: [
        {
          question: 'ما الفرق بين تثبيت المحرك B3 و B5؟',
          answer: 'B3 يثبت بأرجل سفلية على قاعدة (مثل محرك 550W 110V)، بينما B5 يثبت عبر فلنجة دائرية أمامية (مثل محرك 750W 220V). لا يمكن التبديل بينهما دون تعديل القاعدة.',
        },
        {
          question: 'هل يمكن استبدال مكثف التشغيل بقيمة ميكروفاراد (µF) مختلفة؟',
          answer: 'لا. يجب مطابقة السعة (مثل 6 µF) والجهد (450V AC أو أعلى) تماماً لمنع سخونة المحرك أو ضعف عزم البدء.',
        },
        {
          question: 'ما الوظائف التي تدعمها لوحة التحكم الشاملة 110V؟',
          answer: 'تدعم التحكم في المضخة والمروحة وصمام التعبئة مع مؤشرات LED عند جهد 110V/60Hz. يجب مراجعة مخطط التوصيل والتيار قبل التركيب.',
        },
        {
          question: 'كيف يحمي الواقي الحراري محرك المبرد؟',
          answer: 'الواقي الحراري بقدرة 10A/250V يفصل الدائرة تلقائياً عند 120°C عند ارتفاع الحرارة أو انحشار الدوار ويعيد التشغيل بعد التبريد.',
        },
        {
          question: 'ما الحساسات المتوفرة لمستوى المياه ودرجة الحرارة؟',
          answer: 'حساس مستوى مغناطيسي جانبي بمخرج NC/NO قابل للاختيار، وحساس حرارة NTC 10KΩ بمدى -40 إلى 125°C مع كابل بطول 1 متر.',
        },
        {
          question: 'من يجب أن يقوم بتركيب القطع الكهربائية؟',
          answer: 'يجب فحص وتركيب جميع المكونات الكهربائية من قبل فني مؤهل وفق أنظمة السلامة الكهربائية المحلية.',
        },
      ],
      es: [
        {
          question: '¿Qué diferencia hay entre el montaje de motor B3 y B5?',
          answer: 'B3 usa patas inferiores atornilladas (p. ej. motor 550W 110V) y B5 usa brida frontal circular (p. ej. motor 750W 220V). No son intercambiables sin adaptar la estructura.',
        },
        {
          question: '¿Puedo sustituir un capacitor por otro de distinta capacitancia (µF)?',
          answer: 'No. Igualar capacitancia (p. ej. 6 µF) y voltaje nominal igual o superior (450V AC) evita sobrecalentamiento y fallas prematuras.',
        },
        {
          question: '¿Qué funciones controla el tablero universal de 110V?',
          answer: 'Opera bomba, ventilador y llenado con indicador LED a 110V/60Hz. Verifique siempre el diagrama y la corriente máxima de salida.',
        },
        {
          question: '¿Cómo protege el protector térmico de sobrecarga?',
          answer: 'Clasificado a 10A/250V, abre el circuito a 120°C ante sobrecalentamiento o rotor trabado y se restablece automáticamente al enfriarse.',
        },
        {
          question: '¿Qué sensores manejan para nivel y temperatura?',
          answer: 'Interruptor de flotador magnético de montaje lateral (NC/NO seleccionable) y termistor NTC 10KΩ (-40 a 125°C, cable de 1 m).',
        },
        {
          question: '¿Quién debe instalar estos componentes eléctricos?',
          answer: 'Motores, capacitores, tableros, contactores, fusibles y arneses operan con voltaje de red y deben ser instalados por personal calificado.',
        },
      ],
    },
  },

  'structure-mounting': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Structure &\nMounting', ar: 'الهيكل\nوالتركيب', es: 'Estructura y\nMontaje' },
    bannerCutouts: [
      { src: '/images/tiles/structure-mounting.webp', alt: 'Heavy-duty locking caster wheel kit', sizeClass: 'h-36 w-44 sm:h-44 sm:w-52 lg:h-48 lg:w-56' },
    ],
    subheading: {
      en: 'Keep cabinets watertight, rigid & quiet — panels, EPDM seals, isolators, casters & stainless hardware',
      ar: 'حافظ على إحكام وثبات الخزانة — ألواح وأشرطة EPDM وعوازل اهتزاز وعجلات ومثبتات ستانلس',
      es: 'Mantenga gabinetes firmes y herméticos — paneles, juntas EPDM, antivibración, ruedas y tornillería',
    },
    introP1: {
      en: 'Rust, vibrating panels, leaking door edges, and seized caster wheels shorten the service life of otherwise healthy cooling equipment. EVAPFit provides 8 structural & mounting SKUs across 5 sub-categories — including 0.8 mm powder-coated galvanized steel panels, hinged service covers, 10×5 mm EPDM sealing strips (5 m roll), M6 rubber vibration mounts (10 kg each), 50 mm dual-locking casters (30 kg per wheel), M8 leveling feet, and assorted stainless fastener kits.',
      ar: 'تُقصر الألواح المهتزة وتسرب الأبواب والعجلات التالفة عمر المبرد. توفر EVAPFit 8 قطع ضمن 5 فئات فرعية — تشمل ألواح فولاذ مجلفن 0.8 مم، وأغطية خدمة بمفصلات، وأشرطة إحكام EPDM مقاس 10×5 مم (5 م)، وقواعد اهتزاز M6، وعجلات 50 مم بفرامل مزدوجة، ومسامير ستانلس.',
      es: 'El óxido, las vibraciones, puertas con fugas y ruedas trabadas acortan la vida útil del equipo. EVAPFit ofrece 8 SKUs en 5 subcategorías: paneles de acero galvanizado de 0.8 mm, tapas de servicio, tiras EPDM de 10×5 mm (5 m), aisladores M6, ruedas giratorias de 50 mm con doble freno y tornillería inoxidable.',
    },
    introP2: {
      en: 'Use {{link1}} to confirm thread sizes (M4/M5/M6/M8) and caster load rating, review our {{link2}} if unsure what to measure, or open the {{link3}} to combine structural items with wear parts.',
      ar: 'استخدم {{link1}} لمطابقة مقاسات البراغي (M4/M5/M6/M8) وقدرة تحمل العجلات، أو راجع {{link2}}، أو افتح {{link3}}.',
      es: 'Utilice {{link1}} para confirmar roscas (M4/M5/M6/M8) y capacidad de carga, revise nuestra {{link2}} o abra la {{link3}}.',
    },
    introLinks: {
      link1: {
        label: { en: 'dimension compatibility matching', ar: 'المطابقة حسب الأبعاد', es: 'compatibilidad por dimensiones' },
        href: '/compatibility/dimensions',
      },
      link2: {
        label: { en: 'parts identification guide', ar: 'دليل تحديد القطع', es: 'guía de identificación de piezas' },
        href: '/blog/evaporative-cooler-parts-identification',
      },
      link3: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=structure-mounting',
      },
    },
    compatPath: '/compatibility/dimensions',
    primaryGuide: { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
    resources: [
      { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
      { kind: 'post', slug: 'how-to-measure-evaporative-cooler-pads' },
    ],
    faqs: {
      en: [
        {
          question: 'How much weight do the replacement caster wheels support?',
          answer: 'Each 50 mm dual-locking rubber/nylon caster wheel is rated at 30 kg per wheel (120 kg across a standard 4-wheel set). Account for filled water tank weight when sizing.',
        },
        {
          question: 'What size EPDM sealing strip is stocked for door leaks?',
          answer: 'The standard roll is 10 × 5 mm EPDM rubber profile in a 5 m length, suited for sealing cabinet doors and side panel seams against water bypass.',
        },
        {
          question: 'Which threads are included in the anti-vibration mounts and leveling feet?',
          answer: 'The natural-rubber anti-vibration mount uses an M6 thread rated at 10 kg each, while the adjustable leveling foot uses an M8 thread with ±15 mm height adjustment.',
        },
        {
          question: 'What is included in the stainless steel fastener kit?',
          answer: 'Each kit contains 50 assorted M4/M5/M6 stainless steel fasteners suited for wet evaporative cooler cabinets where zinc-plated hardware corrodes.',
        },
        {
          question: 'Are cabinet panels coated for outdoor moisture exposure?',
          answer: 'Yes. Standard cabinet side panels and hinged service covers are 0.8 mm galvanized steel with powder-coated finish.',
        },
        {
          question: 'What is the typical MOQ for structural hardware?',
          answer: 'Service covers start at 15 pcs; panels and caster kits at 20 pcs/sets; vibration mounts, brackets, and EPDM rolls at 50 pcs/sets/rolls; leveling feet and fastener kits at 100 pcs/kits.',
        },
      ],
      ar: [
        {
          question: 'ما قدرة التحمل لمجموعة العجلات الدوارة البديلة؟',
          answer: 'كل عجلة بقطر 50 مم مع فرامل مزدوجة تتحمل 30 كجم (120 كجم لمجموعة من 4 عجلات). احسب وزن الخزان مملوءاً بالمياه عند الاختيار.',
        },
        {
          question: 'ما مقاس شريط الإحكام EPDM المانع لتسرب المياه؟',
          answer: 'المقاس القياسي 10 × 5 مم بطول لفة 5 أمتار، مناسب لإحكام أبواب الخدمة وألواح الخزانة الجانبية.',
        },
        {
          question: 'ما مقاسات البراغي في قواعد الاهتزاز وأرجل التسوية؟',
          answer: 'قواعد منع الاهتزاز المطاطية تستخدم مسمار M6 (قدرة 10 كجم للقطعة)، وأرجل التسوية تستخدم M8 بمدى تعديل ±15 مم.',
        },
        {
          question: 'ماذا تتضمن مجموعة المثبتات الستانلس ستيل؟',
          answer: 'تضم 50 قطعة متنوعة بمقاسات M4/M5/M6 من الفولاذ المقاوم للصدأ للبيئات الرطبة داخل المبرد.',
        },
        {
          question: 'هل الألواح الجانبية محمية ضد الرطوبة؟',
          answer: 'نعم، الألواح وأغطية الخدمة مصنوعة من فولاذ مجلفن بسماكة 0.8 مم مع طلاء بودرة.',
        },
        {
          question: 'ما الحد الأدنى للطلب (MOQ) لقطع الهيكل؟',
          answer: 'أغطية الخدمة تبدأ من 15 قطعة، الألواح والعجلات من 20، قواعد الاهتزاز والأقواس وأشرطة EPDM من 50، وأرجل التسوية وأطقم المسامير من 100.',
        },
      ],
      es: [
        {
          question: '¿Cuánto peso soportan las ruedas giratorias de repuesto?',
          answer: 'Cada rueda de 50 mm con doble freno soporta 30 kg (120 kg por juego de 4). Considere el peso del tanque lleno de agua.',
        },
        {
          question: '¿Qué medida tiene la tira de sellado EPDM?',
          answer: 'Perfil de caucho EPDM de 10 × 5 mm en rollo de 5 m para sellar puertas y uniones del gabinete.',
        },
        {
          question: '¿Qué roscas traen los soportes antivibración y patas niveladoras?',
          answer: 'El soporte antivibración usa rosca M6 (10 kg cada uno) y la pata niveladora usa rosca M8 con ajuste de ±15 mm.',
        },
        {
          question: '¿Qué incluye el kit de sujetadores inoxidables?',
          answer: '50 piezas surtidas en medidas M4/M5/M6 de acero inoxidable para ambientes húmedos.',
        },
        {
          question: '¿Los paneles del gabinete tienen protección contra humedad?',
          answer: 'Sí, paneles laterales y cubiertas de servicio de acero galvanizado de 0.8 mm con recubrimiento en polvo.',
        },
        {
          question: '¿Cuál es el MOQ típico para piezas estructurales?',
          answer: 'Cubiertas desde 15 pzas; paneles y ruedas desde 20; soportes, escuadras y rollos EPDM desde 50; patas y kits de tornillería desde 100.',
        },
      ],
    },
  },

  'maintenance-consumables': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Maintenance &\nConsumables', ar: 'الصيانة\nوالمستهلكات', es: 'Mantenimiento\ny Consumibles' },
    bannerCutouts: [
      { src: '/images/tiles/maintenance-consumables.webp', alt: 'Replacement EPDM sealing strip roll', sizeClass: 'h-36 w-44 sm:h-44 sm:w-52 lg:h-48 lg:w-56' },
    ],
    subheading: {
      en: 'Plan seasonal preventive servicing — wear pads, washable filters, drain plugs, seals & cleaning kits',
      ar: 'خطط للصيانة الموسمية الوقائية — وسادات وفلاتر وسدادات تصريف وأشرطة إحكام ومجموعات تنظيف',
      es: 'Planifique el mantenimiento estacional — paneles, filtros lavables, tapones, sellos y kits de limpieza',
    },
    introP1: {
      en: 'Most peak-season breakdowns come from deferred wear-part replacements rather than sudden motor failure. EVAPFit consolidates 5 recurring consumable SKUs across 3 sub-categories: 600 × 300 × 50 mm cooling pad replacement sets (typical 12–18 month service life depending on water quality), 10 mm washable non-woven intake filters, 1/2" drain plug 5-packs with O-rings, 3 m EPDM sealing strip rolls, and quarterly cleaning kits.',
      ar: 'تحدث معظم أعطال ذروة الصيف بسبب تأخر استبدال القطع الاستهلاكية. تجمع EVAPFit 5 قطع متكررة ضمن 3 فئات فرعية: أطقم وسادات التبريد 600 × 300 × 50 مم (عمر تشغيلي 12–18 شهراً حسب جودة المياه)، وفلاتر هواء قابلة للغسيل بسماكة 10 مم، وعبوات سدادات تصريف 1/2" (5 قطع)، وأشرطة EPDM بطول 3 م، ومجموعات تنظيف.',
      es: 'La mayoría de las fallas en temporada alta surgen por no renovar piezas de desgaste. EVAPFit reúne 5 SKUs de reposición periódica en 3 subcategorías: paneles de 600 × 300 × 50 mm (vida típica de 12–18 meses según calidad del agua), filtros lavables de 10 mm, paquetes de 5 tapones de 1/2", rollos EPDM de 3 m y kits de limpieza trimestral.',
    },
    introP2: {
      en: 'Check dimensions before stocking up using our {{link1}}, tackle scale buildup with our {{link2}}, or add recurring consumables directly from the {{link3}} alongside critical spare parts.',
      ar: 'تحقق من المقاسات عبر {{link1}}، وعالج ترسبات الأملاح عبر {{link2}}، أو أضف المستهلكات مع القطع الرئيسية من {{link3}}.',
      es: 'Verifique dimensiones con nuestra {{link1}}, elimine sarro con nuestra {{link2}} o sume consumibles junto a sus repuestos desde la {{link3}}.',
    },
    introLinks: {
      link1: {
        label: { en: 'pad measurement guide', ar: 'دليل قياس الوسادات', es: 'guía de medición de paneles' },
        href: '/blog/how-to-measure-evaporative-cooler-pads',
      },
      link2: {
        label: { en: 'nozzle clogging & scale guide', ar: 'دليل إزالة الانسداد والأملاح', es: 'guía de sarro y boquillas' },
        href: '/guides/nozzle-clogging',
      },
      link3: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=maintenance-consumables',
      },
    },
    compatPath: '/compatibility/cross-reference',
    primaryGuide: { kind: 'post', slug: 'how-to-measure-evaporative-cooler-pads' },
    resources: [
      { kind: 'post', slug: 'how-to-measure-evaporative-cooler-pads' },
      { kind: 'guide', slug: 'nozzle-clogging' },
      { kind: 'guide', slug: 'replace-water-pump' },
    ],
    faqs: {
      en: [
        {
          question: 'How often should evaporative cooling pads be replaced?',
          answer: 'Standard 600 × 300 × 50 mm cellulose pads typically last 12–18 months depending on water mineral hardness, dust load, and whether the tank is flushed regularly.',
        },
        {
          question: 'Can the non-woven intake filter element be reused?',
          answer: 'Yes. The listed 10 mm non-woven fabric filter element is washable for routine maintenance between full replacements.',
        },
        {
          question: 'How frequently should coolers be descaled with a cleaning kit?',
          answer: 'Quarterly servicing is recommended during active cooling months to flush mineral deposits from pads, distributors, nozzles, and the sump tank.',
        },
        {
          question: 'How many drain plugs come in each replacement pack?',
          answer: 'Each PP + O-ring drain plug pack contains 5 pcs in standard 1/2" thread size for routine sump drainage replacements.',
        },
        {
          question: 'Can distributors order custom-branded maintenance kits?',
          answer: 'Yes. OEM packaging and private-label carton options are available for recurring consumable programs — see our OEM page or submit quantities in your RFQ.',
        },
        {
          question: 'What is the MOQ for maintenance consumables?',
          answer: 'Cooling pad replacement sets start at 30 pcs, cleaning kits and 3 m EPDM rolls at 50 kits/rolls, and washable filters or drain plug packs at 100 pcs/packs.',
        },
      ],
      ar: [
        {
          question: 'كل كم يجب استبدال وسادات التبريد التبخيري؟',
          answer: 'تدوم وسادات السليلوز القياسية 600 × 300 × 50 مم عادة بين 12 و18 شهراً حسب ملوحة المياه ومستوى الغبار وانتظام تنظيف الخزان.',
        },
        {
          question: 'هل عنصر فلتر الهواء غير المنسوج قابل للغسل؟',
          answer: 'نعم، الفلتر بسماكة 10 مم قابل للغسيل وإعادة الاستخدام خلال الصيانة الدورية قبل الاستبدال الكامل.',
        },
        {
          question: 'كل كم يُنصح بتنظيف المبرد باستخدام مجموعة التنظيف؟',
          answer: 'يوصى بإجراء تنظيف ربع سنوي خلال مواسم التشغيل لإزالة الرواسب المعدنية من الوسادات والموزعات والفوهات والخزان.',
        },
        {
          question: 'كم سدادة تصريف في كل عبوة؟',
          answer: 'تحتوي كل عبوة على 5 سدادات PP مع حلقات مانعة للتسرب بمقاس لولب 1/2".',
        },
        {
          question: 'هل تتوفر عبوات صيانة بعلامة تجارية خاصة (OEM)؟',
          answer: 'نعم، تتوفر خيارات تغليف مخصصة للموزعين وبرامج الصيانة الدورية عبر صفحة OEM.',
        },
        {
          question: 'ما الحد الأدنى للطلب (MOQ) لمواد الصيانة؟',
          answer: 'أطقم الوسادات تبدأ من 30 قطعة، ومجموعات التنظيف وأشرطة 3 م من 50، والفلاتر وعبوات سدادات التصريف من 100.',
        },
      ],
      es: [
        {
          question: '¿Cada cuánto se deben reemplazar los paneles evaporativos?',
          answer: 'Los paneles estándar de celulosa de 600 × 300 × 50 mm suelen durar de 12 a 18 meses según dureza del agua, polvo y frecuencia de purga.',
        },
        {
          question: '¿El filtro de aire no tejido de 10 mm es lavable?',
          answer: 'Sí, el elemento de 10 mm es lavable para mantenimiento rutinario antes de requerir reemplazo.',
        },
        {
          question: '¿Con qué frecuencia usar el kit de limpieza?',
          answer: 'Se recomienda limpieza trimestral durante temporada activa para retirar sarro en paneles, distribuidores, boquillas y depósito.',
        },
        {
          question: '¿Cuántos tapones de drenaje incluye cada paquete?',
          answer: 'Cada paquete incluye 5 tapones PP con O-ring de rosca estándar 1/2".',
        },
        {
          question: '¿Ofrecen kits de mantenimiento con marca privada (OEM)?',
          answer: 'Sí, disponemos de empaque personalizado para distribuidores en nuestra página OEM.',
        },
        {
          question: '¿Cuál es el MOQ para consumibles de mantenimiento?',
          answer: 'Juegos de paneles desde 30 pzas, kits de limpieza y rollos EPDM de 3 m desde 50, y filtros o paquetes de tapones desde 100.',
        },
      ],
    },
  },
  'drive-transmission': {
    bannerTag: { en: 'EVAPFit Catalog', ar: 'كتالوج EVAPFit', es: 'Catálogo EVAPFit' },
    bannerTitle: { en: 'Drive &\nTransmission', ar: 'نقل الحركة\nوالإدارة', es: 'Transmisión y\nArrastre' },
    bannerCutouts: [
      { src: '/images/products/blower-pulley-a-60mm-2a-14mm.webp', alt: 'Double-groove A-type cast-iron pulley', sizeClass: 'h-36 w-44 sm:h-44 sm:w-52 lg:h-48 lg:w-56' },
      { src: '/images/products/v-belt-a-type-classic.webp', alt: 'Classic wrapped A-type V-belt', sizeClass: 'h-32 w-40 sm:h-36 sm:w-44 lg:h-40 lg:w-48 hidden sm:block' },
      { src: '/images/products/pillow-block-ucp204-12.webp', alt: 'UCP204-12 pillow block bearing unit', sizeClass: 'h-28 w-36 sm:h-32 sm:w-40 lg:h-36 lg:w-44 hidden lg:block' },
    ],
    subheading: {
      en: 'Belt-drive spares matched by belt section, length, pulley bore, keyway & shaft diameter',
      ar: 'قطع نقل الحركة بالسير مطابقة حسب الفئة والطول وقطر البكرة والمحور',
      es: 'Repuestos de transmisión por correa según perfil, longitud, eje y chavetero',
    },
    introP1: {
      en: 'Belt-driven evaporative and swamp coolers rely on matched V-belts, pulleys, and pillow block bearings to keep airflow steady without excess vibration or belt slip. This growing EVAPFit system organizes core transmission spares across three groups: V-Belts, Pulleys, and Bearings & Shafts.',
      ar: 'تعتمد المبردات التبخيرية المدارة بالسير على السيور والبكرات ومحامل الكراسي المتوافقة لضمان تدفق هواء ثابت دون اهتزاز أو انزلاق. ينظم هذا النظام الجديد قطع نقل الحركة الأساسية ضمن ثلاث فئات: السيور، البكرات، والمحامل والأعمدة.',
      es: 'Los enfriadores evaporativos con transmisión por correa requieren correas en V, poleas y chumaceras compatibles para evitar vibraciones y deslizamientos. Este sistema reúne repuestos clave en tres grupos: Correas en V, Poleas y Rodamientos y Ejes.',
    },
    introP2: {
      en: 'Always confirm dimensions before ordering: match shaft bore and bolt patterns via {{link1}}, browse the full catalog in the {{link2}}, or {{link3}} if you need a non-listed belt length, pulley bore, or shaft drawing.',
      ar: 'تحقق دائماً من المقاسات قبل الطلب: طابق قطر العمود وأبعاد التثبيت عبر {{link1}}، أو تصفح الكتالوج في {{link2}}، أو {{link3}} عند الحاجة لمقاس غير مدرج.',
      es: 'Confirme siempre las medidas antes de pedir: valide ejes y tornillería en {{link1}}, revise el catálogo en {{link2}}, o {{link3}} si busca una longitud o diámetro especial.',
    },
    introLinks: {
      link1: {
        label: { en: 'dimension matching', ar: 'المطابقة حسب الأبعاد', es: 'compatibilidad por dimensiones' },
        href: '/compatibility/dimensions',
      },
      link2: {
        label: { en: 'full engineering table', ar: 'الجدول الهندسي الكامل', es: 'tabla técnica completa' },
        href: '/collections?system=drive-transmission',
      },
      link3: {
        label: { en: 'send a part request', ar: 'أرسل طلب قطعة', es: 'envíe una solicitud de pieza' },
        href: '/find-a-part',
      },
    },
    compatPath: '/compatibility/dimensions',
    primaryGuide: { kind: 'post', slug: 'evaporative-cooler-v-belt-pulley-guide' },
    resources: [
      { kind: 'post', slug: 'evaporative-cooler-v-belt-pulley-guide' },
      { kind: 'post', slug: 'ucp204-12-vs-ucp204-6204rs-2rz-bearings' },
      { kind: 'post', slug: 'evaporative-cooler-parts-identification' },
      { kind: 'guide', slug: 'replace-motor' },
    ],
    faqs: {
      en: [
        {
          question: 'How do I specify the right replacement V-belt?',
          answer: 'Provide the belt section code (for example A-type / 13 mm top width) and state whether your length measurement is inside length (Li), datum length (Ld), or outside/effective length (La).',
        },
        {
          question: 'How do I distinguish UCP204-12 from standard UCP204?',
          answer: 'UCP204-12 uses an inch bore of 3/4" (19.05 mm), whereas metric UCP204 uses a 20 mm bore. Always measure the shaft with calipers before ordering.',
        },
        {
          question: 'What dimensions are needed to quote a blower or motor pulley?',
          answer: 'Send the outer diameter (OD), belt groove profile and count (e.g. 2A double groove), bore diameter, keyway width, and whether a set screw is required.',
        },
      ],
      ar: [
        {
          question: 'كيف أحدد السير البديل المناسب؟',
          answer: 'أرسل فئة السير (مثل A بعرض علوي 13 مم) وحدد معيار القياس: الطول الداخلي (Li) أو المرجعي (Ld) أو الخارجي (La).',
        },
        {
          question: 'ما الفرق بين UCP204-12 و UCP204 القياسي؟',
          answer: 'يحمل UCP204-12 قطراً داخلياً 3/4 بوصة (19.05 مم)، بينما يحمل UCP204 المتري قطراً 20 مم. قس العمود قبل الطلب دائماً.',
        },
        {
          question: 'ما الأبعاد المطلوبة لتسعير البكرة؟',
          answer: 'أرسل القطر الخارجي وفئة وعدد المجاري (مثل 2A) والقطر الداخلي وعرض مجرى الخابور وطلب برغي التثبيت.',
        },
      ],
      es: [
        {
          question: '¿Cómo especifico la correa en V correcta?',
          answer: 'Indica la sección (por ejemplo tipo A de 13 mm) y si la medida corresponde a longitud interior (Li), primitiva (Ld) o exterior (La).',
        },
        {
          question: '¿Qué diferencia hay entre UCP204-12 y UCP204?',
          answer: 'UCP204-12 tiene eje en pulgadas de 3/4″ (19.05 mm), mientras que UCP204 métrico es de 20 mm. Mide siempre el eje con vernier.',
        },
        {
          question: '¿Qué datos se requieren para cotizar una polea?',
          answer: 'Envía diámetro exterior, número y tipo de canal (ej. 2A), diámetro interior, ancho de chavetero y si lleva prisionero.',
        },
      ],
    },
  },
};
