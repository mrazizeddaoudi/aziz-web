import { PortfolioData } from '../types/portfolio';

export const GENERATED_IMAGES = {
  heroExcavator: '/src/assets/images/hero_excavator_atlas_1798057980405.jpg',
  journeyQuarry: '/src/assets/images/journey_quarry_site_1798057979233.jpg',
  digitalWorkspace: '/src/assets/images/digital_workspace_editorial_1798057980561.jpg',
  projectAthar: '/src/assets/images/project_athar_heritage_1798057981575.jpg',
  studioTepib: '/src/assets/images/studio_tepib_apparel_1798057980262.jpg',
  visionHorizon: '/src/assets/images/vision_horizon_morocco_1798057981868.jpg',
} as const;

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullNameEn: 'Aziz Eddaoudi',
    fullNameAr: 'عزيز الداودي',
    sloganEn: 'Building on Earth. Creating Beyond Limits.',
    sloganAr: 'أبني على الأرض، وأبدع بلا حدود.',
    heroTitleEn: 'Not Limited to One World.',
    heroTitleAr: 'لا تحدّني حدود مجال واحد.',
    heroSubtitleEn:
      'Professional excavator operator, digital creator, and independent thinker. Exploring the intersection of practical experience, technology, entrepreneurship, and creativity.',
    heroSubtitleAr:
      'سائق حفارة محترف، وصانع مشاريع رقمية، وصاحب عقلية إبداعية مستقلة. أستكشف المساحات المشتركة بين الخبرة العملية والتكنولوجيا وريادة الأعمال والإبداع.',
    aboutTitleEn: 'One Person. Multiple Horizons.',
    aboutTitleAr: 'شخص واحد. آفاق متعددة.',
    aboutBioEn:
      'I believe skills should never stay confined to a single field. I find genuine satisfaction in hands-on field operations just as much as I find passion in exploring technology, crafting digital ventures, and turning ideas into usable products.\n\nMy professional path began in the world of heavy equipment, specializing in excavator operation and gaining practical experience across construction sites, earthmoving works, and quarries.\n\nAlongside that physical foundation, my curiosity expanded into the digital landscape—exploring website building, artificial intelligence, e-commerce, design, and digital product creation.\n\nI believe in continuous learning, and that real creativity is not bound to one place or one discipline.',
    aboutBioAr:
      'أنا شخص أؤمن بأن المهارات لا ينبغي أن تبقى محصورة في مجال واحد. أجد متعتي في العمل العملي والميداني، كما أجد شغفي في استكشاف التكنولوجيا وصناعة المشاريع الرقمية وتحويل الأفكار إلى منتجات قابلة للاستخدام.\n\nبدأت مسيرتي المهنية في عالم الآليات الثقيلة، وتخصصت في تشغيل الحفارات، واكتسبت خبرة ميدانية في بيئات العمل والإنشاءات والمحاجر.\n\nوبالتوازي مع ذلك، اتجه اهتمامي نحو العالم الرقمي، حيث أستكشف تطوير المواقع الإلكترونية، والذكاء الاصطناعي، والتجارة الإلكترونية، والتصميم، وصناعة المنتجات الرقمية.\n\nأؤمن بالتعلم المستمر، وبأن الإبداع الحقيقي لا يرتبط بمكان واحد أو تخصص واحد.',
    quoteEn:
      'The precision required to shape solid earth teaches the patience required to build enduring ideas.',
    quoteAr:
      'الدقة التي يتطلبها تشكيل الأرض الصلبة تعلّمنا الصبر اللازم لبناء الأفكار التي تدوم.',
    locationEn: 'Morocco',
    locationAr: 'المغرب',
    cvUrlEn: '',
    cvUrlAr: '',
  },
  experiences: [
    {
      id: 'exp-ait-benhaddou',
      company: 'Ait Benhaddou Travaux',
      roleEn: 'Excavator Operator',
      roleAr: 'سائق حفارة',
      durationEn: '1 year & 8 months',
      durationAr: 'سنة و8 أشهر',
      periodLabelEn: 'Dates editable in Admin',
      periodLabelAr: 'التواريخ قابلة للتحديث من لوحة الإدارة',
      summaryEn:
        'Field excavation, earthmoving operations, and ground preparation within construction and public works environments.',
      summaryAr:
        'أعمال الحفر الميدانية، وتحريك الأتربة، وتهيئة الأرضيات ضمن بيئات البناء والأشغال العمومية.',
      sectorEn: 'Construction & Earthmoving',
      sectorAr: 'البناء والأشغال العمومية',
      order: 1,
    },
    {
      id: 'exp-rimax',
      company: 'Rimax SARL',
      roleEn: 'Excavator Operator',
      roleAr: 'سائق حفارة',
      durationEn: '10 months',
      durationAr: '10 أشهر',
      periodLabelEn: 'Dates editable in Admin',
      periodLabelAr: 'التواريخ قابلة للتحديث من لوحة الإدارة',
      summaryEn:
        'Heavy equipment handling, excavation operations, and daily coordination aligned with worksite safety requirements.',
      summaryAr:
        'التعامل مع الآليات الثقيلة وتنفيذ عمليات الحفر والتنسيق اليومي بما ينسجم مع معايير السلامة في الورش.',
      sectorEn: 'Construction Operations',
      sectorAr: 'أشغال البناء',
      order: 2,
    },
    {
      id: 'exp-abadhai',
      company: 'SARL Abadhai',
      roleEn: 'Excavator Operator',
      roleAr: 'سائق حفارة',
      durationEn: '4 months',
      durationAr: '4 أشهر',
      periodLabelEn: 'Dates editable in Admin',
      periodLabelAr: 'التواريخ قابلة للتحديث من لوحة الإدارة',
      summaryEn:
        'Excavation and site preparation tasks supporting active field workflows and practical problem solving on site.',
      summaryAr:
        'مهام الحفر وتجهيز المواقع دعماً لسير العمل الميداني ومعالجة التحديات العملية في أرض الواقع.',
      sectorEn: 'Field Works',
      sectorAr: 'الأشغال الميدانية',
      order: 3,
    },
    {
      id: 'exp-concarab',
      company: 'SARL Concarab',
      roleEn: 'Excavator Operator (Quarry)',
      roleAr: 'سائق حفارة (المحاجر)',
      durationEn: '1 month',
      durationAr: 'شهر واحد',
      periodLabelEn: 'Quarry operations',
      periodLabelAr: 'في مجال المحاجر',
      summaryEn:
        'Direct hands-on experience in quarry environments involving heavy extraction and material handling routines.',
      summaryAr:
        'خبرة عملية مباشرة في بيئة المحاجر تشمل عمليات الاستخراج الثقيل والمناولة الميدانية للمواد.',
      sectorEn: 'Quarry Operations',
      sectorAr: 'المقالع والمحاجر',
      order: 4,
    },
    {
      id: 'exp-self-employed',
      company: 'Self-employed',
      roleEn: 'Independent Excavator Operator',
      roleAr: 'سائق حفارة مستقل',
      durationEn: '1 year & 6 months',
      durationAr: 'سنة و6 أشهر',
      periodLabelEn: 'Independent assignment',
      periodLabelAr: 'عمل مستقل',
      summaryEn:
        'Independent field operation requiring direct client coordination, equipment responsibility, and autonomous execution.',
      summaryAr:
        'تشغيل ميداني مستقل يتطلب تواصلاً مباشراً، وتحمل مسؤولية المعدات، وتنفيذاً ذاتياً للمهام.',
      sectorEn: 'Independent Operations',
      sectorAr: 'تشغيل مستقل',
      order: 5,
    },
  ],
  projects: [
    {
      id: 'proj-proteinplaces',
      slug: 'proteinplaces',
      name: 'ProteinPlaces.com',
      category: 'web',
      status: 'In Development',
      domainLabelEn: 'Multilingual Nutrition Platform',
      domainLabelAr: 'منصة غذائية متعددة اللغات',
      summaryEn:
        'An informational platform exploring plant-based protein sources, fruits, whole foods, nutritional benefits, and preparation methods across multiple languages.',
      summaryAr:
        'منصة معلوماتية عن مصادر البروتين النباتي، والأطعمة والفواكه وفوائدها وطرق تحضيرها، مع محتوى متعدد اللغات.',
      detailsEn:
        'Structured around accessible multilingual guides comparing natural plant protein sources, everyday recipes, and practical nutritional profiles. Status can be updated from the Admin Dashboard once public launch is confirmed.',
      detailsAr:
        'مبنية حول أدلة معرفية واضحة متعددة اللغات تقارن بين مصادر البروتين النباتي الطبيعية ووصفات التحضير اليومية والفوائد الغذائية. يمكن تحديث حالتها من لوحة الإدارة فور تأكيد الإطلاق الرسمي.',
      url: '',
      imageUrl: '',
      mockupKey: 'proteinplaces',
      techStack: ['Web Platform', 'SEO', 'Multilingual Content'],
      featured: true,
      order: 1,
    },
    {
      id: 'proj-caloriecalculatorr',
      slug: 'caloriecalculatorr',
      name: 'CalorieCalculatorr.com',
      category: 'ai',
      status: 'In Development',
      domainLabelEn: 'Nutrition Utility & Guidance',
      domainLabelAr: 'حاسبة سعرات وإرشاد غذائي',
      summaryEn:
        'A calorie calculator concept combining clear nutritional calculation flows with dietary guides and an intelligent helper experience.',
      summaryAr:
        'مشروع حاسبة للسعرات الحرارية، مع محتوى غذائي وإرشادات ومساعد ذكي.',
      detailsEn:
        'Focused on helping everyday visitors understand daily energy needs cleanly without clutter, paired with structured food guidance and AI-assisted Q&A concepts.',
      detailsAr:
        'يركز على مساعدة الزوار على فهم احتياجاتهم اليومية من الطاقة ببساطة ووضوح، إلى جانب محتوى غذائي منظم وتصورات لمساعد تفاعلي ذكي.',
      url: '',
      imageUrl: '',
      mockupKey: 'caloriecalculatorr',
      techStack: ['Web Utility', 'AI Workflows', 'UX Design'],
      featured: true,
      order: 2,
    },
    {
      id: 'proj-roadtogaza',
      slug: 'roadtogaza',
      name: 'RoadToGaza.com',
      category: 'web',
      status: 'In Development',
      domainLabelEn: 'Humanitarian Digital Experience',
      domainLabelAr: 'تجربة رقمية إنسانية',
      summaryEn:
        'A digital project with a humanitarian focus offering a thoughtful, multilingual informational and interactive experience.',
      summaryAr:
        'مشروع رقمي ذو توجه إنساني، يقدم تجربة معلوماتية وتفاعلية متعددة اللغات.',
      detailsEn:
        'Designed with clarity, dignity, and multilingual reach so visitors can explore verified context and human narratives responsibly.',
      detailsAr:
        'مصمم بروح الوضوح والوقار والوصول متعدد اللغات لتمكين الزوار من استكشاف السياق الإنساني والمحتوى المعلوماتي بأسلوب مسؤول.',
      url: '',
      imageUrl: '',
      mockupKey: 'roadtogaza',
      techStack: ['Storytelling', 'Multilingual UI', 'Web Design'],
      featured: true,
      order: 3,
    },
    {
      id: 'proj-oaklandservice',
      slug: 'oaklandservice',
      name: 'OaklandService.com',
      category: 'future-ideas',
      status: 'Idea',
      domainLabelEn: 'Local Services Directory Concept',
      domainLabelAr: 'تصور دليل خدمات محلية',
      summaryEn:
        'A local services directory concept aimed at simplifying discovery of trusted local providers, trades, and neighborhood businesses.',
      summaryAr:
        'فكرة دليل خدمات محلية يهدف إلى تسهيل اكتشاف الخدمات والشركات.',
      detailsEn:
        'Exploring structured search, clean service categories, and straightforward local visibility for independent service professionals.',
      detailsAr:
        'يستكشف تجربة بحث منظمة وتصنيفات خدمات واضحة وإبرازاً سلساً لمقدمي الخدمات والمهنيين المحليين.',
      url: '',
      imageUrl: '',
      mockupKey: 'oaklandservice',
      techStack: ['Directory Concept', 'SEO Architecture', 'Local Discovery'],
      featured: false,
      order: 4,
    },
    {
      id: 'proj-athar-store',
      slug: 'athar-store',
      name: 'Athar Store',
      category: 'ecommerce',
      status: 'In Development',
      domainLabelEn: 'Heritage-Inspired E-commerce',
      domainLabelAr: 'تجارة إلكترونية مستوحاة من التراث',
      summaryEn:
        'An e-commerce concept drawing from Moroccan culture and Islamic geometric identity across curated products and visual direction.',
      summaryAr:
        'مشروع تجارة إلكترونية مستوحى من الثقافة المغربية والهوية الإسلامية في التصميم والمنتجات.',
      detailsEn:
        'Bridges understated contemporary minimalism with refined Moroccan craftsmanship motifs—quiet tones, tactile materials, and intentional storytelling.',
      detailsAr:
        'يجمع بين البساطة المعاصرة الهادئة وروح الحرفية الهندسية المغربية من خلال ألوان متزنة وخامات ملموسة وتجربة عرض هادئة.',
      url: '',
      imageUrl: GENERATED_IMAGES.projectAthar,
      mockupKey: 'athar',
      techStack: ['E-commerce', 'Brand Direction', 'Product Design'],
      featured: true,
      order: 5,
    },
    {
      id: 'proj-semdes',
      slug: 'semdes',
      name: 'Semdes',
      category: 'digital-products',
      status: 'Idea',
      domainLabelEn: 'Digital Products & Commerce',
      domainLabelAr: 'منتجات رقمية وتجارة إلكترونية',
      summaryEn:
        'A concept brand centered around practical digital products, templates, and streamlined online commerce.',
      summaryAr:
        'مشروع للمنتجات الرقمية والتجارة الإلكترونية.',
      detailsEn:
        'Explores packaging useful design assets, guides, and reusable digital resources into a focused storefront.',
      detailsAr:
        'يستكشف تحويل الموارد والأدلة والأصول الرقمية المفيدة إلى متجر رقمي منظم وواضح.',
      url: '',
      imageUrl: '',
      mockupKey: 'semdes',
      techStack: ['Digital Products', 'Storefront Design', 'Content'],
      featured: false,
      order: 6,
    },
    {
      id: 'proj-tepib',
      slug: 'tepib',
      name: 'Tepib',
      category: 'ecommerce',
      status: 'Idea',
      domainLabelEn: 'Apparel & Print-on-Demand',
      domainLabelAr: 'ملابس وطباعة حسب الطلب',
      summaryEn:
        'An e-commerce apparel initiative focusing on original graphic concepts and print-on-demand production.',
      summaryAr:
        'مشروع تجارة إلكترونية للملابس والمنتجات المطبوعة حسب الطلب.',
      detailsEn:
        'Pairs restrained geometric artwork and modern silhouettes with lean print-on-demand experimentation.',
      detailsAr:
        'يمزج بين الرسوم الهندسية البسيطة والقصات العصرية عبر تجربة مرنة في الطباعة حسب الطلب.',
      url: '',
      imageUrl: GENERATED_IMAGES.studioTepib,
      mockupKey: 'tepib',
      techStack: ['Print-on-Demand', 'Apparel Design', 'Branding'],
      featured: true,
      order: 7,
    },
    {
      id: 'proj-almamlakaai',
      slug: 'almamlakaai',
      name: 'AlmamlakaAI.com',
      category: 'ai',
      status: 'Idea',
      domainLabelEn: 'AI Platforms for Saudi Market',
      domainLabelAr: 'منصات ذكاء اصطناعي للسوق السعودي',
      summaryEn:
        'An exploration in artificial intelligence and digital platform ideas tailored to the evolving Saudi digital ecosystem.',
      summaryAr:
        'مشروع اهتمام بمجال الذكاء الاصطناعي وتطوير أفكار منصات رقمية مرتبطة بالسوق السعودي.',
      detailsEn:
        'Examines practical Arabic-first AI tools, knowledge portals, and workflow concepts designed around regional opportunity.',
      detailsAr:
        'يبحث في أدوات الذكاء الاصطناعي الموجهة أولاً للمستخدم العربي وأفكار المنصات المعرفية وسير العمل المرتبط بالمنطقة.',
      url: '',
      imageUrl: '',
      mockupKey: 'almamlakaai',
      techStack: ['AI Exploration', 'Arabic Digital Market', 'Platform Strategy'],
      featured: false,
      order: 8,
    },
    {
      id: 'proj-buyerbridge-ma',
      slug: 'morocco-real-estate-bridge',
      name: 'BuyerBridge-inspired Real Estate Platform',
      category: 'future-ideas',
      status: 'Idea',
      domainLabelEn: 'Moroccan Real Estate Concept',
      domainLabelAr: 'تصور منصة عقارية مغربية',
      summaryEn:
        'A conceptual digital platform designed to connect property sellers and buyers across the Moroccan real estate market transparently.',
      summaryAr:
        'تصور لمنصة رقمية تساعد على ربط البائعين والمشترين في سوق العقارات المغربي.',
      detailsEn:
        'Envisions clearer matching workflows, structured property profiles, and reduced friction between sellers and prospective buyers.',
      detailsAr:
        'يتصور آلية ربط أوضح وملفات عقارية منظمة تقلل التعقيد بين البائع والمشتري في السوق المغربي.',
      url: '',
      imageUrl: '',
      mockupKey: 'realestate',
      techStack: ['Marketplace Concept', 'Product Thinking', 'UX Flows'],
      featured: false,
      order: 9,
    },
    {
      id: 'proj-heavy-equipment-market',
      slug: 'heavy-equipment-marketplace',
      name: 'Heavy Equipment Marketplace',
      category: 'future-ideas',
      status: 'Idea',
      domainLabelEn: 'Born from Field Experience',
      domainLabelAr: 'فكرة من صلب الخبرة الميدانية',
      summaryEn:
        'A platform idea connecting excavator operators, heavy equipment owners, and clients seeking excavation and transport services.',
      summaryAr:
        'فكرة منصة لربط سائقي الآليات الثقيلة وأصحاب المعدات والباحثين عن خدمات الحفر والنقل.',
      detailsEn:
        'Directly inspired by real-world quarry and construction work: bridging the gap between skilled operators, machine availability, and project needs.',
      detailsAr:
        'مستوحاة مباشرة من العمل الميداني في الأوراش والمحاجر: ردم الفجوة بين السائقين الميدانيين وأصحاب الآليات وأصحاب المشاريع.',
      url: '',
      imageUrl: '',
      mockupKey: 'heavymarket',
      techStack: ['Field Insight', 'Two-Sided Marketplace', 'Digital Bridge'],
      featured: true,
      order: 10,
    },
  ],
  studioItems: [
    {
      id: 'studio-atlas-excavator',
      titleEn: 'Atlas Earthwork Study',
      titleAr: 'دراسة حفر في جبال الأطلس',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: GENERATED_IMAGES.heroExcavator,
      captionEn:
        'Excavation work shaped by natural Moroccan light and mountain topography — visual representation of the Physical World.',
      captionAr:
        'أشغال الحفر وسط الضوء المغربي الطبيعي وتضاريس الجبال — تمثيل بصري لعالم العمل الميداني.',
      studyKey: 'atlas',
      featured: true,
      order: 1,
    },
    {
      id: 'studio-quarry-strata',
      titleEn: 'Limestone Quarry Geometry',
      titleAr: 'هندسة طبقات المحاجر',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: GENERATED_IMAGES.journeyQuarry,
      captionEn:
        'Terraced rock cuts echo architectural geometry carved directly into the hillside.',
      captionAr:
        'مدرجات الصخور في المقالع تحاكي الخطوط الهندسية المعمارية المنحوتة في الأرض.',
      studyKey: 'quarry',
      featured: true,
      order: 2,
    },
    {
      id: 'studio-zellige-study',
      titleEn: 'Octagonal Zellige Grid',
      titleAr: 'شبكة النجمة المغربية الثمانية',
      category: 'moroccan-geometry',
      mediaType: 'svg-study',
      mediaUrl: '',
      captionEn:
        'Original geometric vector study translating classical Moroccan star symmetry into modern digital framing lines.',
      captionAr:
        'دراسة هندسية متجهة أصلية تُحوّل تناظر النجمة المغربية الكلاسيكية إلى خطوط تأطير رقمية معاصرة.',
      studyKey: 'zellige-grid',
      featured: true,
      order: 3,
    },
    {
      id: 'studio-athar-objects',
      titleEn: 'Athar Tactile Objects',
      titleAr: 'مواد ومنتجات أثر',
      category: 'branding',
      mediaType: 'image',
      mediaUrl: GENERATED_IMAGES.projectAthar,
      captionEn:
        'Material direction pairing deep emerald ceramic glaze with embossed geometric linen.',
      captionAr:
        'توجّه بصري يجمع بين الخزف الأخضر الزمردي والنسيج الكتاني المنقوش بالهندسة الهادئة.',
      studyKey: 'athar',
      featured: true,
      order: 4,
    },
    {
      id: 'studio-tepib-garment',
      titleEn: 'Tepib Minimal Emblem Apparel',
      titleAr: 'تصميم أزياء Tepib بالرمز الهندسي',
      category: 'apparel',
      mediaType: 'image',
      mediaUrl: GENERATED_IMAGES.studioTepib,
      captionEn:
        'Apparel concept combining heavyweight cotton textures with understated antique gold line marks.',
      captionAr:
        'تصور لملابس القطن الثقيل مع شعارات خطية بسيطة باللون الذهبي العتيق.',
      studyKey: 'tepib',
      featured: true,
      order: 5,
    },
    {
      id: 'studio-poetry-earth',
      titleEn: 'Notes Between Earth & Horizon',
      titleAr: 'خواطر بين الأرض والأفق',
      category: 'poetry',
      mediaType: 'text',
      mediaUrl: '',
      captionEn:
        'Some people read maps; others first learn the weight of soil.\nBetween the roar of steel and the silence of a glowing screen,\nthe same question remains:\nHow do we shape something honest that outlasts today?',
      captionAr:
        'البعض يقرأ الخرائط فقط، والبعض يبدأ بتعلّم ثقل الأرض.\nوبين هدير الآليات وصمت الشاشة المضيئة،\nيبقى السؤال الواحد:\nكيف نصنع شيئاً صادقاً يبقى أثره بعد اليوم؟',
      studyKey: 'poem-1',
      featured: false,
      order: 6,
    },
    {
      id: 'studio-digital-desk',
      titleEn: 'Workspace Study in Emerald',
      titleAr: 'دراسة مساحة عمل زمردية',
      category: 'digital-design',
      mediaType: 'image',
      mediaUrl: GENERATED_IMAGES.digitalWorkspace,
      captionEn:
        'Where structured architectural thinking meets quiet digital exploration.',
      captionAr:
        'حيث يلتقي التفكير الهندسي المنظم بالاستكشاف الرقمي الهادئ.',
      studyKey: 'desk',
      featured: false,
      order: 7,
    },
    {
      id: 'studio-monogram-sheet',
      titleEn: 'A / Z Identity Construction',
      titleAr: 'بناء شعار A / Z الهندسي',
      category: 'branding',
      mediaType: 'svg-study',
      mediaUrl: '',
      captionEn:
        'Proportions connecting the letterforms A and Z inside a double-rotated square.',
      captionAr:
        'النسب الهندسية التي تربط الحرفين A وZ داخل مربعين متداخلين بزاوية 45 درجة.',
      studyKey: 'monogram-sheet',
      featured: false,
      order: 8,
    },
  ],
  skills: [
    // Professional Skills
    { id: 'sk-p1', group: 'professional', labelEn: 'Excavator Operation', labelAr: 'تشغيل الحفارات', noteEn: 'Hands-on field operation', noteAr: 'تشغيل ميداني عملي', order: 1 },
    { id: 'sk-p2', group: 'professional', labelEn: 'Earthmoving Operations', labelAr: 'أعمال تحريك الأتربة', noteEn: 'Excavation and grading support', noteAr: 'الحفر وتسوية الأرضيات', order: 2 },
    { id: 'sk-p3', group: 'professional', labelEn: 'Excavation & Ground Preparation', labelAr: 'الحفر وتهيئة الأرضيات', noteEn: 'Site foundation readiness', noteAr: 'تجهيز مواقع البناء', order: 3 },
    { id: 'sk-p4', group: 'professional', labelEn: 'Construction Site Operations', labelAr: 'العمل في أوراش البناء', noteEn: 'Field coordination and execution', noteAr: 'التنسيق والتنفيذ الميداني', order: 4 },
    { id: 'sk-p5', group: 'professional', labelEn: 'Quarry Work Experience', labelAr: 'خبرة العمل في المحاجر', noteEn: 'Extraction & material loading', noteAr: 'الاستخراج وتحميل المواد', order: 5 },
    { id: 'sk-p6', group: 'professional', labelEn: 'Equipment Handling', labelAr: 'التعامل مع المعدات الثقيلة', noteEn: 'Careful mechanical discipline', noteAr: 'انضباط وعناية بالمعدات', order: 6 },
    { id: 'sk-p7', group: 'professional', labelEn: 'Worksite Safety Awareness', labelAr: 'الوعي بسلامة الورش', noteEn: 'Focused hazard awareness', noteAr: 'الانتباه لإجراءات السلامة', order: 7 },
    { id: 'sk-p8', group: 'professional', labelEn: 'Practical Problem Solving', labelAr: 'حل المشكلات العملية', noteEn: 'Calm on-site adaptability', noteAr: 'مرونة هادئة في الميدان', order: 8 },
    // Digital Skills & Interests
    { id: 'sk-d1', group: 'digital', labelEn: 'AI Tools', labelAr: 'أدوات الذكاء الاصطناعي', noteEn: 'Exploring workflows and prompts', noteAr: 'استكشاف سير العمل والأدوات', order: 9 },
    { id: 'sk-d2', group: 'digital', labelEn: 'Website Building', labelAr: 'بناء المواقع الإلكترونية', noteEn: 'Designing and launching web concepts', noteAr: 'تصميم وتطوير أفكار المواقع', order: 10 },
    { id: 'sk-d3', group: 'digital', labelEn: 'E-commerce', labelAr: 'التجارة الإلكترونية', noteEn: 'Online stores & print-on-demand', noteAr: 'المتاجر والطباعة حسب الطلب', order: 11 },
    { id: 'sk-d4', group: 'digital', labelEn: 'SEO', labelAr: 'تحسين محركات البحث', noteEn: 'Content structure and visibility', noteAr: 'هيكلة المحتوى والظهور الرقمي', order: 12 },
    { id: 'sk-d5', group: 'digital', labelEn: 'Graphic Design', labelAr: 'التصميم الجرافيكي', noteEn: 'Identity & product visuals', noteAr: 'الهوية البصرية وتصاميم المنتجات', order: 13 },
    { id: 'sk-d6', group: 'digital', labelEn: 'Digital Marketing', labelAr: 'التسويق الرقمي', noteEn: 'Positioning and audience value', noteAr: 'التموضع وصناعة القيمة للجمهور', order: 14 },
    { id: 'sk-d7', group: 'digital', labelEn: 'Content Creation', labelAr: 'صناعة المحتوى', noteEn: 'Writing, structuring & multilingual ideas', noteAr: 'الكتابة وتنظيم المحتوى متعدد اللغات', order: 15 },
    { id: 'sk-d8', group: 'digital', labelEn: 'Business Ideation', labelAr: 'ابتكار أفكار المشاريع', noteEn: 'Turning observations into concepts', noteAr: 'تحويل الملاحظات إلى مشاريع', order: 16 },
    // Areas of Exploration
    { id: 'sk-e1', group: 'exploration', labelEn: 'Fintech', labelAr: 'التقنية المالية', noteEn: 'Modern digital financial systems', noteAr: 'الأنظمة المالية الرقمية الحديثة', order: 17 },
    { id: 'sk-e2', group: 'exploration', labelEn: 'Health Technology', labelAr: 'التقنية الصحية', noteEn: 'Nutrition & accessible wellness tools', noteAr: 'أدوات التغذية والصحة المبسطة', order: 18 },
    { id: 'sk-e3', group: 'exploration', labelEn: 'Robotics', labelAr: 'الروبوتات', noteEn: 'Where machines meet software', noteAr: 'تقاطع الآلات والبرمجيات', order: 19 },
    { id: 'sk-e4', group: 'exploration', labelEn: 'Educational Technology', labelAr: 'تكنولوجيا التعليم', noteEn: 'Clearer ways to share knowledge', noteAr: 'أساليب أوضح لنقل المعرفة', order: 20 },
    { id: 'sk-e5', group: 'exploration', labelEn: 'Cybersecurity', labelAr: 'الأمن السيبراني', noteEn: 'Digital trust and protection', noteAr: 'الثقة الرقمية وحماية الأنظمة', order: 21 },
    { id: 'sk-e6', group: 'exploration', labelEn: 'AI-powered Platforms', labelAr: 'المنصات المدعومة بالذكاء الاصطناعي', noteEn: 'Useful tools solving concrete problems', noteAr: 'أدوات عملية لحل مشكلات واقعية', order: 22 },
  ],
  socialLinks: [
    { id: 'soc-linkedin', platform: 'linkedin', labelEn: 'LinkedIn', labelAr: 'لينكدإن', url: '', handle: '', visible: false, order: 1 },
    { id: 'soc-instagram', platform: 'instagram', labelEn: 'Instagram', labelAr: 'إنستغرام', url: '', handle: '', visible: false, order: 2 },
    { id: 'soc-github', platform: 'github', labelEn: 'GitHub', labelAr: 'غيت هب', url: '', handle: '', visible: false, order: 3 },
    { id: 'soc-email', platform: 'email', labelEn: 'Email', labelAr: 'البريد الإلكتروني', url: '', handle: '', visible: false, order: 4 },
  ],
};
