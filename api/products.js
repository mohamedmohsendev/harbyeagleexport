import { getPool } from "./_lib/db.js";

export default async function handler(req, res) {
  console.log(
    "🔥🔥🔥 NEW CODE LOADED - v4.0 - TIMESTAMP:",
    Date.now(),
    "🔥🔥🔥",
  );

  // Enable CORS
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const pool = getPool();
  const { id } = req.query;

  console.log(
    "🔍 [v2.0 - " + new Date().toISOString() + "] Products API - Method:",
    req.method,
    "ID:",
    id,
  );
  console.log("   - Type of id:", typeof id);
  console.log("   - Boolean id:", Boolean(id));
  console.log("   - Condition (req.method === GET):", req.method === "GET");
  console.log("   - Condition (id):", !!id);
  console.log("   - Full condition (GET && id):", req.method === "GET" && id);
  console.log("   - Full condition (GET && !id):", req.method === "GET" && !id);

  try {
    // GET product by ID with specifications
    if (req.method === "GET" && id) {
      console.log("✅✅✅ INSIDE SINGLE PRODUCT BLOCK ✅✅✅");
      console.log("✅ Fetching single product with ID:", id);

      const productResult = await pool.query(
        `
                SELECT 
                    p.*,
                    c.name_ar as category_name_ar, 
                    c.name_en as category_name_en,
                    p.gallery_images,
                    p.gallery_videos
                FROM products p
                LEFT JOIN categories c ON p.category_id = c.id
                WHERE p.id = $1
            `,
        [id],
      );

      if (productResult.rows.length === 0) {
        return res
          .status(404)
          .json({ success: false, error: "Product not found" });
      }

      const product = productResult.rows[0];

      // Parse JSON fields if they are strings
      if (typeof product.specifications === "string") {
        product.specifications = JSON.parse(product.specifications || "[]");
      }
      if (typeof product.benefits === "string") {
        product.benefits = JSON.parse(product.benefits || "[]");
      }
      if (typeof product.export_info === "string") {
        product.export_info = JSON.parse(product.export_info || "[]");
      }

      // Parse gallery arrays if they are strings
      if (typeof product.gallery_images === "string") {
        try {
          product.gallery_images = JSON.parse(product.gallery_images || "[]");
        } catch (e) {
          product.gallery_images = [];
        }
      }
      if (typeof product.gallery_videos === "string") {
        try {
          product.gallery_videos = JSON.parse(product.gallery_videos || "[]");
        } catch (e) {
          product.gallery_videos = [];
        }
      }

      // Ensure arrays are properly initialized
      product.specifications = product.specifications || [];
      product.benefits = product.benefits || [];
      product.export_info = product.export_info || [];
      product.gallery_images = Array.isArray(product.gallery_images)
        ? product.gallery_images
        : [];
      product.gallery_videos = Array.isArray(product.gallery_videos)
        ? product.gallery_videos
        : [];

      // Debug logging
      console.log(
        `📸 Single Product ${product.id} gallery_images:`,
        product.gallery_images,
      );
      console.log(
        `🎬 Single Product ${product.id} gallery_videos:`,
        product.gallery_videos,
      );

      console.log("✅ Returning single product:", product.id);
      return res.json({ success: true, data: product });
    }

    // GET all products
    if (req.method === "GET" && !id) {
      console.log("✅✅✅ INSIDE ALL PRODUCTS BLOCK ✅✅✅");
      console.log("✅ Fetching all products");
      const result = await pool.query(`
                SELECT 
                    p.*, 
                    c.name_ar as category_name_ar, 
                    c.name_en as category_name_en,
                    p.gallery_images,
                    p.gallery_videos
                FROM products p
                LEFT JOIN categories c ON p.category_id = c.id
                WHERE p.is_active = true
                ORDER BY p.created_at DESC
            `);

      // Parse JSON fields for each product
      const products = result.rows.map((product) => {
        // Parse JSON fields if they are strings
        if (typeof product.specifications === "string") {
          product.specifications = JSON.parse(product.specifications || "[]");
        }
        if (typeof product.benefits === "string") {
          product.benefits = JSON.parse(product.benefits || "[]");
        }
        if (typeof product.export_info === "string") {
          product.export_info = JSON.parse(product.export_info || "[]");
        }

        // Parse gallery arrays if they are strings
        if (typeof product.gallery_images === "string") {
          try {
            product.gallery_images = JSON.parse(product.gallery_images || "[]");
          } catch (e) {
            product.gallery_images = [];
          }
        }
        if (typeof product.gallery_videos === "string") {
          try {
            product.gallery_videos = JSON.parse(product.gallery_videos || "[]");
          } catch (e) {
            product.gallery_videos = [];
          }
        }

        // Ensure arrays are properly initialized
        product.specifications = product.specifications || [];
        product.benefits = product.benefits || [];
        product.export_info = product.export_info || [];
        product.gallery_images = Array.isArray(product.gallery_images)
          ? product.gallery_images
          : [];
        product.gallery_videos = Array.isArray(product.gallery_videos)
          ? product.gallery_videos
          : [];

        // Debug logging
        console.log(
          `📸 Product ${product.id} gallery_images:`,
          product.gallery_images,
        );
        console.log(
          `🎬 Product ${product.id} gallery_videos:`,
          product.gallery_videos,
        );

        return product;
      });

      console.log(`✅ Returning ${products.length} products`);
      return res.json({ success: true, data: products });
    }

    // POST create product
    if (req.method === "POST") {
      const client = await pool.connect();
      try {
        const {
          name_ar,
          name_en,
          slug,
          category_id,
          emoji,
          description_ar,
          description_en,
          short_description_ar,
          short_description_en,
          image_url,
          gallery_images = [],
          gallery_videos = [],
          is_featured = false,
          is_active = true,
          specifications = [],
          benefits = [],
          export_info = [],
        } = req.body;

        await client.query("BEGIN");

        // Ensure gallery arrays are proper arrays of strings only (support objects with url)
        const safeGalleryImages = Array.isArray(gallery_images)
          ? gallery_images
              .map((item) =>
                typeof item === "string"
                  ? item
                  : item && item.url
                    ? item.url
                    : null,
              )
              .filter(Boolean)
          : [];
        const safeGalleryVideos = Array.isArray(gallery_videos)
          ? gallery_videos
              .map((item) =>
                typeof item === "string"
                  ? item
                  : item && item.url
                    ? item.url
                    : null,
              )
              .filter(Boolean)
          : [];

        console.log("💾 Creating product with galleries:", {
          gallery_images: safeGalleryImages,
          gallery_videos: safeGalleryVideos,
        });

        const result = await client.query(
          `INSERT INTO products (
                        name_ar, name_en, slug, category_id, emoji,
                        description_ar, description_en,
                        short_description_ar, short_description_en,
                        image_url, gallery_images, gallery_videos,
                        is_featured, is_active,
                        specifications, benefits, export_info
                    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) RETURNING *`,
          [
            name_ar,
            name_en,
            slug,
            category_id,
            emoji,
            description_ar,
            description_en,
            short_description_ar,
            short_description_en,
            image_url,
            safeGalleryImages,
            safeGalleryVideos,
            is_featured,
            is_active,
            JSON.stringify(specifications),
            JSON.stringify(benefits),
            JSON.stringify(export_info),
          ],
        );

        await client.query("COMMIT");
        return res.status(201).json({ success: true, data: result.rows[0] });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    // PUT update product
    if (req.method === "PUT" && id) {
      const client = await pool.connect();
      try {
        const {
          name_ar,
          name_en,
          category_id,
          emoji,
          description_ar,
          description_en,
          short_description_ar,
          short_description_en,
          image_url,
          gallery_images,
          gallery_videos,
          is_featured,
          is_active,
          specifications,
          benefits,
          export_info,
        } = req.body;

        await client.query("BEGIN");

        // Ensure gallery arrays are proper arrays of strings only (support objects with url)
        const safeGalleryImages = Array.isArray(gallery_images)
          ? gallery_images
              .map((item) =>
                typeof item === "string"
                  ? item
                  : item && item.url
                    ? item.url
                    : null,
              )
              .filter(Boolean)
          : [];
        const safeGalleryVideos = Array.isArray(gallery_videos)
          ? gallery_videos
              .map((item) =>
                typeof item === "string"
                  ? item
                  : item && item.url
                    ? item.url
                    : null,
              )
              .filter(Boolean)
          : [];

        console.log("💾 Updating product with galleries:", {
          gallery_images: safeGalleryImages,
          gallery_videos: safeGalleryVideos,
        });

        const result = await client.query(
          `UPDATE products SET
                        name_ar = $1, name_en = $2, category_id = $3, emoji = $4,
                        description_ar = $5, description_en = $6,
                        short_description_ar = $7, short_description_en = $8,
                        image_url = $9, gallery_images = $10, gallery_videos = $11,
                        is_featured = $12, is_active = $13,
                        specifications = $14, benefits = $15, export_info = $16,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = $17 RETURNING *`,
          [
            name_ar,
            name_en,
            category_id,
            emoji,
            description_ar,
            description_en,
            short_description_ar,
            short_description_en,
            image_url,
            safeGalleryImages,
            safeGalleryVideos,
            is_featured,
            is_active,
            JSON.stringify(specifications || []),
            JSON.stringify(benefits || []),
            JSON.stringify(export_info || []),
            id,
          ],
        );

        if (result.rows.length === 0) {
          await client.query("ROLLBACK");
          return res
            .status(404)
            .json({ success: false, error: "Product not found" });
        }

        await client.query("COMMIT");
        return res.json({ success: true, data: result.rows[0] });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    // DELETE product
    if (req.method === "DELETE" && id) {
      const result = await pool.query(
        "DELETE FROM products WHERE id = $1 RETURNING *",
        [id],
      );

      if (result.rows.length === 0) {
        return res
          .status(404)
          .json({ success: false, error: "Product not found" });
      }

      return res.json({ success: true, data: result.rows[0] });
    }

    return res
      .status(405)
      .json({ success: false, error: "Method not allowed" });
  } catch (error) {
    console.error("Error in products API:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
