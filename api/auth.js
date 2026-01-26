import { getPool } from './_lib/db.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    const pool = getPool();

    try {
        const { email, password } = req.body;

        const result = await pool.query(
            'SELECT id, name, email, role FROM admin_users WHERE email = $1 AND password = $2 AND is_active = true',
            [email, password]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        const user = result.rows[0];
        return res.json({ success: true, user });

    } catch (error) {
        console.error('Error during login:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
