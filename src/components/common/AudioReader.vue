<template>
  <div class="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-saand-border dark:border-slate-700 text-xs">

    <!-- زر التشغيل / الإيقاف المؤقت -->
    <button
      type="button"
      @click="togglePlay"
      :class="[
        'px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 shadow-sm',
        isPlaying && !isPaused
          ? 'bg-amber-500 text-white animate-pulse'
          : 'bg-saand-teal hover:bg-[#12667d] text-white'
      ]"
      :title="isPlaying && !isPaused ? 'إيقاف مؤقت' : 'استمع للمحتوى بصوت واضح'"
    >
      <span v-if="!isPlaying">🔊 استمع للمحتوى</span>
      <span v-else-if="isPaused">▶️ استئناف</span>
      <span v-else>⏸️ إيقاف مؤقت</span>
    </button>

    <!-- زر إيقاف القراءة بالكامل -->
    <button
      v-if="isPlaying"
      type="button"
      @click="stopAudio"
      class="p-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40 transition"
      title="إيقاف نهائي"
    >
      ⏹️
    </button>

    <!-- مبدل سرعة الصوت (1x أو 1.25x) -->
    <button
      v-if="isPlaying"
      type="button"
      @click="toggleSpeed"
      class="px-2 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-[10px] font-mono font-bold text-saand-dark dark:text-slate-200"
      title="سرعة القراءة"
    >
      {{ speedRate }}x
    </button>

    <!-- موجات صوتية متحركة أثناء القراءة -->
    <div v-if="isPlaying && !isPaused" class="flex items-center gap-0.5 px-2">
      <span class="w-1 h-3 bg-saand-teal rounded-full animate-bounce"></span>
      <span class="w-1 h-4 bg-saand-primary rounded-full animate-bounce [animation-delay:0.15s]"></span>
      <span class="w-1 h-2 bg-saand-teal rounded-full animate-bounce [animation-delay:0.3s]"></span>
    </div>

  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import { speechService } from '../../services/speechService';

const props = defineProps({
  text: { type: String, required: true }
});

const isPlaying = ref(false);
const isPaused = ref(false);
const speedRate = ref(1.0);

const togglePlay = () => {
  if (!isPlaying.value) {
    isPlaying.value = true;
    isPaused.value = false;
    speechService.speak(props.text, () => {
      isPlaying.value = false;
      isPaused.value = false;
    });
  } else if (isPaused.value) {
    speechService.resume();
    isPaused.value = false;
  } else {
    speechService.pause();
    isPaused.value = true;
  }
};

const stopAudio = () => {
  speechService.stop();
  isPlaying.value = false;
  isPaused.value = false;
};

const toggleSpeed = () => {
  if (speedRate.value === 1.0) {
    speedRate.value = 1.25;
  } else if (speedRate.value === 1.25) {
    speedRate.value = 1.5;
  } else {
    speedRate.value = 1.0;
  }
  speechService.setRate(speedRate.value);
};

onUnmounted(() => {
  speechService.stop();
});
</script>
