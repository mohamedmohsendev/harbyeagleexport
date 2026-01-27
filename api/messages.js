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
    const { id, action } = req.query;

    try {
        // GET unread messages count (special endpoint)
        if (req.method === 'GET' && action === 'unread-count') {
            const result = await pool.query(
                'SELECT COUNT(*) as count FROM contact_messages WHERE is_read = false'
            );
            return res.json({ success: true, count: parseInt(result.rows[0].count) });
        }

        // GET all messages
        if (req.method === 'GET' && !id) {
            const result = await pool.query(
                'SELECT * FROM contact_messages ORDER BY created_at DESC'
            );
            return res.json({ success: true, data: result.rows });
        }

        // GET message by ID
        if (req.method === 'GET' && id) {
            const result = await pool.query('SELECT * FROM contact_messages WHERE id = $1', [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Message not found' });
            }

            return res.json({ success: true, data: result.rows[0] });
        }

        // POST create message
        if (req.method === 'POST') {
            const { name, email, phone, message } = req.body;

            const result = await pool.query(
                `INSERT INTO contact_messages (name, email, phone, message) 
                 VALUES ($1, $2, $3, $4) RETURNING *`,
                [name, email, phone, message]
            );

            return res.status(201).json({ success: true, data: result.rows[0] });
        }

        // PUT mark message as read
        if (req.method === 'PUT' && id && action === 'read') {
            console.log('📝 Marking message as read:', id);
            const result = await pool.query(
                'UPDATE contact_messages SET is_read = true WHERE id = $1 RETURNING *',
                [id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Message not found' });
            }

            console.log('✅ Message marked as read:', result.rows[0]);
            return res.json({ success: true, data: result.rows[0] });
        }

        // PUT update message (general)
        if (req.method === 'PUT' && id) {
            console.log('📝 Updating message:', id, 'Body:', req.body);
            const { is_read } = req.body;
            
            if (is_read !== undefined) {
                const result = await pool.query(
                    'UPDATE contact_messages SET is_read = $1 WHERE id = $2 RETURNING *',
                    [is_read, id]
                );

                if (result.rows.length === 0) {
                    return res.status(404).json({ success: false, error: 'Message not found' });
                }

                console.log('✅ Message updated:', result.rows[0]);
                return res.json({ success: true, data: result.rows[0] });
            }
        }

        // DELETE message
        if (req.method === 'DELETE' && id) {
            const result = await pool.query('DELETE FROM contact_messages WHERE id = $1 RETURNING *', [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ success: false, error: 'Message not found' });
            }

            return res.json({ success: true, data: result.rows[0] });
        }

        return res.status(405).json({ success: false, error: 'Method not allowed' });

    } catch (error) {
        console.error('Error in messages API:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
