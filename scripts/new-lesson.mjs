// Шинэ хичээлийн файл үүсгэнэ.
// npm run new -- <курс> <шат> <модуль> <хичээл> "Гарчиг"
// жишээ: npm run new -- web-dev 1-suuri 02-css 01-selector "CSS selector"
import fs from 'node:fs'
import path from 'node:path'
import { COURSES, LEVELS } from '../docs/.vitepress/courses.mjs'

const [course, level, mod, lesson, ...t] = process.argv.slice(2)
const title = t.join(' ') || lesson
if (!course || !level || !mod || !lesson) { console.log('Хэрэглээ: npm run new -- <курс> <шат> <NN-модуль> <NN-хичээл> "Гарчиг"'); process.exit(1) }
if (!COURSES.some(c => c.slug === course)) { console.error('Ийм курс алга:', course, '\nБайгаа:', COURSES.map(c => c.slug).join(', ')); process.exit(1) }
if (!LEVELS.some(l => l.dir === level)) { console.error('Шат буруу:', level, '→', LEVELS.map(l => l.dir).join(', ')); process.exit(1) }

const mdir = path.join('docs', 'courses', course, level, mod)
fs.mkdirSync(mdir, { recursive: true })
const mi = path.join(mdir, 'index.md')
if (!fs.existsSync(mi)) fs.writeFileSync(mi, `---\ntitle: ${mod.replace(/^\d+-/, '').replace(/-/g, ' ')}\n---\n\n# Модулийн тойм\n`)
const f = path.join(mdir, lesson.endsWith('.md') ? lesson : lesson + '.md')
if (fs.existsSync(f)) { console.error('Файл байна:', f); process.exit(1) }
fs.writeFileSync(f, `---
title: ${title}
description: 
duration: 20 мин
---

# ${title}

::: tip Энэ хичээлээр
- ...
:::

## Онол

## Жишээ

\`\`\`python run
print("Сайн уу!")
\`\`\`

## Дасгал

## Шалгах асуулт

<Quiz q="Асуулт?" :options="['А', 'Б', 'В']" :answer="0" explain="Тайлбар" />
`)
console.log('Үүслээ:', f)
