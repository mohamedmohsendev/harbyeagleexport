import fetch from 'node-fetch';

async function testSingleProductAPI() {
    const API_BASE = 'http://localhost:3002/api';
    const productId = 23;
    
    console.log(`🧪 Testing GET /api/products/${productId}...\n`);
    
    try {
        const url = `${API_BASE}/products/${productId}`;
        console.log(`📡 Request URL: ${url}\n`);
        
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('📥 Response Status:', response.status);
        console.log('📦 Response Data Structure:');
        console.log('   success:', data.success);
        console.log('   data type:', Array.isArray(data.data) ? 'ARRAY' : 'OBJECT');
        
        if (Array.isArray(data.data)) {
            console.log(`   ❌ ERROR: Received array with ${data.data.length} items instead of single object!`);
            console.log('\n🔍 First item in array:');
            const first = data.data[0];
            console.log(`   ID: ${first.id}`);
            console.log(`   Name AR: ${first.name_ar}`);
            console.log(`   Name EN: ${first.name_en}`);
        } else {
            console.log(`   ✅ SUCCESS: Received single product object`);
            console.log('\n📦 Product:');
            console.log(`   ID: ${data.data.id}`);
            console.log(`   Name AR: ${data.data.name_ar}`);
            console.log(`   Name EN: ${data.data.name_en}`);
            console.log(`   Category ID: ${data.data.category_id}`);
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testSingleProductAPI();
