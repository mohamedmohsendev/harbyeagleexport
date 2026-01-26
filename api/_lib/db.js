import pkg from 'pg';
const { Pool } = pkg;

// Create a singleton pool instance
let pool = null;

export function getPool() {
    if (!pool) {
        pool = new Pool({
            connectionString: process.env.DATABASE_URL || process.env.VITE_DATABASE_URL,
            ssl: {
                rejectUnauthorized: false
            },
            // Optimize for serverless
            max: 1, // Limit connections in serverless environment
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 10000,
        });

        pool.on('error', (err) => {
            console.error('Unexpected error on idle client', err);
        });
    }

    return pool;
}

export async function query(text, params) {
    const pool = getPool();
    return pool.query(text, params);
}
