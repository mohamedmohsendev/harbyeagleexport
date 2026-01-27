import fetch from 'node-fetch';

async function testProductsAPI() {
    const API_BASE = 'http://localhost:3002/api';
    
    console.log('🧪 Testing Products API...\n');
    
    try {
        // Test 1: Get all products
        console.log('📋 Test 1: GET /api/products');
        console.log('─'.repeat(80));
        const response1 = await fetch(`${API_BASE}/products`);
        const data1 = await response1.json();
        
        if (data1.success) {
            console.log(`✅ Success: Retrieved ${data1.data.length} products`);
            if (data1.data.length > 0) {
                const product = data1.data[0];
                console.log(`\n📦 Sample Product:`);
                console.log(`   ID: ${product.id}`);
                console.log(`   Name (AR): ${product.name_ar}`);
                console.log(`   Name (EN): ${product.name_en}`);
                console.log(`   Category ID: ${product.category_id}`);
                console.log(`   Category Name (AR): ${product.category_name_ar}`);
                console.log(`   Category Name (EN): ${product.category_name_en}`);
                console.log(`   Image URL: ${product.image_url}`);
                console.log(`   Emoji: ${product.emoji}`);
                console.log(`   Specifications: ${Array.isArray(product.specifications) ? product.specifications.length : 'N/A'} items`);
                console.log(`   Benefits: ${Array.isArray(product.benefits) ? product.benefits.length : 'N/A'} items`);
                console.log(`   Export Info: ${Array.isArray(product.export_info) ? product.export_info.length : 'N/A'} items`);
                console.log(`   Gallery Images: ${Array.isArray(product.gallery_images) ? product.gallery_images.length : 'N/A'} items`);
                console.log(`   Gallery Videos: ${Array.isArray(product.gallery_videos) ? product.gallery_videos.length : 'N/A'} items`);
            }
        } else {
            console.log(`❌ Failed: ${data1.error}`);
        }
        
        // Test 2: Get product by ID
        if (data1.success && data1.data.length > 0) {
            const productId = data1.data[0].id;
            console.log(`\n\n📋 Test 2: GET /api/products/${productId}`);
            console.log('─'.repeat(80));
            
            const response2 = await fetch(`${API_BASE}/products/${productId}`);
            const data2 = await response2.json();
            
            if (data2.success) {
                console.log(`✅ Success: Retrieved product ${productId}`);
                console.log('\n📦 Full Response:');
                console.log(JSON.stringify(data2, null, 2));
                
                const product = data2.data;
                console.log(`\n📦 Product Details:`);
                console.log(`   ID: ${product?.id}`);
                console.log(`   Name (AR): ${product?.name_ar}`);
                console.log(`   Name (EN): ${product?.name_en}`);
                console.log(`   Description (AR): ${product?.description_ar ? product.description_ar.substring(0, 100) + '...' : 'N/A'}`);
                console.log(`   Description (EN): ${product?.description_en ? product.description_en.substring(0, 100) + '...' : 'N/A'}`);
                
                if (Array.isArray(product?.specifications) && product.specifications.length > 0) {
                    console.log(`\n   📋 Specifications (${product.specifications.length}):`);
                    product.specifications.slice(0, 2).forEach(spec => {
                        console.log(`      - ${spec.key_ar || spec.key_en}: ${spec.value_ar || spec.value_en}`);
                    });
                }
                
                if (Array.isArray(product?.benefits) && product.benefits.length > 0) {
                    console.log(`\n   ✨ Benefits (${product.benefits.length}):`);
                    product.benefits.slice(0, 2).forEach(benefit => {
                        console.log(`      - ${benefit.title_ar || benefit.title_en}`);
                    });
                }
            } else {
                console.log(`❌ Failed: ${data2.error}`);
            }
        }
        
        console.log('\n\n✅ API testing completed!');
        
    } catch (error) {
        console.error('❌ Error testing API:', error.message);
        console.log('\n⚠️  Make sure the API server is running on http://localhost:3002');
    }
}

testProductsAPI();
