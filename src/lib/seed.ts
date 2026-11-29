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
          en: 'Binca International SPC',
          ar: 'بينكا إنترناشيونال ش.م.م',
        },
        tagline: {
          en: 'Enjoy Our Service — Frozen Dim Sum, Gyoza & B2B Food Supply in Oman',
          ar: 'استمتع بخدمتنا — توريد الديم سوم والجوزا والأغذية المجمدة في سلطنة عمان',
        },
        contact: {
          email: 'binca.tirupati@hotmail.com',
          inquiryNotificationEmail: 'binca.tirupati@hotmail.com',
          phone: '+968 9202 3673',
          whatsapp: '+968 9202 3674',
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
          primaryColor: '#050f24',
          logoUrl: '/images/brand/binca-logo.png',
        },
        seoDefaults: {
          metaTitle: {
            en: 'Binca International SPC | Frozen Dim Sum, Gyoza & Foodservice Supply in Oman',
            ar: 'بينكا إنترناشيونال ش.م.م | توريد الديم سوم والجوزا والأغذية المجمدة في عمان',
          },
          metaDescription: {
            en: 'Binca International SPC supplies authentic frozen Gyoza, Shumai, Hargao Prawn Dumplings, Momos, and Prawn Tempura to restaurants and hospitality buyers across Oman.',
            ar: 'توريد الجوزا والشوماي وفطائر الروبيان (هارغاو) والموموز وتيمبورا الروبيان المجمدة للمطاعم والفنادق في سلطنة عمان.',
          },
          ogImageUrl: '/images/products/shumai.jpg',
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
  let gyozaCat = await ProductCategory.findOne({ slug: 'gyoza' });
  let dimSumCat = await ProductCategory.findOne({ slug: 'dim-sum-dumplings' });
  let momosCat = await ProductCategory.findOne({ slug: 'momos' });
  let tempuraCat = await ProductCategory.findOne({ slug: 'tempura-appetizers' });

  if (categoryCount === 0 || force) {
    if (force) {
      await ProductCategory.deleteMany({ slug: { $in: ['beef', 'lamb-mutton', 'poultry', 'seafood'] } });
      await Product.deleteMany({ 'slug.en': { $in: ['imported-beef-ribeye', 'imported-beef-tenderloin', 'chilled-lamb-carcass-cuts'] } });
    }

    gyozaCat = await ProductCategory.findOneAndUpdate(
      { slug: 'gyoza' },
      {
        slug: 'gyoza',
        name: { en: 'Gyoza', ar: 'جوزا (Gyoza)' },
        description: {
          en: 'Authentic frozen Japanese-style dumplings available in Duck, Chicken, Shrimp, Vegetable, and Beef varieties for restaurants.',
          ar: 'فطائر جوزا يابانية مجمدة متوفرة بنكهات البط والدجاج والروبيان والخضروات واللحم البقري للمطاعم.',
        },
        imageUrl: '/images/products/chicken-gyoza.jpg',
        sortOrder: 1,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );

    dimSumCat = await ProductCategory.findOneAndUpdate(
      { slug: 'dim-sum-dumplings' },
      {
        slug: 'dim-sum-dumplings',
        name: { en: 'Shumai & Hargao', ar: 'شوماي وهارغاو' },
        description: {
          en: 'Hand-crafted Shumai (Chicken, Seafood, Vegetarian) and crystal-skin Hargao Prawn Dumplings packed for commercial foodservice.',
          ar: 'شوماي فاخر (دجاج، مأكولات بحرية، خضروات) وفطائر روبيان هارغاو معبأة لخدمات المطاعم والفنادق.',
        },
        imageUrl: '/images/products/shumai.jpg',
        sortOrder: 2,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );

    momosCat = await ProductCategory.findOneAndUpdate(
      { slug: 'momos' },
      {
        slug: 'momos',
        name: { en: 'Steamed Momos', ar: 'موموز مطهو على البخار' },
        description: {
          en: 'Delicate pleated Momos in Chicken and Vegetarian fillings, flash-frozen for rapid steaming and consistent kitchen yield.',
          ar: 'فطائر موموز مطوية بعناية بحشوة الدجاج والخضروات، مجمدة سريعاً لسهولة التحضير في المطابخ التجارية.',
        },
        imageUrl: '/images/products/momos.jpg',
        sortOrder: 3,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );

    tempuraCat = await ProductCategory.findOneAndUpdate(
      { slug: 'tempura-appetizers' },
      {
        slug: 'tempura-appetizers',
        name: { en: 'Prawn Tempura', ar: 'تيمبورا الروبيان' },
        description: {
          en: 'Crispy golden panko-coated Prawn Tempura ready for deep-frying and Asian hospitality menus.',
          ar: 'روبيان تيمبورا مقرمش مغلف بالبانكو الذهبي جاهز للقلي والتقديم في المطاعم والفنادق.',
        },
        imageUrl: '/images/products/prawn-tempura.jpg',
        sortOrder: 4,
        isPublished: true,
      },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 4. Products
  const productCount = await Product.countDocuments();
  if ((productCount === 0 || force) && gyozaCat && dimSumCat && momosCat && tempuraCat) {
    const bincaProducts = [
      {
        slug: { en: 'duck-gyoza', ar: 'جوزا-بط' },
        name: { en: 'Duck Gyoza', ar: 'جوزا البط' },
        categoryId: gyozaCat._id,
        description: {
          en: 'Rich, savory seasoned duck filling wrapped in a delicate gyoza pastry. Ideal for pan-searing or steaming in hospitality menus.',
          ar: 'حشوة بط غنية ومتبلة بعناية في عجينة جوزا رقيقة، مثالية للتحمير أو الطهي على البخار في قوائم المطاعم.',
        },
        images: [{ url: '/images/products/duck-gyoza.jpg', altEn: 'Duck Gyoza', altAr: 'جوزا البط', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: '25g × 40 pcs × 5 pkt', ar: '25 جم × 40 قطعة × 5 عبوات' },
        packagingStorage: { en: '200 pcs in 1 carton | Frozen -18°C', ar: '200 قطعة في الكرتون | مجمد -18° م' },
        specifications: [
          { labelEn: 'Packing', labelAr: 'التعبئة', valueEn: '25gr * 40pcs * 5pkt', valueAr: '25 جم × 40 قطعة × 5 عبوات' },
          { labelEn: 'Carton Quantity', labelAr: 'الكمية بالكرتون', valueEn: '200 pcs in 1 ctn', valueAr: '200 قطعة في الكرتون' },
          { labelEn: 'Origin', labelAr: 'المنشأ', valueEn: 'UAE', valueAr: 'الإمارات' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 1,
      },
      {
        slug: { en: 'chicken-shumai', ar: 'شوماي-دجاج-ومأكولات-بحرية' },
        name: { en: 'Shumai (Chicken / Seafood / Veg)', ar: 'شوماي (دجاج / مأكولات بحرية / خضار)' },
        categoryId: dimSumCat._id,
        description: {
          en: 'Classic open-topped dim sum dumplings available in Chicken, Seafood, and Vegetarian varieties for commercial steaming.',
          ar: 'فطائر شوماي ديم سوم كلاسيكية متوفرة بحشوة الدجاج والمأكولات البحرية والخضروات للطهي التجاري على البخار.',
        },
        images: [{ url: '/images/products/shumai.jpg', altEn: 'Shumai Dim Sum', altAr: 'شوماي ديم سوم', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: '20g × 50 pcs × 5 pkt', ar: '20 جم × 50 قطعة × 5 عبوات' },
        packagingStorage: { en: '250 pcs in 1 carton | Frozen -18°C', ar: '250 قطعة في الكرتون | مجمد -18° م' },
        specifications: [
          { labelEn: 'Packing', labelAr: 'التعبئة', valueEn: '20gr * 50pcs * 5pkt', valueAr: '20 جم × 50 قطعة × 5 عبوات' },
          { labelEn: 'Carton Quantity', labelAr: 'الكمية بالكرتون', valueEn: '250 pcs in 1 ctn', valueAr: '250 قطعة في الكرتون' },
          { labelEn: 'Variants', labelAr: 'الأنواع', valueEn: 'Seafood | Chicken | Vegetarian', valueAr: 'مأكولات بحرية | دجاج | خضروات' },
          { labelEn: 'Origin', labelAr: 'المنشأ', valueEn: 'UAE', valueAr: 'الإمارات' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 2,
      },
      {
        slug: { en: 'prawn-dumplings-hargao', ar: 'فطائر-الروبيان-هارغاو' },
        name: { en: 'Prawn Dumplings (Hargao)', ar: 'فطائر الروبيان (هارغاو)' },
        categoryId: dimSumCat._id,
        description: {
          en: 'Signature translucent pleated crystal prawn dumplings crafted with succulent whole shrimp filling for fine Asian dining.',
          ar: 'فطائر روبيان هارغاو الكريستالية المطوية بعناية والمحشوة بالروبيان الطازج للمطاعم الآسيوية الفاخرة.',
        },
        images: [{ url: '/images/products/hargao-prawn-dumplings.jpg', altEn: 'Prawn Dumplings Hargao', altAr: 'فطائر الروبيان هارغاو', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: '20g × 100 pcs × 4 pkt', ar: '20 جم × 100 قطعة × 4 عبوات' },
        packagingStorage: { en: '400 pcs in 1 carton | Frozen -18°C', ar: '400 قطعة في الكرتون | مجمد -18° م' },
        specifications: [
          { labelEn: 'Packing', labelAr: 'التعبئة', valueEn: '20gr * 100pcs * 4pkt', valueAr: '20 جم × 100 قطعة × 4 عبوات' },
          { labelEn: 'Carton Quantity', labelAr: 'الكمية بالكرتون', valueEn: '400 pcs in 1 ctn', valueAr: '400 قطعة في الكرتون' },
          { labelEn: 'Origin', labelAr: 'المنشأ', valueEn: 'UAE', valueAr: 'الإمارات' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 3,
      },
      {
        slug: { en: 'vegetable-gyoza', ar: 'جوزا-خضروات' },
        name: { en: 'Vegetable Gyoza', ar: 'جوزا الخضروات' },
        categoryId: gyozaCat._id,
        description: {
          en: 'Vibrant green-wrapper vegetable gyoza packed with finely diced garden vegetables and aromatic Asian herbs.',
          ar: 'جوزا خضروات بعجينة خضراء مميزة محشوة بتشكيلة من الخضروات الطازجة والأعشاب الآسيوية العطرية.',
        },
        images: [{ url: '/images/products/veg-gyoza.jpg', altEn: 'Vegetable Gyoza', altAr: 'جوزا الخضروات', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: '25g × 40 pcs × 5 pkt', ar: '25 جم × 40 قطعة × 5 عبوات' },
        packagingStorage: { en: '200 pcs in 1 carton | Frozen -18°C', ar: '200 قطعة في الكرتون | مجمد -18° م' },
        specifications: [
          { labelEn: 'Packing', labelAr: 'التعبئة', valueEn: '25gr * 40pcs * 5pkt', valueAr: '25 جم × 40 قطعة × 5 عبوات' },
          { labelEn: 'Carton Quantity', labelAr: 'الكمية بالكرتون', valueEn: '200 pcs in 1 ctn', valueAr: '200 قطعة في الكرتون' },
          { labelEn: 'Origin', labelAr: 'المنشأ', valueEn: 'UAE', valueAr: 'الإمارات' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 4,
      },
      {
        slug: { en: 'shrimp-gyoza', ar: 'جوزا-روبيان' },
        name: { en: 'Shrimp & Seafood Gyoza', ar: 'جوزا الروبيان والمأكولات البحرية' },
        categoryId: gyozaCat._id,
        description: {
          en: 'Juicy shrimp and seafood gyoza crafted for steaming, pan-frying, or serving in soy-ginger broth.',
          ar: 'جوزا الروبيان والمأكولات البحرية الطرية، مثالية للطهي على البخار أو التحمير أو التقديم مع صلصة الصويا والزنجبيل.',
        },
        images: [{ url: '/images/products/shrimp-gyoza.jpg', altEn: 'Shrimp Gyoza', altAr: 'جوزا الروبيان', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: '20g × 40 pcs × 4 pkt', ar: '20 جم × 40 قطعة × 4 عبوات' },
        packagingStorage: { en: '160 pcs in 1 carton | Frozen -18°C', ar: '160 قطعة في الكرتون | مجمد -18° م' },
        specifications: [
          { labelEn: 'Packing', labelAr: 'التعبئة', valueEn: '20gr * 40pcs * 4pkt', valueAr: '20 جم × 40 قطعة × 4 عبوات' },
          { labelEn: 'Carton Quantity', labelAr: 'الكمية بالكرتون', valueEn: '160 pcs in ctn', valueAr: '160 قطعة في الكرتون' },
          { labelEn: 'Origin', labelAr: 'المنشأ', valueEn: 'UAE', valueAr: 'الإمارات' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 5,
      },
      {
        slug: { en: 'chicken-gyoza', ar: 'جوزا-دجاج' },
        name: { en: 'Chicken Gyoza (Also in Beef)', ar: 'جوزا الدجاج (ومنه اللحم البقري)' },
        categoryId: gyozaCat._id,
        description: {
          en: 'Tender minced chicken gyoza seasoned with ginger, garlic, and spring onion. Also available in Beef Gyoza.',
          ar: 'جوزا الدجاج المفروم المتبل بالزنجبيل والثوم والبصل الأخضر، متوفر أيضاً بنكهة اللحم البقري.',
        },
        images: [{ url: '/images/products/chicken-gyoza.jpg', altEn: 'Chicken Gyoza', altAr: 'جوزا الدجاج', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: '25g × 40 pcs × 5 pkt', ar: '25 جم × 40 قطعة × 5 عبوات' },
        packagingStorage: { en: '200 pcs in 1 carton | Frozen -18°C', ar: '200 قطعة في الكرتون | مجمد -18° م' },
        specifications: [
          { labelEn: 'Packing', labelAr: 'التعبئة', valueEn: '25gr * 40pcs * 5pkt', valueAr: '25 جم × 40 قطعة × 5 عبوات' },
          { labelEn: 'Carton Quantity', labelAr: 'الكمية بالكرتون', valueEn: '200 pcs in 1 ctn', valueAr: '200 قطعة في الكرتون' },
          { labelEn: 'Available Variants', labelAr: 'النكهات المتوفرة', valueEn: 'Chicken | Beef | Duck | Seafood', valueAr: 'دجاج | لحم بقري | بط | مأكولات بحرية' },
          { labelEn: 'Origin', labelAr: 'المنشأ', valueEn: 'UAE', valueAr: 'الإمارات' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 6,
      },
      {
        slug: { en: 'steamed-momos', ar: 'موموز-دجاج-وخضروات' },
        name: { en: 'Momos (Chicken / Vegetarian)', ar: 'موموز (دجاج / خضروات)' },
        categoryId: momosCat._id,
        description: {
          en: 'Traditional round-pleated Momos available in Chicken and Vegetarian fillings, ideal for bamboo-steamer service.',
          ar: 'فطائر موموز تقليدية مطوية بدقة ومتوفرة بحشوة الدجاج والخضروات، مثالية للتقديم في سلال البخار.',
        },
        images: [{ url: '/images/products/momos.jpg', altEn: 'Steamed Momos', altAr: 'موموز مطهو على البخار', isPrimary: true }],
        originCountry: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
        cutForm: { en: 'Chicken | Vegetarian', ar: 'دجاج | خضروات' },
        packagingStorage: { en: 'Commercial Foodservice Carton | Frozen -18°C', ar: 'كرتون تجاري لخدمات الأغذية | مجمد -18° م' },
        specifications: [
          { labelEn: 'Variants', labelAr: 'الأنواع', valueEn: 'Chicken | Vegetarian', valueAr: 'دجاج | خضروات' },
          { labelEn: 'Storage', labelAr: 'التخزين', valueEn: 'Frozen -18°C', valueAr: 'مجمد -18° م' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 7,
      },
      {
        slug: { en: 'prawn-tempura', ar: 'تيمبورا-الروبيان' },
        name: { en: 'Prawn Tempura', ar: 'تيمبورا الروبيان' },
        categoryId: tempuraCat._id,
        description: {
          en: 'Straightened tail-on prawns coated in light, crunchy golden panko breading for crisp restaurant appetizers and sushi rolls.',
          ar: 'روبيان مفرود بالذيل مغلف بطبقة بانكو ذهبية مقرمشة وخفيفة للمقبلات ولفائف السوشي في المطاعم.',
        },
        images: [{ url: '/images/products/prawn-tempura.jpg', altEn: 'Crispy Prawn Tempura', altAr: 'تيمبورا الروبيان المقرمش', isPrimary: true }],
        originCountry: { en: 'Verified International Imports', ar: 'استيراد دولي معتمد' },
        cutForm: { en: 'Tail-on Breaded Prawn', ar: 'روبيان مغلف بالبقسماط مع الذيل' },
        packagingStorage: { en: 'Frozen -18°C Commercial Pack', ar: 'عبوة تجارية مجمدة -18° م' },
        specifications: [
          { labelEn: 'Preparation', labelAr: 'التحضير', valueEn: 'Deep-fry directly from frozen', valueAr: 'يقلى مباشرة من التجميد' },
          { labelEn: 'Storage', labelAr: 'التخزين', valueEn: 'Frozen -18°C', valueAr: 'مجمد -18° م' },
        ],
        availabilityStatus: 'in_stock',
        isFeatured: true,
        isPublished: true,
        sortOrder: 8,
      },
    ];

    for (const item of bincaProducts) {
      await Product.findOneAndUpdate(
        { 'slug.en': item.slug.en },
        item,
        { upsert: true }
      );
    }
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
            en: 'Supplying Oman’s finest restaurants, hotels, and hospitality kitchens with authentic frozen Gyoza, Shumai, Hargao, Momos, and Prawn Tempura.',
            ar: 'توريد أجود أنواع الجوزا والشوماي والهارغاو والموموز وتيمبورا الروبيان المجمدة لكبرى مطاعم وفنادق سلطنة عمان.',
          },
          primaryCtaLabel: { en: 'Request a Quote', ar: 'طلب تسعيرة تجارية' },
          primaryCtaUrl: '/quote',
          secondaryCtaLabel: { en: 'Explore Products', ar: 'تصفح المنتجات' },
          secondaryCtaUrl: '/products',
          badge: { en: 'Muscat, Sultanate of Oman', ar: 'مسقط، سلطنة عمان' },
          imageUrl: '/images/products/chicken-gyoza.jpg',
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
