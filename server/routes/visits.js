const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Track a visit
router.post('/track', async (req, res) => {
    try {
        const { sessionId, pageUrl, referrer } = req.body;
        const ipAddress = req.ip || req.connection.remoteAddress;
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

        res.json({ success: true, message: 'Visit tracked successfully' });
    } catch (error) {
        console.error('Error tracking visit:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get visitor statistics
router.get('/stats', async (req, res) => {
    try {
        // Total unique visitors (by session)
        const totalResult = await pool.query(
            'SELECT COUNT(DISTINCT session_id) as total FROM site_visits'
        );

        // Today's visitors
        const todayResult = await pool.query(
            `SELECT COUNT(DISTINCT session_id) as today 
             FROM site_visits 
             WHERE visited_at >= CURRENT_DATE`
        );

        // This week's visitors
        const weekResult = await pool.query(
            `SELECT COUNT(DISTINCT session_id) as week 
             FROM site_visits 
             WHERE visited_at >= CURRENT_DATE - INTERVAL '7 days'`
        );

        // This month's visitors
        const monthResult = await pool.query(
            `SELECT COUNT(DISTINCT session_id) as month 
             FROM site_visits 
             WHERE visited_at >= CURRENT_DATE - INTERVAL '30 days'`
        );

        res.json({
            success: true,
            data: {
                total: parseInt(totalResult.rows[0].total),
                today: parseInt(todayResult.rows[0].today),
                week: parseInt(weekResult.rows[0].week),
                month: parseInt(monthResult.rows[0].month)
            }
        });
    } catch (error) {
        console.error('Error getting visit stats:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
