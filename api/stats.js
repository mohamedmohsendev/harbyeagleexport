import { getPool } from './_lib/db.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'GET') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    const pool = getPool();

    try {
        const categoriesCount = await pool.query('SELECT COUNT(*) as count FROM categories WHERE is_active = true');
        const productsCount = await pool.query('SELECT COUNT(*) as count FROM products WHERE is_active = true');

        return res.json({
            success: true,
            data: {
                categories: parseInt(categoriesCount.rows[0].count),
                products: parseInt(productsCount.rows[0].count)
            }
        });

    } catch (error) {
        console.error('Error fetching stats:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
