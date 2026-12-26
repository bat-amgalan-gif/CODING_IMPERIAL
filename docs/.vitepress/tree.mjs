// docs/courses/** хавтаснаас sidebar болон хичээлийн жагсаалтыг автоматаар үүсгэнэ.
// Бүтэц: courses/<курс>/<шат>/<NN-модуль>/<NN-хичээл>.md
import fs from 'node:fs'
import path from 'node:path'
import { COURSES, LEVELS } from './courses.mjs'

const DOCS = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')

function title(file, fallback) {
  try {
    const src = fs.readFileSync(file, 'utf8')
    const fm = src.match(/^---\n([\s\S]*?)\n---/)
    const t = fm && fm[1].match(/^title:\s*(.+)$/m)
    if (t) return t[1].trim().replace(/^["']|["']$/g, '')
    const h = src.match(/^#\s+(.+)$/m)
    if (h) return h[1].trim()
  } catch {}
  return fallback
}
const sorted = (dir, pred) =>
  fs.existsSync(dir) ? fs.readdirSync(dir).filter(pred(dir)).sort() : []
const isDir = d => n => !n.startsWith('.') && fs.statSync(path.join(d, n)).isDirectory()
const isLesson = () => n => n.endsWith('.md') && n !== 'index.md'
const nice = n => n.replace(/^\d+-/, '').replace(/\.md$/, '').replace(/-/g, ' ')

export function buildTree(lang = 'mn') {
  const prefix = lang === 'mn' ? '' : `/${lang}`
  const root = lang === 'mn' ? DOCS : path.join(DOCS, lang)
  const sidebar = {}
  const lessons = [] // { link, course, level }
  for (const c of COURSES) {
    const cdir = path.join(root, 'courses', c.slug)
    const base = `${prefix}/courses/${c.slug}/`
    const items = [{ text: lang === 'mn' ? 'Курсийн тойм' : 'Overview', link: base }]
    for (const lv of LEVELS) {
      const ldir = path.join(cdir, lv.dir)
      const modules = sorted(ldir, isDir).map(m => {
        const mdir = path.join(ldir, m)
        const ls = sorted(mdir, isLesson).map(f => {
          const link = `${base}${lv.dir}/${m}/${f.replace(/\.md$/, '')}`
          lessons.push({ link, course: c.slug, level: lv.dir })
          return { text: title(path.join(mdir, f), nice(f)), link }
        })
        return { text: title(path.join(mdir, 'index.md'), nice(m)), collapsed: true, items: ls }
      })
      items.push({
        text: `${lv[lang] ?? lv.mn}`,
        link: fs.existsSync(path.join(ldir, 'index.md')) ? `${base}${lv.dir}/` : undefined,
        collapsed: false,
        items: modules
      })
    }
    sidebar[base] = [{ text: `${c.icon} ${c[lang] ?? c.mn}`, items }]
  }
  return { sidebar, lessons }
}
