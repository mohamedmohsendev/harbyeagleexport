-- Seed Data for Categories and Products
-- This file contains the 7 main categories and sample products

-- ============================================
-- CATEGORIES
-- ============================================

INSERT INTO categories (name_ar, name_en, slug, description_ar, description_en, image_url, is_active) VALUES
('محاصيل طازجة ومجمدة', 'Fresh & Frozen Crops', 'fresh-frozen-crops', 
 'محاصيل طازجة ومجمدة عالية الجودة للتصدير', 'High-quality fresh and frozen crops for export',
 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800', true),

('خضروات وفاكهة', 'Vegetables & Fruits', 'vegetables-fruits',
 'خضروات وفواكه طازجة ومجمدة', 'Fresh and frozen vegetables and fruits',
 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=800', true),

('منتجات غذائية', 'Food Products', 'food-products',
 'منتجات غذائية متنوعة للتصدير', 'Various food products for export',
 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800', true),

('برسيم حجازي', 'Alfalfa Hay', 'alfalfa-hay',
 'برسيم حجازي عالي الجودة للأعلاف', 'High-quality alfalfa hay for animal feed',
 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800', true),

('فحم', 'Charcoal', 'charcoal',
 'فحم طبيعي عالي الجودة', 'High-quality natural charcoal',
 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800', true),

('موبيليا', 'Furniture', 'furniture',
 'أثاث خشبي فاخر', 'Luxury wooden furniture',
 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', true),

('بقوليات', 'Legumes', 'legumes',
 'بقوليات عالية الجودة للتصدير', 'High-quality legumes for export',
 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=800', true)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Fresh & Frozen Crops
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active) 
SELECT 
    'فراولة مجمدة', 'Frozen Strawberries', 'frozen-strawberries', id, 2500, 
    'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800', 
    true, true
FROM categories WHERE slug = 'fresh-frozen-crops'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'بطاطس مجمدة', 'Frozen Potatoes', 'frozen-potatoes', id, 1800,
    'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800',
    false, true
FROM categories WHERE slug = 'fresh-frozen-crops'
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Vegetables & Fruits
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'بصل طازج', 'Fresh Onions', 'fresh-onions', id, 800,
    'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=800',
    true, true
FROM categories WHERE slug = 'vegetables-fruits'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'برتقال طازج', 'Fresh Oranges', 'fresh-oranges', id, 1200,
    'https://images.unsplash.com/photo-1547514701-42782101795e?w=800',
    true, true
FROM categories WHERE slug = 'vegetables-fruits'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'طماطم طازجة', 'Fresh Tomatoes', 'fresh-tomatoes', id, 900,
    'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800',
    false, true
FROM categories WHERE slug = 'vegetables-fruits'
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Food Products
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'عسل طبيعي', 'Natural Honey', 'natural-honey', id, 3500,
    'https://images.unsplash.com/photo-1587049352846-4a222e784720?w=800',
    true, true
FROM categories WHERE slug = 'food-products'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'زيت زيتون', 'Olive Oil', 'olive-oil', id, 4200,
    'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800',
    true, true
FROM categories WHERE slug = 'food-products'
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Alfalfa Hay
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'برسيم حجازي - درجة أولى', 'Premium Alfalfa Hay', 'premium-alfalfa-hay', id, 1500,
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
    true, true
FROM categories WHERE slug = 'alfalfa-hay'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'برسيم حجازي - درجة ثانية', 'Standard Alfalfa Hay', 'standard-alfalfa-hay', id, 1200,
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
    false, true
FROM categories WHERE slug = 'alfalfa-hay'
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Charcoal
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'فحم طبيعي - 10 كجم', 'Natural Charcoal - 10kg', 'natural-charcoal-10kg', id, 500,
    'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800',
    true, true
FROM categories WHERE slug = 'charcoal'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'فحم مضغوط', 'Compressed Charcoal', 'compressed-charcoal', id, 650,
    'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800',
    false, true
FROM categories WHERE slug = 'charcoal'
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Furniture
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'طاولة خشبية فاخرة', 'Luxury Wooden Table', 'luxury-wooden-table', id, 15000,
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    true, true
FROM categories WHERE slug = 'furniture'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'كرسي خشبي كلاسيكي', 'Classic Wooden Chair', 'classic-wooden-chair', id, 3500,
    'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
    false, true
FROM categories WHERE slug = 'furniture'
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS - Legumes
-- ============================================

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'فول مدمس', 'Fava Beans', 'fava-beans', id, 1100,
    'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=800',
    true, true
FROM categories WHERE slug = 'legumes'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'عدس أحمر', 'Red Lentils', 'red-lentils', id, 1300,
    'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=800',
    false, true
FROM categories WHERE slug = 'legumes'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name_ar, name_en, slug, category_id, price, image_url, is_featured, is_active)
SELECT 
    'حمص', 'Chickpeas', 'chickpeas', id, 1400,
    'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=800',
    false, true
FROM categories WHERE slug = 'legumes'
ON CONFLICT (slug) DO NOTHING;
