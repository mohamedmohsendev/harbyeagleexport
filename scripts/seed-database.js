import pkg from 'pg';
const { Client } = pkg;
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function seedDatabase() {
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

        console.log('📄 Reading seed data...');
        const seedPath = join(__dirname, '../database/seed_data.sql');
        const seedSQL = readFileSync(seedPath, 'utf8');

        console.log('🌱 Seeding database...');
        await client.query(seedSQL);

        console.log('✅ Database seeded successfully!');

        // Check results
        console.log('\n📊 Checking results...');

        const categoriesResult = await client.query('SELECT COUNT(*) as count FROM categories');
        console.log(`   📁 Categories: ${categoriesResult.rows[0].count}`);

        const productsResult = await client.query('SELECT COUNT(*) as count FROM products');
        console.log(`   📦 Products: ${productsResult.rows[0].count}`);

        console.log('\n🎉 Seed complete!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    } finally {
        await client.end();
    }
}

seedDatabase();
