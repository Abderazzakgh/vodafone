# 📱 نظام إدارة فودافون كاش | Vodafone Cash Management System

> نظام متكامل وذكي لقراءة وتحليل رسائل فودافون كاش تلقائياً مع إدارة شاملة للاشتراكات والعمليات المالية

[![Built with Lovable](https://img.shields.io/badge/Built%20with-Lovable-red)](https://lovable.dev)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Enabled-green)](https://supabase.io/)

---

## ✨ المميزات الرئيسية

### 🎯 الميزات الأساسية
- ✅ **قراءة تلقائية للرسائل**: استقبال ومعالجة رسائل فودافون كاش من هواتف أندرويد عبر SMS Gateway
- ✅ **تحليل ذكي**: استخراج تلقائي للبيانات (المبلغ، نوع العملية، الرصيد، رقم المعاملة)
- ✅ **منع التكرار**: نظام متقدم لمنع تسجيل نفس العملية مرتين
- ✅ **إحصائيات فورية**: عرض تفاعلي للإحصائيات المالية والعمليات
- ✅ **تحديثات لحظية**: باستخدام Supabase Realtime

### 📊 لوحة التحكم
- 💰 عرض الرصيد الحالي مع تصميم جذاب
- 📈 إجمالي المبالغ المستلمة والمحولة
- 📋 عدد العمليات ومعلومات تفصيلية
- 📑 جدول تفاعلي لآخر المعاملات
- ⚡ تحديثات فورية عند استقبال رسالة جديدة

### 💳 نظام الاشتراكات
- ✅ إدارة كاملة للاشتراكات الشهرية
- ✅ تفعيل وإيقاف الاشتراكات
- ✅ تحديد مدة وحدود الاشتراك
- ✅ متابعة حالة الاشتراك ومدة الصلاحية

### 🔌 واجهة برمجية API
- 📖 توثيق شامل مع أمثلة بلغات متعددة
- 💻 دعم cURL, JavaScript, Python, PHP
- 🔑 نظام API Key آمن
- 📱 تعليمات مفصلة لإعداد SMS Gateway

### 📈 التصدير والتقارير
- 📥 تصدير البيانات بصيغة CSV
- 📊 تقارير تفصيلية للعمليات
- 📈 إحصائيات متقدمة (قريباً)

---

## 🛠️ التقنيات المستخدمة

### Frontend
| التقنية | الوصف |
|---------|-------|
| **React 18** | مكتبة بناء واجهة المستخدم |
| **TypeScript** | كود آمن ومنظم |
| **Vite** | أداة بناء سريعة |
| **Tailwind CSS** | تصميم حديث ومتجاوب |
| **shadcn/ui** | مكونات UI احترافية |
| **React Query** | إدارة حالة البيانات |
| **React Router** | التنقل بين الصفحات |
| **Sonner** | إشعارات جميلة |

### Backend (Lovable Cloud)
| التقنية | الوصف |
|---------|-------|
| **Supabase** | قاعدة بيانات وخدمات خلفية |
| **PostgreSQL** | قاعدة بيانات قوية |
| **Row Level Security** | أمان على مستوى الصفوف |
| **Edge Functions** | وظائف serverless |
| **Realtime** | تحديثات فورية |

---

## 📋 البنية

```
vodafone-cash-system/
├── src/
│   ├── components/
│   │   ├── AppNavigation.tsx      # شريط التنقل الرئيسي
│   │   ├── StatCard.tsx           # بطاقة الإحصائيات
│   │   ├── TransactionsTable.tsx  # جدول المعاملات
│   │   ├── SubscriptionCard.tsx   # بطاقة الاشتراك
│   │   ├── QuickActions.tsx       # الإجراءات السريعة
│   │   └── ui/                    # مكونات UI من shadcn
│   ├── pages/
│   │   ├── Index.tsx              # الصفحة الرئيسية
│   │   ├── Auth.tsx               # صفحة التسجيل والدخول
│   │   ├── Settings.tsx           # صفحة الإعدادات
│   │   ├── ApiDocs.tsx            # توثيق API
│   │   └── NotFound.tsx           # صفحة 404
│   ├── integrations/
│   │   └── supabase/              # تكاملات Supabase
│   └── index.css                  # نظام التصميم
└── supabase/
    ├── functions/
    │   └── receive-sms/           # Edge Function لاستقبال الرسائل
    └── migrations/                # ملفات الترحيل
```

---

## 🗄️ قاعدة البيانات

### الجداول

#### 👤 profiles
معلومات المستخدمين
```sql
- id (UUID, Primary Key)
- full_name (TEXT)
- phone_number (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### 💳 subscriptions
اشتراكات المستخدمين
```sql
- id (UUID, Primary Key)
- user_id (UUID, Foreign Key)
- subscription_type (TEXT) - نوع الاشتراك
- status (TEXT) - active, expired, cancelled
- start_date (TIMESTAMP)
- end_date (TIMESTAMP)
- monthly_limit (INTEGER)
```

#### 💰 transactions
المعاملات المالية
```sql
- id (UUID, Primary Key)
- user_id (UUID, Foreign Key)
- transaction_type (TEXT) - استلام، تحويل، استعلام
- amount (NUMERIC)
- current_balance (NUMERIC)
- cumulative_total (NUMERIC)
- transaction_number (TEXT)
- sms_content (TEXT)
- transaction_date (TIMESTAMP)
```

---

## 🔐 الأمان

- 🔒 **مصادقة آمنة**: نظام مصادقة Supabase مع تأكيد تلقائي للبريد
- 🛡️ **Row Level Security**: كل مستخدم يرى بياناته فقط
- 🔑 **API Keys**: نظام آمن للوصول للـ API
- 🔐 **HTTPS**: جميع الاتصالات مشفرة
- ⚠️ **معالجة الأخطاء**: معالجة شاملة للأخطاء وتسجيلها

---

## 🚀 التثبيت والتشغيل

### المتطلبات
- Node.js 18+ أو Bun
- حساب Lovable (يتضمن Supabase تلقائياً)

### التشغيل المحلي

```bash
# Clone المشروع
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# تثبيت الحزم
npm install

# تشغيل بيئة التطوير
npm run dev
```

### البناء للإنتاج

```bash
# بناء المشروع
npm run build

# معاينة البناء
npm run preview
```

---

## 📱 ربط SMS Gateway

### خطوات الربط

1. **تثبيت التطبيق**
   - قم بتثبيت تطبيق SMS Gateway على هاتف Android

2. **إعداد Webhook**
   ```
   URL: https://your-domain.com/functions/v1/receive-sms
   Method: POST
   ```

3. **إضافة User ID**
   - احصل على User ID من صفحة الإعدادات
   - أضفه في إعدادات SMS Gateway

4. **تفعيل Auto-forward**
   - فعّل خاصية Auto-forward للرسائل من Vodafone Cash

5. **اختبار الاتصال**
   - أرسل رسالة تجريبية للتأكد من عمل النظام

### مثال Payload

```json
{
  "user_id": "your-user-id-here",
  "from": "Vodafone",
  "message": "تم استلام 500 جنيه من 01012345678. الرصيد الحالي: 2500 جنيه. رقم الموقف: 1234567890",
  "timestamp": "2025-12-01T10:30:00Z"
}
```

### Response مثال

```json
{
  "success": true,
  "message": "تم حفظ العملية بنجاح",
  "transaction": {
    "id": "...",
    "amount": 500,
    "current_balance": 2500
  },
  "parsed_data": {
    "type": "استلام",
    "amount": 500,
    "balance": 2500,
    "transactionNumber": "1234567890"
  }
}
```

---

## 🎨 نظام التصميم

النظام مصمم بألوان فودافون الرسمية:

### الألوان
- 🔴 **أحمر فودافون**: `hsl(0 85% 45%)`
- 🟠 **برتقالي فودافون**: `hsl(25 95% 53%)`
- 🎨 **تدرجات لونية**: من الأحمر إلى البرتقالي

### المميزات البصرية
- ✨ تصميم متجاوب بالكامل
- 🌓 دعم الوضع الداكن
- 🎭 رسوم متحركة سلسة
- 📱 محسّن للموبايل

---

## 🔧 الإعدادات

### متغيرات البيئة
يتم إنشاؤها تلقائياً بواسطة Lovable Cloud:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
VITE_SUPABASE_PROJECT_ID=your-project-id
```

### التخصيص
- 🎨 ألوان النظام في `src/index.css`
- ⚙️ إعدادات Tailwind في `tailwind.config.ts`
- 🧩 مكونات UI في `src/components/ui/`

---

## 📖 توثيق API

توثيق API الكامل متاح في صفحة `/api-docs` مع أمثلة بلغات:

- **cURL**: لاختبار سريع
- **JavaScript**: لتطبيقات الويب
- **Python**: لسكريبتات البايثون
- **PHP**: لتطبيقات PHP
- **SMS Gateway**: إعدادات التطبيق

---

## 📊 الإحصائيات والمراقبة

### لوحة التحكم
- عرض الرصيد الحالي
- إجمالي العمليات
- المبالغ المستلمة والمحولة
- آخر 10 معاملات

### التصدير
- تصدير جميع المعاملات إلى CSV
- تصدير بتاريخ معين
- تصدير حسب نوع العملية

---

## 🎯 خطط مستقبلية

- [ ] تقارير متقدمة مع رسوم بيانية
- [ ] ربط مع Google Sheets
- [ ] إشعارات عبر Telegram
- [ ] تطبيق موبايل
- [ ] لوحة تحكم المدير
- [ ] دعم عدة عملات
- [ ] API للشركات

---

## 🤝 المساهمة

المساهمات مرحب بها! إذا كنت تريد المساهمة:

1. Fork المشروع
2. أنشئ Branch جديد (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push إلى Branch (`git push origin feature/amazing-feature`)
5. افتح Pull Request

---

## 📝 الترخيص

MIT License - يمكنك استخدام وتعديل هذا المشروع بحرية.

---

## 💬 الدعم والتواصل

للدعم والاستفسارات:

- 📧 Email: support@example.com
- 💬 Discord: [Join our server](#)
- 📖 Docs: [Read the documentation](/api-docs)
- 🐛 Issues: [Report a bug](https://github.com/your-repo/issues)

---

## 🌟 شكر خاص

تم بناء هذا المشروع باستخدام:
- [Lovable](https://lovable.dev) - منصة تطوير التطبيقات
- [Supabase](https://supabase.io) - قاعدة البيانات والخدمات الخلفية
- [shadcn/ui](https://ui.shadcn.com) - مكونات UI

---

<div align="center">

صُنع بـ ❤️ باستخدام **Lovable**

**[الموقع الرسمي](https://lovable.dev)** • **[التوثيق](https://docs.lovable.dev)** • **[المجتمع](https://discord.gg/lovable)**

</div>
