<template>
  <footer class="bg-saand-dark text-white pt-16 pb-10 border-t border-slate-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-700">

        <!-- نبذة -->
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-saand-teal flex items-center justify-center text-white font-black text-lg">
              س
            </div>
            <span class="text-xl font-black">سَنَد | saand</span>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            منصتك العربية الموثوقة للتوعية بالأمن الرقمي وحماية خصوصيتك وبياناتك من التهديدات السيبرانية المعاصرة.
          </p>
        </div>

        <!-- روابط سريعة -->
        <div>
          <h4 class="text-sm font-bold mb-4 text-saand-teal">استكشف المنصة</h4>
          <ul class="space-y-2.5 text-sm text-slate-300">
            <li><router-link to="/articles" class="hover:text-white transition">مكتبة المقالات</router-link></li>
            <li><router-link to="/link-checker" class="hover:text-white transition">أداة فحص الروابط</router-link></li>
            <li><router-link to="/quizzes" class="hover:text-white transition">الاختبارات التفاعلية</router-link></li>
            <li><router-link to="/safety-guide" class="hover:text-white transition">دليل الاستجابة السريع</router-link></li>
          </ul>
        </div>

        <!-- مواضيع رئيسية -->
        <div>
          <h4 class="text-sm font-bold mb-4 text-saand-teal">أهم المسارات</h4>
          <ul class="space-y-2.5 text-sm text-slate-300">
            <li><span>كشف التصيد الاحتيالي</span></li>
            <li><span>أمان كلمات المرور والمصادقة</span></li>
            <li><span>مكافحة الابتزاز والتنمر</span></li>
            <li><span>الخصوصية وتفادي التتبع</span></li>
          </ul>
        </div>

        <!-- تنبيه المسؤولية -->
        <div>
          <h4 class="text-sm font-bold mb-4 text-saand-teal">إخلاء مسؤولية</h4>
          <p class="text-xs text-slate-400 leading-relaxed bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
            المحتوى المنشور والأدوات المتوفرة على منصة سند هي لأغراض تعليمية وتوعوية أولية ولا تغني عن الاستشارة الأمنية الفنية أو تبليغ الجهات المختصة في الحالات الطارئة.
          </p>
        </div>
      </div>

      <div class="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>جميع الحقوق محفوظة © {{ new Date().getFullYear() }} مشروع سند للتوعية الرقمية.</div>
        <div class="flex items-center gap-6">
          <span>مصمم بموجب وثيقة متطلبات SRS</span>
          <span>•</span>
          <span>Vue.js & Tailwind CSS</span>
        </div>
      </div>
    </div>
  </footer>
</template>
