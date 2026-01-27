# إصلاح مشكلة الاتصال بـ API في الإنتاج

## المشكلة
الموقع المنشور على `harbyeagleexport.com` كان يحاول الاتصال بـ `localhost:3002` مما يسبب خطأ `ERR_CONNECTION_REFUSED`.

## السبب
متغير البيئة `VITE_API_URL` في ملف `.env` كان مضبوطاً على `http://localhost:3002/api` وهذا يعمل فقط في التطوير المحلي.

## الحل
1. ✅ تم تعطيل `VITE_API_URL` في `.env` (الملف الذي يُنشر)
2. ✅ تم تفعيل `VITE_API_URL=http://localhost:3002/api` في `.env.local` (للتطوير المحلي فقط)
3. ✅ الكود يستخدم fallback إلى `/api` (relative path) عندما لا يكون `VITE_API_URL` موجوداً

## خطوات النشر

### 1. إعادة بناء المشروع
```bash
npm run build
```

### 2. نشر على Vercel
```bash
vercel --prod
```

أو ادفع التغييرات إلى Git وسيتم النشر تلقائياً:
```bash
git add .
git commit -m "Fix API URL for production"
git push
```

### 3. التحقق من المتغيرات البيئية في Vercel
تأكد من أن متغيرات البيئة في Vercel Dashboard لا تحتوي على `VITE_API_URL` أو أنها مضبوطة على `/api`.

## كيف يعمل الآن

### في التطوير المحلي:
- يقرأ `.env.local` → `VITE_API_URL=http://localhost:3002/api`
- يتصل بـ `http://localhost:3002/api/products`

### في الإنتاج:
- لا يوجد `VITE_API_URL` → يستخدم fallback `/api`
- يتصل بـ `https://harbyeagleexport.com/api/products`

## ملاحظات مهمة
- ✅ `.env.local` لا يتم رفعه إلى Git (موجود في `.gitignore`)
- ✅ `.env` يتم رفعه لكن بدون `VITE_API_URL`
- ✅ الكود يعمل في كلا البيئتين بشكل صحيح

## اختبار محلي
بعد التعديلات، يمكنك اختبار محلياً:
```bash
npm run dev:all
```

يجب أن يعمل كل شيء كما كان من قبل!
