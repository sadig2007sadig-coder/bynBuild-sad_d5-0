منصة التبادل الثقافي - نسخة أولية احترافية قابلة للبناء
المحتويات:
- www/: نسخة ويب متجاوبة، ملفات PDF الأصلية، تدريب تجريبي، سجل محاولات.
- android-wrapper/: مشروع Android Studio كامل (Kotlin + WebView + Gradle).
- .github/workflows/build-apk.yml: سير عمل يبني APK تلقائياً على GitHub Actions.

تشغيل نسخة الويب:
افتح www/index.html في متصفح حديث أو ارفع محتويات www إلى استضافة HTTPS.
رمز الدخول الافتراضي: 1200.

بناء APK محلياً:
1) ثبّت Android Studio وAndroid SDK 35 وJDK 17.
2) افتح مجلد android-wrapper في Android Studio.
3) انتظر Gradle Sync ثم اختر Build > Build Bundle(s) / APK(s) > Build APK(s).
4) ملف APK الناتج عادة في app/build/outputs/apk/debug/app-debug.apk.

بناء APK عبر GitHub Actions:
1) ارفع محتويات هذا المشروع إلى مستودع GitHub.
2) افتح تبويب Actions ثم اختر Build Android APK وشغّل Run workflow.
3) بعد نجاح البناء نزّل artifact باسم cultural-exchange-debug-apk، وستجد داخله app-debug.apk.

حدود النسخة الحالية:
- لا يوجد APK مبني داخل هذا الأرشيف؛ بيئة الإنشاء الحالية لا تحتوي Android SDK أو Gradle.
- رمز 1200 محلي ومضمن في JavaScript، ويمكن استخراجه؛ لا يصلح لحماية محتوى حساس أو للتحكم في حسابات حقيقية.
- لوحة الإدارة المحلية ليست محمية بصلاحيات خادم. يلزم backend ومصادقة إدارية قبل الإطلاق العام.
- ملفات الامتحانات الأصلية مرفقة كما هي. ملفات 2021 و2024 ممسوحة ضوئياً، لذلك لم يتم الادعاء بتحويل كل أسئلتها إلى بنك أسئلة. أسئلة التدريب الحالية عينة توضيحية تحتاج مراجعة وتوسعة.
