import { getPool } from './_lib/db.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const pool = getPool();
    const { action } = req.query;

    try {
        // POST track visit
        if (req.method === 'POST' && action === 'track') {
            const { sessionId, pageUrl, referrer } = req.body;
            const ipAddress = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || req.connection?.remoteAddress;
            const userAgent = req.headers['user-agent'];

            // Check if session already exists
            const existingVisit = await pool.query(
                'SELECT id FROM site_visits WHERE session_id = $1',
                [sessionId]
            );

            if (existingVisit.rows.length > 0) {
                return res.json({ success: true, message: 'Session already tracked' });
            }

            // Insert new visit
            await pool.query(
                `INSERT INTO site_visits (ip_address, user_agent, page_url, referrer, session_id)
                 VALUES ($1, $2, $3, $4, $5)`,
                [ipAddress, userAgent, pageUrl, referrer, sessionId]
            );

            return res.json({ success: true, message: 'Visit tracked successfully' });
        }

        // GET visitor statistics
        if (req.method === 'GET' && action === 'stats') {
            // Total unique visitors (by session)
            const totalResult = await pool.query(
                'SELECT COUNT(DISTINCT session_id) as total FROM site_visits'
            );

            return res.json({
                success: true,
                data: {
                    total: parseInt(totalResult.rows[0]?.total || 0)
                }
            });
        }

        return res.status(405).json({ success: false, error: 'Method not allowed' });

    } catch (error) {
        console.error('Error in visits API:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
