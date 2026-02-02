# 🛡️ BEST PRACTICES - Preventing Image Upload Issues

## 📋 Checklist for File Upload Implementation

Use this checklist whenever implementing file uploads to avoid common pitfalls.

---

## ✅ Backend Setup

### 1. Upload Middleware Configuration

```javascript
// ✅ GOOD: Clear upload directory configuration
import formidable from 'formidable';
import path from 'path';

const uploadDir = path.join(process.cwd(), 'public', 'images');

// Ensure directory exists
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const form = formidable({
    uploadDir,
    keepExtensions: true,
    maxFileSize: 10 * 1024 * 1024, // 10MB (adjust as needed)
    filename: (name, ext, part) => {
        // Unique, safe filenames
        const timestamp = Date.now();
        const safeName = part.originalFilename.replace(/[^a-zA-Z0-9.-]/g, '_');
        return `uploaded_${timestamp}_${safeName}`;
    }
});
```

### 2. Static File Serving (THE CRITICAL PART!)

```javascript
// ✅ GOOD: Always configure static serving
import express from 'express';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// CRITICAL: Serve static files BEFORE API routes
app.use(express.static(join(__dirname, 'public')));

// Then API routes
app.post('/api/upload', uploadHandler);
```

```javascript
// ❌ BAD: Forgetting static serving
const app = express();
app.post('/api/upload', uploadHandler);
// Files uploaded but not accessible!
```

### 3. Consistent Path Format

```javascript
// ✅ GOOD: Consistent path format
const filename = path.basename(uploadedFile.filepath);
const url = `/images/${filename}`; // Always starts with /

// Store in database
await db.query('UPDATE products SET image_url = $1', [url]);

// Frontend can use directly
<img src={`${API_URL}${product.image_url}`} />
```

```javascript
// ❌ BAD: Inconsistent paths
const url = 'images/file.jpg';  // Missing leading slash
const url = './images/file.jpg'; // Relative path
const url = 'C:\\uploads\\file.jpg'; // Absolute filesystem path
```

### 4. Error Handling

```javascript
// ✅ GOOD: Comprehensive error handling
export default async (req, res) => {
    try {
        form.parse(req, async (err, fields, files) => {
            if (err) {
                console.error('Upload error:', err);
                return res.status(500).json({ 
                    success: false, 
                    error: 'Upload failed',
                    details: err.message 
                });
            }

            if (!files.file) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'No file provided' 
                });
            }

            // Validate file type
            const file = Array.isArray(files.file) ? files.file[0] : files.file;
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
            
            if (!allowedTypes.includes(file.mimetype)) {
                fs.unlinkSync(file.filepath); // Clean up
                return res.status(400).json({ 
                    success: false, 
                    error: 'Invalid file type' 
                });
            }

            // Success
            const url = `/images/${path.basename(file.filepath)}`;
            return res.json({ success: true, url });
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return res.status(500).json({ 
            success: false, 
            error: 'Server error' 
        });
    }
};
```

### 5. Security Measures

```javascript
// ✅ GOOD: Security best practices
const form = formidable({
    uploadDir,
    keepExtensions: true,
    
    // File size limits
    maxFileSize: 10 * 1024 * 1024, // 10MB
    maxFiles: 5, // Limit number of files
    
    // Safe filename generation
    filename: (name, ext, part) => {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(7);
        const safeName = part.originalFilename
            .replace(/[^a-zA-Z0-9.-]/g, '_')
            .substring(0, 100); // Limit length
        return `${timestamp}_${random}_${safeName}`;
    },
    
    // File type validation
    filter: (part) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
        return allowedTypes.includes(part.mimetype);
    }
});
```

---

## ✅ Frontend Setup

### 1. Proper FormData Usage

```javascript
// ✅ GOOD: Correct FormData setup
const handleUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('http://localhost:3002/api/upload', {
            method: 'POST',
            body: formData
            // Don't set Content-Type header - browser sets it automatically
        });

        const result = await response.json();
        
        if (result.success) {
            console.log('Uploaded:', result.url);
            return result.url;
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error('Upload failed:', error);
        throw error;
    }
};
```

```javascript
// ❌ BAD: Setting Content-Type manually
const response = await fetch('/api/upload', {
    method: 'POST',
    headers: {
        'Content-Type': 'multipart/form-data' // ❌ Don't do this!
    },
    body: formData
});
```

### 2. Image Display

```javascript
// ✅ GOOD: Proper image URL construction
const ImageComponent = ({ product }) => {
    const imageUrl = product.image_url.startsWith('http')
        ? product.image_url // External URL
        : `${import.meta.env.VITE_API_URL}${product.image_url}`; // Local upload

    return (
        <img 
            src={imageUrl} 
            alt={product.name}
            onError={(e) => {
                console.error('Image failed to load:', imageUrl);
                e.target.src = '/placeholder.jpg'; // Fallback
            }}
        />
    );
};
```

---

## ✅ Testing Checklist

### Manual Testing

- [ ] Upload a small image (< 1MB)
- [ ] Upload a large image (near size limit)
- [ ] Upload an invalid file type (should fail gracefully)
- [ ] Upload multiple files at once
- [ ] Check file appears in `public/images/`
- [ ] Access image directly via URL in browser
- [ ] Verify image displays on frontend
- [ ] Test with different image formats (JPG, PNG, WebP)
- [ ] Test with video files if supported
- [ ] Clear browser cache and test again

### Automated Testing

```javascript
// test-upload.js
import fetch from 'node-fetch';
import fs from 'fs';
import FormData from 'form-data';

async function testUpload() {
    // Create test image
    const testImage = Buffer.from('...base64...');
    
    // Upload
    const formData = new FormData();
    formData.append('file', testImage, 'test.jpg');
    
    const response = await fetch('http://localhost:3002/api/upload', {
        method: 'POST',
        body: formData
    });
    
    const result = await response.json();
    
    // Verify upload
    console.assert(result.success === true, 'Upload should succeed');
    console.assert(result.url.startsWith('/images/'), 'URL should start with /images/');
    
    // Verify file exists
    const filename = result.url.replace('/images/', '');
    const filePath = `public/images/${filename}`;
    console.assert(fs.existsSync(filePath), 'File should exist on server');
    
    // Verify HTTP access
    const imageResponse = await fetch(`http://localhost:3002${result.url}`);
    console.assert(imageResponse.ok, 'Image should be accessible via HTTP');
    
    console.log('✅ All tests passed!');
}

testUpload();
```

---

## ✅ Production Deployment

### For Serverless (Vercel, Netlify, AWS Lambda)

```javascript
// ❌ DON'T: Use local filesystem
const uploadDir = path.join(process.cwd(), 'public', 'images');

// ✅ DO: Use cloud storage
import { v2 as cloudinary } from 'cloudinary';

const result = await cloudinary.uploader.upload(file.filepath, {
    folder: 'app/uploads'
});

return res.json({ 
    success: true, 
    url: result.secure_url // Full URL from cloud
});
```

### For VPS/Dedicated Server

```javascript
// ✅ DO: Use local filesystem with proper permissions
const uploadDir = path.join(process.cwd(), 'public', 'images');

// Ensure directory exists with correct permissions
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true, mode: 0o755 });
}

// Set file permissions after upload
fs.chmodSync(uploadedFile.filepath, 0o644);
```

### Nginx Configuration (Optional, for performance)

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Serve static files directly (bypass Node.js)
    location /images/ {
        alias /var/www/app/public/images/;
        expires 30d;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    # Proxy API requests to Node.js
    location /api/ {
        proxy_pass http://localhost:3002;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## ✅ Monitoring & Debugging

### Logging

```javascript
// ✅ GOOD: Comprehensive logging
console.log('📁 Upload directory:', uploadDir);
console.log('📁 Static files served from:', join(__dirname, 'public'));

form.parse(req, (err, fields, files) => {
    const file = Array.isArray(files.file) ? files.file[0] : files.file;
    
    console.log('📤 Upload received:', {
        filename: file.originalFilename,
        size: file.size,
        type: file.mimetype,
        savedTo: file.filepath
    });
    
    const url = `/images/${path.basename(file.filepath)}`;
    console.log('✅ Upload successful:', url);
});
```

### Health Check Endpoint

```javascript
// ✅ GOOD: Add health check for uploads
app.get('/api/upload/health', (req, res) => {
    const uploadDir = path.join(process.cwd(), 'public', 'images');
    
    const health = {
        status: 'ok',
        uploadDir: uploadDir,
        uploadDirExists: fs.existsSync(uploadDir),
        uploadDirWritable: true,
        staticServingEnabled: true
    };
    
    try {
        // Test write permissions
        const testFile = path.join(uploadDir, '.write-test');
        fs.writeFileSync(testFile, 'test');
        fs.unlinkSync(testFile);
    } catch (error) {
        health.uploadDirWritable = false;
        health.error = error.message;
    }
    
    res.json(health);
});
```

---

## 🚨 Common Mistakes to Avoid

### 1. ❌ Forgetting Static Serving
```javascript
// This is the #1 cause of "images not showing"
app.use(express.json());
// Missing: app.use(express.static(...))
app.post('/api/upload', uploadHandler);
```

### 2. ❌ Wrong Middleware Order
```javascript
// Static serving AFTER API routes
app.post('/api/upload', uploadHandler);
app.use(express.static('public')); // Too late!
```

### 3. ❌ Inconsistent Paths
```javascript
// Upload saves to: public/images/file.jpg
// But returns: /uploads/file.jpg
// Frontend gets 404!
```

### 4. ❌ Not Handling External URLs
```javascript
// Breaks when image_url is an external URL
<img src={`${API_URL}${product.image_url}`} />
// Results in: http://localhost:3002/https://example.com/image.jpg
```

### 5. ❌ No Error Handling
```javascript
// Upload fails silently
form.parse(req, (err, fields, files) => {
    const url = `/images/${files.file.filepath}`;
    res.json({ url }); // What if err or files.file is undefined?
});
```

---

## 📚 Resources

### Documentation
- [Express.js Static Files](https://expressjs.com/en/starter/static-files.html)
- [Formidable Documentation](https://github.com/node-formidable/formidable)
- [Cloudinary Node.js SDK](https://cloudinary.com/documentation/node_integration)

### Tools
- [Postman](https://www.postman.com/) - Test file uploads
- [cURL](https://curl.se/) - Command-line testing
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/) - Network tab for debugging

---

## 🎓 Summary

### The Golden Rules:

1. **Always configure `express.static()`** for local uploads
2. **Use cloud storage** for serverless deployments
3. **Test the complete flow** from upload to display
4. **Handle errors gracefully** with proper logging
5. **Validate file types and sizes** for security
6. **Use consistent path formats** throughout the app
7. **Monitor and log** upload operations

### Quick Verification:

```bash
# 1. Check static serving is configured
grep -n "express.static" server.dev.js

# 2. Upload a file
curl -X POST -F "file=@test.jpg" http://localhost:3002/api/upload

# 3. Access the file
curl -I http://localhost:3002/images/uploaded_123_test.jpg

# Should return: HTTP/1.1 200 OK
```

---

**Remember:** If images aren't showing, 99% of the time it's missing static file serving!

**Last Updated:** 2026-02-02
