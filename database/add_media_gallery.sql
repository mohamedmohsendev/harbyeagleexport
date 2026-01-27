-- Add media gallery support to products table
-- This migration adds support for multiple images and videos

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

-- Add comments for documentation
COMMENT ON COLUMN products.gallery_images IS 'Array of image URLs for product gallery';
COMMENT ON COLUMN products.gallery_videos IS 'Array of video URLs for product gallery (YouTube, Vimeo, or direct URLs)';

-- Done!
