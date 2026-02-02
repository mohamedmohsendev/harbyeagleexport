import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public directory (for uploaded images)
app.use(express.static(join(__dirname, 'public')));
console.log('📁 Static files served from:', join(__dirname, 'public'));

// Debug middleware - log all requests
app.use((req, res, next) => {
    if (req.url.includes('/api/products')) {
        console.log('📨 INCOMING REQUEST:', req.method, req.url);
        console.log('   📍 req.originalUrl:', req.originalUrl);
        console.log('   📍 req.path:', req.path);
        console.log('   📍 req.params:', req.params);
        console.log('   📍 req.query:', req.query);
    }
    next();
});

// Import API routes
import authHandler from './api/auth.js';
import categoriesHandler from './api/categories.js';
import productsHandler from './api/products.js';
import messagesHandler from './api/messages.js';
import statsHandler from './api/stats.js';
import visitsHandler from './api/visits.js';
import uploadHandler from './api/upload.js';

console.log('📦 Products Handler loaded at:', new Date().toISOString());

// API Routes - Wrap handlers for Express compatibility
const wrapHandler = (handler) => async (req, res) => {
    try {
        await handler(req, res);
    } catch (error) {
        console.error('Handler error:', error);
        if (!res.headersSent) {
            res.status(500).json({ success: false, error: error.message });
        }
    }
};

// Auth routes
app.all('/api/auth', wrapHandler(authHandler));

// Categories routes - specific routes first
app.get('/api/categories/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    wrapHandler(categoriesHandler)(req, res);
});
app.put('/api/categories/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    wrapHandler(categoriesHandler)(req, res);
});
app.delete('/api/categories/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    wrapHandler(categoriesHandler)(req, res);
});
app.post('/api/categories', wrapHandler(categoriesHandler));
app.get('/api/categories', wrapHandler(categoriesHandler));

// Products routes - specific routes first (MUST come before general route)
app.get('/api/products/:id', (req, res) => {
    // Create a new query object with the id from params
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    console.log('🎯 SERVER.DEV.JS - GET /api/products/:id - Params ID:', req.params.id, 'Query ID:', req.query.id);
    wrapHandler(productsHandler)(req, res);
});
app.put('/api/products/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    console.log('PUT /api/products/:id - ID:', req.params.id);
    wrapHandler(productsHandler)(req, res);
});
app.delete('/api/products/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    console.log('DELETE /api/products/:id - ID:', req.params.id);
    wrapHandler(productsHandler)(req, res);
});
app.post('/api/products', wrapHandler(productsHandler));
app.get('/api/products', (req, res) => {
    console.log('🎯 SERVER.DEV.JS - GET /api/products (no ID)');
    wrapHandler(productsHandler)(req, res);
});

// Messages routes - specific routes first
app.get('/api/messages/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    wrapHandler(messagesHandler)(req, res);
});
app.put('/api/messages/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    wrapHandler(messagesHandler)(req, res);
});
app.delete('/api/messages/:id', (req, res) => {
    const originalQuery = req.query;
    Object.defineProperty(req, 'query', {
        value: { ...originalQuery, id: req.params.id },
        writable: true,
        configurable: true
    });
    wrapHandler(messagesHandler)(req, res);
});
app.post('/api/messages', wrapHandler(messagesHandler));
app.get('/api/messages', wrapHandler(messagesHandler));

// Stats routes
app.all('/api/stats', wrapHandler(statsHandler));

// Visits routes
app.all('/api/visits', wrapHandler(visitsHandler));

// Upload route
app.post('/api/upload', wrapHandler(uploadHandler));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'API server is running' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, error: 'API endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ success: false, error: err.message });
});

app.listen(PORT, () => {
    console.log(`🚀 API Server running on http://localhost:${PORT}`);
    console.log(`📡 Ready to handle API requests`);
});
