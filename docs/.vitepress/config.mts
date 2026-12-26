import { defineConfig } from 'vitepress'
import { buildTree } from './tree.mjs'
import { COURSES, GROUPS, LEVELS } from './courses.mjs'
import { runnableFences } from './run-plugin.mjs'

const mn = buildTree('mn')
const en = buildTree('en')

// GitHub Actions BASE-ийг /<repo-нэр>/ болгож өгнө. Өөрийн домэйн бол '/'.
const base = process.env.BASE || '/'

export default defineConfig({
  base,
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: 'localhostLinks',
  head: [['link', { rel: 'icon', href: `${base}favicon.svg` }]],
  markdown: {
    lineNumbers: true,
    config: md => runnableFences(md)
  },
  locales: {
    root: {
      label: 'Монгол',
      lang: 'mn',
      title: 'Код Академи',
      description: 'Програмчлалын үнэгүй, нээлттэй сургалт',
      themeConfig: {
        nav: [
          { text: 'Курсууд', link: '/courses/' },
          { text: 'Миний ахиц', link: '/progress' }
        ],
        sidebar: mn.sidebar,
        outline: { label: 'Энэ хуудсанд', level: [2, 3] },
        docFooter: { prev: 'Өмнөх', next: 'Дараах' },
        lastUpdated: { text: 'Шинэчилсэн' },
        darkModeSwitchLabel: 'Өнгө',
        sidebarMenuLabel: 'Цэс',
        returnToTopLabel: 'Дээш',
        langMenuLabel: 'Хэл',
        lessons: mn.lessons
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      title: 'Code Academy',
      description: 'Free, open programming courses',
      themeConfig: {
        nav: [
          { text: 'Courses', link: '/en/courses/' },
          { text: 'My progress', link: '/en/progress' }
        ],
        sidebar: en.sidebar,
        lessons: en.lessons
      }
    }
  },
  themeConfig: {
    courses: COURSES,
    groups: GROUPS,
    levels: LEVELS,
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Хайх', buttonAriaLabel: 'Хайх' },
              modal: {
                noResultsText: 'Илэрц олдсонгүй',
                resetButtonTitle: 'Цэвэрлэх',
                footer: { selectText: 'сонгох', navigateText: 'шилжих', closeText: 'хаах' }
              }
            }
          }
        }
      }
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/' }],
    footer: { message: 'Нээлттэй сургалт · CC BY-NC-SA 4.0' }
  }
})
