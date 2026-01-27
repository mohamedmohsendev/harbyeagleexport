# 👨‍💻 ملاحظات للمطورين - معرض الصور والفيديوهات

## 🏗️ البنية التقنية

### 1. MediaUploader Component

#### الموقع:
```
src/components/admin/MediaUploader.jsx
```

#### Props:
```javascript
{
  media: Array,           // المصفوفة الحالية للوسائط
  onChange: Function,     // دالة التحديث عند التغيير
  type: 'images'|'videos', // نوع الوسائط
  maxFiles: Number,       // الحد الأقصى للملفات (افتراضي: 10)
  label: String          // النص التوضيحي
}
```

#### التحقق من الأحجام:
```javascript
// في handleFiles function:
const maxVideoSize = 1024 * 1024 * 1024; // 1GB
const maxImageSize = 10 * 1024 * 1024;   // 10MB

// التحقق:
if (type === 'videos' && file.size > maxVideoSize) {
  alert(`الفيديو "${file.name}" كبير جداً...`);
  continue;
}
```

#### هيكل البيانات:
```javascript
// كل عنصر في media array:
{
  file: File,           // ملف الرفع الأصلي (للملفات الجديدة)
  url: String,          // رابط المعاينة أو الرابط الخارجي
  name: String,         // اسم الملف
  size: Number,         // حجم الملف بالبايتات
  type: String,         // نوع MIME
  isNew: Boolean,       // true للملفات المرفوعة حديثاً
  isUrl: Boolean        // true للروابط الخارجية
}
```

---

### 2. MediaSlider Component

#### الموقع:
```
src/components/shared/MediaSlider.jsx
```

#### Props:
```javascript
{
  images: Array,        // مصفوفة روابط الصور
  videos: Array,        // مصفوفة روابط الفيديوهات
  productName: String   // اسم المنتج للـ alt text
}
```

#### دمج الوسائط:
```javascript
const allMedia = [
  ...images.map(url => ({ type: 'image', url })),
  ...videos.map(url => ({ type: 'video', url }))
];
```

#### دعم الفيديو:
```javascript
// YouTube
const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
embedUrl = `https://www.youtube.com/embed/${videoId}`;

// Vimeo
const videoId = url.match(/vimeo\.com\/(\d+)/)?.[1];
embedUrl = `https://player.vimeo.com/video/${videoId}`;

// Direct video
<video src={url} controls />
```

---

### 3. ProductForm Integration

#### الموقع:
```
src/pages/admin/Products/ProductForm.jsx
```

#### استخدام MediaUploader للصور:
```javascript
<MediaUploader
  media={formData.gallery_images.map(url => ({
    url,
    isUrl: true,
    name: url.split('/').pop()
  }))}
  onChange={(media) => {
    const urls = media.map(item => item.url);
    setFormData(prev => ({ ...prev, gallery_images: urls }));
  }}
  type="images"
  maxFiles={10}
  label="معرض الصور (صور إضافية)"
/>
```

#### استخدام MediaUploader للفيديوهات:
```javascript
<MediaUploader
  media={formData.gallery_videos.map(url => ({
    url,
    isUrl: true,
    name: url.split('/').pop(),
    type: 'video/url'
  }))}
  onChange={(media) => {
    const urls = media.map(item => item.url);
    setFormData(prev => ({ ...prev, gallery_videos: urls }));
  }}
  type="videos"
  maxFiles={5}
  label="معرض الفيديوهات (YouTube, Vimeo, أو روابط مباشرة)"
/>
```

---

### 4. ProductDetailPage Updates

#### الموقع:
```
src/pages/ProductDetailPage.jsx
```

#### تحميل البيانات:
```javascript
const loadProduct = async () => {
  try {
    setLoading(true);
    const result = await getProductById(productId);
    if (result.success) {
      setProduct(result.data);
    } else {
      setError(result.error);
    }
  } catch (err) {
    setError('حدث خطأ في تحميل المنتج');
  } finally {
    setLoading(false);
  }
};
```

#### تحضير معرض الوسائط:
```javascript
const galleryImages = product.gallery_images && product.gallery_images.length > 0 
  ? product.gallery_images 
  : (product.image_url ? [product.image_url] : []);

const galleryVideos = product.gallery_videos || [];
```

#### استخدام MediaSlider:
```javascript
<MediaSlider
  images={galleryImages}
  videos={galleryVideos}
  productName={productName}
/>
```

---

### 5. Database Schema

#### الجدول: products
```sql
CREATE TABLE products (
  -- ... أعمدة أخرى
  gallery_images TEXT[],  -- مصفوفة روابط الصور
  gallery_videos TEXT[],  -- مصفوفة روابط الفيديوهات (مُضاف)
  -- ... أعمدة أخرى
);

-- الفهارس للأداء:
CREATE INDEX idx_products_gallery_images ON products USING GIN (gallery_images);
CREATE INDEX idx_products_gallery_videos ON products USING GIN (gallery_videos);
```

---

### 6. API Endpoints

#### POST /api/products
```javascript
// Request body:
{
  // ... بيانات أخرى
  gallery_images: ['url1', 'url2', ...],  // مصفوفة strings
  gallery_videos: ['url1', 'url2', ...],  // مصفوفة strings
  // ... بيانات أخرى
}

// Response:
{
  success: true,
  data: { /* product object */ }
}
```

#### PUT /api/products/:id
```javascript
// نفس البنية كـ POST
```

#### GET /api/products/:id
```javascript
// Response:
{
  success: true,
  data: {
    id: 1,
    name_ar: "...",
    // ... بيانات أخرى
    gallery_images: ['url1', 'url2', ...],
    gallery_videos: ['url1', 'url2', ...],
    specifications: [...],
    benefits: [...],
    export_info: [...]
  }
}
```

---

## 🔧 نقاط مهمة للصيانة

### 1. إضافة نوع وسائط جديد:
```javascript
// في MediaUploader.jsx:
const acceptTypes = type === 'images' 
  ? 'image/jpeg,image/png,image/webp,image/jpg'
  : type === 'videos'
    ? 'video/mp4,video/webm,video/ogg'
    : type === 'newType'
      ? 'newType/format1,newType/format2'
      : '';
```

### 2. تغيير حدود الحجم:
```javascript
// في MediaUploader.jsx - handleFiles():
const maxVideoSize = 2 * 1024 * 1024 * 1024; // تغيير إلى 2GB
const maxImageSize = 20 * 1024 * 1024;       // تغيير إلى 20MB

// لا تنسى تحديث النص التوضيحي:
<p className="text-sm text-gray-500">
  {type === 'images' 
    ? 'PNG, JPG, WEBP حتى 20MB لكل صورة'  // ← تحديث
    : 'MP4, WEBM, OGG حتى 2GB لكل فيديو...' // ← تحديث
  }
</p>
```

### 3. إضافة دعم لمنصة فيديو جديدة:
```javascript
// في MediaSlider.jsx - getVideoEmbedUrl():
const getVideoEmbedUrl = (url) => {
  // YouTube
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    // ... كود موجود
  }
  // Vimeo
  if (url.includes('vimeo.com')) {
    // ... كود موجود
  }
  // إضافة منصة جديدة (مثل Dailymotion):
  if (url.includes('dailymotion.com')) {
    const videoId = url.match(/dailymotion\.com\/video\/([^_]+)/)?.[1];
    return videoId ? `https://www.dailymotion.com/embed/video/${videoId}` : url;
  }
  return url;
};
```

### 4. تخصيص التصميم:
```javascript
// في MediaSlider.jsx:
// الألوان الرئيسية:
- bg-yellow-500  → غير إلى لونك المفضل
- border-yellow-500 → غير إلى لونك المفضل

// الأحجام:
- aspect-video → غير النسبة (aspect-square, aspect-[4/3], إلخ)
- w-20 h-20 → حجم الصور المصغرة
```

---

## 🐛 استكشاف الأخطاء الشائعة

### 1. الصور/الفيديوهات لا تظهر:
```javascript
// تحقق من:
console.log('Gallery Images:', product.gallery_images);
console.log('Gallery Videos:', product.gallery_videos);

// تأكد من:
- gallery_images هو array وليس null
- gallery_videos هو array وليس null
- الروابط صحيحة وقابلة للوصول
```

### 2. التحقق من الحجم لا يعمل:
```javascript
// تحقق من:
console.log('File size:', file.size);
console.log('Max allowed:', maxVideoSize);

// تأكد من:
- file.size يحتوي على قيمة صحيحة
- المقارنة تتم بالبايتات
```

### 3. الفيديو لا يتم تضمينه:
```javascript
// تحقق من:
console.log('Video URL:', url);
console.log('Embed URL:', getVideoEmbedUrl(url));

// تأكد من:
- الرابط بالصيغة الصحيحة
- الفيديو متاح للعامة (ليس خاص)
- لا توجد قيود على التضمين
```

---

## 📊 الأداء والتحسينات

### 1. Lazy Loading للصور:
```javascript
// يمكن إضافة:
<img
  src={item.url}
  loading="lazy"  // ← إضافة
  alt={`${productName} - ${currentIndex + 1}`}
  className="max-w-full max-h-full object-contain rounded-lg"
/>
```

### 2. استخدام CDN:
```javascript
// في ProductForm عند الحفظ:
const uploadedUrls = await Promise.all(
  media.filter(m => m.isNew).map(async (m) => {
    // رفع إلى CDN (مثل Cloudinary)
    const cdnUrl = await uploadToCDN(m.file);
    return cdnUrl;
  })
);
```

### 3. Thumbnail Generation:
```javascript
// إنشاء صور مصغرة للفيديوهات:
const generateVideoThumbnail = async (videoFile) => {
  const video = document.createElement('video');
  video.src = URL.createObjectURL(videoFile);
  
  return new Promise((resolve) => {
    video.onloadeddata = () => {
      video.currentTime = 1; // 1 ثانية من البداية
      video.onseeked = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0);
        resolve(canvas.toDataURL());
      };
    };
  });
};
```

---

## 🔐 الأمان

### 1. التحقق من نوع الملف:
```javascript
// لا تعتمد فقط على الامتداد:
const isValidImage = (file) => {
  return file.type.startsWith('image/') &&
         ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
};

const isValidVideo = (file) => {
  return file.type.startsWith('video/') &&
         ['video/mp4', 'video/webm', 'video/ogg'].includes(file.type);
};
```

### 2. تنظيف الروابط:
```javascript
// تنظيف روابط YouTube/Vimeo:
const sanitizeVideoUrl = (url) => {
  try {
    const urlObj = new URL(url);
    // تحقق من المجال
    if (!['youtube.com', 'youtu.be', 'vimeo.com'].some(d => urlObj.hostname.includes(d))) {
      throw new Error('Invalid video platform');
    }
    return url;
  } catch {
    return null;
  }
};
```

---

## 🧪 الاختبارات المقترحة

```javascript
// Unit Tests:
describe('MediaUploader', () => {
  test('يرفض الصور الأكبر من 10MB', () => {
    // ... كود الاختبار
  });
  
  test('يرفض الفيديوهات الأكبر من 1GB', () => {
    // ... كود الاختبار
  });
  
  test('يقبل الروابط الخارجية', () => {
    // ... كود الاختبار
  });
});

// Integration Tests:
describe('ProductForm with MediaUploader', () => {
  test('يحفظ الصور والفيديوهات في قاعدة البيانات', async () => {
    // ... كود الاختبار
  });
});
```

---

## 📝 TODO (اختياري للمستقبل)

- [ ] إضافة ضغط تلقائي للصور (image compression)
- [ ] إضافة ضغط تلقائي للفيديوهات (video compression)
- [ ] دعم السحب والإفلات لإعادة ترتيب الوسائط
- [ ] إضافة محرر صور مدمج (crop, resize, filters)
- [ ] دعم الرفع المتوازي (parallel upload)
- [ ] شريط تقدم مفصل للرفع
- [ ] إنشاء thumbnails تلقائياً
- [ ] دعم WebP للصور
- [ ] دعم streaming للفيديوهات الكبيرة
- [ ] إضافة watermark للصور

---

تم التوثيق بتاريخ: 27 يناير 2026  
للأسئلة والاستفسارات: راجع الوثائق الأخرى
