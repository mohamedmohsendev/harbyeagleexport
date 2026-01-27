# خطوات النشر السريع

## 1. تحديث قاعدة البيانات

افتح NeonDB Console وشغّل:

```sql
-- Add gallery_videos column to products table
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS gallery_videos TEXT[] DEFAULT '{}';

-- Update existing products to have empty arrays
UPDATE products 
SET gallery_images = '{}' WHERE gallery_images IS NULL;

UPDATE products 
SET gallery_videos = '{}' WHERE gallery_videos IS NULL;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_gallery_images ON products USING GIN (gallery_images);
CREATE INDEX IF NOT EXISTS idx_products_gallery_videos ON products USING GIN (gallery_videos);
```

## 2. النشر على Vercel

```bash
# في Terminal
vercel --prod
```

## 3. التحقق من النشر

1. افتح الموقع
2. اذهب إلى لوحة التحكم
3. جرّب إضافة منتج جديد مع صور وفيديوهات
4. تحقق من عرض المنتج في الموقع

## ✅ تم!

الآن يمكنك:
- إضافة صور متعددة لكل منتج
- إضافة فيديوهات من YouTube/Vimeo
- عرض شرائح تفاعلية للزوار
