<script setup lang="ts">
// Хичээлийн хуудасны доор "Дуусгасан" товч (зөвхөн хичээлийн файл дээр).
import { computed } from 'vue'
import { useData } from 'vitepress'
import { useProgress, pathFromRelative } from '../progress'

const { page, lang, theme } = useData()
const { isDone, toggle } = useProgress()
const link = computed(() => pathFromRelative(page.value.relativePath))
const isLesson = computed(() => (theme.value.lessons || []).some((l: any) => l.link === link.value))
const en = computed(() => lang.value.startsWith('en'))
</script>

<template>
  <ClientOnly>
    <div v-if="isLesson" class="ka-done">
      <button class="ka-btn" :class="{ on: isDone(link) }" @click="toggle(link)">
        {{ isDone(link) ? '✓ ' + (en ? 'Completed' : 'Дуусгасан') : (en ? 'Mark as completed' : 'Дуусгасан гэж тэмдэглэх') }}
      </button>
      <span style="font-size:13px;color:var(--vp-c-text-2)">
        {{ en ? 'Progress is saved in this browser only.' : 'Ахиц зөвхөн энэ хөтөч дээр хадгалагдана.' }}
      </span>
    </div>
  </ClientOnly>
</template>
