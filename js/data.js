// ============================================================
// Cairo Auto Hub - Comprehensive Automotive Directory Data
// ============================================================

const AppData = {
  provinces: [
    { id: 'cairo', name: 'القاهرة' },
    { id: 'giza', name: 'الجيزة' },
    { id: 'qalyubia', name: 'القليوبية' }
  ],

  districts: {
    cairo: [
      'مدينة نصر', 'مصر الجديدة', 'العباسية', 'وسط البلد',
      'المعادي', 'التجمع الخامس', 'الشروق', 'المقطم',
      'الزمالك', 'العاصمة الإدارية', 'حلوان', 'المرج',
      'شبرا', 'روض الفرج', 'السيدة زينب', 'باب الشعرية'
    ],
    giza: [
      'الدقي', 'المهندسين', 'فيصل', 'الهرم',
      '6 أكتوبر', 'الشيخ زايد', 'العجوزة', 'إمبابة',
      'بولاق الدكرور', 'المنيب', 'كرداسة', 'أوسيم'
    ],
    qalyubia: [
      'شبرا الخيمة', 'بنها', 'قليوب', 'طوخ',
      'الخانكة', 'القناطر الخيرية', 'كفر شكر', 'العبور'
    ]
  },

  vehicleTypes: [
    { id: 'private', name: 'ملاكي' },
    { id: 'light-truck', name: 'نقل' },
    { id: 'heavy-truck', name: 'نقل ثقيل' }
  ],

  serviceCategories: {
    workshops: {
      id: 'workshops',
      name: 'ورش الصيانة',
      icon: '🔧',
      types: [
        { id: 'mechanics', name: 'ميكانيكا' },
        { id: 'electrical', name: 'كهرباء' },
        { id: 'bodywork', name: 'سمكرة ودهان' },
        { id: 'oil', name: 'تزييت وفلتر' },
        { id: 'ac', name: 'تكييف سيارات' },
        { id: 'tires', name: 'إطارات وبنشر' },
        { id: 'glass', name: 'زجاج سيارات' },
        { id: 'diagnostics', name: 'فحص إلكتروني' }
      ]
    },
    agencies: {
      id: 'agencies',
      name: 'التوكيلات',
      icon: '🏭',
      types: [
        { id: 'toyota', name: 'توكيل تويوتا' },
        { id: 'hyundai', name: 'توكيل هيونداي' },
        { id: 'nissan', name: 'توكيل نيسان' },
        { id: 'bmw', name: 'توكيل بي إم دبليو' },
        { id: 'mercedes', name: 'توكيل مرسيدس' },
        { id: 'kia', name: 'توكيل كيا' },
        { id: 'chevrolet', name: 'توكيل شيفروليه' },
        { id: 'honda', name: 'توكيل هوندا' }
      ]
    },
    spareparts: {
      id: 'spareparts',
      name: 'قطع الغيار',
      icon: '⚙️',
      types: [
        { id: 'new', name: 'قطع غيار جديد' },
        { id: 'imported', name: 'قطع غيار استيراد' },
        { id: 'wholesale', name: 'قطع غيار جملة' },
        { id: 'scrap', name: 'تشليح سيارات' },
        { id: 'engine', name: 'مواتير وفتيس' },
        { id: 'body-parts', name: 'رفايع وطقم سمكرة' }
      ]
    },
    accessories: {
      id: 'accessories',
      name: 'الإكسسوارات',
      icon: '✨',
      types: [
        { id: 'care', name: 'عناية السيارة' },
        { id: 'audio', name: 'صوتيات' },
        { id: 'upholstery', name: 'فرش وتنجيد' },
        { id: 'lighting', name: 'إضاءة' },
        { id: 'decoration', name: 'زينة سيارات' },
        { id: 'security', name: 'أنظمة حماية وأمان' }
      ]
    }
  },

  // 60+ comprehensive listings
  listings: [
    // === WORKSHOPS - CAIRO ===
    {
      id: 1, name: 'ورشة النصر للميكانيكا', specialization: 'ميكانيكا سيارات ملاكي', phone: '01001234567',
      whatsapp: '201001234567', province: 'cairo', district: 'مدينة نصر', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0494, lng: 31.3352,
      verified: true, featured: true, rating: 4.8, description: 'ورشة متخصصة في صيانة واصلاح جميع أنواع السيارات الملاكي. نقدم خدمات الميكانيكا والكهرباء والفحص الإلكتروني بأحدث الأجهزة.'
    },
    {
      id: 2, name: 'مركز العباسية للسمكرة والدهان', specialization: 'سمكرة ودهان سيارات', phone: '01002345678',
      whatsapp: '201002345678', province: 'cairo', district: 'العباسية', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 30.0624, lng: 31.2780,
      verified: true, featured: true, rating: 4.7, description: 'أحدث مركز سمكرة ودهان في القاهرة. نستخدم دهانات إيطالية وألمانية مع ضمان 5 سنوات ضد الصدأ.'
    },
    {
      id: 3, name: 'الإتقان لتكييف السيارات', specialization: 'تكييف سيارات ملاكي ونقل', phone: '01003456789',
      whatsapp: '201003456789', province: 'cairo', district: 'مصر الجديدة', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'ac', lat: 30.0878, lng: 31.3285,
      verified: true, featured: false, rating: 4.5, description: 'متخصصون في شحن وتكييف السيارات. جميع أنواع الفريون وقطع غيار التكييف الأصلية.'
    },
    {
      id: 4, name: 'بنشر الشروق للإطارات', specialization: 'إطارات وبنشر جميع المقاسات', phone: '01004567890',
      whatsapp: '201004567890', province: 'cairo', district: 'الشروق', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'tires', lat: 30.1085, lng: 31.6410,
      verified: true, featured: false, rating: 4.3, description: 'جميع أنواع الإطارات (ميشلان - بريدجستون - هانكوك - تويو) مع خدمة التركيب والترصيص.'
    },
    {
      id: 5, name: 'كهرباء المعادي المتخصصة', specialization: 'كهرباء سيارات وبرمجة كمبيوتر', phone: '01005678901',
      whatsapp: '201005678901', province: 'cairo', district: 'المعادي', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'electrical', lat: 29.9601, lng: 31.2626,
      verified: true, featured: false, rating: 4.6, description: 'فحص وبرمجة كمبيوتر السيارات. جميع أعمال الكهرباء والإلكترونيات.'
    },
    {
      id: 6, name: 'ورشة المقطم للشاحنات', specialization: 'ميكانيكا نقل ثقيل', phone: '01006789012',
      whatsapp: '201006789012', province: 'cairo', district: 'المقطم', vehicleType: 'heavy-truck',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0042, lng: 31.2901,
      verified: true, featured: true, rating: 4.9, description: 'متخصصون في صيانة الشاحنات الثقيلة (مرسيدس - فولفو - مان - سكانيا). خدمة 24 ساعة.'
    },
    {
      id: 7, name: 'مركز زجاج السيارات الحديث', specialization: 'زجاج سيارات ملاكي ونقل', phone: '01007890123',
      whatsapp: '201007890123', province: 'cairo', district: 'شبرا', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'glass', lat: 30.0895, lng: 31.2450,
      verified: false, featured: false, rating: 4.1, description: 'تركيب واستبدال زجاج السيارات الأمامي والخلفي والجوانب. جميع الموديلات.'
    },
    {
      id: 8, name: 'تزييت الملك للسيارات', specialization: 'تزييت وتغيير فلتر', phone: '01008901234',
      whatsapp: '201008901234', province: 'cairo', district: 'حلوان', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'oil', lat: 29.8450, lng: 31.3286,
      verified: true, featured: false, rating: 4.2, description: 'جميع أنواع الزيوت (موبيل - شل - كاسترول) فلاتر أصلية. خدمة سريعة.'
    },
    {
      id: 9, name: 'مركز الفحص الإلكتروني المتكامل', specialization: 'فحص إلكتروني وبرمجة', phone: '01009012345',
      whatsapp: '201009012345', province: 'cairo', district: 'التجمع الخامس', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'diagnostics', lat: 30.0176, lng: 31.4525,
      verified: true, featured: true, rating: 4.7, description: 'أحدث أجهزة الفحص الإلكتروني (Launch - Autel - Texa). برمجة جميع أنواع السيارات.'
    },
    {
      id: 10, name: 'ورشة النقل الثقيل الذهبية', specialization: 'صيانة نقل ثقيل', phone: '01010123456',
      whatsapp: '201010123456', province: 'cairo', district: 'المرج', vehicleType: 'heavy-truck',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.1634, lng: 31.3335,
      verified: true, featured: false, rating: 4.4, description: 'صيانة وإصلاح الشاحنات الثقيلة والقلابات والأوناش.'
    },
    {
      id: 11, name: 'سمكرى العربيات الشامل', specialization: 'سمكرة سيارات نقل', phone: '01011123456',
      whatsapp: '201011123456', province: 'cairo', district: 'روض الفرج', vehicleType: 'light-truck',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 30.0850, lng: 31.2350,
      verified: false, featured: false, rating: 4.0, description: 'سمكرة ودهان السيارات النقل الخفيف والملاكي بأسعار تنافسية.'
    },
    {
      id: 12, name: 'مركز تكييف الشاحنات', specialization: 'تكييف نقل ثقيل', phone: '01012123456',
      whatsapp: '201012123456', province: 'cairo', district: 'العاصمة الإدارية', vehicleType: 'heavy-truck',
      serviceCategory: 'workshops', serviceType: 'ac', lat: 30.0224, lng: 31.5286,
      verified: true, featured: false, rating: 4.3, description: 'تكييف الشاحنات والمعدات الثقيلة. فريون وقطع غيار أصلية.'
    },
    // === WORKSHOPS - GIZA ===
    {
      id: 13, name: 'ورشة المهندسين المتكاملة', specialization: 'ميكانيكا وكهرباء', phone: '01013123456',
      whatsapp: '201013123456', province: 'giza', district: 'المهندسين', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0655, lng: 31.2015,
      verified: true, featured: true, rating: 4.8, description: 'مركز متكامل لصيانة السيارات الملاكي. ميكانيكا - كهرباء - تكييف - سمكرة.'
    },
    {
      id: 14, name: 'الهرم لتجديد السيارات', specialization: 'سمكرة ودهان', phone: '01014123456',
      whatsapp: '201014123456', province: 'giza', district: 'الهرم', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 29.9965, lng: 31.1625,
      verified: true, featured: false, rating: 4.5, description: 'تجديد كامل للسيارات. سمكرة - دهان - معالجة صدا - إصلاح الصدمات.'
    },
    {
      id: 15, name: 'بنشر أكتوبر للإطارات', specialization: 'إطارات وبنشر', phone: '01015123456',
      whatsapp: '201015123456', province: 'giza', district: '6 أكتوبر', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'tires', lat: 29.9682, lng: 30.9450,
      verified: true, featured: false, rating: 4.4, description: 'أكبر تشكيلة إطارات في الجيزة. تركيب وترصيص فوري.'
    },
    {
      id: 16, name: 'مركز الدقي للكهرباء', specialization: 'كهرباء سيارات', phone: '01016123456',
      whatsapp: '201016123456', province: 'giza', district: 'الدقي', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'electrical', lat: 30.0444, lng: 31.2105,
      verified: true, featured: false, rating: 4.6, description: 'كهرباء وإلكترونيات السيارات. فحص كمبيوتر - برمجة كابلات - دينمو - مارش.'
    },
    {
      id: 17, name: 'تزييت الشيخ زايد الفاخر', specialization: 'تزييت سيارات', phone: '01017123456',
      whatsapp: '201017123456', province: 'giza', district: 'الشيخ زايد', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'oil', lat: 30.0250, lng: 31.0000,
      verified: false, featured: false, rating: 4.1, description: 'خدمة تزييت سريعة بأفضل الزيوت العالمية.'
    },
    {
      id: 18, name: 'مركز صيانة النقل الثقيل - الجيزة', specialization: 'ميكانيكا نقل ثقيل', phone: '01018123456',
      whatsapp: '201018123456', province: 'giza', district: 'كرداسة', vehicleType: 'heavy-truck',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0250, lng: 31.0900,
      verified: true, featured: true, rating: 4.7, description: 'أكبر مركز صيانة شاحنات في الجيزة. خدمة 24 ساعة وونش إنقاذ.'
    },
    {
      id: 19, name: 'ورشة فيصل المتخصصة', specialization: 'ميكانيكا سيارات', phone: '01019123456',
      whatsapp: '201019123456', province: 'giza', district: 'فيصل', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 29.9810, lng: 31.2070,
      verified: true, featured: false, rating: 4.3, description: 'صيانة جميع موديلات السيارات الملاكي بأسعار مناسبة.'
    },
    {
      id: 20, name: 'سمكرة أكتوبر برو', specialization: 'سمكرة سيارات', phone: '01020123456',
      whatsapp: '201020123456', province: 'giza', district: '6 أكتوبر', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 29.9550, lng: 30.9350,
      verified: true, featured: false, rating: 4.5, description: 'سمكرة ودهان احترافي. خبرة 20 عامًا في إصلاح هيكل السيارات.'
    },
    // === WORKSHOPS - QALYUBIA ===
    {
      id: 21, name: 'ورشة شبرا الخيمة الميكانيكية', specialization: 'ميكانيكا سيارات', phone: '01021123456',
      whatsapp: '201021123456', province: 'qalyubia', district: 'شبرا الخيمة', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.1208, lng: 31.2425,
      verified: true, featured: false, rating: 4.2, description: 'صيانة وإصلاح جميع أنواع السيارات. ميكانيكا وكهرباء.'
    },
    {
      id: 22, name: 'مركز بنها للسمكرة والدهان', specialization: 'سمكرة ودهان', phone: '01022123456',
      whatsapp: '201022123456', province: 'qalyubia', district: 'بنها', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 30.4640, lng: 31.1840,
      verified: true, featured: false, rating: 4.4, description: 'أحدث مركز سمكرة ودهان في القليوبية. ضمان على جميع الأعمال.'
    },
    {
      id: 23, name: 'إطارات القناطر الخيرية', specialization: 'إطارات وبنشر', phone: '01023123456',
      whatsapp: '201023123456', province: 'qalyubia', district: 'القناطر الخيرية', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'tires', lat: 30.1850, lng: 31.1350,
      verified: false, featured: false, rating: 4.0, description: 'جميع أنواع الإطارات والبنشر. خدمة متنقلة.'
    },
    {
      id: 24, name: 'مركز صيانة النقل بقليوب', specialization: 'ميكانيكا نقل', phone: '01024123456',
      whatsapp: '201024123456', province: 'qalyubia', district: 'قليوب', vehicleType: 'light-truck',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.1996, lng: 31.1950,
      verified: true, featured: false, rating: 4.3, description: 'صيانة وإصلاح سيارات النقل الخفيف والميكروباص.'
    },

    // === AGENCIES ===
    {
      id: 25, name: 'توكيل تويوتا - مصر الجديدة', specialization: 'توكيل تويوتا معتمد', phone: '01025123456',
      whatsapp: '201025123456', province: 'cairo', district: 'مصر الجديدة', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'toyota', lat: 30.0878, lng: 31.3285,
      verified: true, featured: true, rating: 4.9, description: 'المركز المعتمد لصيانة سيارات تويوتا. قطع غيار أصلية وضمان المصنع.'
    },
    {
      id: 26, name: 'توكيل هيونداي - مدينة نصر', specialization: 'توكيل هيونداي', phone: '01026123456',
      whatsapp: '201026123456', province: 'cairo', district: 'مدينة نصر', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'hyundai', lat: 30.0520, lng: 31.3400,
      verified: true, featured: true, rating: 4.8, description: 'صيانة متخصصة لسيارات هيونداي. فريق فني معتمد من الوكالة.'
    },
    {
      id: 27, name: 'توكيل نيسان - المعادي', specialization: 'توكيل نيسان', phone: '01027123456',
      whatsapp: '201027123456', province: 'cairo', district: 'المعادي', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'nissan', lat: 29.9630, lng: 31.2650,
      verified: true, featured: false, rating: 4.7, description: 'المركز المعتمد لسيارات نيسان. خدمة ما بعد البيع وقطع غيار أصلية.'
    },
    {
      id: 28, name: 'المركز المعتمد لسيارات بي إم دبليو', specialization: 'توكيل بي إم دبليو', phone: '01028123456',
      whatsapp: '201028123456', province: 'cairo', district: 'الزمالك', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'bmw', lat: 30.0685, lng: 31.2140,
      verified: true, featured: true, rating: 4.9, description: 'توكيل بي إم دبليو المعتمد. صيانة وبرمجة متطورة بأحدث أجهزة المصنع.'
    },
    {
      id: 29, name: 'توكيل مرسيدس - 6 أكتوبر', specialization: 'توكيل مرسيدس', phone: '01029123456',
      whatsapp: '201029123456', province: 'giza', district: '6 أكتوبر', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'mercedes', lat: 29.9750, lng: 30.9550,
      verified: true, featured: true, rating: 5.0, description: 'أكبر مركز صيانة معتمد لمرسيدس في مصر. جميع الموديلات.'
    },
    {
      id: 30, name: 'توكيل كيا - المهندسين', specialization: 'توكيل كيا', phone: '01030123456',
      whatsapp: '201030123456', province: 'giza', district: 'المهندسين', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'kia', lat: 30.0630, lng: 31.2030,
      verified: true, featured: false, rating: 4.6, description: 'صيانة معتمدة لسيارات كيا. قطع غيار أصلية وأسعار تنافسية.'
    },
    {
      id: 31, name: 'توكيل شيفروليه - العباسية', specialization: 'توكيل شيفروليه', phone: '01031123456',
      whatsapp: '201031123456', province: 'cairo', district: 'العباسية', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'chevrolet', lat: 30.0600, lng: 31.2750,
      verified: true, featured: false, rating: 4.5, description: 'المركز المعتمد لصيانة سيارات شيفروليه.'
    },
    {
      id: 32, name: 'توكيل هوندا - الشيخ زايد', specialization: 'توكيل هوندا', phone: '01032123456',
      whatsapp: '201032123456', province: 'giza', district: 'الشيخ زايد', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'honda', lat: 30.0220, lng: 31.0050,
      verified: true, featured: false, rating: 4.7, description: 'توكيل هوندا المعتمد. صيانة دورية وكبرى بأسعار رسمية.'
    },

    // === SPARE PARTS ===
    {
      id: 33, name: 'مخازن العروبة لقطع الغيار', specialization: 'قطع غيار جديد ملاكي', phone: '01033123456',
      whatsapp: '201033123456', province: 'cairo', district: 'مدينة نصر', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'new', lat: 30.0480, lng: 31.3380,
      verified: true, featured: true, rating: 4.7, description: 'أكبر مخازن قطع غيار السيارات الجديدة. جميع الماركات العالمية.'
    },
    {
      id: 34, name: 'الاستيراد لقطع الغيار المستعملة', specialization: 'قطع غيار استيراد', phone: '01034123456',
      whatsapp: '201034123456', province: 'cairo', district: 'العباسية', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'imported', lat: 30.0630, lng: 31.2800,
      verified: true, featured: true, rating: 4.6, description: 'قطع غيار استيراد أوروبا وأمريكا. جميع الموديلات بأسعار تنافسية.'
    },
    {
      id: 35, name: 'الجملة لقطع غيار السيارات', specialization: 'قطع غيار جملة', phone: '01035123456',
      whatsapp: '201035123456', province: 'cairo', district: 'شبرا', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'wholesale', lat: 30.0910, lng: 31.2470,
      verified: true, featured: false, rating: 4.4, description: 'توزيع قطع غيار الجملة. أسعار المصنع مباشرة.'
    },
    {
      id: 36, name: 'تشليح أبو السعود', specialization: 'تشليح سيارات', phone: '01036123456',
      whatsapp: '201036123456', province: 'cairo', district: 'حلوان', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'scrap', lat: 29.8400, lng: 31.3250,
      verified: false, featured: false, rating: 4.1, description: 'تشليح جميع أنواع السيارات. قطع غيار مستعملة بحالة ممتازة.'
    },
    {
      id: 37, name: 'مواتير وفتيس الوطنية', specialization: 'مواتير وفتيس استيراد', phone: '01037123456',
      whatsapp: '201037123456', province: 'cairo', district: 'المقطم', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'engine', lat: 30.0080, lng: 31.2930,
      verified: true, featured: false, rating: 4.5, description: 'مواتير وفتيس استيراد. فحص وضمان شامل.'
    },
    {
      id: 38, name: 'رفايع السيارات الأصلي', specialization: 'رفايع وطقم سمكرة', phone: '01038123456',
      whatsapp: '201038123456', province: 'cairo', district: 'روض الفرج', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'body-parts', lat: 30.0830, lng: 31.2380,
      verified: true, featured: false, rating: 4.3, description: 'جميع رفايع السيارات. طقم سمكة كامل - كاوتش - فيبر.'
    },
    {
      id: 39, name: 'قطع غيار النقل الثقيل', specialization: 'قطع غيار نقل ثقيل', phone: '01039123456',
      whatsapp: '201039123456', province: 'giza', district: 'كرداسة', vehicleType: 'heavy-truck',
      serviceCategory: 'spareparts', serviceType: 'new', lat: 30.0280, lng: 31.0880,
      verified: true, featured: true, rating: 4.8, description: 'متخصصون في قطع غيار الشاحنات الثقيلة (مرسيدس - فولفو - مان - سكانيا).'
    },
    {
      id: 40, name: 'قطع غيار استيراد - الجيزة', specialization: 'قطع غيار استيراد', phone: '01040123456',
      whatsapp: '201040123456', province: 'giza', district: 'فيصل', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'imported', lat: 29.9830, lng: 31.2090,
      verified: true, featured: false, rating: 4.4, description: 'قطع غيار استيراد اليابان وألمانيا. جميع الموديلات.'
    },
    {
      id: 41, name: 'مخازن بنها لقطع الغيار', specialization: 'قطع غيار جديد', phone: '01041123456',
      whatsapp: '201041123456', province: 'qalyubia', district: 'بنها', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'new', lat: 30.4620, lng: 31.1820,
      verified: false, featured: false, rating: 4.2, description: 'قطع غيار جديدة لجميع السيارات. توصيل لجميع أنحاء المحافظة.'
    },
    {
      id: 42, name: 'تشليح العبور', specialization: 'تشليح نقل', phone: '01042123456',
      whatsapp: '201042123456', province: 'qalyubia', district: 'العبور', vehicleType: 'light-truck',
      serviceCategory: 'spareparts', serviceType: 'scrap', lat: 30.2090, lng: 31.4820,
      verified: false, featured: false, rating: 3.9, description: 'تشليح سيارات النقل والميكروباص. قطع غيار بأسعار مخفضة.'
    },

    // === ACCESSORIES ===
    {
      id: 43, name: 'عناية السيارات المثالية', specialization: 'عناية وتجميل سيارات', phone: '01043123456',
      whatsapp: '201043123456', province: 'cairo', district: 'مصر الجديدة', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'care', lat: 30.0900, lng: 31.3300,
      verified: true, featured: true, rating: 4.8, description: 'غسيل وتلميع وتلميع داخلي. نانو سيراميك وبوليش احترافي.'
    },
    {
      id: 44, name: 'الصوتيات العالية', specialization: 'صوتيات سيارات', phone: '01044123456',
      whatsapp: '201044123456', province: 'cairo', district: 'مدينة نصر', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'audio', lat: 30.0500, lng: 31.3370,
      verified: true, featured: true, rating: 4.7, description: 'أحدث أنظمة الصوت للسيارات. كشفات - سماعات - شاشات - مسجلات.'
    },
    {
      id: 45, name: 'فرش وتنجيد الفاخر', specialization: 'فرش وتنجيد سيارات', phone: '01045123456',
      whatsapp: '201045123456', province: 'cairo', district: 'المعادي', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'upholstery', lat: 29.9610, lng: 31.2600,
      verified: true, featured: false, rating: 4.6, description: 'تنجيد فرش السيارات بجودة المصنع. جميع الألوان والخامات.'
    },
    {
      id: 46, name: 'إضاءة السيارات المتطورة', specialization: 'إضاءة سيارات', phone: '01046123456',
      whatsapp: '201046123456', province: 'cairo', district: 'التجمع الخامس', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'lighting', lat: 30.0200, lng: 31.4550,
      verified: true, featured: false, rating: 4.5, description: 'إضاءة ليد - زينون - هالوجين. جميع أنواع الكشافات والإضاءة الداخلية.'
    },
    {
      id: 47, name: 'زينة السيارات الحديثة', specialization: 'زينة سيارات', phone: '01047123456',
      whatsapp: '201047123456', province: 'cairo', district: 'الشروق', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'decoration', lat: 30.1050, lng: 31.6450,
      verified: false, featured: false, rating: 4.2, description: 'إكسسوارات الزينة الداخلية والخارجية. فرش أرضية - ستيكرات - كروم.'
    },
    {
      id: 48, name: 'أنظمة الحماية والأمان', specialization: 'أنظمة حماية وأمان', phone: '01048123456',
      whatsapp: '201048123456', province: 'cairo', district: 'وسط البلد', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'security', lat: 30.0444, lng: 31.2357,
      verified: true, featured: false, rating: 4.4, description: 'أنظمة إنذار - أقفال مركزية - كاميرات مراقبة - أجهزة تتبع GPS.'
    },
    {
      id: 49, name: 'مركز عناية السيارات - الجيزة', specialization: 'عناية سيارات', phone: '01049123456',
      whatsapp: '201049123456', province: 'giza', district: 'الدقي', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'care', lat: 30.0420, lng: 31.2080,
      verified: true, featured: false, rating: 4.5, description: 'غسيل وتلميع احترافي. عزل حراري - نانو سيراميك - حماية الطلاء.'
    },
    {
      id: 50, name: 'صوتيات أكتوبر', specialization: 'صوتيات سيارات', phone: '01050123456',
      whatsapp: '201050123456', province: 'giza', district: '6 أكتوبر', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'audio', lat: 29.9700, lng: 30.9480,
      verified: true, featured: false, rating: 4.6, description: 'أنظمة صوت متكاملة. تركيب شاشات Android - مسجلات - سماعات محيطية.'
    },
    {
      id: 51, name: 'تنجيد الشيخ زايد', specialization: 'فرش وتنجيد', phone: '01051123456',
      whatsapp: '201051123456', province: 'giza', district: 'الشيخ زايد', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'upholstery', lat: 30.0230, lng: 31.0030,
      verified: false, featured: false, rating: 4.3, description: 'أفخر أنواع الفرش والتنجيد. جلد طبيعي - قماش - مخمل.'
    },
    {
      id: 52, name: 'إضاءة الهرم', specialization: 'إضاءة سيارات', phone: '01052123456',
      whatsapp: '201052123456', province: 'giza', district: 'الهرم', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'lighting', lat: 29.9930, lng: 31.1650,
      verified: true, featured: false, rating: 4.4, description: 'جميع أنواع الإضاءة. ليد خارجي وداخلي - زينون - كشافات ضباب.'
    },
    {
      id: 53, name: 'إكسسوارات شبرا الخيمة', specialization: 'إكسسوارات سيارات', phone: '01053123456',
      whatsapp: '201053123456', province: 'qalyubia', district: 'شبرا الخيمة', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'decoration', lat: 30.1220, lng: 31.2440,
      verified: false, featured: false, rating: 4.0, description: 'إكسسوارات متنوعة. ستيكرات - فرش - معطرات - كماليات.'
    },

    // === ADDITIONAL WORKSHOPS - covering more districts ===
    {
      id: 54, name: 'مركز صيانة الزمالك المتخصص', specialization: 'ميكانيكا سيارات أوروبية', phone: '01054123456',
      whatsapp: '201054123456', province: 'cairo', district: 'الزمالك', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0660, lng: 31.2160,
      verified: true, featured: false, rating: 4.7, description: 'متخصصون في السيارات الأوروبية (مرسيدس - بي إم دبليو - أودي).'
    },
    {
      id: 55, name: 'كهرباء السيدة زينب المتكاملة', specialization: 'كهرباء سيارات', phone: '01055123456',
      whatsapp: '201055123456', province: 'cairo', district: 'السيدة زينب', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'electrical', lat: 30.0360, lng: 31.2450,
      verified: true, featured: false, rating: 4.3, description: 'جميع أعمال كهرباء السيارات. تشخيص أعطال إلكترونية متقدمة.'
    },
    {
      id: 56, name: 'مركز تكييف أكتوبر', specialization: 'تكييف سيارات', phone: '01056123456',
      whatsapp: '201056123456', province: 'giza', district: '6 أكتوبر', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'ac', lat: 29.9730, lng: 30.9420,
      verified: true, featured: false, rating: 4.5, description: 'شحن وتكييف جميع أنواع السيارات. غاز فريون R134a - R1234yf.'
    },
    {
      id: 57, name: 'سمكرة العبور الاحترافية', specialization: 'سمكرة نقل ثقيل', phone: '01057123456',
      whatsapp: '201057123456', province: 'qalyubia', district: 'العبور', vehicleType: 'heavy-truck',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 30.2070, lng: 31.4850,
      verified: true, featured: false, rating: 4.4, description: 'سمكرة ودهان الشاحنات الثقيلة والقلابات.'
    },
    {
      id: 58, name: 'مركز فحص متطور - التجمع', specialization: 'فحص إلكتروني', phone: '01058123456',
      whatsapp: '201058123456', province: 'cairo', district: 'التجمع الخامس', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'diagnostics', lat: 30.0150, lng: 31.4500,
      verified: true, featured: true, rating: 4.8, description: 'فحص إلكتروني متكامل باحدث أجهزة Autel و Launch. برمجة وضبط.'
    },
    {
      id: 59, name: 'توكيل سيارات صيني - العاصمة', specialization: 'توكيل سيارات صيني', phone: '01059123456',
      whatsapp: '201059123456', province: 'cairo', district: 'العاصمة الإدارية', vehicleType: 'private',
      serviceCategory: 'agencies', serviceType: 'chevrolet', lat: 30.0270, lng: 31.5320,
      verified: true, featured: false, rating: 4.6, description: 'مركز معتمد لصيانة السيارات الصينية (MG - Geely - BYD).'
    },
    {
      id: 60, name: 'قطع غيار السيارات الصينية', specialization: 'قطع غيار سيارات صيني', phone: '01060123456',
      whatsapp: '201060123456', province: 'cairo', district: 'الشروق', vehicleType: 'private',
      serviceCategory: 'spareparts', serviceType: 'new', lat: 30.1100, lng: 31.6480,
      verified: true, featured: false, rating: 4.5, description: 'جميع قطع غيار السيارات الصينية. أسعار خاصة وخصم للكميات.'
    },
    {
      id: 61, name: 'مركز غسيل السيارات الفاخر', specialization: 'غسيل وتلميع سيارات', phone: '01061123456',
      whatsapp: '201061123456', province: 'cairo', district: 'التجمع الخامس', vehicleType: 'private',
      serviceCategory: 'accessories', serviceType: 'care', lat: 30.0190, lng: 31.4580,
      verified: true, featured: true, rating: 4.9, description: 'غسيل يدوي فاخر. تلميع داخلي وخارجي - عزل حراري - حماية طلاء.'
    },
    {
      id: 62, name: 'ونش إنقاذ القاهرة', specialization: 'ونش إنقاذ ونقل سيارات', phone: '01062123456',
      whatsapp: '201062123456', province: 'cairo', district: 'مدينة نصر', vehicleType: 'private',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0510, lng: 31.3420,
      verified: true, featured: true, rating: 4.7, description: 'خدمة ونش إنقاذ 24 ساعة. نقل السيارات المتعطلة والمصدومة.'
    },
    {
      id: 63, name: 'مركز صيانة نقل ملاكي', specialization: 'صيانة ميكروباص', phone: '01063123456',
      whatsapp: '201063123456', province: 'giza', district: 'إمبابة', vehicleType: 'light-truck',
      serviceCategory: 'workshops', serviceType: 'mechanics', lat: 30.0730, lng: 31.2180,
      verified: false, featured: false, rating: 4.1, description: 'صيانة وإصلاح الميكروباص وسيارات النقل الخفيف.'
    },
    {
      id: 64, name: 'قطع غيار النقل الخفيف', specialization: 'قطع غيار ميكروباص', phone: '01064123456',
      whatsapp: '201064123456', province: 'cairo', district: 'المرج', vehicleType: 'light-truck',
      serviceCategory: 'spareparts', serviceType: 'new', lat: 30.1610, lng: 31.3360,
      verified: true, featured: false, rating: 4.3, description: 'جميع قطع غيار الميكروباص والنقل الخفيف. أسعار الجملة.'
    },
    {
      id: 65, name: 'سمكرة ودهان شبرا الخيمة', specialization: 'سمكرة سيارات نقل', phone: '01065123456',
      whatsapp: '201065123456', province: 'qalyubia', district: 'شبرا الخيمة', vehicleType: 'light-truck',
      serviceCategory: 'workshops', serviceType: 'bodywork', lat: 30.1240, lng: 31.2460,
      verified: false, featured: false, rating: 4.0, description: 'سمكرة ودهان سيارات النقل الخفيف والملاكي.'
    }
  ],

  // Admin users
  admins: [
    { username: 'admin', password: 'admin123', name: 'مدير النظام' },
    { username: 'moderator', password: 'mod123', name: 'مشرف المحتوى' }
  ],

  // Pending listings (submitted by merchants)
  pendingListings: [],

  // Stats
  get stats() {
    const total = this.listings.length;
    const verified = this.listings.filter(l => l.verified).length;
    const featured = this.listings.filter(l => l.featured).length;
    const byCategory = {};
    const byProvince = {};
    const byVehicle = {};

    this.listings.forEach(l => {
      byCategory[l.serviceCategory] = (byCategory[l.serviceCategory] || 0) + 1;
      byProvince[l.province] = (byProvince[l.province] || 0) + 1;
      byVehicle[l.vehicleType] = (byVehicle[l.vehicleType] || 0) + 1;
    });

    return { total, verified, featured, byCategory, byProvince, byVehicle };
  },

  // Helper to get category name
  getCategoryName(catId) {
    const cat = Object.values(this.serviceCategories).find(c => c.id === catId);
    return cat ? cat.name : catId;
  },

  // Helper to get service type name
  getServiceTypeName(catId, typeId) {
    const cat = Object.values(this.serviceCategories).find(c => c.id === catId);
    if (cat) {
      const type = cat.types.find(t => t.id === typeId);
      if (type) return type.name;
    }
    return typeId;
  },

  // Helper to get province name
  getProvinceName(provId) {
    const prov = this.provinces.find(p => p.id === provId);
    return prov ? prov.name : provId;
  },

  // Helper to get vehicle type name
  getVehicleTypeName(vId) {
    const vt = this.vehicleTypes.find(v => v.id === vId);
    return vt ? vt.name : vId;
  }
};
