<template>
  <div class="fixed bottom-6 start-6 z-50 font-sans select-none">

    <!-- زر فتح / إغلاق الشات بوت العائم -->
    <button
      @click="toggleChat"
      :class="[
        'w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none ring-4 ring-saand-teal/30',
        isOpen ? 'bg-saand-dark text-white rotate-90' : 'bg-gradient-to-tr from-saand-primary to-saand-teal text-white'
      ]"
      title="مساعد سَنَد السيبراني الذكي"
    >
      <span v-if="!isOpen">🤖</span>
      <span v-else class="text-base font-bold">✕</span>
    </button>

    <!-- شارة تنبيهية عائمة لجذب الزائر قبل فتح المحادثة -->
    <div
      v-if="!isOpen && showGreetingBadge"
      class="absolute bottom-16 start-0 bg-white dark:bg-slate-900 text-saand-dark dark:text-white border border-saand-border dark:border-slate-800 shadow-xl px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-2 animate-bounce"
    >
      <span>💬</span>
      <span>هل تحتاج لمساعدة أو فحص رابط؟ اسأل سَنَد!</span>
      <button @click.stop="showGreetingBadge = false" class="text-slate-400 hover:text-slate-600 text-xs ms-1">✕</button>
    </div>

    <!-- نافذة المحادثة التفاعلية المنبثقة -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-8 scale-90"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-8 scale-90"
    >
      <div
        v-if="isOpen"
        class="absolute bottom-16 start-0 w-[90vw] sm:w-96 h-[540px] max-h-[80vh] bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden text-start"
      >
        <!-- رأس نافذة الشات بوت -->
        <div class="p-4 bg-gradient-to-r from-saand-dark to-saand-primary text-white flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-saand-teal/30 border border-saand-teal/50 flex items-center justify-center text-xl">
              🤖
            </div>
            <div>
              <div class="font-black text-sm flex items-center gap-1.5">
                <span>مساعد سَنَد الذكي</span>
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <div class="text-[10px] text-slate-300">مستشارك التوعوي للأمان الرقمي الفوري</div>
            </div>
          </div>
          <button @click="isOpen = false" class="p-1 rounded-lg text-slate-300 hover:text-white">✕</button>
        </div>

        <!-- مساحة الرسائل القابلة للتمرير -->
        <div ref="chatContainer" class="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-slate-50/60 dark:bg-slate-950/50">

          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="[
              'flex gap-2.5',
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            ]"
          >
            <!-- أيقونة البوت -->
            <div v-if="msg.sender === 'bot'" class="w-7 h-7 rounded-xl bg-saand-teal text-white flex items-center justify-center text-sm flex-shrink-0 mt-1">
              س
            </div>

            <!-- فقاعة الرسالة -->
            <div
              :class="[
                'max-w-[82%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-line shadow-sm',
                msg.sender === 'user'
                  ? 'bg-saand-primary text-white rounded-br-sm'
                  : 'bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-100 border border-saand-border dark:border-slate-700 rounded-bl-sm'
              ]"
            >
              <div>{{ msg.text }}</div>

              <!-- أزرار الإجراء السريع الذكية داخل رد البوت -->
              <div v-if="msg.action" class="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700">
                <button
                  @click="handleAction(msg.action.route)"
                  class="w-full py-1.5 px-3 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1.5"
                >
                  <span>{{ msg.action.icon }}</span>
                  <span>{{ msg.action.text }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- مؤشر الكتابة التفاعلي أثناء التفكير -->
          <div v-if="isTyping" class="flex items-center gap-2 text-xs text-saand-gray dark:text-slate-400">
            <span class="w-6 h-6 rounded-lg bg-saand-teal/20 text-saand-teal flex items-center justify-center text-[10px]">🤖</span>
            <span class="italic text-[11px]">سَنَد يحلل استفسارك ويكتب الإجابة...</span>
          </div>
        </div>

        <!-- رقائق الأسئلة السريعة المقترحة -->
        <div class="px-3 py-2 bg-white dark:bg-slate-900 border-t border-saand-border/70 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <button
            v-for="(chip, cIdx) in quickChips"
            :key="cIdx"
            @click="sendQuickMessage(chip.query)"
            class="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-saand-dark dark:text-slate-300 rounded-xl whitespace-nowrap transition border border-slate-200 dark:border-slate-700"
          >
            {{ chip.label }}
          </button>
        </div>

        <!-- حقل إدخال الرسالة وزر الإرسال -->
        <form @submit.prevent="sendMessage" class="p-3 bg-white dark:bg-slate-900 border-t border-saand-border dark:border-slate-800 flex items-center gap-2">
          <input
            v-model="inputQuery"
            type="text"
            placeholder="اكتب سؤالك أو ألصق الرابط المشبوه..."
            class="flex-1 px-3.5 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
          />
          <button
            type="submit"
            :disabled="!inputQuery.trim() || isTyping"
            class="p-2.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-xs font-bold transition disabled:opacity-40 shadow-sm"
          >
            إرسال ↵
          </button>
        </form>

      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, reactive, nextTick } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const isOpen = ref(false);
const showGreetingBadge = ref(true);
const inputQuery = ref('');
const isTyping = ref(false);
const chatContainer = ref(null);

const messages = reactive([
  {
    sender: 'bot',
    text: 'أهلاً بك في منصة سَنَد! 🛡️ أنا مساعدك السيبراني الذكي، كيف يمكنني مساعدتك اليوم في حماية بياناتك وأجهزتك؟'
  }
]);

const quickChips = [
  { label: '🔍 فحص رابط مشبوه', query: 'وصلني رابط وأريد التأكد من أمانه' },
  { label: '🛑 شخص يبتزني', query: 'أتعرض لابتزاز إلكتروني وتهديد' },
  { label: '📱 رمز OTP للبنك', query: 'هل موظف البنك يطلب رمز التحقق OTP؟' },
  { label: '🔐 تفعيل المصادقة 2FA', query: 'كيف أحمي حساباتي بالمصادقة الثنائية؟' }
];

const toggleChat = () => {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    showGreetingBadge.value = false;
    scrollToBottom();
  }
};

const scrollToBottom = async () => {
  await nextTick();
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }
};

const sendQuickMessage = (queryText) => {
  inputQuery.value = queryText;
  sendMessage();
};

const handleAction = (route) => {
  isOpen.value = false;
  router.push(route);
};

// محرك المعرفة السيبراني الذكي للرد على الاستفسارات
const generateBotReply = (userText) => {
  const q = userText.toLowerCase();

  if (q.includes('رابط') || q.includes('موقع') || q.includes('http') || q.includes('.top') || q.includes('.xyz')) {
    return {
      text: 'لحمايتك، قمنا بتوفير أداة فحص متقدمة تحلل النطاق، الشهادة، وانتحال أسماء البنوك والشركات! يمكنك لصق الرابط في الأداة الآن للحصول على تقييم فوري بنسبة الخطورة.',
      action: { text: 'فتح أداة فحص الروابط الآن', route: '/link-checker', icon: '🔍' }
    };
  }

  if (q.includes('ابتزاز') || q.includes('تهديد') || q.includes('صور') || q.includes('فضيحة')) {
    return {
      text: '⚠️ قاعدة ذهبية عاجلة:\n1. لا تدفع أي مبلغ مالي نهائياً؛ فالخضوع يجعله يطلب المزيد.\n2. احفظ لقطات الشاشة كدليل.\n3. احظر المبتز وتواصل مع وحدة مكافحة الجرائم المعلوماتية الرسمية.\n\nراجع دليل الطوارئ فوراً للخطوات التفصيلية:',
      action: { text: 'فتح دليل الاستجابة للطوارئ', route: '/safety-guide', icon: '🚨' }
    };
  }

  if (q.includes('otp') || q.includes('رمز') || q.includes('تحقق') || q.includes('بنك') || q.includes('اتصال')) {
    return {
      text: '⛔ تحذير أمني قطعي:\nموظفو البنوك وشركات الاتصالات لا يطلبون إطلاقاً رمز التحقق (OTP) الذي يصلك عبر الهاتف! أي شخص يطلب منك هذا الرمز هو محتال يحاول سرقة حسابك فوراً.',
      action: { text: 'اختبر وعيك في كشف حيل البنوك', route: '/quizzes', icon: '🎯' }
    };
  }

  if (q.includes('2fa') || q.includes('مصادقة') || q.includes('حساب') || q.includes('باسورد') || q.includes('كلمة سر')) {
    return {
      text: 'لحماية حسابك:\n1. استخدم تطبيقات المصادقة (Authenticator Apps) مثل Google Authenticator وتجنب رسائل SMS.\n2. اختر كلمة مرور تتجاوز 14 خانة تجمع كلمات عشوائية.\n3. طالع دليلنا الشامل لأمان الحسابات:',
      action: { text: 'قراءة دليل تأمين الحسابات', route: '/articles/passkeys-and-two-factor-auth', icon: '📖' }
    };
  }

  if (q.includes('شحن') || q.includes('طرد') || q.includes('aramex') || q.includes('dhl') || q.includes('بريد')) {
    return {
      text: 'رسائل "طردك معلق ادفع رسوم دولارين" هي أشهر فخ لاختراق البطاقات البنكية حالياً! لا تنقر على الرابط، وتتبع شحنتك دائماً عبر تطبيق شركة الشحن الرسمي فقط.',
      action: { text: 'افحص رابط الشحن المشبوه', route: '/link-checker', icon: '🔍' }
    };
  }

  return {
    text: 'يسعدني مساعدتك دائماً! يمكنك استكشاف مكتبة المقالات التوعوية، أو فحص الروابط المشبوهة، أو تجربة اختبارات قياس الوعي السيبراني لحصد الشارات.',
    action: { text: 'استكشاف مكتبة التوعية', route: '/articles', icon: '📚' }
  };
};

const sendMessage = () => {
  const query = inputQuery.value.trim();
  if (!query) return;

  // إضافة رسالة المستخدم
  messages.push({ sender: 'user', text: query });
  inputQuery.value = '';
  scrollToBottom();

  isTyping.value = true;

  // محاكاة التفكير والرد التفاعلي الذكي
  setTimeout(() => {
    isTyping.value = false;
    const botAnswer = generateBotReply(query);
    messages.push({
      sender: 'bot',
      text: botAnswer.text,
      action: botAnswer.action
    });
    scrollToBottom();
  }, 600);
};
</script>
