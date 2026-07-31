# My Den Tal Clinic — دليل التشغيل

## 🚀 تشغيل المشروع

### 1. تشغيل خادم PHP
```bash
php -S 127.0.0.1:8000 -t public
```
⚠️ لا تستخدم `php artisan serve` (لأن Norton يحجب ملفات vendor)

### 2. تشغيل Vite (تحديث تلقائي للواجهة)
```bash
npm run dev
```

### 3. تشغيل معالج queue (لإرسال الإيميلات)
```bash
php artisan queue:listen
```

### 4. فتح المتصفح
```
http://localhost:8000
```

---

## 🔑 حسابات الاختبار (بعد تشغيل `php artisan db:seed`)

| الحساب | الإيميل | الرول |
|--------|---------|-------|
| **طبيبة** | `doctor@mydentalclinic.dz` | doctor |
| **مريض** | `patient@test.com` | patient |

كل حسابات التّجربة كلمة سرّها: `password`

---

## 📁 هيكل المشروع

```
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── AppointmentController.php    # حجز وإدارة المواعيد
│   │   │   ├── DoctorController.php         # لوحة تحكم الطبيب
│   │   │   ├── PatientController.php        # لوحة تحكم المريض
│   │   │   └── ProfileController.php        # الملف الشخصي (Breeze)
│   │   ├── Middleware/
│   │   │   └── Role.php                     # صلاحية الوصول حسب الرول
│   │   └── Requests/
│   │       └── AppointmentRequest.php       # التحقق من صحة بيانات الحجز
│   ├── Models/
│   │   ├── User.php                         # مستخدم (طبيب/مريض/مدير)
│   │   ├── Patient.php                      # ملف المريض (يرتبط بـ User)
│   │   ├── FamilyGroup.php                  # مجموعة عائلية
│   │   ├── Appointment.php                  # موعد
│   │   ├── RecurringAppointment.php         # موعد متكرر
│   │   └── AvailabilitySlot.php             # مواعيد العمل المتاحة
│   └── Notifications/
│       ├── AppointmentBooked.php            # إشعار حجز موعد (للمريض)
│       ├── AppointmentStatusChanged.php     # إشعار تغيير حالة الموعد
│       └── NewAppointmentForDoctor.php      # إشعار حجز جديد (للطبيب)
├── config/
│   └── mail.php                             # إعدادات البريد الإلكتروني
├── database/
│   └── migrations/                          # 7 جداول قاعدة البيانات
├── resources/
│   ├── css/app.css                          # تنسيقات Tailwind + كلاسات مخصصة
│   ├── js/
│   │   ├── Components/                      # مكونات React مشتركة
│   │   ├── Layouts/
│   │   │   ├── AuthenticatedLayout.tsx       # تصميم بعد تسجيل الدخول (عربي + رول)
│   │   │   └── GuestLayout.tsx              # تصميم للزوار
│   │   └── Pages/
│   │       ├── Welcome.tsx                  # الصفحة الرئيسية (Landing page)
│   │       ├── Dashboard.tsx                # لوحة التحكم الافتراضية (Breeze)
│   │       ├── Auth/                        # صفحات تسجيل الدخول/التسجيل
│   │       ├── Profile/                     # إعدادات الملف الشخصي
│   │       ├── Patient/
│   │       │   ├── Dashboard.tsx            # لوحة المريض
│   │       │   ├── CreateAppointment.tsx    # نموذج حجز موعد
│   │       │   └── Appointments.tsx         # قائمة مواعيد المريض
│   │       └── Doctor/
│   │           ├── Dashboard.tsx            # لوحة الطبيب
│   │           └── Appointments.tsx         # إدارة مواعيد الطبيب
│   └── views/
│       ├── app.blade.php                    # قالب Laravel الرئيسي (RTL ديناميكي)
│       ├── vendor/mail/                     # قوالب الإيميل (RTL عربي)
│       └── emails/                          # محتوى الإيميلات المخصصة
├── routes/
│   ├── web.php                              # Routes الرئيسية
│   ├── api.php                              # API routes (Sanctum)
│   └── auth.php                             # Routes المصادقة (Breeze)
├── tailwind.config.js                       # ألوان العيادة + الخطوط
└── .env                                     # إعدادات البيئة
```

---

## 🧪 سير العمل الأساسي

```
زائر ──> الصفحة الرئيسية (Welcome)
   │
   ├──> تسجيل/دخول
   │      │
   │      ├── مريض ──> لوحة التحكم
   │      │              ├── حجز موعد جديد
   │      │              └── عرض مواعيدي ← الحالة: معلق/مؤكد/ملغي
   │      │
   │      └── طبيب ──> لوحة التحكم
   │                     ├── عرض مواعيد اليوم
   │                     └── إدارة المواعيد → تأكيد / إلغاء
   │
   └──> البريد الإلكتروني (مسجل في log حاليًا)
          ├── تأكيد الحجز للمريض
          ├── إشعار للطبيب بموعد جديد
          └── إشعار للمريض عند تأكيد/إلغاء الموعد
```

---

## 📧 اختبار الإيميلات

الإيميلات مسجلة في `storage/logs/laravel.log` حاليًا.

لتفعيل SMTP حقيقي (مثل Gmail أو Mailtrap):
1. افتح `.env`
2. غيّر `MAIL_MAILER=log` ← `MAIL_MAILER=smtp`
3. أضف إعدادات SMTP الصحيحة

### استخدام Mailtrap (للتجربة مجانًا):
```
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mailtrap_username
MAIL_PASSWORD=your_mailtrap_password
```

---

## ⚙️ أوامر مفيدة

```bash
# تشغيل خادم PHP
php -S 127.0.0.1:8000 -t public

# تشغيل Vite (تطوير)
npm run dev

# بناء الواجهة للإنتاج
npm run build

# ترحيل قاعدة البيانات
php artisan migrate

# إعادة تعبئة قاعدة البيانات
php artisan migrate:fresh --seed

# تشغيل واجهة tinker (تجربة الكود)
php artisan tinker

# تشغيل queue worker
php artisan queue:listen

# عرض جميع الـ routes
php artisan route:list
```

---

## 🛠️ ملاحظات تقنية

- **قاعدة البيانات:** PostgreSQL 16 على localhost
- **Norton Antivirus:** يحجب الكتابة على مجلد `vendor/`، لذا يعمل `composer install` فقط في المسار المؤقت (`C:\Users\Pc\AppData\Local\Temp\opencode\dentist-backend\`)
- **Vite v8:** `laravel-vite-plugin@3.1.3` يحتاج Vite ^8.0.0
- **RTL:** اللغة العربية تظهر باتجاه من اليمين إلى اليسار تلقائيًا
- **الخطوط:** Poppins (للعناوين) + Noto Sans Arabic (للنصوص)
- **الألوان:** Primary = #0891B2 (أزرق مخضر) + Secondary = #16A34A (أخضر صحي)
