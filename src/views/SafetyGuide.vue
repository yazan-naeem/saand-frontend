<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

    <!-- رأس الدليل -->
    <div class="text-right space-y-3">
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-saand-red rounded-full text-xs font-bold">
        <span>🚨</span>
        <span>طوارئ الأمان الرقمي</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-black text-saand-dark">دليل الاستجابة للحوادث السيبرانية</h1>
      <p class="text-xs sm:text-sm text-saand-gray max-w-2xl leading-relaxed">
        إرشادات إسعافية عاجلة وخطوات واضحة للتصرف السليم عند تعرضك أو أحد أفراد أسرتك لأي طارئ رقمي.
      </p>
    </div>

    <!-- شبكة التبويبات حسب نوع الحادث -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

      <!-- قائمة اختيار نوع الحادث -->
      <div class="md:col-span-4 bg-white p-3 rounded-2xl border border-saand-border space-y-1">
        <button
          v-for="guide in incidents"
          :key="guide.id"
          @click="activeGuideId = guide.id"
          :class="[
            'w-full text-right px-4 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-3 transition',
            activeGuideId === guide.id
              ? 'bg-saand-primary text-white shadow-sm'
              : 'text-saand-dark hover:bg-slate-50'
          ]"
        >
          <span class="text-base">{{ guide.icon }}</span>
          <span class="flex-1">{{ guide.title }}</span>
        </button>
      </div>

      <!-- تفاصيل خطة الاستجابة للحادث المحدد -->
      <div class="md:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-saand-border shadow-sm space-y-6">

        <div>
          <span class="text-xs font-bold text-saand-teal">خطة الإجراء العاجل</span>
          <h2 class="text-xl sm:text-2xl font-black text-saand-dark mt-1">
            {{ activeGuide.title }}
          </h2>
          <p class="text-xs sm:text-sm text-saand-gray mt-2 leading-relaxed">
            {{ activeGuide.description }}
          </p>
        </div>

        <!-- 1. الإجراءات الفورية الطارئة (Immediate Actions) -->
        <div class="space-y-3">
          <h3 class="text-xs font-bold text-saand-red flex items-center gap-2">
            <span>⚡</span>
            <span>الخطوات الفورية الواجب اتخاذها في الدقائق الأولى:</span>
          </h3>
          <div class="space-y-2">
            <div
              v-for="(step, idx) in activeGuide.immediateActions"
              :key="idx"
              class="p-3 bg-red-50/60 rounded-xl border border-red-100 text-xs text-red-950 flex items-start gap-2.5 leading-relaxed"
            >
              <span class="font-black text-saand-red mt-0.5">{{ idx + 1 }}.</span>
              <span>{{ step }}</span>
            </div>
          </div>
        </div>

        <!-- 2. الإجراءات الوقائية اللاحقة -->
        <div class="space-y-3 pt-2">
          <h3 class="text-xs font-bold text-saand-teal flex items-center gap-2">
            <span>🛡️</span>
            <span>إجراءات الحماية وتفادي التكرار:</span>
          </h3>
          <ul class="text-xs text-saand-dark space-y-2 list-disc list-inside bg-saand-bg p-4 rounded-xl border border-saand-border leading-relaxed">
            <li v-for="(prev, idx) in activeGuide.preventiveActions" :key="idx">
              {{ prev }}
            </li>
          </ul>
        </div>

        <!-- 3. جهات الإبلاغ والتواصل الرسمية -->
        <div class="p-4 bg-sky-50 rounded-2xl border border-saand-teal/30 space-y-2">
          <h4 class="text-xs font-bold text-saand-dark flex items-center gap-2">
            <span>📞</span>
            <span>جهات رسمية للإبلاغ والدعم:</span>
          </h4>
          <p class="text-xs text-saand-gray leading-relaxed">
            {{ activeGuide.officialContacts }}
          </p>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const incidents = [
  {
    id: 'phishing',
    icon: '🎣',
    title: 'الوقوع في فخ التصيد',
    description: 'إذا أدخلت كلمة مرورك أو بياناتك الحساسة في صفحة أو رابط وهمي مشبوه.',
    immediateActions: [
      'قم فوراً بتغيير كلمة مرور الحساب المخترق من جهاز آخر.',
      'اختر خيار "تسجيل الخروج من جميع الجلسات والأجهزة الأخرى" في إعدادات الأمان.',
      'إذا كانت البيانات المدخلة بطاقة بنكية، اتصل فوراً بالبنك لتجميد البطاقة.',
      'فعل التحقق بخطوتين (2FA) باستخدام تطبيق المصادقة وليس الرسائل النصية.'
    ],
    preventiveActions: [
      'لا تفتح روابط الاسترداد أو التحقق المرسلة عبر رسائل SMS أو الواتساب.',
      'افحص دائماً شريط العنوان وتأكد من النطاق الحقيقي للخدمة.'
    ],
    officialContacts: 'تواصل مع الدعم الفني الرسمي للخدمة أو البنك المعني عبر أرقام خدمة العملاء الموجودة على ظهر بطاقتك فقط.'
  },
  {
    id: 'extortion',
    icon: '🛑',
    title: 'التعرض للابتزاز الإلكتروني',
    description: 'عند قيام شخص بتهديدك بنشر صور، بيانات، أو محادثات خاصة مقابل المال.',
    immediateActions: [
      'لا تدفع أي مبلغ مالي ولا تنفذ أياً من طلبات المبتز إطلاقاً؛ فالاستجابة تدفعه للمزيد.',
      'قم بتصوير شاشة المحادثات، وحساب المبتز، وأرقام هواتفه لتوثيق الأدلة.',
      'احظر الحساب المبتز فور توثيق الأدلة وابلغ عنه داخل التطبيق.',
      'تحدث مع شخص موثوق من أهلك أو مرشد لمساندتك نفسياً.'
    ],
    preventiveActions: [
      'لا تشارك صوراً أو بيانات شديدة الخصوصية عبر تطبيقات الدردشة.',
      'تأكد من ضبط خصوصية حساباتك على "خاص" لحجب الغرباء.'
    ],
    officialContacts: 'اتصل فوراً بالجهات المختصة بمكافحة الجرائم المعلوماتية (مثل مباحث الإنترنت أو هيئة الاتصالات في دولتك).'
  },
  {
    id: 'fraud',
    icon: '💳',
    title: 'الاحتيال المالي الرقمي',
    description: 'ملاحظة سحوبات غير مصرح بها من بطاقتك البنكية أو تحويل مالي لمحتال.',
    immediateActions: [
      'ادخل على تطبيق البنك فوراً وقم بإيقاف البطاقة المستهدفة أو تجميد الحساب.',
      'اتصل بهاتف الطوارئ الخاص بمصرفك وأبلغ عن وجود عملية احتيالية غير مصرح بها.',
      'احتفظ برسائل السحب وتفاصيل العملية (الوقت، المبلغ، اسم التاجر).'
    ],
    preventiveActions: [
      'استخدم بطاقات دفع رقمية مسبقة الدفع بحدود مالية منخفضة للتسوق عبر الإنترنت.',
      'لا تشارك رمز التحقق لمرة واحدة (OTP) إطلاقاً.'
    ],
    officialContacts: 'وحدة مكافحة الاحتيال المالي في البنك المركزي، والشرطة الجنائية المتخصصة في الجرائم المالية.'
  }
];

const activeGuideId = ref('phishing');
const activeGuide = computed(() => incidents.find(i => i.id === activeGuideId.value) || incidents[0]);
</script>
