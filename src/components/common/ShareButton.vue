<template>
  <div class="relative inline-block text-start">
    <!-- زر فتح المشاركة الرئيسي -->
    <button
      @click="triggerShare"
      class="px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border border-saand-border dark:border-slate-700 transition shadow-sm"
      :title="copied ? 'تم النسخ!' : 'مشاركة المحتوى'"
    >
      <!-- أيقونة المشاركة -->
      <svg class="w-4 h-4 text-saand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
        />
      </svg>
      <span>{{ copied ? 'تم نسخ الرابط! ✓' : 'مشاركة' }}</span>
    </button>

    <!-- قائمة المشاركة المنسدلة (تظهر على شاشات الكمبيوتر في حال عدم توفر Web Share) -->
    <div
      v-if="showDropdown"
      class="absolute bottom-full mb-2 end-0 w-48 bg-white dark:bg-slate-800 rounded-2xl border border-saand-border dark:border-slate-700 shadow-xl p-2 z-50 space-y-1 text-xs"
    >
      <button
        @click="shareToWhatsApp"
        class="w-full text-start px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-2 transition"
      >
        <span>💬</span>
        <span>عبر واتساب</span>
      </button>

      <button
        @click="shareToX"
        class="w-full text-start px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-saand-dark dark:text-slate-200 font-bold flex items-center gap-2 transition"
      >
        <span>𝕏</span>
        <span>منصة X (تويتر)</span>
      </button>

      <button
        @click="copyToClipboard"
        class="w-full text-start px-3 py-2 rounded-xl hover:bg-sky-50 dark:hover:bg-sky-950/40 text-saand-primary dark:text-saand-teal font-bold flex items-center gap-2 transition"
      >
        <span>🔗</span>
        <span>{{ copied ? 'تم النسخ بنجاح!' : 'نسخ الرابط' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: { type: String, default: 'سند للأمان الرقمي' },
  text: { type: String, default: 'اطلع على هذا الدليل التوعوي المهم من منصة سند' },
  url: { type: String, default: '' },
})

const showDropdown = ref(false)
const copied = ref(false)

const getShareUrl = () => props.url || window.location.href

// دالة المشاركة الذكية
const triggerShare = async () => {
  const shareData = {
    title: props.title,
    text: props.text,
    url: getShareUrl(),
  }

  // إذا كان المتصفح يدعم المشاركة الأصلية (مثل أجهزة الهواتف)
  if (navigator.share) {
    try {
      await navigator.share(shareData)
    } catch {
      // تم إلغاء المشاركة من قِبل المستخدم
    }
  } else {
    // إظهار القائمة المنسدلة للكمبيوتر
    showDropdown.value = !showDropdown.value
  }
}

const shareToWhatsApp = () => {
  const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(props.title + '\n' + getShareUrl())}`
  window.open(url, '_blank')
  showDropdown.value = false
}

const shareToX = () => {
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(props.title)}&url=${encodeURIComponent(getShareUrl())}`
  window.open(url, '_blank')
  showDropdown.value = false
}

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(getShareUrl())
    copied.value = true
    showDropdown.value = false
    setTimeout(() => {
      copied.value = false
    }, 2500)
  } catch {
    alert('تعذر نسخ الرابط تلقائياً.')
  }
}
</script>
