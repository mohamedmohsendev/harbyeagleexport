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
        // GET all categories
        if (req.method === 'GET' && !id) {
            const result = await pool.query(
                'SELECT * FROM categories WHERE is_active = true ORDER BY created_at DESC'
            );
            return res.json({ success: true, data: result.rows });
        }

        // GET category by ID
        if (req.method === 'GET' && id) {
            const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Category not found' });
            }

            return res.json({ success: true, data: result.rows[0] });
        }

        // POST create category
        if (req.method === 'POST') {
            const { name_ar, name_en, slug, description_ar, description_en, image_url, is_active = true } = req.body;

            const result = await pool.query(
                `INSERT INTO categories (name_ar, name_en, slug, description_ar, description_en, image_url, is_active) 
                 VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
                [name_ar, name_en, slug, description_ar, description_en, image_url, is_active]
            );

            return res.status(201).json({ success: true, data: result.rows[0] });
        }

        // PUT update category
        if (req.method === 'PUT' && id) {
            const { name_ar, name_en, slug, description_ar, description_en, image_url, is_active } = req.body;

            const result = await pool.query(
                `UPDATE categories 
                 SET name_ar = $1, name_en = $2, slug = $3, description_ar = $4, 
                     description_en = $5, image_url = $6, is_active = $7, updated_at = CURRENT_TIMESTAMP 
                 WHERE id = $8 RETURNING *`,
                [name_ar, name_en, slug, description_ar, description_en, image_url, is_active, id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Category not found' });
            }

            return res.json({ success: true, data: result.rows[0] });
        }

        // DELETE category
        if (req.method === 'DELETE' && id) {
            const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING *', [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Category not found' });
            }

            return res.json({ success: true, data: result.rows[0] });
        }

        return res.status(405).json({ success: false, error: 'Method not allowed' });

    } catch (error) {
        console.error('Error in categories API:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
