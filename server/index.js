import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pkg from 'pg';
const { Pool } = pkg;

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection pool
const pool = new Pool({
    connectionString: process.env.VITE_DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Test database connection
pool.on('connect', () => {
    console.log('✅ Connected to NeonDB');
});

pool.on('error', (err) => {
    console.error('❌ Unexpected error on idle client', err);
});

// ============================================
// CATEGORIES ROUTES
// ============================================

// GET all categories
app.get('/api/categories', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM categories WHERE is_active = true ORDER BY created_at DESC'
        );
        res.json({ success: true, data: result.rows });
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET category by ID
app.get('/api/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Category not found' });
        }

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error fetching category:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST create category
app.post('/api/categories', async (req, res) => {
    try {
        const { name_ar, name_en, slug, description_ar, description_en, image_url, is_active = true } = req.body;

        const result = await pool.query(
            `INSERT INTO categories (name_ar, name_en, slug, description_ar, description_en, image_url, is_active) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [name_ar, name_en, slug, description_ar, description_en, image_url, is_active]
        );

        res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT update category
app.put('/api/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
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

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error updating category:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// DELETE category
app.delete('/api/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Category not found' });
        }

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error deleting category:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// ============================================
// PRODUCTS ROUTES
// ============================================

// GET all products
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT p.*, c.name_ar as category_name_ar, c.name_en as category_name_en
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE p.is_active = true
            ORDER BY p.created_at DESC
        `);
        res.json({ success: true, data: result.rows });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET product by ID with specifications
app.get('/api/products/:id', async (req, res) => {
    const client = await pool.connect();
    try {
        const { id } = req.params;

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
        res.json({ success: true, data: product });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error fetching product:', error);
        res.status(500).json({ success: false, error: error.message });
    } finally {
        client.release();
    }
});

// POST create product
app.post('/api/products', async (req, res) => {
    const client = await pool.connect();
    try {
        const {
            name_ar, name_en, slug, category_id, emoji,
            description_ar, description_en,
            short_description_ar, short_description_en,
            image_url, is_featured = false, is_active = true,
            specifications = [], benefits = [], export_info = []
        } = req.body;

        await client.query('BEGIN');

        const result = await client.query(
            `INSERT INTO products (
                name_ar, name_en, slug, category_id, emoji,
                description_ar, description_en,
                short_description_ar, short_description_en,
                image_url, is_featured, is_active,
                specifications, benefits, export_info
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) RETURNING *`,
            [name_ar, name_en, slug, category_id, emoji, description_ar, description_en,
                short_description_ar, short_description_en, image_url, is_featured, is_active,
                JSON.stringify(specifications), JSON.stringify(benefits), JSON.stringify(export_info)]
        );

        await client.query('COMMIT');
        res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error creating product:', error);
        res.status(500).json({ success: false, error: error.message });
    } finally {
        client.release();
    }
});

// PUT update product
app.put('/api/products/:id', async (req, res) => {
    const client = await pool.connect();
    try {
        const { id } = req.params;
        const {
            name_ar, name_en, category_id, emoji,
            description_ar, description_en,
            short_description_ar, short_description_en,
            image_url, is_featured, is_active,
            specifications, benefits, export_info
        } = req.body;

        await client.query('BEGIN');

        const result = await client.query(
            `UPDATE products SET
                name_ar = $1, name_en = $2, category_id = $3, emoji = $4,
                description_ar = $5, description_en = $6,
                short_description_ar = $7, short_description_en = $8,
                image_url = $9, is_featured = $10, is_active = $11,
                specifications = $12, benefits = $13, export_info = $14,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $15 RETURNING *`,
            [name_ar, name_en, category_id, emoji, description_ar, description_en,
                short_description_ar, short_description_en, image_url,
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
        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error updating product:', error);
        res.status(500).json({ success: false, error: error.message });
    } finally {
        client.release();
    }
});

// DELETE product
app.delete('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// ============================================
// MESSAGES ROUTES
// ============================================

// GET all messages
app.get('/api/messages', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM contact_messages ORDER BY created_at DESC'
        );
        res.json({ success: true, data: result.rows });
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET message by ID
app.get('/api/messages/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM contact_messages WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Message not found' });
        }

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error fetching message:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST create message
app.post('/api/messages', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        const result = await pool.query(
            `INSERT INTO contact_messages (name, email, phone, message) 
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [name, email, phone, message]
        );

        res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error creating message:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT mark message as read
app.put('/api/messages/:id/read', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'UPDATE contact_messages SET is_read = true WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Message not found' });
        }

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error updating message:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// DELETE message
app.delete('/api/messages/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM contact_messages WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Message not found' });
        }

        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Error deleting message:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET unread messages count
app.get('/api/messages/unread/count', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT COUNT(*) as count FROM contact_messages WHERE is_read = false'
        );
        res.json({ success: true, count: parseInt(result.rows[0].count) });
    } catch (error) {
        console.error('Error getting unread count:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// POST login
app.post('/api/auth/login', async (req, res) => {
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
        res.json({ success: true, user });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// ============================================
// STATS ROUTES
// ============================================

app.get('/api/stats', async (req, res) => {
    try {
        const categoriesCount = await pool.query('SELECT COUNT(*) as count FROM categories WHERE is_active = true');
        const productsCount = await pool.query('SELECT COUNT(*) as count FROM products WHERE is_active = true');

        res.json({
            success: true,
            data: {
                categories: parseInt(categoriesCount.rows[0].count),
                products: parseInt(productsCount.rows[0].count)
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Start server
// ============================================
// VISITOR TRACKING ROUTES
// ============================================

console.log('🔍 Registering visitor tracking routes...');

// Track a visit
app.post('/api/visits/track', async (req, res) => {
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
app.get('/api/visits/stats', async (req, res) => {
    try {
        // Total unique visitors (by session)
        const totalResult = await pool.query(
            'SELECT COUNT(DISTINCT session_id) as total FROM site_visits'
        );

        res.json({
            success: true,
            data: {
                total: parseInt(totalResult.rows[0]?.total || 0)
            }
        });
    } catch (error) {
        console.error('Error getting visit stats:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

console.log('✅ Visits routes registered: /api/visits/track, /api/visits/stats');

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API available at http://localhost:${PORT}/api`);
});
