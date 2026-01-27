import productsHandler from './api/products.js';

// Mock request and response
const mockReq = {
    method: 'GET',
    query: { id: '23' }
};

const mockRes = {
    headers: {},
    statusCode: 200,
    setHeader(key, value) {
        this.headers[key] = value;
    },
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(data) {
        console.log('\n📦 Response from products handler:');
        console.log('Status:', this.statusCode);
        console.log('Success:', data.success);
        console.log('Data type:', Array.isArray(data.data) ? 'ARRAY ❌' : 'OBJECT ✅');
        if (Array.isArray(data.data)) {
            console.log('Array length:', data.data.length);
            console.log('First item ID:', data.data[0]?.id);
        } else {
            console.log('Product ID:', data.data?.id);
            console.log('Product Name:', data.data?.name_ar);
        }
        return this;
    },
    end() {
        return this;
    }
};

console.log('🧪 Testing products.js handler directly...\n');
console.log('Request method:', mockReq.method);
console.log('Request query.id:', mockReq.query.id);

await productsHandler(mockReq, mockRes);
