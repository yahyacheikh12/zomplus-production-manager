# 🚀 دليل نشر ZomPlus على Netlify

هذا الدليل يشرح خطوات نشر تطبيق ZomPlus Production Manager على منصة Netlify.

## المتطلبات

- حساب GitHub
- حساب Netlify
- حساب Supabase
- المشروع محمّل على GitHub

## الخطوة 1: تحضير المشروع

### 1. التأكد من إعدادات البناء

تأكد أن `package.json` يحتوي على:
```json
{
  "scripts": {
    "build": "vite build",
    "dev": "vite"
  }
}
```

### 2. إضافة ملف `netlify.toml`

تأكد من وجود ملف `netlify.toml` في جذر المشروع (موجود بالفعل في المشروع).

### 3. رفع المشروع على GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/zomplus.git
git push -u origin main
```

## الخطوة 2: إعداد Supabase

### 1. إنشاء مشروع Supabase

1. اذهب إلى [supabase.com](https://supabase.com)
2. سجل دخولك أو أنشئ حسابًا
3. انقر على "New project"
4. اختر مؤسسة وأضف تفاصيل المشروع
5. انتظر إنشاء المشروع

### 2. الحصول على بيانات الاتصال

1. اذهب إلى "Project Settings" → "API"
2. انسخ:
   - **Project URL**: `VITE_SUPABASE_URL`
   - **Anon Key**: `VITE_SUPABASE_ANON_KEY`

### 3. تطبيق المخطط الأساسي

1. اذهب إلى "SQL Editor"
2. انقر على "New query"
3. انسخ محتوى `database/schema.sql`
4. ألصقه وشغّله

### 4. إضافة البيانات التجريبية (اختياري)

1. انقر على "New query"
2. انسخ محتوى `database/seed.sql`
3. ألصقه وشغّله

### 5. إعداد المصادقة

1. اذهب إلى "Authentication" → "Providers"
2. تأكد أن Email/Password مفعّل

## الخطوة 3: نشر على Netlify

### الطريقة 1: نشر من GitHub (الموصى به)

#### 1. الدخول إلى Netlify

1. اذهب إلى [netlify.com](https://netlify.com)
2. سجل دخولك أو أنشئ حسابًا
3. انقر على "New site from Git"

#### 2. اختيار المشروع

1. انقر على "GitHub"
2. وافق على تطبيق Netlify
3. اختر المستودع `zomplus`

#### 3. إعدادات البناء

1. **Build command**: `npm run build`
2. **Publish directory**: `dist`
3. لا تضيف أي بيانات في "Deploy key"

#### 4. إضافة متغيرات البيئة

1. انقر على "Advanced"
2. انقر على "New variable" تحت "Build environment"
3. أضف المتغيرات:

| المفتاح | القيمة |
|---------|---------|
| VITE_SUPABASE_URL | `https://your-project.supabase.co` |
| VITE_SUPABASE_ANON_KEY | `your_anon_key_here` |

#### 5. النشر

1. انقر على "Deploy site"
2. انتظر انتهاء البناء والنشر
3. ستحصل على عنوان URL للموقع

### الطريقة 2: نشر يدوي

#### 1. تثبيت Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. تسجيل الدخول

```bash
netlify login
```

#### 3. البناء المحلي

```bash
npm run build
```

#### 4. النشر

```bash
netlify deploy --prod --dir=dist
```

## الخطوة 4: التحقق من النشر

### 1. اختبار الموقع

1. انقر على عنوان URL الذي تم إنشاؤه
2. يجب أن تظهر صفحة تسجيل الدخول

### 2. اختبار المصادقة

1. جرب تسجيل الدخول
2. جرب إنشاء حساب جديد

### 3. اختبار الإجراءات الأساسية

- [ ] تسجيل الدخول
- [ ] عرض لوحة التحكم
- [ ] عرض العملاء
- [ ] إنشاء عميل جديد
- [ ] إنشاء مهمة جديدة
- [ ] تحديث حالة المهمة
- [ ] عرض الإحصائيات

## التحديثات المستقبلية

### عند تحديث الكود

1. ادفع التغييرات إلى GitHub:
```bash
git add .
git commit -m "Update features"
git push
```

2. سيتم نشر الموقع تلقائياً على Netlify (تفعيل النشر المستمر)

### تعطيل النشر المستمر

1. اذهب إلى "Site settings" على Netlify
2. اذهب إلى "Build & deploy" → "Deploy contexts"
3. غيّر الإعدادات حسب احتياجك

## استكشاف الأخطاء

### مشكلة: فشل البناء

**الحل:**
1. تحقق من السجلات على Netlify
2. تأكد من أن الأمر `npm run build` يعمل محليًا
3. تحقق من متغيرات البيئة

### مشكلة: خطأ "Cannot find module"

**الحل:**
```bash
npm install
npm run build
```

### مشكلة: لا يمكن الاتصال بـ Supabase

**الحل:**
1. تحقق من متغيرات البيئة على Netlify
2. تأكد من أن مشروع Supabase نشط
3. تحقق من أن URL صحيح

### مشكلة: أخطاء CORS

**الحل:**
1. اذهب إلى Supabase
2. اذهب إلى "Project Settings" → "API"
3. أضف عنوان Netlify تحت "CORS allowed origins"

## الإعدادات الموصى بها

### في Netlify

1. **Continuous Deployment**: مفعّل
2. **Deploy previews**: مفعّل (لـ Pull Requests)
3. **Branch deploys**: انتقائي (فقط main)

### في Supabase

1. **SSL**: مفعّل
2. **CORS**: اسمح بـ `https://your-netlify-domain.netlify.app`
3. **Auth**: فعّل Email/Password

## أمان الموقع

### خلال النشر

- [x] تعطيل debug mode
- [x] حذف ملف `.env` من مستودع Git
- [x] استخدام متغيرات البيئة الآمنة
- [x] تفعيل HTTPS

### قبل الذهاب إلى الإنتاج

- [ ] اختبار جميع الميزات
- [ ] اختبار الأجهزة المختلفة
- [ ] اختبار الاتصال بقاعدة البيانات
- [ ] اختبار المصادقة
- [ ] تفعيل حماية DDoS
- [ ] تفعيل سياسات CORS المشددة

## الراقب والصيانة

### مراقبة الأداء

1. اذهب إلى "Analytics" على Netlify
2. راقب الطلبات والأخطاء
3. راقب أوقات البناء

### إعادة النشر

```bash
# إعادة النشر من Netlify UI
# أو
netlify deploy --prod --dir=dist
```

## المزيد من المساعدة

- [وثائق Netlify](https://docs.netlify.com)
- [وثائق Supabase](https://supabase.com/docs)
- [دعم Netlify](https://support.netlify.com)

---

**تم تحديث الدليل: يناير 2024** ✨
