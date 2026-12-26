<script setup lang="ts">
// Курсийн нүүр хуудсанд Суурь / Дунд / Гүнзгий шатыг ахицтай нь харуулна.
// Хэрэглээ: <CourseLevels slug="programming-basics" />
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { useProgress } from '../progress'

const props = defineProps<{ slug: string }>()
const { theme, lang } = useData()
const { isDone } = useProgress()
const L = computed(() => (lang.value.startsWith('en') ? 'en' : 'mn'))
const prefix = computed(() => (L.value === 'en' ? '/en' : ''))
const lessons = (lv: string) => (theme.value.lessons || []).filter((l: any) => l.course === props.slug && l.level === lv)
const first = (lv: string) => lessons(lv)[0]?.link
const desc: Record<string, Record<string, string>> = {
  '1-suuri': { mn: 'Ойлголт, үндсэн синтакс, жижиг дасгалууд', en: 'Core ideas, syntax, small exercises' },
  '2-dund': { mn: 'Бодит бодлого, хэрэгслүүд, жижиг төсөл', en: 'Real problems, tools, a small project' },
  '3-gunzgii': { mn: 'Гүнзгий онол, оновчлол, том төсөл', en: 'Deep theory, optimisation, a big project' }
}
</script>

<template>
  <div class="ka-grid">
    <a v-for="(lv, i) in theme.levels" :key="lv.dir" class="ka-card"
       :href="withBase(`${prefix}/courses/${slug}/${lv.dir}/`)">
      <div class="ic">{{ ['🌱', '🌿', '🌳'][i] }}</div>
      <div class="t">{{ i + 1 }}. {{ lv[L] }}</div>
      <div class="m">{{ desc[lv.dir][L] }}</div>
      <ClientOnly>
        <div class="m" style="margin-top:6px">
          {{ lessons(lv.dir).length ? `${lessons(lv.dir).filter((l: any) => isDone(l.link)).length}/${lessons(lv.dir).length} ${L === 'en' ? 'lessons' : 'хичээл'}` : (L === 'en' ? 'Coming soon' : 'Удахгүй') }}
        </div>
        <div class="ka-bar"><i :style="{ width: (lessons(lv.dir).length ? lessons(lv.dir).filter((l: any) => isDone(l.link)).length / lessons(lv.dir).length * 100 : 0) + '%' }" /></div>
      </ClientOnly>
    </a>
  </div>
</template>
