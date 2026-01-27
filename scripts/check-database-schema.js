import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

async function checkDatabaseSchema() {
    const client = await pool.connect();
    try {
        console.log('🔍 Checking database schema...\n');

        // Check products table columns
        const columnsQuery = `
            SELECT column_name, data_type, is_nullable
            FROM information_schema.columns
            WHERE table_name = 'products'
            ORDER BY ordinal_position;
        `;
        
        const result = await client.query(columnsQuery);
        
        console.log('📋 Products table columns:');
        console.log('─'.repeat(80));
        result.rows.forEach(col => {
            console.log(`  ${col.column_name.padEnd(30)} | ${col.data_type.padEnd(20)} | ${col.is_nullable}`);
        });
        console.log('─'.repeat(80));
        
        // Check for required columns
        const requiredColumns = ['specifications', 'benefits', 'export_info', 'gallery_images', 'gallery_videos', 'emoji'];
        const existingColumns = result.rows.map(r => r.column_name);
        
        console.log('\n✅ Required columns check:');
        requiredColumns.forEach(col => {
            const exists = existingColumns.includes(col);
            const status = exists ? '✓' : '✗';
            console.log(`  ${status} ${col}`);
        });
        
        // Count products
        const countResult = await client.query('SELECT COUNT(*) FROM products');
        console.log(`\n📊 Total products in database: ${countResult.rows[0].count}`);
        
        // Show sample product
        const sampleQuery = await client.query(`
            SELECT id, name_ar, name_en, category_id, 
                   CASE WHEN specifications IS NOT NULL THEN 'Yes' ELSE 'No' END as has_specifications,
                   CASE WHEN benefits IS NOT NULL THEN 'Yes' ELSE 'No' END as has_benefits,
                   CASE WHEN export_info IS NOT NULL THEN 'Yes' ELSE 'No' END as has_export_info,
                   CASE WHEN gallery_images IS NOT NULL THEN 'Yes' ELSE 'No' END as has_gallery_images,
                   CASE WHEN gallery_videos IS NOT NULL THEN 'Yes' ELSE 'No' END as has_gallery_videos
            FROM products 
            LIMIT 3
        `);
        
        if (sampleQuery.rows.length > 0) {
            console.log('\n📦 Sample products:');
            console.log('─'.repeat(120));
            sampleQuery.rows.forEach(product => {
                console.log(`  ID: ${product.id} | ${product.name_ar} / ${product.name_en}`);
                console.log(`    Specifications: ${product.has_specifications} | Benefits: ${product.has_benefits} | Export Info: ${product.has_export_info}`);
                console.log(`    Gallery Images: ${product.has_gallery_images} | Gallery Videos: ${product.has_gallery_videos}`);
                console.log('─'.repeat(120));
            });
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

checkDatabaseSchema();
