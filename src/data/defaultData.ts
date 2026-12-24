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
      id: 'field-real-01',
      titleEn: 'Large-Scale Infrastructure Earthworks',
      titleAr: 'ورش أشغال كبرى وتهيئة الأساسات',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.44_45bd8709.jpeg',
      captionEn:
        'Multi-machine earthmoving and foundation works uniting CAT and Doosan excavators, mobile and tower cranes, haul trucks, and site engineering teams.',
      captionAr:
        'مشهد شامل لأشغال كبرى يجمع بين حفارات CAT وDoosan والرافعات البرجية والمتنقلة والشاحنات وفرق العمل الميدانية لتجهيز الأساسات.',
      studyKey: 'field-real',
      featured: true,
      order: 1,
    },
    {
      id: 'field-real-02',
      titleEn: 'CAT 325C LN Pipe Handling',
      titleAr: 'مناولة أنابيب الصرف بحفارة CAT 325C LN',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.18__3__2c882c68.jpeg',
      captionEn:
        'Balanced lifting and transport of corrugated drainage pipes using a CAT 325C LN crawler excavator across graded sand.',
      captionAr:
        'رفع ونقل حزمة من أنابيب الصرف المموجة بدقة وتوازن باستخدام حفارة CAT 325C LN فوق أرضية ممهدة.',
      studyKey: 'field-real',
      featured: true,
      order: 2,
    },
    {
      id: 'field-real-03',
      titleEn: 'Hillside Retention Basin Shaping',
      titleAr: 'تشكيل منحدرات حوض مائي وسط الجبال',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.05__2__7cd6687b.jpeg',
      captionEn:
        'Coordinated slope grading by two excavators carving clean embankment lines inside a high-altitude earth basin.',
      captionAr:
        'عمل ثنائي متناسق لحفارتين في نحت وتسوية منحدرات حوض ترابي واسع وسط تضاريس جبلية خلابة.',
      studyKey: 'field-real',
      featured: true,
      order: 3,
    },
    {
      id: 'field-real-04',
      titleEn: 'Deep Pit Rock Breaking & Excavation',
      titleAr: 'تكسير الصخور والحفر العميق في الأساسات',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.05_aa7f84f4.jpeg',
      captionEn:
        'Two CAT crawler excavators pairing hydraulic rock-breaking power with bucket excavation below a concrete retaining wall.',
      captionAr:
        'تعاون حفارتين من نوع CAT إحداهما مزودة بمطرقة هيدروليكية لتكسير الصخور والأخرى للحفر والتحميل داخل حفرة عميقة.',
      studyKey: 'field-real',
      featured: true,
      order: 4,
    },
    {
      id: 'field-real-05',
      titleEn: 'Terraced Basin Slope Cutting',
      titleAr: 'تسوية وتدرج ضفاف حوض ترابي',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.05__1__468fd93e.jpeg',
      captionEn:
        'Dual-level excavation shaping steep slopes along a green hillside under site supervision from the upper ridge.',
      captionAr:
        'تشغيل متكامل على مستويين لتشكيل وتثبيت الميول الترابية بمحاذاة التلال الخضراء تحت إشراف ميداني مباشر.',
      studyKey: 'field-real',
      featured: false,
      order: 5,
    },
    {
      id: 'field-real-06',
      titleEn: 'Precast Culvert Installation in the Mountains',
      titleAr: 'تركيب قناطر إسمنتية في منطقة جبلية',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.01_75a4ac6a.jpeg',
      captionEn:
        'Excavator and dump truck supporting concrete crews aligning rows of large precast drainage culverts.',
      captionAr:
        'دعم ميداني بالحفارة والشاحنة لفرق البناء خلال صف وتثبيت القناطر الإسمنتية الضخمة لتصريف المياه.',
      studyKey: 'field-real',
      featured: false,
      order: 6,
    },
    {
      id: 'field-real-07',
      titleEn: 'Stadium Site Earthworks',
      titleAr: 'تهيئة الأرضية في محيط ملعب قيد الإنشاء',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.18_9cc3be41.jpeg',
      captionEn:
        'View from the operator cab overlooking rocky excavation and dump trucks leveling ground in front of a major stadium project.',
      captionAr:
        'إطلالة من داخل قمرة القيادة على أشغال الحفر وتسوية الأتربة والشاحنات في محيط مشروع ملعب رياضي كبير.',
      studyKey: 'field-real',
      featured: false,
      order: 7,
    },
    {
      id: 'field-real-08',
      titleEn: 'Twin CAT Trench Excavation',
      titleAr: 'حفر خندق مزدوج بحفارتي CAT',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.56__1__7aa681f8.jpeg',
      captionEn:
        'Two CAT crawler excavators cutting a straight deep infrastructure trench lined up along an open boulevard.',
      captionAr:
        'حفارتان مجنزرتان من نوع CAT تعملان بتناسق في شق خندق مستقيم ومعمّق لتمديد الشبكات الحضرية.',
      studyKey: 'field-real',
      featured: false,
      order: 8,
    },
    {
      id: 'field-real-09',
      titleEn: 'Linear Utility Trenching',
      titleAr: 'حفر خندق طولي بمحاذاة الطريق',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.56__3__7c6c0a1a.jpeg',
      captionEn:
        'Cleanly walled straight excavation cut carefully between roadside trees and active urban avenues.',
      captionAr:
        'شق خندق مستقيم بجدران متوازية بدقة عالية بمحاذاة الأشجار والطريق الحضري.',
      studyKey: 'field-real',
      featured: false,
      order: 9,
    },
    {
      id: 'field-real-10',
      titleEn: 'Doosan Fleet Trenching',
      titleAr: 'عمل جماعي بحفارات Doosan في الخنادق',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.43_bf86f8bd.jpeg',
      captionEn:
        'Coordinated rocky trenching with Doosan crawler excavators advancing in line under bright open skies.',
      captionAr:
        'تقدم متوازٍ لحفارات Doosan في حفر خندق صخري طويل ومستقيم.',
      studyKey: 'field-real',
      featured: false,
      order: 10,
    },
    {
      id: 'field-real-11',
      titleEn: 'Concrete Pipe Lowering by Chain',
      titleAr: 'إنزال أنبوب إسمنتي كبير داخل الخندق',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.18__4__5a8e60a6.jpeg',
      captionEn:
        'Precision hoisting from the cab to guide a heavy precast drainage pipe into an active city trench.',
      captionAr:
        'عملية دقيقة من داخل القمرة لإنزال وتثبيت أنبوب إسمنتي ضخم داخل خندق حضري بمحاذاة حركة السير.',
      studyKey: 'field-real',
      featured: false,
      order: 11,
    },
    {
      id: 'field-real-12',
      titleEn: 'Foundation Footings & Rebar Alignment',
      titleAr: 'الحفر حول أساسات الخرسانة والتسليح',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.22_7c14576b.jpeg',
      captionEn:
        'Controlled bucket work beside reinforced concrete footings, exposed starter bars, dump trucks, and tower cranes.',
      captionAr:
        'حفر دقيق وتفريغ أتربة بمحاذاة القواعد الإسمنتية المسلحة وأعمدة الحديد تحت إشراف الرافعات البرجية.',
      studyKey: 'field-real',
      featured: false,
      order: 12,
    },
    {
      id: 'field-real-13',
      titleEn: 'Underpass Excavation from the Controls',
      titleAr: 'زاوية السائق خلال أشغال النفق الحضري',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.48_4273443f.jpeg',
      captionEn:
        'First-person view over the joystick controls overlooking concrete retaining walls, scaffolding, and mobile crane operations.',
      captionAr:
        'منظور مباشر من خلف أذرع التحكم يوثق أشغال الجدران الاستنادية والسقالات والرافعة المتنقلة داخل ورش النفق.',
      studyKey: 'field-real',
      featured: false,
      order: 13,
    },
    {
      id: 'field-real-14',
      titleEn: 'Reinforced Underpass Corridor',
      titleAr: 'ورش جدار استنادي وتسليح خرساني',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.46_5eb097b8.jpeg',
      captionEn:
        'Excavation alongside steel-reinforced retaining walls where scaffolding and safety-vest crews prepare concrete pours.',
      captionAr:
        'حفر وتهيئة التربة بمحاذاة شبكات التسليح والسقالات لتهيئة الجدران الإسمنتية للممر تحت الأرضي.',
      studyKey: 'field-real',
      featured: false,
      order: 14,
    },
    {
      id: 'field-real-15',
      titleEn: 'Twin Breaker & Bucket Operations',
      titleAr: 'تكسير وحفر متزامن داخل حفرة عميقة',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.35_097ebfe6.jpeg',
      captionEn:
        'Side-angle view of rock breaking and soil removal working together beneath tower crane foundations.',
      captionAr:
        'تنسيق ميداني بين مطرقة التكسير الهيدروليكية وجرافة الحفر لتعميق الأرضية الصخرية أسفل الرافعة البرجية.',
      studyKey: 'field-real',
      featured: false,
      order: 15,
    },
    {
      id: 'field-real-16',
      titleEn: 'Quarry Haul Road View',
      titleAr: 'الطريق الميداني داخل المقلع الصخري',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.03_25c6d6a8.jpeg',
      captionEn:
        'From behind the cab safety grille inside a limestone quarry as dump trucks haul extracted material along the main ramp.',
      captionAr:
        'من خلف الواقي الحديدي للقمرة داخل مقلع حجري حيث تنقل الشاحنات المواد المستخرجة عبر المسلك الرئيسي.',
      studyKey: 'field-real',
      featured: false,
      order: 16,
    },
    {
      id: 'field-real-17',
      titleEn: 'Quarry Face Rock Breaking',
      titleAr: 'تفتيت الصخور في واجهة المقلع',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.03__1__aec78220.jpeg',
      captionEn:
        'Hydraulic breaker working against stratified ochre limestone ledges inside a quarry site.',
      captionAr:
        'آلية مزودة بمطرقة هيدروليكية تعمل على تكسير الطبقات الصخرية داخل واجهة المقلع.',
      studyKey: 'field-real',
      featured: false,
      order: 17,
    },
    {
      id: 'field-real-18',
      titleEn: 'Mountain Road & Culvert Backfill',
      titleAr: 'ردم وتدعيم طريق جبلية قرب منشأة مائية',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.57_5a2a074b.jpeg',
      captionEn:
        'Mountain earthmoving alongside a red dump truck unloading fill beside a newly placed concrete box culvert.',
      captionAr:
        'أشغال تهيئة وردم في تضاريس جبلية وعرة مع تفريغ شاحنة للأتربة بجوار قناة إسمنتية لتصريف المياه.',
      studyKey: 'field-real',
      featured: false,
      order: 18,
    },
    {
      id: 'field-real-19',
      titleEn: 'Drainage Channel & Concrete Pour',
      titleAr: 'قناة تصريف المياه وأعمال صب الخرسانة',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.02_9819e2a1.jpeg',
      captionEn:
        'Excavated hillside drainage trench paired with a self-loading concrete mixer feeding timber formwork.',
      captionAr:
        'حفر قناة لتصريف المياه بالمنحدر بالتزامن مع صب الخرسانة داخل القوالب الخشبية بواسطة خلاطة ذاتية التحميل.',
      studyKey: 'field-real',
      featured: false,
      order: 19,
    },
    {
      id: 'field-real-20',
      titleEn: 'Surveyor & Dual Excavator Pit',
      titleAr: 'تنسيق الحفر مع فريق المسح الطبوغرافي',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.07_35a81259.jpeg',
      captionEn:
        'Active excavation coordinating elevation checks with a field surveyor and a Hyundai excavator on the upper cut.',
      captionAr:
        'دقة المناسيب بالتنسيق المباشر مع الطبوغرافي في الأسفل وحفارة Hyundai على الحافة العلوية.',
      studyKey: 'field-real',
      featured: false,
      order: 20,
    },
    {
      id: 'field-real-21',
      titleEn: 'Deep Haul Track & Wall Excavation',
      titleAr: 'مسلك الشاحنات داخل خندق الحفر العميق',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.54_ff75c915.jpeg',
      captionEn:
        'Dump truck moving along the excavated ramp beside a CAT excavator cutting vertical earth faces.',
      captionAr:
        'حركة الشاحنات لنقل الأتربة بمحاذاة حفارة CAT التي تقوم بتسوية وتنقية الجوانب العمودية للورش.',
      studyKey: 'field-real',
      featured: false,
      order: 21,
    },
    {
      id: 'field-real-22',
      titleEn: 'Deep Pit Footing Precision',
      titleAr: 'حفر الأساسات المعمّقة بدقة عالية',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.56_30be2d19.jpeg',
      captionEn:
        'Operating from inside the cab using pedal and joystick control to square clean pit walls with a second CAT above.',
      captionAr:
        'قيادة دقيقة عبر الدواسات وأذرع التحكم لتسوية جدران الحفرة العميقة بتعاون مع حفارة ثانية في الأعلى.',
      studyKey: 'field-real',
      featured: false,
      order: 22,
    },
    {
      id: 'field-real-23',
      titleEn: 'Urban Road Asphalt Removal',
      titleAr: 'إزالة الإسفلت وتجديد الطريق الحضري',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.01.56__2__48e11e3b.jpeg',
      captionEn:
        'Stripped asphalt layers staged cleanly along a city avenue during road rehabilitation beside pedestrian sidewalks.',
      captionAr:
        'تجميع مخلفات الإسفلت القديم بانتظام بمحاذاة الرصيف خلال أشغال تأهيل وتجديد الطريق.',
      studyKey: 'field-real',
      featured: false,
      order: 23,
    },
    {
      id: 'field-real-24',
      titleEn: 'Rocky Roadbed & Crane Zone',
      titleAr: 'تجهيز أرضية صخرية قرب منطقة الرافعات',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.18__1__cd7453ab.jpeg',
      captionEn:
        'Active excavation clearing broken rock beside a second orange excavator, dump truck, and crane crew.',
      captionAr:
        'تنظيف وتسوية الأرضية الصخرية بمحاذاة حفارة ثانية وشاحنة نقل ومحيط عمل الرافعة.',
      studyKey: 'field-real',
      featured: false,
      order: 24,
    },
    {
      id: 'field-real-25',
      titleEn: 'Road Embankment Grading',
      titleAr: 'تمهيد وتسوية مسار طرقي جديد',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_20.56.18__2__f8fad3cb.jpeg',
      captionEn:
        'Finishing a long smooth earthen embankment line on a cloudy morning with support equipment ahead.',
      captionAr:
        'تسوية وضبط خط المسار الترابي بدقة على طول الورش في صباح غائم بمشاركة آليات التمهيد.',
      studyKey: 'field-real',
      featured: false,
      order: 25,
    },
    {
      id: 'field-real-26',
      titleEn: 'Land Clearing & Tree Removal',
      titleAr: 'تطهير الأراضي وإزالة الأشجار المتساقطة',
      category: 'field-media',
      mediaType: 'image',
      mediaUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.02.10_426007de.jpeg',
      captionEn:
        'Site preparation clearing fallen timber and brush across red soil ahead of new earthworks.',
      captionAr:
        'تهيئة الموقع وتنظيف التربة الحمراء من جذوع الأشجار والشجيرات تمهيداً لبدء أشغال الحفر.',
      studyKey: 'field-real',
      featured: false,
      order: 26,
    },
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
      featured: false,
      order: 27,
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
      featured: false,
      order: 28,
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
      order: 29,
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
      order: 30,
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
      order: 31,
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
      order: 32,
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
      order: 33,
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
      order: 34,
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
