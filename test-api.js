// test-api.js - اختبار بسيط لـ API
import fetch from 'node-fetch';

async function testAPI() {
    try {
        console.log('🧪 Testing API...\n');
        
        // Test 1: Get all products
        console.log('Test 1: GET /api/products (all)');
        const allProductsResponse = await fetch('http://localhost:3002/api/products');
        const allProducts = await allProductsResponse.json();
        console.log('✅ Success:', allProducts.success);
        console.log('📦 Total products:', allProducts.data?.length || 0);
        console.log('');
        
        // Test 2: Get single product
        console.log('Test 2: GET /api/products/23 (single)');
        const singleProductResponse = await fetch('http://localhost:3002/api/products/23');
        const singleProduct = await singleProductResponse.json();
        console.log('✅ Success:', singleProduct.success);
        console.log('📝 Is Array:', Array.isArray(singleProduct.data));
        
        if (Array.isArray(singleProduct.data)) {
            console.log('❌ ERROR: Expected single product but got array with', singleProduct.data.length, 'items');
        } else {
            console.log('✅ Correct: Got single product');
            console.log('🆔 Product ID:', singleProduct.data.id);
            console.log('📛 Product Name (AR):', singleProduct.data.name_ar);
            console.log('📛 Product Name (EN):', singleProduct.data.name_en);
            console.log('📂 Category ID:', singleProduct.data.category_id);
            console.log('🏷️ Emoji:', singleProduct.data.emoji);
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testAPI();
