import pkg from 'pg';
const { Client } = pkg;
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function setupAdminUsers() {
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

        console.log('📄 Reading admin users schema...');
        const schemaPath = join(__dirname, '../database/admin_users_schema.sql');
        const schema = readFileSync(schemaPath, 'utf8');

        console.log('🚀 Executing admin users schema...');
        await client.query(schema);

        console.log('✅ Admin users table created successfully!');
        console.log('📊 Checking admin users...');

        const result = await client.query('SELECT name, email, role FROM admin_users');

        console.log(`\n👤 Admin Users (${result.rows.length}):`);
        result.rows.forEach(user => {
            console.log(`   - ${user.name} (${user.email}) - ${user.role}`);
        });

        console.log('\n🎉 Admin users setup complete!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    } finally {
        await client.end();
    }
}

setupAdminUsers();
