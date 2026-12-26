<script setup lang="ts">
// Хэрэглээ:
// <Quiz q="2 + 3 = ?" :options="['4','5','6']" :answer="1" explain="2 + 3 = 5" />
import { ref } from 'vue'
const props = defineProps<{ q: string; options: string[]; answer: number; explain?: string }>()
const picked = ref<number | null>(null)
</script>

<template>
  <div class="ka-quiz">
    <p><strong>❓ {{ q }}</strong></p>
    <label v-for="(o, i) in options" :key="i"
      :class="{ ok: picked !== null && i === answer, bad: picked === i && i !== answer }">
      <input type="radio" :value="i" v-model="picked" :disabled="picked !== null" /> {{ o }}
    </label>
    <p v-if="picked !== null && explain" style="font-size:14px;color:var(--vp-c-text-2)">💡 {{ explain }}</p>
  </div>
</template>
