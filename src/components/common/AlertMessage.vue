<template>
  <div
    v-if="show"
    :class="[
      'p-4 rounded-xl border flex items-start gap-3 text-sm my-3 transition-all',
      statusClasses[type],
    ]"
  >
    <div class="mt-0.5 flex-shrink-0">
      <span v-if="type === 'success'">✔️</span>
      <span v-else-if="type === 'danger'">⚠️</span>
      <span v-else-if="type === 'warning'">⚡</span>
      <span v-else>ℹ️</span>
    </div>
    <div class="flex-1">
      <h4 v-if="title" class="font-bold mb-1">{{ title }}</h4>
      <div class="leading-relaxed">
        <slot>{{ message }}</slot>
      </div>
    </div>
    <button v-if="dismissible" @click="show = false" class="text-slate-400 hover:text-slate-700">
      ✕
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  type: { type: String, default: 'info' }, // success, danger, warning, info
  title: { type: String, default: '' },
  message: { type: String, default: '' },
  dismissible: { type: Boolean, default: false },
})

const show = ref(true)

const statusClasses = {
  success: 'bg-emerald-50 border-saand-grmen text-saand-green',
  danger: 'bg-red-50 border-saand-red text-saand-red',
  warning: 'bg-amber-50 border-saand-orange text-saand-orange',
  info: 'bg-sky-50 border-saand-teal text-saand-teal',
}
</script>
