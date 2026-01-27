import { getPool } from './_lib/db.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const pool = getPool();
    const { id } = req.query;

    try {
        // GET all products
        if (req.method === 'GET' && !id) {
            const result = await pool.query(`
                SELECT p.*, c.name_ar as category_name_ar, c.name_en as category_name_en
                FROM products p
                LEFT JOIN categories c ON p.category_id = c.id
                WHERE p.is_active = true
                ORDER BY p.created_at DESC
            `);
            return res.json({ success: true, data: result.rows });
        }

        // GET product by ID with specifications
        if (req.method === 'GET' && id) {
            const client = await pool.connect();
            try {
                await client.query('BEGIN');

                const productResult = await client.query(`
                    SELECT p.*, c.name_ar as category_name_ar, c.name_en as category_name_en
                    FROM products p
                    LEFT JOIN categories c ON p.category_id = c.id
                    WHERE p.id = $1
                `, [id]);

                if (productResult.rows.length === 0) {
                    await client.query('ROLLBACK');
                    return res.status(404).json({ success: false, error: 'Product not found' });
                }

                const product = productResult.rows[0];

                const specsResult = await client.query(
                    'SELECT * FROM product_specifications WHERE product_id = $1 ORDER BY display_order',
                    [id]
                );

                product.specifications = specsResult.rows;

                await client.query('COMMIT');
                return res.json({ success: true, data: product });
            } catch (error) {
                await client.query('ROLLBACK');
                throw error;
            } finally {
                client.release();
            }
        }

        // POST create product
        if (req.method === 'POST') {
            const client = await pool.connect();
            try {
                const {
                    name_ar, name_en, slug, category_id, emoji,
                    description_ar, description_en,
                    short_description_ar, short_description_en,
                    image_url, gallery_images = [], gallery_videos = [],
                    is_featured = false, is_active = true,
                    specifications = [], benefits = [], export_info = []
                } = req.body;

                await client.query('BEGIN');

                const result = await client.query(
                    `INSERT INTO products (
                        name_ar, name_en, slug, category_id, emoji,
                        description_ar, description_en,
                        short_description_ar, short_description_en,
                        image_url, gallery_images, gallery_videos,
                        is_featured, is_active,
                        specifications, benefits, export_info
                    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) RETURNING *`,
                    [name_ar, name_en, slug, category_id, emoji, description_ar, description_en,
                        short_description_ar, short_description_en, image_url,
                        gallery_images, gallery_videos,
                        is_featured, is_active,
                        JSON.stringify(specifications), JSON.stringify(benefits), JSON.stringify(export_info)]
                );

                await client.query('COMMIT');
                return res.status(201).json({ success: true, data: result.rows[0] });
            } catch (error) {
                await client.query('ROLLBACK');
                throw error;
            } finally {
                client.release();
            }
        }

        // PUT update product
        if (req.method === 'PUT' && id) {
            const client = await pool.connect();
            try {
                const {
                    name_ar, name_en, category_id, emoji,
                    description_ar, description_en,
                    short_description_ar, short_description_en,
                    image_url, gallery_images, gallery_videos,
                    is_featured, is_active,
                    specifications, benefits, export_info
                } = req.body;

                await client.query('BEGIN');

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
                    [name_ar, name_en, category_id, emoji, description_ar, description_en,
                        short_description_ar, short_description_en, image_url,
                        gallery_images || [], gallery_videos || [],
                        is_featured, is_active,
                        JSON.stringify(specifications || []),
                        JSON.stringify(benefits || []),
                        JSON.stringify(export_info || []),
                        id]
                );

                if (result.rows.length === 0) {
                    await client.query('ROLLBACK');
                    return res.status(404).json({ success: false, error: 'Product not found' });
                }

                await client.query('COMMIT');
                return res.json({ success: true, data: result.rows[0] });
            } catch (error) {
                await client.query('ROLLBACK');
                throw error;
            } finally {
                client.release();
            }
        }

        // DELETE product
        if (req.method === 'DELETE' && id) {
            const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Product not found' });
            }

            return res.json({ success: true, data: result.rows[0] });
        }

        return res.status(405).json({ success: false, error: 'Method not allowed' });

    } catch (error) {
        console.error('Error in products API:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
