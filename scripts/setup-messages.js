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

async function runMessagesSchema() {
    const connectionString = process.env.VITE_DATABASE_URL;

    if (!connectionString) {
        console.error('❌ Error: VITE_DATABASE_URL not found in .env file');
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

        console.log('📄 Reading messages schema file...');
        const schemaPath = join(__dirname, '../database/messages_schema.sql');
        const schema = readFileSync(schemaPath, 'utf8');

        console.log('🚀 Executing messages schema...');
        await client.query(schema);

        console.log('✅ Messages schema executed successfully!');
        console.log('📊 Checking messages table...');

        const result = await client.query(`
            SELECT COUNT(*) as count FROM contact_messages
        `);

        console.log(`\n📧 Messages table created with ${result.rows[0].count} sample messages`);
        console.log('\n🎉 Messages system setup complete!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        if (error.message.includes('already exists')) {
            console.log('ℹ️  Table already exists, skipping creation');
        } else {
            process.exit(1);
        }
    } finally {
        await client.end();
    }
}

runMessagesSchema();
