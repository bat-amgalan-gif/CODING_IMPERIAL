// Ахиц хадгалах: backend-гүй, зөвхөн хөтчийн localStorage.
import { ref, watch } from 'vue'

const KEY = 'ka-progress-v1'
const done = ref<Record<string, number>>({})
let ready = false

export function useProgress() {
  if (!ready && typeof window !== 'undefined') {
    ready = true
    try { done.value = JSON.parse(localStorage.getItem(KEY) || '{}') } catch { done.value = {} }
    watch(done, v => localStorage.setItem(KEY, JSON.stringify(v)), { deep: true })
    window.addEventListener('storage', e => {
      if (e.key === KEY) { try { done.value = JSON.parse(e.newValue || '{}') } catch {} }
    })
  }
  const isDone = (link: string) => !!done.value[link]
  const toggle = (link: string) => {
    if (done.value[link]) delete done.value[link]
    else done.value[link] = Date.now()
    done.value = { ...done.value }
  }
  const reset = () => { done.value = {} }
  return { done, isDone, toggle, reset }
}

export const pathFromRelative = (rel: string) => '/' + rel.replace(/(index)?\.md$/, '')
