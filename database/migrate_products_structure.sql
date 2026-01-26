-- Migration Script: Restructure Products System
-- This script will:
-- 1. Delete existing data
-- 2. Modify schema (remove price/stock_status, add specifications/benefits/export_info)
-- 3. Add real products from homepage

-- ============================================
-- STEP 1: Delete Existing Data
-- ============================================

DELETE FROM product_specifications;
DELETE FROM products;
DELETE FROM categories;

-- ============================================
-- STEP 2: Modify Products Table Schema
-- ============================================

-- Remove old columns
ALTER TABLE products 
DROP COLUMN IF EXISTS price,
DROP COLUMN IF EXISTS stock_status;

-- Add new JSONB columns
ALTER TABLE products
ADD COLUMN IF NOT EXISTS emoji VARCHAR(10),
ADD COLUMN IF NOT EXISTS specifications JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS benefits JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS export_info JSONB DEFAULT '[]'::jsonb;

-- ============================================
-- STEP 3: Insert Real Categories
-- ============================================

INSERT INTO categories (name_ar, name_en, slug, description_ar, description_en, image_url, is_active) VALUES
('محاصيل طازجة ومجمدة', 'Fresh & Frozen Crops', 'fresh-crops', 
 'محاصيل طازجة ومجمدة عالية الجودة للتصدير', 'High-quality fresh and frozen crops for export',
 '/images/fresh_vegetables_export_1769140182299.png', true),

('خضروات وفاكهة', 'Vegetables & Fruits', 'vegetables-fruits',
 'خضروات وفواكه طازجة ومجمدة', 'Fresh and frozen vegetables and fruits',
 '/images/fresh_vegetables_export_1769140182299.png', true),

('منتجات غذائية', 'Food Products', 'food-products',
 'منتجات غذائية متنوعة للتصدير', 'Various food products for export',
 '/images/food_products_export_1769140230147.png', true),

('برسيم حجازي', 'Alfalfa Hay', 'alfalfa-hay',
 'برسيم حجازي عالي الجودة للأعلاف', 'High-quality alfalfa hay for animal feed',
 '/images/alfalfa_hay_bales_1769140200169.png', true),

('فحم', 'Charcoal', 'charcoal',
 'فحم طبيعي عالي الجودة', 'High-quality natural charcoal',
 '/images/alfalfa_hay_bales_1769140200169.png', true),

('موبيليا', 'Furniture', 'furniture',
 'أثاث خشبي فاخر', 'Luxury wooden furniture',
 '/images/furniture_export_1769140215352.png', true),

('بقوليات', 'Legumes', 'legumes',
 'بقوليات عالية الجودة للتصدير', 'High-quality legumes for export',
 '/images/food_products_export_1769140230147.png', true);

-- ============================================
-- STEP 4: Insert Real Products
-- ============================================

-- Product 1: Fresh Crops
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'محاصيل طازجة', 'Fresh Crops', 'fresh-crops', id, '🌾',
    'محاصيل طازجة ومجمدة عالية الجودة من مصر للتصدير العالمي',
    'High-quality fresh and frozen crops from Egypt for global export',
    'محاصيل طازجة للتصدير', 'Fresh crops for export',
    '/images/fresh_vegetables_export_1769140182299.png', true, true,
    '[
        {"key_ar": "المنشأ", "key_en": "Origin", "value_ar": "مصر", "value_en": "Egypt"},
        {"key_ar": "الجودة", "key_en": "Quality", "value_ar": "درجة أولى", "value_en": "Premium Grade"},
        {"key_ar": "التعبئة", "key_en": "Packaging", "value_ar": "كرتون مبرد", "value_en": "Refrigerated Carton"},
        {"key_ar": "الشحن", "key_en": "Shipping", "value_ar": "حاويات مبردة", "value_en": "Refrigerated Containers"}
    ]'::jsonb,
    '[
        {"title_ar": "جودة عالية", "title_en": "High Quality", "desc_ar": "محاصيل طازجة من أجود الأنواع", "desc_en": "Fresh crops of the finest quality"},
        {"title_ar": "تصدير عالمي", "title_en": "Global Export", "desc_ar": "نصدر لجميع أنحاء العالم", "desc_en": "We export worldwide"},
        {"title_ar": "أسعار تنافسية", "title_en": "Competitive Prices", "desc_ar": "أفضل الأسعار في السوق", "desc_en": "Best prices in the market"}
    ]'::jsonb,
    '["شهادات جودة دولية معتمدة", "International certified quality certificates", "تغليف محكم يضمن الحفاظ على الجودة", "Secure packaging ensures quality preservation"]'::jsonb
FROM categories WHERE slug = 'fresh-crops';

-- Product 2: Fresh Vegetables
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'خضروات طازجة', 'Fresh Vegetables', 'fresh-vegetables', id, '🥬',
    'خضروات طازجة عالية الجودة من المزارع المصرية',
    'High-quality fresh vegetables from Egyptian farms',
    'خضروات طازجة للتصدير', 'Fresh vegetables for export',
    '/images/fresh_vegetables_export_1769140182299.png', true, true,
    '[
        {"key_ar": "المنشأ", "key_en": "Origin", "value_ar": "مصر", "value_en": "Egypt"},
        {"key_ar": "النوع", "key_en": "Type", "value_ar": "عضوي وتقليدي", "value_en": "Organic & Conventional"},
        {"key_ar": "التخزين", "key_en": "Storage", "value_ar": "مبرد 2-4°C", "value_en": "Refrigerated 2-4°C"},
        {"key_ar": "الصلاحية", "key_en": "Shelf Life", "value_ar": "7-14 يوم", "value_en": "7-14 days"}
    ]'::jsonb,
    '[
        {"title_ar": "طازجة يومياً", "title_en": "Daily Fresh", "desc_ar": "يتم قطفها وتعبئتها في نفس اليوم", "desc_en": "Picked and packed on the same day"},
        {"title_ar": "خالية من المبيدات", "title_en": "Pesticide Free", "desc_ar": "منتجات عضوية آمنة", "desc_en": "Safe organic products"},
        {"title_ar": "توصيل سريع", "title_en": "Fast Delivery", "desc_ar": "شحن سريع لجميع الموانئ", "desc_en": "Fast shipping to all ports"}
    ]'::jsonb,
    '["متوفرة على مدار العام", "Available year-round", "شحن جوي وبحري", "Air and sea freight available"]'::jsonb
FROM categories WHERE slug = 'vegetables-fruits';

-- Product 3: Fresh Fruits
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'فواكه طازجة', 'Fresh Fruits', 'fresh-fruits', id, '🍎',
    'فواكه طازجة من أجود البساتين المصرية',
    'Fresh fruits from the finest Egyptian orchards',
    'فواكه طازجة للتصدير', 'Fresh fruits for export',
    '/images/fresh_vegetables_export_1769140182299.png', true, true,
    '[
        {"key_ar": "الأنواع", "key_en": "Varieties", "value_ar": "برتقال، فراولة، عنب", "value_en": "Oranges, Strawberries, Grapes"},
        {"key_ar": "الموسم", "key_en": "Season", "value_ar": "على مدار العام", "value_en": "Year-round"},
        {"key_ar": "الحجم", "key_en": "Size", "value_ar": "متوسط إلى كبير", "value_en": "Medium to Large"},
        {"key_ar": "السكر", "key_en": "Sugar Content", "value_ar": "عالي", "value_en": "High"}
    ]'::jsonb,
    '[
        {"title_ar": "طعم مميز", "title_en": "Distinctive Taste", "desc_ar": "فواكه ذات مذاق طبيعي رائع", "desc_en": "Fruits with wonderful natural taste"},
        {"title_ar": "قيمة غذائية عالية", "title_en": "High Nutritional Value", "desc_ar": "غنية بالفيتامينات", "desc_en": "Rich in vitamins"},
        {"title_ar": "تعبئة احترافية", "title_en": "Professional Packaging", "desc_ar": "تعبئة تحافظ على الجودة", "desc_en": "Packaging that preserves quality"}
    ]'::jsonb,
    '["شهادات GLOBAL GAP", "GLOBAL GAP certificates", "تصدير لأوروبا والخليج", "Export to Europe and Gulf"]'::jsonb
FROM categories WHERE slug = 'vegetables-fruits';

-- Product 4: Food Products
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'منتجات غذائية', 'Food Products', 'food-products', id, '🍽️',
    'منتجات غذائية متنوعة عالية الجودة',
    'Various high-quality food products',
    'منتجات غذائية للتصدير', 'Food products for export',
    '/images/food_products_export_1769140230147.png', true, true,
    '[
        {"key_ar": "الأنواع", "key_en": "Types", "value_ar": "معلبات، مجففات، مخللات", "value_en": "Canned, Dried, Pickles"},
        {"key_ar": "الصلاحية", "key_en": "Shelf Life", "value_ar": "6-24 شهر", "value_en": "6-24 months"},
        {"key_ar": "المكونات", "key_en": "Ingredients", "value_ar": "طبيعية 100%", "value_en": "100% Natural"},
        {"key_ar": "الشهادات", "key_en": "Certificates", "value_ar": "ISO, HACCP", "value_en": "ISO, HACCP"}
    ]'::jsonb,
    '[
        {"title_ar": "منتجات متنوعة", "title_en": "Diverse Products", "desc_ar": "مجموعة واسعة من المنتجات", "desc_en": "Wide range of products"},
        {"title_ar": "جودة مضمونة", "title_en": "Guaranteed Quality", "desc_ar": "معايير جودة عالمية", "desc_en": "International quality standards"},
        {"title_ar": "أسعار مناسبة", "title_en": "Suitable Prices", "desc_ar": "أسعار تنافسية للجملة", "desc_en": "Competitive wholesale prices"}
    ]'::jsonb,
    '["تصدير لأكثر من 20 دولة", "Export to over 20 countries", "علامات تجارية مرموقة", "Prestigious brands"]'::jsonb
FROM categories WHERE slug = 'food-products';

-- Product 5: Alfalfa Hay
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'برسيم حجازي', 'Alfalfa Hay', 'alfalfa-hay', id, '🌿',
    'برسيم حجازي عالي الجودة للأعلاف الحيوانية',
    'High-quality alfalfa hay for animal feed',
    'برسيم حجازي للتصدير', 'Alfalfa hay for export',
    '/images/alfalfa_hay_bales_1769140200169.png', true, true,
    '[
        {"key_ar": "البروتين", "key_en": "Protein", "value_ar": "18-22%", "value_en": "18-22%"},
        {"key_ar": "الرطوبة", "key_en": "Moisture", "value_ar": "أقل من 12%", "value_en": "Less than 12%"},
        {"key_ar": "التعبئة", "key_en": "Packaging", "value_ar": "بالات مضغوطة", "value_en": "Compressed Bales"},
        {"key_ar": "الوزن", "key_en": "Weight", "value_ar": "20-25 كجم/بالة", "value_en": "20-25 kg/bale"}
    ]'::jsonb,
    '[
        {"title_ar": "قيمة غذائية عالية", "title_en": "High Nutritional Value", "desc_ar": "غني بالبروتين والألياف", "desc_en": "Rich in protein and fiber"},
        {"title_ar": "نظيف وخالي من الشوائب", "title_en": "Clean & Pure", "desc_ar": "خالي من الأتربة والشوائب", "desc_en": "Free from dust and impurities"},
        {"title_ar": "تخزين طويل الأمد", "title_en": "Long-term Storage", "desc_ar": "يمكن تخزينه لفترات طويلة", "desc_en": "Can be stored for long periods"}
    ]'::jsonb,
    '["تصدير للخليج وأوروبا", "Export to Gulf and Europe", "شحن حاويات كاملة", "Full container shipments"]'::jsonb
FROM categories WHERE slug = 'alfalfa-hay';

-- Product 6: Premium Charcoal
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'فحم ممتاز', 'Premium Charcoal', 'premium-charcoal', id, '⚫',
    'فحم طبيعي عالي الجودة للشواء والاستخدامات الصناعية',
    'High-quality natural charcoal for grilling and industrial use',
    'فحم ممتاز للتصدير', 'Premium charcoal for export',
    '/images/alfalfa_hay_bales_1769140200169.png', true, true,
    '[
        {"key_ar": "النوع", "key_en": "Type", "value_ar": "فحم طبيعي 100%", "value_en": "100% Natural Charcoal"},
        {"key_ar": "الكربون", "key_en": "Carbon", "value_ar": "أكثر من 85%", "value_en": "More than 85%"},
        {"key_ar": "الرماد", "key_en": "Ash", "value_ar": "أقل من 5%", "value_en": "Less than 5%"},
        {"key_ar": "وقت الاشتعال", "key_en": "Ignition Time", "value_ar": "سريع", "value_en": "Fast"}
    ]'::jsonb,
    '[
        {"title_ar": "حرارة عالية", "title_en": "High Heat", "desc_ar": "يعطي حرارة عالية ومستمرة", "desc_en": "Provides high and consistent heat"},
        {"title_ar": "بدون دخان", "title_en": "Smokeless", "desc_ar": "دخان قليل جداً", "desc_en": "Very little smoke"},
        {"title_ar": "احتراق طويل", "title_en": "Long Burning", "desc_ar": "يدوم لفترة طويلة", "desc_en": "Lasts for a long time"}
    ]'::jsonb,
    '["تصدير للشرق الأوسط وأفريقيا", "Export to Middle East and Africa", "تعبئة حسب الطلب", "Custom packaging available"]'::jsonb
FROM categories WHERE slug = 'charcoal';

-- Product 7: Export Furniture
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'موبيليا للتصدير', 'Export Furniture', 'export-furniture', id, '🪑',
    'أثاث خشبي فاخر مصنوع يدوياً للتصدير',
    'Luxury handcrafted wooden furniture for export',
    'موبيليا فاخرة للتصدير', 'Luxury furniture for export',
    '/images/furniture_export_1769140215352.png', true, true,
    '[
        {"key_ar": "المادة", "key_en": "Material", "value_ar": "خشب زان وبلوط", "value_en": "Beech and Oak Wood"},
        {"key_ar": "التصنيع", "key_en": "Manufacturing", "value_ar": "يدوي", "value_en": "Handcrafted"},
        {"key_ar": "التشطيب", "key_en": "Finishing", "value_ar": "دهانات صديقة للبيئة", "value_en": "Eco-friendly Paints"},
        {"key_ar": "التصميم", "key_en": "Design", "value_ar": "كلاسيكي وعصري", "value_en": "Classic & Modern"}
    ]'::jsonb,
    '[
        {"title_ar": "جودة عالية", "title_en": "High Quality", "desc_ar": "صناعة متقنة من أفضل الخامات", "desc_en": "Excellent craftsmanship from finest materials"},
        {"title_ar": "تصاميم فريدة", "title_en": "Unique Designs", "desc_ar": "تصاميم حصرية ومميزة", "desc_en": "Exclusive and distinctive designs"},
        {"title_ar": "متانة عالية", "title_en": "High Durability", "desc_ar": "تدوم لسنوات طويلة", "desc_en": "Lasts for many years"}
    ]'::jsonb,
    '["تصدير للخليج وأوروبا", "Export to Gulf and Europe", "شحن آمن ومضمون", "Safe and secure shipping"]'::jsonb
FROM categories WHERE slug = 'furniture';

-- Product 8: Legumes & Beans
INSERT INTO products (
    name_ar, name_en, slug, category_id, emoji,
    description_ar, description_en,
    short_description_ar, short_description_en,
    image_url, is_featured, is_active,
    specifications, benefits, export_info
)
SELECT 
    'بقوليات', 'Legumes & Beans', 'legumes-beans', id, '🫘',
    'بقوليات عالية الجودة من المزارع المصرية',
    'High-quality legumes from Egyptian farms',
    'بقوليات للتصدير', 'Legumes for export',
    '/images/food_products_export_1769140230147.png', true, true,
    '[
        {"key_ar": "الأنواع", "key_en": "Types", "value_ar": "فول، عدس، حمص، فاصوليا", "value_en": "Fava Beans, Lentils, Chickpeas, Beans"},
        {"key_ar": "الرطوبة", "key_en": "Moisture", "value_ar": "أقل من 14%", "value_en": "Less than 14%"},
        {"key_ar": "النقاء", "key_en": "Purity", "value_ar": "98-99%", "value_en": "98-99%"},
        {"key_ar": "التعبئة", "key_en": "Packaging", "value_ar": "أكياس 25-50 كجم", "value_en": "25-50 kg bags"}
    ]'::jsonb,
    '[
        {"title_ar": "قيمة غذائية عالية", "title_en": "High Nutritional Value", "desc_ar": "غنية بالبروتين والألياف", "desc_en": "Rich in protein and fiber"},
        {"title_ar": "نظيفة ومفروزة", "title_en": "Clean & Sorted", "desc_ar": "مفروزة آلياً ونظيفة", "desc_en": "Mechanically sorted and clean"},
        {"title_ar": "صلاحية طويلة", "title_en": "Long Shelf Life", "desc_ar": "تخزين لمدة تصل إلى سنتين", "desc_en": "Storage up to two years"}
    ]'::jsonb,
    '["تصدير لأفريقيا والشرق الأوسط", "Export to Africa and Middle East", "شهادات جودة معتمدة", "Certified quality certificates"]'::jsonb
FROM categories WHERE slug = 'legumes';

-- ============================================
-- DONE!
-- ============================================
