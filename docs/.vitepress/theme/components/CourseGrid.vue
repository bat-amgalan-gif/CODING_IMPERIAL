<script setup lang="ts">
// Бүх курсыг бүлгээр нь карт хэлбэрээр, ахицтай нь харуулна.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { useProgress } from '../progress'

const { theme, lang } = useData()
const { isDone } = useProgress()
const L = computed(() => (lang.value.startsWith('en') ? 'en' : 'mn'))
const prefix = computed(() => (L.value === 'en' ? '/en' : ''))
const stats = (slug: string) => {
  const ls = (theme.value.lessons || []).filter((l: any) => l.course === slug)
  const d = ls.filter((l: any) => isDone(l.link)).length
  return { total: ls.length, done: d, pct: ls.length ? Math.round((d / ls.length) * 100) : 0 }
}
</script>

<template>
  <div v-for="g in theme.groups" :key="g.id">
    <h2 class="ka-group">{{ g[L] }}</h2>
    <div class="ka-grid">
      <a v-for="c in theme.courses.filter((c: any) => c.group === g.id)" :key="c.slug" class="ka-card"
         :href="withBase(`${prefix}/courses/${c.slug}/`)">
        <div class="ic">{{ c.icon }}</div>
        <div class="t">{{ c[L] }}</div>
        <ClientOnly>
          <div class="m">{{ stats(c.slug).total ? `${stats(c.slug).done}/${stats(c.slug).total} ${L === 'en' ? 'lessons' : 'хичээл'}` : (L === 'en' ? 'Coming soon' : 'Удахгүй') }}</div>
          <div class="ka-bar"><i :style="{ width: stats(c.slug).pct + '%' }" /></div>
        </ClientOnly>
      </a>
    </div>
  </div>
</template>
