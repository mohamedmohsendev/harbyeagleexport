import pkg from 'pg';
const { Client } = pkg;
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function migrateProducts() {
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

        console.log('📄 Reading migration script...');
        const migrationPath = join(__dirname, '../database/migrate_products_structure.sql');
        const migrationSQL = readFileSync(migrationPath, 'utf8');

        console.log('🔄 Running migration...');
        console.log('   ⚠️  This will delete all existing products and categories!');

        await client.query(migrationSQL);

        console.log('✅ Migration completed successfully!');

        // Check results
        console.log('\n📊 Checking results...');

        const categoriesResult = await client.query('SELECT COUNT(*) as count FROM categories');
        console.log(`   📁 Categories: ${categoriesResult.rows[0].count}`);

        const productsResult = await client.query('SELECT COUNT(*) as count FROM products');
        console.log(`   📦 Products: ${productsResult.rows[0].count}`);

        // Show sample product with new structure
        const sampleProduct = await client.query('SELECT name_en, emoji, specifications, benefits, export_info FROM products LIMIT 1');
        if (sampleProduct.rows.length > 0) {
            console.log('\n📋 Sample Product Structure:');
            console.log(`   Name: ${sampleProduct.rows[0].name_en} ${sampleProduct.rows[0].emoji}`);
            console.log(`   Specifications: ${sampleProduct.rows[0].specifications.length} items`);
            console.log(`   Benefits: ${sampleProduct.rows[0].benefits.length} items`);
            console.log(`   Export Info: ${sampleProduct.rows[0].export_info.length} items`);
        }

        console.log('\n🎉 Products system restructured successfully!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    } finally {
        await client.end();
    }
}

migrateProducts();
