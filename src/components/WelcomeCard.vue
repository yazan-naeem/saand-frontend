<script setup>
import { ref } from 'vue'

// متغير تفاعلي يتحدث تلقائياً في الصفحة عند تغييره
const count = ref(0)
</script>

<template>
  <div class="card">
    <h2>أهلاً بك في مشروع Vue!</h2>
    <p>عدد النقرات: {{ count }}</p>
    <button @click="count++">اضغط هنا</button>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #42b883;
  border-radius: 8px;
  padding: 20px;
  margin: 15px 0;
  text-align: center;
  max-width: 300px;
}

button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
