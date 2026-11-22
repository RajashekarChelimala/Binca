import { connectToDatabase } from '@/lib/db';
import { SiteSettings } from '@/models/SiteSettings';
import { PageContent } from '@/models/PageContent';
import { ProductCategory } from '@/models/ProductCategory';
import { Product } from '@/models/Product';
import { AdminUser } from '@/models/AdminUser';
import { hashPassword } from '@/lib/auth';

export async function seedInitialData(force: boolean = false): Promise<{ message: string }> {
  await connectToDatabase();

  // 1. Site Settings
  const settingsCount = await SiteSettings.countDocuments();
  if (settingsCount === 0 || force) {
    await SiteSettings.findOneAndUpdate(
      {},
      {
        companyName: {
          en: 'Binca International',
          ar: 'بينكا إنترناشيونال',
        },
        tagline: {
          en: 'Premium International Food Import & Cold Chain Supply in Oman',
          ar: 'استيراد الأغذية الدولية الفاخرة وسلسلة التبريد المعتمدة في سلطنة عمان',
        },
        contact: {
          email: 'info@bincainternational.com',
          inquiryNotificationEmail: 'inquiries@bincainternational.com',
          phone: '+968 9202 3673',
          whatsapp: '+968 9202 3673',
          address: {
            en: 'Way No. 6527, Block 165, Al Wadi Al Kabir, Mutrah',
            ar: 'سكة رقم 6527، مجمع 165، الوادي الكبير، مطرح',
          },
          city: {
            en: 'Muscat',
            ar: 'مسقط',
          },
          country: {
            en: 'Sultanate of Oman',
            ar: 'سلطنة عمان',
          },
          coordinates: {
            lat: 23.5786,
            lng: 58.5529,
          },
        },
        businessHours: {
          en: 'Sunday – Thursday: 8:00 AM – 5:00 PM',
          ar: 'الأحد – الخميس: 8:00 صباحاً – 5:00 مساءً',
        },
        branding: {
          primaryColor: '#0d3826',
        },
        seoDefaults: {
          metaTitle: {
            en: 'Binca International | Raw Meat & Food Import Supply in Oman',
            ar: 'بينكا إنترناشيونال | توريد واستيراد اللحوم والأغذية في عمان',
          },
          metaDescription: {
            en: 'Binca International imports premium raw meat and food products, utilizing certified leased commercial cold storage to supply restaurants and commercial buyers across Oman.',
            ar: 'تستورد بينكا إنترناشيونال أجود أنواع اللحوم النيئة والمنتجات الغذائية مع توفير حجرات تجميد مبردة معتمدة ومخصصة لتوريد المطاعم والشركات في سلطنة عمان.',
          },
        },
      },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 2. Admin User Bootstrap
  const adminCount = await AdminUser.countDocuments();
  if (adminCount === 0) {
    const defaultEmail = process.env.ADMIN_BOOTSTRAP_EMAIL || 'admin@bincainternational.com';
    const defaultPassword = process.env.ADMIN_BOOTSTRAP_PASSWORD || 'BincaOman2026!Secure';
    const passwordHash = await hashPassword(defaultPassword);

    await AdminUser.create({
      email: defaultEmail,
      name: 'Binca Master Administrator',
      passwordHash,
      role: 'superadmin',
      isActive: true,
    });
  }

  // 3. Categories
  const categoryCount = await ProductCategory.countDocuments();
  let beefCat = await ProductCategory.findOne({ slug: 'beef' });
  let lambCat = await ProductCategory.findOne({ slug: 'lamb-mutton' });
  let poultryCat = await ProductCategory.findOne({ slug: 'poultry' });
  let seafoodCat = await ProductCategory.findOne({ slug: 'seafood' });

  if (categoryCount === 0 || force) {
    beefCat = await ProductCategory.findOneAndUpdate(
      { slug: 'beef' },
      {
        slug: 'beef',
        name: { en: 'Beef', ar: 'لحوم الأبقار' },
        description: {
          en: 'Prime imported beef cuts, chilled and frozen primal selections for culinary and steakhouse excellence.',
          ar: 'قطع لحم بقري مستوردة فاخرة، مبردة ومجمدة لتلبية متطلبات المطاعم الراقية ومحلات المشاوي.',
        },
        imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
        sortOrder: 1,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );

    lambCat = await ProductCategory.findOneAndUpdate(
      { slug: 'lamb-mutton' },
      {
        slug: 'lamb-mutton',
        name: { en: 'Lamb & Mutton', ar: 'لحوم الضأن والغنم' },
        description: {
          en: 'Tender carcass, primal cuts, chops, and shanks sourced from certified international pastures.',
          ar: 'ذبائح وقطع ضأن طازجة ومجمدة، ريش وفخوذ مستوردة من أفضل المراعي العالمية المعتمدة.',
        },
        imageUrl: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=80',
        sortOrder: 2,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );

    poultryCat = await ProductCategory.findOneAndUpdate(
      { slug: 'poultry' },
      {
        slug: 'poultry',
        name: { en: 'Poultry', ar: 'الدواجن' },
        description: {
          en: 'Wholesale whole chicken and specialized cuts for high-volume restaurants and institutional catering.',
          ar: 'دواجن كاملة ومقطعات متنوعة لتوريد المطاعم الكبرى وشركات التموين والإعاشة.',
        },
        imageUrl: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=1200&q=80',
        sortOrder: 3,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );

    seafoodCat = await ProductCategory.findOneAndUpdate(
      { slug: 'seafood' },
      {
        slug: 'seafood',
        name: { en: 'Seafood', ar: 'المأكولات البحرية' },
        description: {
          en: 'Quality frozen ocean fish, fillets, and specialty seafood preserved via immediate flash-freezing.',
          ar: 'أسماك وفيليه بحري ومأكولات بحرية مجمدة بجودة عالية ومحفوظة بتقنيات التجميد السريع.',
        },
        imageUrl: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=1200&q=80',
        sortOrder: 4,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 4. Products
  const productCount = await Product.countDocuments();
  if ((productCount === 0 || force) && beefCat && lambCat) {
    await Product.findOneAndUpdate(
      { 'slug.en': 'imported-beef-ribeye' },
      {
        slug: { en: 'imported-beef-ribeye', ar: 'ريب-آي-بقري-مستورد' },
        name: { en: 'Premium Imported Beef Ribeye', ar: 'ريب آي بقري فاخر مستورد' },
        categoryId: beefCat._id,
        description: {
          en: 'Heavily marbled, tender ribeye primal cuts tailored for high-end restaurants and steakhouses in Oman.',
          ar: 'قطع ريب آي رخامية عالية الجودة تتميز بطراوتها، مخصصة للمطاعم الراقية ومطابخ الفنادق في عمان.',
        },
        images: [
          {
            url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80',
            altEn: 'Fresh beef ribeye cut',
            altAr: 'قطع ريب آي بقري طازج',
            isPrimary: true,
          },
        ],
        originCountry: { en: 'Verified Global Exporters', ar: 'موردون دوليون معتمدون' },
        cutForm: { en: 'Chilled Primal / Cut to Order', ar: 'قطع رئيسية مبردة / حسب الطلب' },
        packagingStorage: {
          en: 'Vacuum sealed in master cartons, stored at 0°C to 2°C',
          ar: 'تغليف مفرغ من الهواء في كراتين رئيسية، يحفظ بدرجة 0 إلى 2 مئوية',
        },
        specifications: [
          { labelEn: 'Average Weight', labelAr: 'متوسط الوزن', valueEn: '2.5kg - 3.8kg per primal', valueAr: '2.5 إلى 3.8 كجم للقطعة' },
          { labelEn: 'Storage Condition', labelAr: 'طريقة التخزين', valueEn: 'Chilled / Cold Storage', valueAr: 'مبرد في غرف التبريد' },
          { labelEn: 'Minimum Order', labelAr: 'الحد الأدنى للطلب', valueEn: 'Wholesale cartons', valueAr: 'كراتين بالجملة' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 1,
      },
      { upsert: true }
    );

    await Product.findOneAndUpdate(
      { 'slug.en': 'imported-beef-tenderloin' },
      {
        slug: { en: 'imported-beef-tenderloin', ar: 'تندرلوين-بقري-مستورد' },
        name: { en: 'Imported Beef Tenderloin (Filet Mignon)', ar: 'فيليه تندرلوين بقري مستورد' },
        categoryId: beefCat._id,
        description: {
          en: 'Ultra-tender whole beef tenderloin, defatted and vacuum packed for culinary precision and consistent yield.',
          ar: 'فيليه لحم بقري كامل فائق الطراوة، منزوع الدهن ومفرغ من الهواء لدقة الطهي وثبات الإنتاجية للمطاعم.',
        },
        images: [
          {
            url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
            altEn: 'Beef tenderloin cut for restaurants',
            altAr: 'قطع تندرلوين بقري للمطاعم',
            isPrimary: true,
          },
        ],
        originCountry: { en: 'Verified International Pastures', ar: 'مراعي عالمية معتمدة' },
        cutForm: { en: 'Whole Tenderloin, Chain Off', ar: 'فيليه كامل منزوع الحبل' },
        packagingStorage: {
          en: 'Individually vacuum packed, master case 18-20kg',
          ar: 'مغلف فردياً بتفريغ الهواء، كرتون رئيسي 18-20 كجم',
        },
        specifications: [
          { labelEn: 'Yield Grade', labelAr: 'درجة الجودة', valueEn: 'Premium Foodservice Grade', valueAr: 'درجة ممتازة لخدمات الأغذية' },
          { labelEn: 'Storage', labelAr: 'التخزين', valueEn: '-18°C Frozen or 0°C Chilled', valueAr: 'مجمد -18° م أو مبرد 0° م' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 2,
      },
      { upsert: true }
    );

    await Product.findOneAndUpdate(
      { 'slug.en': 'chilled-lamb-carcass-cuts' },
      {
        slug: { en: 'chilled-lamb-carcass-cuts', ar: 'قطع-لحم-ضأن-مبردة' },
        name: { en: 'Chilled Lamb Carcass & Primal Cuts', ar: 'ذبائح وقطع لحم ضأن مبردة' },
        categoryId: lambCat._id,
        description: {
          en: 'Freshly imported lamb carcasses, 6-way cuts, and individual bone-in legs and shoulders for food businesses.',
          ar: 'ذبائح ضأن مستوردة طازجة مبردة، مقطعة إلى 6 أجزاء أو أفخاذ وأكتاف كاملة لتلبية احتياجات المطاعم والملاحم.',
        },
        images: [
          {
            url: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=80',
            altEn: 'Chilled imported lamb',
            altAr: 'لحم ضأن مستورد مبرد',
            isPrimary: true,
          },
        ],
        originCountry: { en: 'Verified Pasture Imports', ar: 'استيراد من مراعي معتمدة' },
        cutForm: { en: 'Whole Carcass / 6-Way Cut / Shanks', ar: 'ذبائح كاملة / 6 قطع / موزات' },
        packagingStorage: {
          en: 'Stockinette / hygienic shroud wrap, strict 0°C to 2°C handling',
          ar: 'تغليف صحي معقم، ضبط صارم للحرارة بين 0 إلى 2 مئوية',
        },
        specifications: [
          { labelEn: 'Weight Range', labelAr: 'نطاق الوزن', valueEn: '14kg - 20kg per carcass', valueAr: '14 إلى 20 كجم للذبيحة' },
          { labelEn: 'Compliance', labelAr: 'الاشتراطات', valueEn: 'Strict cold-chain logistics', valueAr: 'سلسلة تبريد معتمدة وصارمة' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 3,
      },
      { upsert: true }
    );
  }

  // 5. Page Contents (Home, About, Cold Storage, Industries, Contact, Quote, Privacy, Terms)
  const pages = [
    {
      pageKey: 'home',
      seoTitle: {
        en: 'Binca International | Raw Meat & Food Import Supply in Oman',
        ar: 'بينكا إنترناشيونال | توريد واستيراد اللحوم النيئة والأغذية في عمان',
      },
      seoDescription: {
        en: 'Binca International imports raw meat and food products, utilizing certified leased cold storage in Muscat to supply restaurants and commercial food businesses across Oman.',
        ar: 'تستورد بينكا إنترناشيونال اللحوم النيئة والمنتجات الغذائية مع توفير حجرات تجميد مبردة معتمدة ومخصصة في مسقط لتوريد المطاعم والشركات في سلطنة عمان.',
      },
      sections: [
        {
          sectionKey: 'hero',
          title: {
            en: 'Direct International Food Sourcing & Cold Chain Distribution',
            ar: 'استيراد الأغذية العالمية وسلسلة إمداد مبردة متكاملة',
          },
          subtitle: {
            en: 'Supplying Oman’s finest restaurants, hotels, and food service businesses with verified raw meat and commercial food imports.',
            ar: 'توريد أجود اللحوم النيئة والمنتجات الغذائية المستوردة لكبرى مطاعم وفنادق سلطنة عمان.',
          },
          primaryCtaLabel: { en: 'Request a Quote', ar: 'طلب تسعيرة تجارية' },
          primaryCtaUrl: '/quote',
          secondaryCtaLabel: { en: 'Explore Products', ar: 'تصفح المنتجات' },
          secondaryCtaUrl: '/products',
          badge: { en: 'Muscat, Sultanate of Oman', ar: 'مسقط، سلطنة عمان' },
          imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80',
          isVisible: true,
          sortOrder: 1,
        },
        {
          sectionKey: 'cold_chain',
          title: {
            en: 'Certified Cold Chain & Temperature Control in Muscat',
            ar: 'سلسلة تبريد معتمدة وتحكم حراري دقيق في مسقط',
          },
          subtitle: {
            en: 'Dedicated commercial freezer space ensuring food safety from port arrival to restaurant delivery.',
            ar: 'حجرات تجميد مخصصة تضمن سلامة الغذاء من منافذ الدخول الدولية حتى مطبخ العميل.',
          },
          body: {
            en: 'To guarantee maximum product integrity without compromise, Binca International maintains dedicated leased commercial cold storage compartments within a certified, temperature-monitored facility in Al Wadi Al Kabir, Muscat. Our imported goods are held under strict temperature regimes ensuring complete food safety, texture, and sanitary compliance.',
            ar: 'لضمان أعلى معايير الجودة وسلامة الغذاء، تعتمد شركة بينكا إنترناشيونال على حجرات تجميد مبردة مستأجرة ومخصصة داخل منشأة تخزين تجارية معتمدة ومراقبة إلكترونياً في منطقة الوادي الكبير بمسقط. تخضع كافة منتجاتنا لضبط حراري صارم يضمن بقاء اللحوم طازجة ومطابقة لاشتراطات السلامة البلدية.',
          },
          primaryCtaLabel: { en: 'Cold Chain Standards', ar: 'معايير سلسلة التبريد' },
          primaryCtaUrl: '/cold-storage',
          imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
          isVisible: true,
          sortOrder: 2,
        },
      ],
    },
    {
      pageKey: 'about',
      seoTitle: {
        en: 'About Binca International | Food Importer in Muscat, Oman',
        ar: 'من نحن | بينكا إنترناشيونال لاستيراد وتوزيع الأغذية في مسقط',
      },
      seoDescription: {
        en: 'Learn about Binca International, our international sourcing channels, certified cold storage in Muscat, and commitment to commercial buyers across Oman.',
        ar: 'تعرف على بينكا إنترناشيونال، قنوات الاستيراد العالمية، حلول التخزين المبرد المعتمدة في مسقط، والتزامنا تجاه عملائنا من المطاعم والشركات.',
      },
      sections: [
        {
          sectionKey: 'company_overview',
          title: {
            en: 'Built on Reliable Sourcing & Unbroken Cold Chain Delivery',
            ar: 'تأسست على موثوقية الاستيراد واستمرارية سلسلة التبريد',
          },
          subtitle: {
            en: 'Serving Oman’s food industry with premium raw meat and commercial food products.',
            ar: 'خدمة قطاع الضيافة والمطاعم في عمان بأجود اللحوم والمنتجات الغذائية المستوردة.',
          },
          body: {
            en: 'Binca International operates from Al Wadi Al Kabir in Muscat, specializing in importing high-quality raw meats and perishable food products directly from vetted international producers. We provide restaurants, catering companies, and food businesses with dependable supply agreements, securing certified commercial freezer storage to preserve uncompromising freshness.',
            ar: 'تعمل شركة بينكا إنترناشيونال انطلاقاً من منطقة الوادي الكبير في مسقط، وتختص باستيراد اللحوم النيئة والأغذية الفاخرة مباشرة من كبار المنتجين العالميين المعتمدين، موفرة للمطاعم وشركات التموين توريداً منتظماً وتخزيناً مبرداً فائق الكفاءة في حجرات تجارية معتمدة ومخصصة.',
          },
          isVisible: true,
          sortOrder: 1,
        },
      ],
    },
    {
      pageKey: 'cold-storage',
      seoTitle: {
        en: 'Cold Chain & Leased Cold Storage in Oman | Binca International',
        ar: 'سلسلة التبريد والتخزين المبرد في سلطنة عمان | بينكا إنترناشيونال',
      },
      seoDescription: {
        en: 'Learn how Binca International utilizes dedicated commercial freezer space in Muscat, refrigerated transport, and strict cold-chain protocols to supply restaurants in Oman.',
        ar: 'تعرف على معايير بينكا إنترناشيونال في التخزين المبرد عبر حجرات تجارية مخصصة في مسقط ومركبات مجهزة لضمان جودة التوريد للمطاعم.',
      },
      sections: [
        {
          sectionKey: 'cold_storage_main',
          title: {
            en: 'Certified Cold Chain & Temperature Control',
            ar: 'سلسلة تبريد معتمدة وتحكم حراري دقيق',
          },
          subtitle: {
            en: 'Dedicated commercial freezer space ensuring food safety from port to pantry.',
            ar: 'حجرات تجميد تجارية مخصصة تضمن سلامة الغذاء من الميناء حتى مطبخ العميل.',
          },
          body: {
            en: 'Rather than claiming large proprietary real estate, Binca International focuses on lean, uncompromising quality by contracting dedicated freezer and cold storage compartments with licensed commercial cold-storage providers in Al Wadi Al Kabir, Muscat. Our imported raw meats and perishables are preserved in strictly calibrated sub-zero environments under continuous digital monitoring, meeting every municipal food-safety and cold-chain standard.',
            ar: 'تركز بينكا إنترناشيونال على أعلى معايير الجودة والسلامة الغذائية من خلال استئجار حجرات تجميد وتخزين مبرد مخصصة لدى مشغلي التخزين المبرد المعتمدين والمرخصين في منطقة الوادي الكبير بمسقط. تحفظ كافة اللحوم المستوردة والمواد الغذائية في بيئات تبريد وتجميد مضبوطة بدقة ومراقبة إلكترونياً على مدار الساعة لضمان الامتثال التام للاشتراطات الصحية وسلسلة التبريد.',
          },
          isVisible: true,
          sortOrder: 1,
        },
      ],
    },
    {
      pageKey: 'industries',
      seoTitle: {
        en: 'Industries We Serve | Restaurants, Hotels & Catering in Oman',
        ar: 'القطاعات التي نخدمها | المطاعم والفنادق وشركات التموين في عمان',
      },
      seoDescription: {
        en: 'Binca International provides dedicated B2B food supply to restaurants, steak houses, luxury hotels, and commercial catering businesses across Oman.',
        ar: 'توفر بينكا إنترناشيونال توريداً تجارياً مخصصاً للمطاعم، الفنادق، ومؤسسات التموين في كافة أنحاء سلطنة عمان.',
      },
      sections: [
        {
          sectionKey: 'industries_overview',
          title: {
            en: 'Commercial Food Supply Designed for Your Kitchen Needs',
            ar: 'توريد غذائي تجاري مصمم وفق احتياجات مطبخك الاحترافي',
          },
          subtitle: {
            en: 'Partnering with chefs and procurement managers across Oman.',
            ar: 'شراكة وثيقة مع الطهاة ومدراء المشتريات في قطاع الضيافة بسلطنة عمان.',
          },
          body: {
            en: 'From standalone fine-dining kitchens to high-capacity catering facilities, we understand the critical necessity of consistent cut specifications, guaranteed delivery windows, and uninterrupted inventory.',
            ar: 'من المطاعم الراقية إلى مرافق الإعاشة والتموين الضخمة، ندرك الأهمية الحاسمة لدقة مواصفات التقطيع ومواعيد التسليم الملتزمة وتوافر المخزون المستمر دون انقطاع.',
          },
          isVisible: true,
          sortOrder: 1,
        },
      ],
    },
    {
      pageKey: 'contact',
      seoTitle: {
        en: 'Contact Binca International | Muscat, Oman Food Supply Desk',
        ar: 'اتصل بشركة بينكا إنترناشيونال | مكتب توريد الأغذية في مسقط، عمان',
      },
      seoDescription: {
        en: 'Contact Binca International in Al Wadi Al Kabir, Muscat, Oman. Call +968 9202 3673 or submit a commercial wholesale inquiry online.',
        ar: 'تواصل مع بينكا إنترناشيونال في الوادي الكبير، مسقط، عمان. اتصل على 92023673 968+ أو أرسل استفسارك التجاري عبر الموقع.',
      },
      sections: [
        {
          sectionKey: 'contact_header',
          title: {
            en: 'Connect With Our Oman Commercial Supply Desk',
            ar: 'تواصل مع مكتب التوريد التجاري في سلطنة عمان',
          },
          subtitle: {
            en: 'Direct assistance for wholesale orders, scheduled restaurant contracts, and cold storage arrangements.',
            ar: 'مساعدة فورية للطلبات بالجملة، عقود توريد المطاعم الدورية، وترتيبات التخزين والتوزيع.',
          },
          isVisible: true,
          sortOrder: 1,
        },
      ],
    },
    {
      pageKey: 'quote',
      seoTitle: {
        en: 'Request a Commercial Quote | Binca International Oman',
        ar: 'طلب عرض أسعار تجاري | بينكا إنترناشيونال عمان',
      },
      seoDescription: {
        en: 'Request a customized wholesale quotation for imported raw meat and food products in Oman. Prompt response for restaurants and food businesses.',
        ar: 'اطلب عرض أسعار تجاري مخصص لتوريد اللحوم النيئة والأغذية المستوردة في عمان. استجابة سريعة للمطاعم والشركات.',
      },
      sections: [],
    },
    {
      pageKey: 'privacy',
      seoTitle: {
        en: 'Privacy Policy | Binca International',
        ar: 'سياسة الخصوصية | بينكا إنترناشيونال',
      },
      seoDescription: {
        en: 'Privacy notice and information handling policies for Binca International commercial customers and website visitors.',
        ar: 'إشعار الخصوصية وسياسات معالجة البيانات للعملاء التجاريين وزوار موقع بينكا إنترناشيونال.',
      },
      sections: [
        {
          sectionKey: 'privacy_body',
          title: {
            en: 'Privacy Policy (Draft for Review)',
            ar: 'سياسة الخصوصية (مسودة للمراجعة)',
          },
          body: {
            en: 'Binca International SPC is committed to respecting the privacy of our commercial partners and website visitors in the Sultanate of Oman. Inquiries submitted via this website are utilized solely for responding to quotations, managing customer relationships, and fulfilling commercial food supply requests.',
            ar: 'تلتزم شركة بينكا إنترناشيونال بحماية خصوصية شركائها التجاريين وزوار موقعها الإلكتروني في سلطنة عمان. تُستخدم البيانات المستلمة عبر هذا الموقع حصرياً للرد على استفسارات الأسعار وإدارة طلبات التوريد التجاري.',
          },
          isVisible: true,
          sortOrder: 1,
        },
      ],
    },
    {
      pageKey: 'terms',
      seoTitle: {
        en: 'Terms & Conditions | Binca International',
        ar: 'الشروط والأحكام | بينكا إنترناشيونال',
      },
      seoDescription: {
        en: 'Commercial terms, quotation validity, and supply conditions for Binca International in Oman.',
        ar: 'الشروط التجارية وصلاحية عروض الأسعار وشروط التوريد لشركة بينكا إنترناشيونال في سلطنة عمان.',
      },
      sections: [
        {
          sectionKey: 'terms_body',
          title: {
            en: 'Terms & Commercial Conditions (Draft for Review)',
            ar: 'الشروط والأحكام التجارية (مسودة للمراجعة)',
          },
          body: {
            en: 'All product specifications, availability, and pricing quotations issued through this website are preliminary commercial invitations for restaurants and food businesses operating in Oman, subject to formal wholesale contract confirmation.',
            ar: 'تعد جميع مواصفات المنتجات وعروض الأسعار التقديرية الصادرة عبر هذا الموقع دعوات تجارية أولية للمطاعم والشركات في سلطنة عمان، وتخضع للتأكيد النهائي عبر عقود التوريد الرسمية.',
          },
          isVisible: true,
          sortOrder: 1,
        },
      ],
    },
  ];

  for (const page of pages) {
    await PageContent.findOneAndUpdate(
      { pageKey: page.pageKey },
      { ...page, isPublished: true },
      { upsert: true, returnDocument: 'after' }
    );
  }

  return { message: 'Database initialized successfully with authentic Binca International structure' };
}
