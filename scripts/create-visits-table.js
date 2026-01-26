import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const pool = new Pool({
    connectionString: process.env.VITE_DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

async function createVisitsTable() {
    try {
        console.log('Creating site_visits table...');

        await pool.query(`
            CREATE TABLE IF NOT EXISTS site_visits (
                id SERIAL PRIMARY KEY,
                ip_address VARCHAR(45),
                user_agent TEXT,
                page_url VARCHAR(500),
                referrer VARCHAR(500),
                session_id VARCHAR(100) UNIQUE,
                visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await pool.query(`
            CREATE INDEX IF NOT EXISTS idx_visited_at ON site_visits(visited_at);
        `);

        await pool.query(`
            CREATE INDEX IF NOT EXISTS idx_session_id ON site_visits(session_id);
        `);

        console.log('✅ site_visits table created successfully!');
    } catch (error) {
        console.error('❌ Error creating site_visits table:', error);
    } finally {
        await pool.end();
    }
}

createVisitsTable();
