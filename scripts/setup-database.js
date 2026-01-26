import pkg from 'pg';
const { Client } = pkg;
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function runSchema() {
    const connectionString = process.env.VITE_DATABASE_URL;

    if (!connectionString) {
        console.error('❌ Error: VITE_DATABASE_URL not found in .env file');
        console.log('💡 Make sure you have a .env file with VITE_DATABASE_URL');
        process.exit(1);
    }

    const client = new Client({
        connectionString: connectionString,
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        console.log('🔌 Connecting to NeonDB...');
        await client.connect();
        console.log('✅ Connected successfully!');

        console.log('📄 Reading schema file...');
        const schemaPath = join(__dirname, '../database/schema.sql');
        const schema = readFileSync(schemaPath, 'utf8');

        console.log('🚀 Executing schema...');
        await client.query(schema);

        console.log('✅ Schema executed successfully!');
        console.log('📊 Checking tables...');

        const result = await client.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name;
        `);

        console.log('\n📋 Created tables:');
        result.rows.forEach(row => {
            console.log(`  ✓ ${row.table_name}`);
        });

        console.log('\n🎉 Database setup complete!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error('Full error:', error);
        process.exit(1);
    } finally {
        await client.end();
    }
}

runSchema();
