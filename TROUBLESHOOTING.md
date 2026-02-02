# 🔧 TROUBLESHOOTING GUIDE - Image Upload Issues

## 🚨 Quick Diagnostics

If images are not showing, work through this checklist in order:

---

## ✅ Step 1: Verify Server is Running

```bash
# Check if server is running
curl http://localhost:3002/health

# Expected response:
# {"status":"ok","message":"API server is running"}
```

**If server is not running:**
```bash
npm run dev:api
```

---

## ✅ Step 2: Check Static File Serving

```bash
# Search for express.static in server.dev.js
grep -n "express.static" server.dev.js

# Expected output:
# 21:app.use(express.static(join(__dirname, 'public')));
```

**If NOT found:**
```javascript
// Add this to server.dev.js after line 18:
app.use(express.static(join(__dirname, 'public')));
console.log('📁 Static files served from:', join(__dirname, 'public'));
```

---

## ✅ Step 3: Test Upload Functionality

```bash
# Create a test image
echo "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==" | base64 -d > test.png

# Upload it
curl -X POST -F "file=@test.png" http://localhost:3002/api/upload

# Expected response:
# {"success":true,"url":"/images/uploaded_1234567890_test.png"}
```

**If upload fails:**
- Check `api/upload.js` exists
- Verify `public/images/` directory exists
- Check file permissions

---

## ✅ Step 4: Verify File Was Saved

```bash
# List uploaded files
ls -la public/images/

# You should see files like:
# uploaded_1769537435770_download__1_.jpg
# uploaded_1769537435778_download.jpg
```

**If directory doesn't exist:**
```bash
mkdir -p public/images
chmod 755 public/images
```

**If files are not being saved:**
- Check disk space: `df -h`
- Check permissions: `ls -ld public/images`
- Check server logs for errors

---

## ✅ Step 5: Test Static File Access

```bash
# Pick a file from public/images/
# Example: uploaded_1769537435770_download__1_.jpg

# Test HTTP access
curl -I http://localhost:3002/images/uploaded_1769537435770_download__1_.jpg

# Expected response:
# HTTP/1.1 200 OK
# Content-Type: image/jpeg
```

**If you get 404:**
- ❌ Static file serving is NOT configured
- ✅ Add `express.static()` to `server.dev.js`

**If you get 403:**
- ❌ File permissions issue
- ✅ Run: `chmod 644 public/images/*`

---

## ✅ Step 6: Check Frontend Configuration

### Verify API URL

```javascript
// Check your frontend config
console.log('API URL:', import.meta.env.VITE_API_URL);

// Should be: http://localhost:3002
```

### Check Image URL Construction

```javascript
// In your React component
const ImageComponent = ({ product }) => {
    console.log('Image URL:', product.image_url);
    
    // For local uploads: /images/uploaded_123.jpg
    // For external URLs: https://example.com/image.jpg
    
    const fullUrl = product.image_url.startsWith('http')
        ? product.image_url
        : `${import.meta.env.VITE_API_URL}${product.image_url}`;
    
    console.log('Full URL:', fullUrl);
    
    return <img src={fullUrl} alt={product.name} />;
};
```

---

## ✅ Step 7: Browser Developer Tools

### Open Chrome DevTools (F12)

1. **Network Tab:**
   - Filter by "Img"
   - Look for failed requests (red)
   - Click on failed request
   - Check "Status Code" (should be 200, not 404)

2. **Console Tab:**
   - Look for errors
   - Common errors:
     - `Failed to load resource: 404` → Static serving not configured
     - `CORS error` → CORS not configured properly
     - `Mixed content` → HTTP image on HTTPS page

3. **Application Tab:**
   - Clear cache: Right-click refresh icon → "Empty Cache and Hard Reload"

---

## 🔍 Common Issues & Solutions

### Issue 1: 404 Not Found

**Symptom:** Images return 404 error

**Diagnosis:**
```bash
curl -I http://localhost:3002/images/test.jpg
# HTTP/1.1 404 Not Found
```

**Solution:**
```javascript
// Add to server.dev.js (line 20)
app.use(express.static(join(__dirname, 'public')));
```

**Verify:**
```bash
grep "express.static" server.dev.js
# Should show the line above
```

---

### Issue 2: CORS Error

**Symptom:** Browser console shows CORS error

**Diagnosis:**
```
Access to image at 'http://localhost:3002/images/test.jpg' from origin 
'http://localhost:5173' has been blocked by CORS policy
```

**Solution:**
```javascript
// In server.dev.js, ensure CORS is configured
app.use(cors({
    origin: '*', // Or specify: 'http://localhost:5173'
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
```

---

### Issue 3: Upload Succeeds but File Not Found

**Symptom:** Upload returns success, but file doesn't exist

**Diagnosis:**
```bash
# Upload returns:
# {"success":true,"url":"/images/test.jpg"}

# But file doesn't exist:
ls public/images/test.jpg
# No such file or directory
```

**Solution:**
Check `api/upload.js` - ensure `uploadDir` is correct:
```javascript
const uploadDir = path.join(process.cwd(), 'public', 'images');
console.log('Upload directory:', uploadDir);
```

---

### Issue 4: File Exists but Not Accessible

**Symptom:** File exists on server but returns 404

**Diagnosis:**
```bash
# File exists
ls public/images/test.jpg
# -rw-r--r-- 1 user user 12345 Jan 1 12:00 test.jpg

# But HTTP returns 404
curl -I http://localhost:3002/images/test.jpg
# HTTP/1.1 404 Not Found
```

**Solution:**
Static file serving is not configured. Add to `server.dev.js`:
```javascript
app.use(express.static(join(__dirname, 'public')));
```

---

### Issue 5: Wrong Path in Database

**Symptom:** Database has incorrect image path

**Diagnosis:**
```sql
SELECT image_url FROM products WHERE id = 1;
-- Returns: images/test.jpg (missing leading slash)
-- Or: C:\uploads\test.jpg (absolute filesystem path)
```

**Solution:**
Fix `api/upload.js` to return correct path:
```javascript
const filename = path.basename(uploadedFile.filepath);
const url = `/images/${filename}`; // Must start with /
return res.json({ success: true, url });
```

Update database:
```sql
UPDATE products SET image_url = '/images/test.jpg' WHERE id = 1;
```

---

### Issue 6: Mixed Content (HTTPS/HTTP)

**Symptom:** Images don't load on HTTPS site

**Diagnosis:**
```
Mixed Content: The page at 'https://example.com' was loaded over HTTPS, 
but requested an insecure image 'http://example.com/images/test.jpg'
```

**Solution:**
Use protocol-relative URLs or ensure API uses HTTPS:
```javascript
const imageUrl = product.image_url.startsWith('http')
    ? product.image_url
    : `${window.location.protocol}//${window.location.host}${product.image_url}`;
```

---

## 🧪 Automated Diagnostic Script

Save this as `diagnose-upload.js`:

```javascript
import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';

async function diagnose() {
    console.log('🔍 Running Upload Diagnostics...\n');

    // 1. Check server
    console.log('1️⃣ Checking server...');
    try {
        const health = await fetch('http://localhost:3002/health');
        console.log(health.ok ? '✅ Server is running' : '❌ Server error');
    } catch (error) {
        console.log('❌ Server is not running!');
        console.log('   Run: npm run dev:api');
        return;
    }

    // 2. Check static serving config
    console.log('\n2️⃣ Checking static file serving...');
    const serverFile = fs.readFileSync('server.dev.js', 'utf8');
    if (serverFile.includes('express.static')) {
        console.log('✅ express.static() is configured');
    } else {
        console.log('❌ express.static() is MISSING!');
        console.log('   Add: app.use(express.static(join(__dirname, \'public\')));');
        return;
    }

    // 3. Check upload directory
    console.log('\n3️⃣ Checking upload directory...');
    const uploadDir = path.join(process.cwd(), 'public', 'images');
    if (fs.existsSync(uploadDir)) {
        console.log('✅ Upload directory exists:', uploadDir);
        const files = fs.readdirSync(uploadDir);
        console.log(`   Found ${files.length} files`);
    } else {
        console.log('❌ Upload directory does not exist!');
        console.log('   Run: mkdir -p public/images');
        return;
    }

    // 4. Test static file access
    console.log('\n4️⃣ Testing static file access...');
    const files = fs.readdirSync(uploadDir);
    if (files.length > 0) {
        const testFile = files[0];
        const testUrl = `http://localhost:3002/images/${testFile}`;
        try {
            const response = await fetch(testUrl);
            if (response.ok) {
                console.log('✅ Static files are accessible');
                console.log('   Test URL:', testUrl);
            } else {
                console.log('❌ Static file returned:', response.status);
            }
        } catch (error) {
            console.log('❌ Failed to access static file');
        }
    } else {
        console.log('⚠️  No files to test (upload directory is empty)');
    }

    console.log('\n✅ Diagnostics complete!');
}

diagnose();
```

**Run:**
```bash
node diagnose-upload.js
```

---

## 📞 Still Having Issues?

### Collect Debug Information

```bash
# 1. Server logs
npm run dev:api 2>&1 | tee server.log

# 2. Upload test
curl -v -X POST -F "file=@test.png" http://localhost:3002/api/upload > upload.log 2>&1

# 3. Static file test
curl -v http://localhost:3002/images/test.jpg > static.log 2>&1

# 4. Directory structure
tree public/ > structure.log

# 5. File permissions
ls -laR public/ > permissions.log
```

### Check These Files

1. `server.log` - Look for errors
2. `upload.log` - Check upload response
3. `static.log` - Check static file response
4. `structure.log` - Verify directory structure
5. `permissions.log` - Check file permissions

---

## 🎯 Quick Reference

| Symptom | Likely Cause | Quick Fix |
|---------|--------------|-----------|
| 404 on uploaded images | Missing `express.static()` | Add to `server.dev.js` |
| Upload fails | Directory doesn't exist | `mkdir -p public/images` |
| 403 Forbidden | File permissions | `chmod 644 public/images/*` |
| CORS error | CORS not configured | Add `app.use(cors())` |
| Mixed content | HTTP on HTTPS page | Use HTTPS for API |
| Wrong path in DB | Incorrect path format | Ensure paths start with `/` |

---

## ✅ Verification Checklist

After fixing, verify:

- [ ] Server starts without errors
- [ ] `express.static()` is in `server.dev.js`
- [ ] `public/images/` directory exists
- [ ] Can upload a file via API
- [ ] File appears in `public/images/`
- [ ] Can access file via HTTP
- [ ] Image displays on frontend
- [ ] No errors in browser console
- [ ] No errors in server logs

---

**Last Updated:** 2026-02-02  
**For Support:** See `IMAGE_UPLOAD_FIX.md` for detailed documentation
