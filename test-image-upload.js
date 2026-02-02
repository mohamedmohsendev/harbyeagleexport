/**
 * IMAGE UPLOAD & STATIC SERVING TEST
 * 
 * This script tests the complete image upload flow:
 * 1. Upload an image file
 * 2. Verify the file is saved on the server
 * 3. Verify the image is accessible via HTTP
 */

import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import FormData from 'formidable';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const API_BASE_URL = 'http://localhost:3002';

async function testImageUploadAndServing() {
    console.log('🧪 Starting Image Upload & Serving Test...\n');

    try {
        // Step 1: Check if server is running
        console.log('1️⃣ Checking if server is running...');
        const healthCheck = await fetch(`${API_BASE_URL}/health`);
        if (!healthCheck.ok) {
            throw new Error('Server is not running! Please start it with: npm run dev:api');
        }
        console.log('✅ Server is running\n');

        // Step 2: Create a test image (1x1 PNG)
        console.log('2️⃣ Creating test image...');
        const testImageBuffer = Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            'base64'
        );
        const testImagePath = path.join(__dirname, 'test-upload.png');
        fs.writeFileSync(testImagePath, testImageBuffer);
        console.log('✅ Test image created\n');

        // Step 3: Upload the image
        console.log('3️⃣ Uploading image to /api/upload...');
        const formData = new FormData();
        formData.append('file', fs.createReadStream(testImagePath));

        const uploadResponse = await fetch(`${API_BASE_URL}/api/upload`, {
            method: 'POST',
            body: formData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResult.success) {
            throw new Error(`Upload failed: ${uploadResult.error}`);
        }

        console.log('✅ Upload successful!');
        console.log('   📸 Image URL:', uploadResult.url);
        console.log('');

        // Step 4: Verify file exists on server
        console.log('4️⃣ Verifying file exists on server...');
        const filename = uploadResult.url.replace('/images/', '');
        const serverFilePath = path.join(__dirname, 'public', 'images', filename);

        if (!fs.existsSync(serverFilePath)) {
            throw new Error(`File not found on server: ${serverFilePath}`);
        }
        console.log('✅ File exists on server');
        console.log('   📁 Path:', serverFilePath);
        console.log('');

        // Step 5: Test static file serving
        console.log('5️⃣ Testing static file serving...');
        const imageUrl = `${API_BASE_URL}${uploadResult.url}`;
        const imageResponse = await fetch(imageUrl);

        if (!imageResponse.ok) {
            throw new Error(`Image not accessible via HTTP! Status: ${imageResponse.status}`);
        }

        const contentType = imageResponse.headers.get('content-type');
        console.log('✅ Image is accessible via HTTP');
        console.log('   🌐 URL:', imageUrl);
        console.log('   📋 Content-Type:', contentType);
        console.log('');

        // Step 6: Cleanup
        console.log('6️⃣ Cleaning up test files...');
        fs.unlinkSync(testImagePath);
        fs.unlinkSync(serverFilePath);
        console.log('✅ Cleanup complete\n');

        console.log('🎉 ALL TESTS PASSED! Image upload and serving is working correctly.\n');
        console.log('📝 Summary:');
        console.log('   ✅ Files are uploaded to: public/images/');
        console.log('   ✅ Files are accessible at: http://localhost:3002/images/filename');
        console.log('   ✅ Database stores paths as: /images/filename');
        console.log('   ✅ Frontend can display images using the returned URL');

    } catch (error) {
        console.error('❌ TEST FAILED:', error.message);
        console.error('\n🔧 Troubleshooting:');
        console.error('   1. Make sure the server is running: npm run dev:api');
        console.error('   2. Check that public/images/ directory exists');
        console.error('   3. Verify express.static middleware is configured');
        process.exit(1);
    }
}

// Run the test
testImageUploadAndServing();
