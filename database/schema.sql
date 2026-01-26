-- NeonDB Schema for Harpy Eagle Products Management
-- Run this script in your NeonDB console to create the required tables

-- ============================================
-- 1. Categories Table
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name_ar VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 2. Products Table
-- ============================================
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    name_ar VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    short_description_ar VARCHAR(500),
    short_description_en VARCHAR(500),
    price DECIMAL(10, 2),
    image_url VARCHAR(500),
    gallery_images TEXT[], -- Array of image URLs
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    stock_status VARCHAR(50) DEFAULT 'in_stock',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 3. Product Specifications Table
-- ============================================
CREATE TABLE IF NOT EXISTS product_specifications (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    key_ar VARCHAR(255) NOT NULL,
    key_en VARCHAR(255) NOT NULL,
    value_ar TEXT NOT NULL,
    value_en TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 4. Create Indexes for Performance
-- ============================================
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_active ON categories(is_active);
CREATE INDEX IF NOT EXISTS idx_product_specs_product ON product_specifications(product_id);

-- ============================================
-- 5. Insert Sample Data (Optional)
-- ============================================

-- Sample Categories
INSERT INTO categories (name_ar, name_en, slug, description_ar, description_en, image_url) VALUES
('فواكه طازجة', 'Fresh Fruits', 'fresh-fruits', 'فواكه طازجة عالية الجودة للتصدير', 'High quality fresh fruits for export', '/images/categories/fruits.jpg'),
('خضروات', 'Vegetables', 'vegetables', 'خضروات طازجة ومجمدة', 'Fresh and frozen vegetables', '/images/categories/vegetables.jpg'),
('منتجات الألبان', 'Dairy Products', 'dairy-products', 'منتجات ألبان عالية الجودة', 'High quality dairy products', '/images/categories/dairy.jpg');

-- Sample Products
INSERT INTO products (category_id, name_ar, name_en, slug, description_ar, description_en, short_description_ar, short_description_en, price, image_url, is_featured) VALUES
(1, 'برتقال مصري', 'Egyptian Oranges', 'egyptian-oranges', 'برتقال مصري طازج من أجود الأنواع', 'Fresh Egyptian oranges of the finest quality', 'برتقال طازج للتصدير', 'Fresh oranges for export', 25.00, '/images/products/oranges.jpg', true),
(1, 'فراولة', 'Strawberries', 'strawberries', 'فراولة طازجة ولذيذة', 'Fresh and delicious strawberries', 'فراولة طازجة', 'Fresh strawberries', 45.00, '/images/products/strawberries.jpg', true),
(2, 'بطاطس', 'Potatoes', 'potatoes', 'بطاطس مصرية عالية الجودة', 'High quality Egyptian potatoes', 'بطاطس للتصدير', 'Potatoes for export', 15.00, '/images/products/potatoes.jpg', false);

-- Sample Product Specifications
INSERT INTO product_specifications (product_id, key_ar, key_en, value_ar, value_en, display_order) VALUES
(1, 'المنشأ', 'Origin', 'مصر', 'Egypt', 0),
(1, 'الوزن', 'Weight', '15 كجم', '15 kg', 1),
(1, 'التعبئة', 'Packaging', 'كرتون', 'Carton', 2),
(2, 'المنشأ', 'Origin', 'مصر', 'Egypt', 0),
(2, 'الوزن', 'Weight', '2 كجم', '2 kg', 1),
(3, 'المنشأ', 'Origin', 'مصر', 'Egypt', 0),
(3, 'الوزن', 'Weight', '25 كجم', '25 kg', 1);

-- ============================================
-- 6. Create Function to Update updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- ============================================
-- 7. Create Triggers
-- ============================================
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- Done! Your database is ready to use.
-- ============================================
