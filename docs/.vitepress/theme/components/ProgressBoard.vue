<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { useProgress } from '../progress'

const { theme, lang } = useData()
const { isDone, reset, done } = useProgress()
const L = computed(() => (lang.value.startsWith('en') ? 'en' : 'mn'))
const rows = computed(() => theme.value.courses.map((c: any) => {
  const ls = (theme.value.lessons || []).filter((l: any) => l.course === c.slug)
  const d = ls.filter((l: any) => isDone(l.link)).length
  return { c, total: ls.length, d, pct: ls.length ? Math.round(d / ls.length * 100) : 0 }
}))
function exportJson() {
  const blob = new Blob([JSON.stringify(done.value, null, 2)], { type: 'application/json' })
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'progress.json'; a.click()
}
function importJson(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return
  f.text().then(t => { try { done.value = { ...done.value, ...JSON.parse(t) } } catch {} })
}
</script>

<template>
  <ClientOnly>
    <table>
      <thead><tr><th>{{ L === 'en' ? 'Course' : 'Курс' }}</th><th>{{ L === 'en' ? 'Done' : 'Дууссан' }}</th><th>%</th></tr></thead>
      <tbody>
        <tr v-for="r in rows" :key="r.c.slug">
          <td><a :href="withBase(`${L === 'en' ? '/en' : ''}/courses/${r.c.slug}/`)">{{ r.c.icon }} {{ r.c[L] }}</a></td>
          <td>{{ r.d }} / {{ r.total }}</td><td>{{ r.pct }}%</td>
        </tr>
      </tbody>
    </table>
    <p style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="ka-btn" @click="exportJson">{{ L === 'en' ? 'Export' : 'Ахиц татах' }}</button>
      <label class="ka-btn" style="cursor:pointer">{{ L === 'en' ? 'Import' : 'Ахиц оруулах' }}<input type="file" accept=".json" hidden @change="importJson"></label>
      <button class="ka-btn" @click="reset">{{ L === 'en' ? 'Reset' : 'Цэвэрлэх' }}</button>
    </p>
  </ClientOnly>
</template>
