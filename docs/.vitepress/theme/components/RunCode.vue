<script setup lang="ts">
// ```js run / ```python run код блокийг хөтөч дотор ажиллуулна (сервер шаардлагагүй).
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{ lang: string; codeB64: string }>()
const { lang: siteLang } = useData()
const en = computed(() => siteLang.value.startsWith('en'))
const decode = (b: string) => new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0)))
const original = decode(props.codeB64)
const code = ref(original)
const editing = ref(false)
const out = ref('')
const err = ref(false)
const busy = ref(false)
const isPy = ['py', 'python'].includes(props.lang)
const isJs = ['js', 'javascript'].includes(props.lang)

let pyodide: any = null
async function loadPy() {
  if (pyodide) return pyodide
  if (!(window as any).loadPyodide) {
    await new Promise((res, rej) => {
      const s = document.createElement('script')
      s.src = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js'
      s.onload = res; s.onerror = rej
      document.head.appendChild(s)
    })
  }
  pyodide = await (window as any).loadPyodide()
  return pyodide
}

function runJs(src: string): Promise<string> {
  return new Promise(resolve => {
    const id = Math.random().toString(36).slice(2)
    const iframe = document.createElement('iframe')
    iframe.setAttribute('sandbox', 'allow-scripts')
    iframe.style.display = 'none'
    const lines: string[] = []
    const done = () => { window.removeEventListener('message', onMsg); iframe.remove(); resolve(lines.join('\n')) }
    const onMsg = (e: MessageEvent) => {
      if (e.source !== iframe.contentWindow || e.data?.id !== id) return
      if (e.data.type === 'log') lines.push(e.data.text)
      if (e.data.type === 'error') { err.value = true; lines.push(e.data.text) }
      if (e.data.type === 'end') done()
    }
    window.addEventListener('message', onMsg)
    const boot = `<script>
      const id=${JSON.stringify(id)}; const send=(type,text)=>parent.postMessage({id,type,text},'*');
      const fmt=a=>a.map(x=>typeof x==='string'?x:(()=>{try{return JSON.stringify(x)}catch{return String(x)}})()).join(' ');
      console.log=(...a)=>send('log',fmt(a)); console.error=(...a)=>send('error',fmt(a));
      window.onerror=(m)=>{send('error',String(m));send('end')};
    <\/script><script>${src.replace(/<\/script/gi, '<\\/script')}\n;parent.postMessage({id,type:'end'},'*')<\/script>`
    iframe.srcdoc = boot
    document.body.appendChild(iframe)
    setTimeout(() => { if (iframe.isConnected) { lines.push(en.value ? '⏱ Timed out (5 s)' : '⏱ 5 секундээс хэтэрлээ'); err.value = true; done() } }, 5000)
  })
}

async function run() {
  busy.value = true; err.value = false
  out.value = isPy ? (en.value ? 'Loading Python…' : 'Python ачаалж байна…') : ''
  try {
    if (isJs) out.value = await runJs(code.value)
    else if (isPy) {
      const py = await loadPy()
      const lines: string[] = []
      py.setStdout({ batched: (s: string) => lines.push(s) })
      py.setStderr({ batched: (s: string) => lines.push(s) })
      try { await py.runPythonAsync(code.value) } catch (e: any) { err.value = true; lines.push(String(e.message ?? e)) }
      out.value = lines.join('\n')
    }
    if (!out.value) out.value = en.value ? '(no output)' : '(гаралт алга)'
  } catch (e: any) { err.value = true; out.value = String(e?.message ?? e) }
  busy.value = false
}
</script>

<template>
  <div class="ka-run">
    <div v-show="!editing"><slot /></div>
    <textarea v-if="editing" v-model="code" spellcheck="false"
      style="width:100%;min-height:160px;font-family:var(--vp-font-family-mono);font-size:14px;padding:12px;border:1px solid var(--vp-c-divider);border-radius:8px;background:var(--vp-code-block-bg)" />
    <div class="bar" v-if="isJs || isPy">
      <button class="ka-btn" :disabled="busy" @click="run">▶ {{ en ? 'Run' : 'Ажиллуулах' }}</button>
      <button class="ka-btn" @click="editing = !editing">{{ editing ? (en ? 'View' : 'Харах') : (en ? 'Edit' : 'Засах') }}</button>
      <button class="ka-btn" v-if="code !== original" @click="code = original">{{ en ? 'Reset' : 'Буцаах' }}</button>
    </div>
    <pre v-if="out" class="out" :class="{ err }">{{ out }}</pre>
  </div>
</template>
