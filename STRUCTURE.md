# 📁 هيكل المشروع الكامل - ZomPlus Production Manager

```
zomplus-production-manager/
│
├── 📄 ملفات الجذر
│   ├── index.html                    # نقطة دخول HTML
│   ├── package.json                  # حزم npm والنصوص
│   ├── vite.config.js               # إعدادات Vite
│   ├── tailwind.config.js           # إعدادات Tailwind
│   ├── postcss.config.js            # معالجة CSS
│   ├── .eslintrc.json               # قواعد الأكواد
│   ├── .prettierrc                  # تنسيق الأكواد
│   ├── netlify.toml                 # إعدادات Netlify
│   ├── .gitignore                   # ملفات مستثناة من Git
│   ├── .env.example                 # مثال على متغيرات البيئة
│   │
│   ├── README.md                    # دليل المشروع الشامل
│   ├── SETUP.md                     # دليل إعداد البيئة
│   ├── DEPLOYMENT.md                # دليل النشر
│   ├── FEATURES.md                  # قائمة الميزات
│   └── PROJECT_SUMMARY.md           # ملخص المشروع
│
├── 📂 src/ - مصدر الأكواد
│   │
│   ├── 📄 الملفات الرئيسية
│   │   ├── main.jsx                 # نقطة دخول React
│   │   ├── App.jsx                  # التطبيق الرئيسي مع الراوتر
│   │   └── index.css                # الأنماط العام والمتغيرات
│   │
│   ├── 📂 components/ - مكونات مشتركة
│   │   ├── Header.jsx               # رأس الصفحة
│   │   ├── Sidebar.jsx              # القائمة الجانبية
│   │   ├── Link.jsx                 # مكون الرابط
│   │   ├── ProtectedRoute.jsx       # حماية المسارات
│   │   └── NotificationPanel.jsx    # لوحة الإخطارات
│   │
│   ├── 📂 pages/ - صفحات التطبيق
│   │   ├── LoginPage.jsx            # صفحة تسجيل الدخول
│   │   ├── RegisterPage.jsx         # صفحة إنشاء الحساب
│   │   ├── DashboardPage.jsx        # لوحة التحكم
│   │   ├── ClientsPage.jsx          # إدارة العملاء
│   │   ├── TasksPage.jsx            # إدارة المهام
│   │   ├── KanbanPage.jsx           # لوحة كانبان
│   │   ├── StatisticsPage.jsx       # الإحصائيات
│   │   ├── UsersPage.jsx            # إدارة المستخدمين
│   │   └── SettingsPage.jsx         # الإعدادات
│   │
│   ├── 📂 lib/ - خدمات وتكاملات
│   │   ├── supabase.js              # عميل Supabase
│   │   ├── authService.js           # خدمات المصادقة
│   │   ├── clientService.js         # خدمات العملاء
│   │   ├── taskService.js           # خدمات المهام
│   │   ├── userService.js           # خدمات المستخدمين
│   │   ├── statsService.js          # خدمات الإحصائيات
│   │   └── notificationService.js   # خدمات الإخطارات
│   │
│   ├── 📂 store/ - إدارة الحالة (Zustand)
│   │   ├── authStore.js             # حالة المصادقة
│   │   ├── themeStore.js            # حالة الوضع الليلي
│   │   └── notificationStore.js     # حالة الإخطارات
│   │
│   └── 📂 utils/ - دوال مساعدة
│       └── helpers.js               # دوال التنسيق والمساعدة
│
├── 📂 database/ - قاعدة البيانات
│   ├── schema.sql                   # مخطط قاعدة البيانات الكامل
│   └── seed.sql                     # البيانات التجريبية
│
├── 📂 public/ - الملفات الثابتة
│   └── [الملفات الثابتة]
│
└── 📂 node_modules/ - حزم npm (لا تُدرج في Git)
    └── [حزم npm المثبتة]
```

## 📊 شرح الهيكل

### 🔝 مستوى الجذر
- **ملفات الإعداد**: `vite.config.js`, `tailwind.config.js`, إلخ
- **التوثيق**: `README.md`, `SETUP.md`, `DEPLOYMENT.md`
- **الملفات الخاصة**: `.env.example`, `.gitignore`

### 📦 مجلد src/

#### components/
مكونات React المشتركة التي تُستخدم في عدة صفحات:
- `Header`: الرأس مع القائمة والإخطارات
- `Sidebar`: القائمة الجانبية
- `ProtectedRoute`: حماية المسارات المصرح بها
- `NotificationPanel`: لوحة الإخطارات

#### pages/
صفحات التطبيق الرئيسية (يُمكن للمستخدم الانتقال إليها مباشرة):
- صفحات المصادقة: `Login`, `Register`
- صفحات المستخدمين: `Dashboard`, `Settings`
- صفحات الإدارة: `Clients`, `Tasks`, `Users`, `Statistics`
- صفحات خاصة: `Kanban`

#### lib/
خدمات وتكاملات مع Supabase:
- `supabase.js`: إعداد عميل Supabase
- `*Service.js`: CRUD operations لكل جدول
  - `clientService`: العملاء
  - `taskService`: المهام
  - `userService`: المستخدمون
  - `authService`: المصادقة

#### store/
إدارة الحالة العامة للتطبيق باستخدام Zustand:
- `authStore`: معلومات المستخدم والمصادقة
- `themeStore`: الوضع الليلي/الفاتح
- `notificationStore`: قائمة الإخطارات

#### utils/
دوال مساعدة:
- `helpers.js`: دوال تنسيق التواريخ، الألوان، الأدوار، الأولويات

### 🗄️ مجلد database/

#### schema.sql
مخطط قاعدة البيانات الكامل:
- 4 جداول رئيسية
- 10+ فهارس
- 10+ سياسات RLS
- محفزات تلقائية

#### seed.sql
بيانات تجريبية للاختبار:
- 5 مستخدمين
- 5 عملاء
- 6 مهام
- 3 إخطارات

## 🔄 تدفق البيانات

```
المستخدم (في الصفحة)
    ↓
مكونات React (components)
    ↓
مخزن الحالة (store) - اختياري
    ↓
خدمات (lib/*Service.js)
    ↓
عميل Supabase (lib/supabase.js)
    ↓
قاعدة البيانات (Supabase)
```

## 📱 تسلسل الملاحة

```
الصفحة الرئيسية
    ├── /login          → تسجيل الدخول
    ├── /register       → إنشاء حساب
    │
    └── /dashboard      → لوحة التحكم (محمي)
        ├── /clients    → إدارة العملاء
        ├── /tasks      → إدارة المهام
        ├── /kanban     → لوحة كانبان
        ├── /statistics → الإحصائيات
        ├── /users      → إدارة المستخدمين
        └── /settings   → الإعدادات
```

## 🔐 الملفات الحساسة

⚠️ **لا تُضِف إلى Git:**
- `.env.local` - متغيرات البيئة الخاصة
- `node_modules/` - حزم npm
- `dist/` - ملفات البناء

## 🎯 مسارات الملفات الشائعة

```javascript
// استيراد مكون
import Header from '../components/Header'

// استيراد صفحة
import DashboardPage from '../pages/DashboardPage'

// استيراد خدمة
import { clientService } from '../lib/clientService'

// استيراد store
import { useAuthStore } from '../store/authStore'

// استيراد helper
import { dateUtils } from '../utils/helpers'
```

## 📋 حجم المشروع

| النوع | العدد | الملاحظات |
|------|------|---------|
| ملفات Jsx | 17 | 13 صفحة + 4 مكونات |
| ملفات Javascript | 10 | خدمات + store + utils |
| ملفات CSS | 1 | `index.css` فقط |
| ملفات SQL | 2 | schema + seed |
| ملفات Config | 7 | vite + tailwind + eslint إلخ |
| ملفات التوثيق | 5 | README + دلائل |
| **المجموع** | **~40+** | غير شامل node_modules |

## 🚀 الملفات الهامة للنشر

عند النشر على Netlify، تأكد من وجود:

- ✅ `package.json` مع build script
- ✅ `vite.config.js` لإعدادات البناء
- ✅ `.env.example` (لتوثيق المتغيرات)
- ✅ `netlify.toml` (لإعدادات النشر)
- ✅ `database/schema.sql` (لتطبيق في Supabase)
- ✅ جميع ملفات `src/`

## 🔧 أوامر مهمة

```bash
# تثبيت الحزم
npm install

# تشغيل في التطوير
npm run dev

# البناء للإنتاج
npm run build

# معاينة البناء
npm run preview

# فحص الأكواد
npm run lint

# تنسيق الأكواد
npm run format
```

## ✨ ملاحظات الهيكل

1. **منظم بالميزات**: كل ميزة في مجلد منفصل
2. **سهل الصيانة**: تعديل ميزة بدون التأثير على الباقي
3. **قابل للتوسع**: إضافة ميزات جديدة بسهولة
4. **آمن**: فصل منطق المصادقة والتفويض
5. **موثق**: أسماء ملفات واضحة وتعليقات

---

**نصيحة**: ابدأ بـ `src/App.jsx` لفهم تدفق التطبيق! 🚀
