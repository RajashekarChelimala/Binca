export type Locale = 'en' | 'ar';

export const LOCALES: Locale[] = ['en', 'ar'];
export const DEFAULT_LOCALE: Locale = 'en';

export function isRTL(locale: Locale): boolean {
  return locale === 'ar';
}

export function getDir(locale: Locale): 'rtl' | 'ltr' {
  return isRTL(locale) ? 'rtl' : 'ltr';
}

export interface Translations {
  nav: {
    home: string;
    products: string;
    coldStorage: string;
    industries: string;
    about: string;
    contact: string;
    requestQuote: string;
    adminLogin: string;
    language: string;
  };
  common: {
    bincaInternational: string;
    tagline: string;
    inquireNow: string;
    requestAQuote: string;
    exploreProducts: string;
    viewDetails: string;
    allCategories: string;
    category: string;
    origin: string;
    cutForm: string;
    storagePackaging: string;
    availability: string;
    specifications: string;
    relatedProducts: string;
    readMore: string;
    sendInquiry: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    required: string;
    search: string;
    filter: string;
    noProductsFound: string;
    backToCatalog: string;
    phone: string;
    email: string;
    address: string;
    workingHours: string;
    quickLinks: string;
    rightsReserved: string;
    locationOman: string;
  };
  availability: {
    in_stock: string;
    upon_request: string;
    seasonal: string;
    out_of_stock: string;
  };
  quoteForm: {
    title: string;
    subtitle: string;
    fullName: string;
    companyName: string;
    businessEmail: string;
    phone: string;
    area: string;
    productInterest: string;
    selectProduct: string;
    quantity: string;
    quantityPlaceholder: string;
    packaging: string;
    packagingPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    privacyConsent: string;
    privacyLink: string;
    submitButton: string;
    successMessage: string;
    successSub: string;
    errorMessage: string;
  };
  home: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statsYears: string;
    statsColdChain: string;
    statsSourcing: string;
    statsDeliveries: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    coldChainTitle: string;
    coldChainSubtitle: string;
    coldChainDesc: string;
    whyChooseTitle: string;
    whyChooseSubtitle: string;
    buyerBenefitsTitle: string;
    buyerBenefitsSubtitle: string;
    ctaBannerTitle: string;
    ctaBannerSubtitle: string;
    ctaBannerButton: string;
  };
  footer: {
    aboutText: string;
    contactInfo: string;
    quickLinks: string;
    categories: string;
    privacyPolicy: string;
    termsConditions: string;
    adminPortal: string;
  };
}

export const dictionaries: Record<Locale, Translations> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      coldStorage: 'Cold Storage & Logistics',
      industries: 'Industries We Serve',
      about: 'About Us',
      contact: 'Contact Us',
      requestQuote: 'Request a Quote',
      adminLogin: 'Admin Login',
      language: 'English',
    },
    common: {
      bincaInternational: 'Binca International',
      tagline: 'Premium Food Import, Cold Chain Storage & Commercial Supply in Oman',
      inquireNow: 'Inquire Now',
      requestAQuote: 'Request a Quote',
      exploreProducts: 'Explore Products',
      viewDetails: 'View Details',
      allCategories: 'All Categories',
      category: 'Category',
      origin: 'Country of Origin',
      cutForm: 'Cut / Form',
      storagePackaging: 'Packaging & Storage',
      availability: 'Availability',
      specifications: 'Product Specifications',
      relatedProducts: 'Related Products',
      readMore: 'Read More',
      sendInquiry: 'Send Inquiry',
      submit: 'Submit Request',
      submitting: 'Submitting...',
      success: 'Inquiry Submitted Successfully',
      error: 'An error occurred. Please try again.',
      required: 'Required',
      search: 'Search products by name or cut...',
      filter: 'Filter',
      noProductsFound: 'No products matched your search criteria.',
      backToCatalog: '← Back to Product Catalog',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      workingHours: 'Business Hours',
      quickLinks: 'Quick Links',
      rightsReserved: 'All rights reserved.',
      locationOman: 'Muscat, Sultanate of Oman',
    },
    availability: {
      in_stock: 'In Stock',
      upon_request: 'Available Upon Request',
      seasonal: 'Seasonal Supply',
      out_of_stock: 'Temporarily Unavailable',
    },
    quoteForm: {
      title: 'Commercial Quotation Request',
      subtitle:
        'Submit your wholesale requirements for international raw meat and food imports. Our Oman supply team responds promptly.',
      fullName: 'Contact Name',
      companyName: 'Company / Restaurant Name',
      businessEmail: 'Business Email Address',
      phone: 'Phone / WhatsApp Number',
      area: 'City / Commercial Area in Oman',
      productInterest: 'Product or Category of Interest',
      selectProduct: 'Select product or category...',
      quantity: 'Estimated Volume / Quantity',
      quantityPlaceholder: 'e.g., 500 kg weekly, 2 metric tons monthly',
      packaging: 'Preferred Cut & Packaging Format',
      packagingPlaceholder: 'e.g., Vacuum packed, whole primal cuts, carton size',
      message: 'Detailed Requirements / Specifications',
      messagePlaceholder:
        'Please describe your cut requirements, target delivery frequency, or any special handling parameters...',
      privacyConsent: 'I agree that Binca International may process this inquiry for business quotations.',
      privacyLink: 'Privacy Notice',
      submitButton: 'Submit Quotation Request',
      successMessage: 'Thank you for reaching out to Binca International.',
      successSub:
        'Your inquiry has been logged in our system. A representative from our Oman commercial supply team will contact you shortly.',
      errorMessage: 'We could not submit your request. Please check required fields or contact us directly.',
    },
    home: {
      heroBadge: 'Direct International Food Sourcing & Cold Chain Distribution',
      heroTitle: 'Reliable Raw Meat & Food Import Supply in Oman',
      heroSubtitle:
        'Connecting top global producers with Oman’s leading restaurants, hotels, and commercial food businesses through specialized temperature-controlled logistics.',
      ctaPrimary: 'Request Commercial Quote',
      ctaSecondary: 'Browse Product Catalog',
      statsYears: 'Muscat Cold Chain Hub',
      statsColdChain: 'Continuous Cold Chain',
      statsSourcing: 'Verified Global Imports',
      statsDeliveries: 'Scheduled Commercial Supply',
      categoriesTitle: 'Wholesale Product Range',
      categoriesSubtitle:
        'Authentic frozen Dim Sum, Gyoza, Shumai, Hargao, Momos, and Prawn Tempura maintained under strict cold-storage standards.',
      coldChainTitle: 'Certified Cold Chain & Temperature Control',
      coldChainSubtitle:
        'Dedicated commercial freezer space ensuring food safety from port arrival to restaurant delivery.',
      coldChainDesc:
        'Utilizing dedicated commercial freezer compartments in a certified cold storage facility in Muscat, Binca guarantees strict temperature preservation and food safety at every step.',
      whyChooseTitle: 'Why Commercial Buyers Choose Binca',
      whyChooseSubtitle:
        'Built for the demands of high-volume restaurants, catering operations, and institutional food service.',
      buyerBenefitsTitle: 'Tailored for Food Service Professionals',
      buyerBenefitsSubtitle:
        'Consistency in cut, grade, and delivery schedules to keep your kitchens operating without interruption.',
      ctaBannerTitle: 'Ready to Secure Your Commercial Food Supply?',
      ctaBannerSubtitle:
        'Contact our wholesale desk today for product specifications, availability, and wholesale contract pricing in Oman.',
      ctaBannerButton: 'Connect with Our Supply Team',
    },
    footer: {
      aboutText:
        'Binca International is a registered foodstuff import company based in Al Wadi Al Kabir, Muscat, utilizing certified leased cold-storage facilities to supply premium meat and food products to restaurants and commercial kitchens across Oman.',
      contactInfo: 'Contact & Location',
      quickLinks: 'Navigation',
      categories: 'Products',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms & Conditions',
      adminPortal: 'Admin CMS Portal',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      products: 'المنتجات',
      coldStorage: 'التخزين المبرد والخدمات اللوجستية',
      industries: 'القطاعات التي نخدمها',
      about: 'من نحن',
      contact: 'اتصل بنا',
      requestQuote: 'طلب تسعيرة',
      adminLogin: 'دخول الإدارة',
      language: 'العربية',
    },
    common: {
      bincaInternational: 'بينكا إنترناشيونال',
      tagline: 'استيراد الأغذية الفاخرة، التخزين المبرد والتوريد التجاري في سلطنة عمان',
      inquireNow: 'استفسر الآن',
      requestAQuote: 'طلب عرض أسعار',
      exploreProducts: 'استعرض المنتجات',
      viewDetails: 'عرض التفاصيل',
      allCategories: 'جميع الفئات',
      category: 'الفئة',
      origin: 'بلد المنشأ',
      cutForm: 'نوع القطع / الشكل',
      storagePackaging: 'التعبئة والتخزين',
      availability: 'حالة التوفر',
      specifications: 'مواصفات المنتج',
      relatedProducts: 'منتجات ذات صلة',
      readMore: 'اقرأ المزيد',
      sendInquiry: 'إرسال الاستفسار',
      submit: 'إرسال الطلب',
      submitting: 'جاري الإرسال...',
      success: 'تم إرسال طلبك بنجاح',
      error: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
      required: 'مطلوب',
      search: 'ابحث عن المنتجات بالاسم أو القطع...',
      filter: 'تصفية',
      noProductsFound: 'لم يتم العثور على منتجات مطابقة لخيارات البحث.',
      backToCatalog: '← العودة إلى قائمة المنتجات',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      address: 'العنوان',
      workingHours: 'ساعات العمل',
      quickLinks: 'روابط سريعة',
      rightsReserved: 'جميع الحقوق محفوظة.',
      locationOman: 'مسقط، سلطنة عمان',
    },
    availability: {
      in_stock: 'متوفر بالمخزن',
      upon_request: 'متاح عند الطلب',
      seasonal: 'توريد موسمي',
      out_of_stock: 'غير متوفر حالياً',
    },
    quoteForm: {
      title: 'طلب عرض أسعار تجاري',
      subtitle:
        'أرسل متطلباتك من اللحوم النيئة والمنتجات الغذائية المستوردة. فريق التوريد التجاري في عمان سيرد عليك بسرعة.',
      fullName: 'اسم المسؤول',
      companyName: 'اسم الشركة أو المطعم',
      businessEmail: 'البريد الإلكتروني للعمل',
      phone: 'رقم الهاتف / واتساب',
      area: 'المدينة / المنطقة التجارية في عمان',
      productInterest: 'المنتج أو الفئة المطلوبة',
      selectProduct: 'اختر منتجاً أو فئة...',
      quantity: 'الكمية أو الحجم المتوقع',
      quantityPlaceholder: 'مثال: 500 كجم أسبوعياً، 2 طن متري شهرياً',
      packaging: 'طريقة القطع والتغليف المفضلة',
      packagingPlaceholder: 'مثال: مفرغ من الهواء، قطع كاملة، حجم الكرتون',
      message: 'المواصفات والمتطلبات بالتفصيل',
      messagePlaceholder:
        'يرجى وصف متطلبات التقطيع وجدول التوريد المستهدف أو أية اشتراطات خاصة بالمعاملة والتخزين...',
      privacyConsent: 'أوافق على قيام شركة بينكا إنترناشيونال بمعالجة هذا الاستفسار لتقديم عروض الأسعار.',
      privacyLink: 'إشعار الخصوصية',
      submitButton: 'إرسال طلب التسعيرة',
      successMessage: 'شكراً لتواصلكم مع بينكا إنترناشيونال.',
      successSub:
        'تم تسجيل استفساركم في نظامنا بنجاح. سيتواصل معكم ممثل فريق التوريد التجاري في سلطنة عمان في أقرب وقت.',
      errorMessage: 'تعذر إرسال طلبكم. يرجى التحقق من الحقول الإلزامية أو الاتصال بنا مباشرة.',
    },
    home: {
      heroBadge: 'استيراد الأغذية من المصادر العالمية وتوزيع موثوق بسلسلة تبريد متكاملة',
      heroTitle: 'توريد موثوق للحوم النيئة والأغذية المستوردة في سلطنة عمان',
      heroSubtitle:
        'نربط أفضل المنتجين العالميين بأرقى المطاعم والفنادق والمنشآت التجارية في عمان عبر خدمات لوجستية وتخزين مبرد عالي الكفاءة.',
      ctaPrimary: 'طلب تسعيرة تجارية',
      ctaSecondary: 'تصفح قائمة المنتجات',
      statsYears: 'مركز لوجستي في مسقط',
      statsColdChain: 'سلسلة تبريد غير منقطعة',
      statsSourcing: 'استيراد عالمي موثوق',
      statsDeliveries: 'توريد دوري للمطاعم',
      categoriesTitle: 'مجموعة المنتجات بالجملة',
      categoriesSubtitle:
        'تشكيلة مختارة من الجوزا والشوماي والهارغاو والموموز وتيمبورا الروبيان المجمدة وفق أعلى معايير السلامة والتبريد.',
      coldChainTitle: 'تخزين مبرد معتمد وتحكم حراري دقيق',
      coldChainSubtitle:
        'حجرات تجميد مخصصة تضمن سلامة الغذاء من منافذ الدخول الدولية حتى مطبخ العميل.',
      coldChainDesc:
        'من خلال حجرات تجميد مخصصة ومستأجرة داخل منشأة تخزين مبرد معتمدة في مسقط، تضمن بينكا الحفاظ التام على درجات الحرارة واشتراطات سلامة الأغذية في كل مرحلة.',
      whyChooseTitle: 'لماذا يختارنا مشترو الأغذية والمطاعم؟',
      whyChooseSubtitle:
        'مصممون لتلبية متطلبات المطاعم الكبرى، وشركات التموين، وخدمات الإعاشة المؤسسية بأعلى درجات الالتزام.',
      buyerBenefitsTitle: 'مخصص للمحترفين في قطاع الأغذية والضيافة',
      buyerBenefitsSubtitle:
        'ثبات في مستوى القطع والدرجات ومواعيد التوريد للحفاظ على استمرارية مطبخكم دون أي انقطاع.',
      ctaBannerTitle: 'هل أنت مستعد لتأمين توريد أغذية عالي الجودة لمشروعك؟',
      ctaBannerSubtitle:
        'تواصل مع مكتب التوريد بالجملة اليوم للحصول على المواصفات والتوفر والأسعار التعاقدية في سلطنة عمان.',
      ctaBannerButton: 'تواصل مع فريق التوريد',
    },
    footer: {
      aboutText:
        'بينكا إنترناشيونال شركة مسجلة لاستيراد المواد الغذائية مقرها في الوادي الكبير، مسقط، تعتمد على حجرات تجميد مبردة معتمدة ومخصصة لتوريد اللحوم الفاخرة والمنتجات الغذائية للمطاعم والشركات في سلطنة عمان.',
      contactInfo: 'التواصل والموقع',
      quickLinks: 'روابط الموقع',
      categories: 'المنتجات',
      privacyPolicy: 'سياسة الخصوصية',
      termsConditions: 'الشروط والأحكام',
      adminPortal: 'لوحة التحكم الإدارية',
    },
  },
};

export function getDictionary(locale: Locale): Translations {
  return dictionaries[locale] || dictionaries.en;
}
