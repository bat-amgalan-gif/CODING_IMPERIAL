// courses.mjs-д байгаа курс бүрт хавтас, нүүр хуудас, 3 шатны хуудсыг үүсгэнэ.
// Байгаа файлыг ХЭЗЭЭ Ч дарж бичихгүй. Ажиллуулах: node scripts/scaffold.mjs
import fs from 'node:fs'
import path from 'node:path'
import { COURSES, LEVELS } from '../docs/.vitepress/courses.mjs'

const DOCS = path.resolve('docs')
const write = (f, s) => { if (fs.existsSync(f)) return; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); console.log('+', path.relative(DOCS, f)) }

for (const lang of ['mn', 'en']) {
  const root = lang === 'mn' ? DOCS : path.join(DOCS, 'en')
  for (const c of COURSES) {
    const cdir = path.join(root, 'courses', c.slug)
    write(path.join(cdir, 'index.md'), `---
title: ${c[lang]}
---

# ${c.icon} ${c[lang]}

${lang === 'mn' ? 'Энэ курсийн товч тайлбарыг энд бичнэ: хэнд зориулсан, юу сурах, өмнө нь юу мэдэх хэрэгтэй.' : 'Describe the course here: who it is for, what you will learn and prerequisites.'}

## ${lang === 'mn' ? 'Шатууд' : 'Levels'}

<CourseLevels slug="${c.slug}" />
`)
    if (lang !== 'mn') continue // Англи хувилбарт шатны хавтсыг хэрэгтэй үедээ нэмнэ
    for (const lv of LEVELS) {
      write(path.join(cdir, lv.dir, 'index.md'), `---
title: ${lv.mn}
---

# ${c.mn}: ${lv.mn}

Энэ шатны зорилго, сурах үр дүнгээ энд бичнэ.

Модулиуд зүүн талын цэсэнд харагдана. Шинэ хичээл нэмэх:

\`\`\`bash
npm run new -- ${c.slug} ${lv.dir} 01-module-ner 01-hicheel-ner "Хичээлийн гарчиг"
\`\`\`
`)
    }
  }
}
