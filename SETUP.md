# 🔧 دليل إعداد بيئة التطوير

هذا الدليل يساعدك على إعداد بيئة تطوير محلية لـ ZomPlus Production Manager.

## 1. المتطلبات الأساسية

تأكد من تثبيت:
- **Node.js 18+**: [تحميل](https://nodejs.org)
- **npm** أو **yarn** (يأتي مع Node.js)
- **Git**: [تحميل](https://git-scm.com)
- **محرر أكواد**: VS Code موصى به [تحميل](https://code.visualstudio.com)

### التحقق من الإصدارات

```bash
node --version
npm --version
git --version
```

## 2. استنساخ المشروع

```bash
# استنساخ المستودع
git clone https://github.com/your-username/zomplus.git

# الدخول إلى المجلد
cd zomplus

# فتح في VS Code
code .
```

## 3. إعداد Supabase

### أ. إنشاء مشروع

1. اذهب إلى [supabase.com](https://supabase.com)
2. سجل دخولك أو أنشئ حسابًا
3. انقر على "New Project"
4. ملء البيانات:
   - **Name**: `zomplus-dev`
   - **Database Password**: اختر كلمة مرور قوية
   - **Region**: الأقرب إليك
5. انتظر إنشاء المشروع (~30 ثانية)

### ب. الحصول على بيانات الاتصال

1. انقر على "Settings" ⚙️
2. انقر على "API"
3. في القسم "Project API keys":
   - انسخ **URL** تحت `VITE_SUPABASE_URL`
   - انسخ **Anon Key** تحت `VITE_SUPABASE_ANON_KEY`

### ج. تطبيق المخطط الأساسي

1. انقر على "SQL Editor" بالقائمة اليسرى
2. انقر على "New Query"
3. انسخ جميع محتوى ملف `database/schema.sql`
4. ألصقه في SQL Editor
5. انقر على زر التشغيل ▶️
6. تأكد من عدم وجود أخطاء

### د. إضافة البيانات التجريبية (اختياري)

1. انقر على "New Query"
2. انسخ جميع محتوى ملف `database/seed.sql`
3. ألصقه في SQL Editor
4. انقر على التشغيل ▶️

## 4. إعداد متغيرات البيئة

### أنشئ ملف `.env.local`

في جذر المشروع، أنشئ ملف اسمه `.env.local`:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**استبدل القيم بالفعلية من Supabase!**

### تحذير أمان
⚠️ لا تشارك هذا الملف أو البيانات!
- تأكد أن `.env.local` في `.gitignore`
- لا تدفع `.env.local` إلى GitHub

## 5. تثبيت الحزم

```bash
npm install
```

سيقوم بـ:
- تحميل جميع المكتبات المطلوبة
- تثبيتها في مجلد `node_modules`
- قد يستغرق 2-5 دقائق

## 6. تشغيل المشروع

```bash
npm run dev
```

ستظهر رسالة تشبه هذه:
```
VITE v5.0.7  ready in 325 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

افتح المتصفح وذهب إلى: `http://localhost:5173`

## 7. الدخول للتطبيق

### الخيار 1: إنشاء حساب جديد
1. انقر على "إنشاء حساب جديد"
2. ملء البيانات
3. اختر الدور (مصمم أو مدير)
4. انقر على "إنشاء حساب"

### الخيار 2: استخدام بيانات تجريبية
إذا أضفت البيانات التجريبية (seed data):
- **البريد**: admin@zomplus.com
- **الكلمة السر**: (ستحتاج لإعادة تعيينها عبر Supabase)

## 8. تطوير الميزات الجديدة

### هيكل المشروع

```
src/
├── components/        # مكونات React
├── pages/            # الصفحات الرئيسية
├── lib/              # خدمات Supabase
├── store/            # إدارة الحالة
├── utils/            # دوال مساعدة
└── index.css         # الأنماط العام
```

### إنشاء مكون جديد

1. **أنشئ ملف في** `src/components/MyComponent.jsx`:

```jsx
export default function MyComponent() {
  return (
    <div className="card">
      <h1>مكونك الجديد</h1>
    </div>
  )
}
```

2. **استخدمه في صفحة**:

```jsx
import MyComponent from '../components/MyComponent'

export default function MyPage() {
  return <MyComponent />
}
```

### استخدام الخدمات

```jsx
import { clientService } from '../lib/clientService'

async function loadClients() {
  const clients = await clientService.getClients()
}
```

## 9. الأوامر المهمة

```bash
# تشغيل المشروع
npm run dev

# بناء للإنتاج
npm run build

# معاينة البناء محليًا
npm run preview

# فحص الأخطاء
npm run lint

# تنسيق الأكواد
npm run format
```

## 10. إضافة مكتبات جديدة

```bash
# تثبيت مكتبة
npm install package-name

# تثبيت أداة تطوير
npm install --save-dev package-name
```

## 11. حل المشاكل الشائعة

### المشكلة: "Cannot find module"

**الحل:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: خطأ في Supabase

تحقق:
- [ ] هل `.env.local` موجود؟
- [ ] هل القيم صحيحة؟
- [ ] هل مشروع Supabase نشط؟
- [ ] هل المخطط الأساسي مُطبّق؟

### المشكلة: المنفذ 5173 مشغول

```bash
# استخدام منفذ مختلف
npm run dev -- --port 3000
```

### المشكلة: أخطاء في البناء

```bash
# تنظيف المشروع
npm run build --force

# إعادة تثبيت
npm install --legacy-peer-deps
```

## 12. أفضل الممارسات

### الكود
- ✅ استخدم أسماء واضحة للمتغيرات
- ✅ أضف تعليقات للأكواد المعقدة
- ✅ استخدم async/await بدلاً من Promises
- ✅ اختبر الميزات قبل الدفع

### الأمان
- ✅ لا تشارك `.env.local`
- ✅ استخدم RLS في Supabase
- ✅ تحقق من الأذونات قبل الوصول للبيانات
- ✅ لا تخزن كلمات المرور

### الأداء
- ✅ استخدم lazy loading للصور
- ✅ قلل عدد طلبات قاعدة البيانات
- ✅ استخدم caching حيث أمكن
- ✅ اختبر على أجهزة بطيئة

## 13. فريق التطوير

لتسهيل التعاون:

```bash
# قبل البدء
git pull origin main

# إنشاء فرع للميزة الجديدة
git checkout -b feature/my-feature

# إضافة التغييرات
git add .
git commit -m "Add my feature"

# دفع الفرع
git push origin feature/my-feature

# انشئ Pull Request على GitHub
```

## 14. موارد إضافية

### التوثيق
- [React Documentation](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

### المساعدة
- [Stack Overflow](https://stackoverflow.com)
- [React Community](https://react.dev/community)
- [Supabase GitHub Discussions](https://github.com/supabase/supabase/discussions)

## 15. الخطوة التالية

بعد إعداد البيئة:

1. ✅ استكشف الأكواد الحالية
2. ✅ جرب إنشاء عميل جديد
3. ✅ جرب إنشاء مهمة جديدة
4. ✅ اقرأ الملفات التوثيقية
5. ✅ ابدأ بإضافة ميزات جديدة

---

**تم تحديث الدليل: يناير 2024** 🚀

لأي استفسارات، اطلب المساعدة من فريقك! 💪
