import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'
import RunCode from './components/RunCode.vue'
import LessonDone from './components/LessonDone.vue'
import CourseGrid from './components/CourseGrid.vue'
import CourseLevels from './components/CourseLevels.vue'
import ProgressBoard from './components/ProgressBoard.vue'
import Quiz from './components/Quiz.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'doc-after': () => h(LessonDone)
  }),
  enhanceApp({ app }) {
    app.component('RunCode', RunCode)
    app.component('CourseGrid', CourseGrid)
    app.component('CourseLevels', CourseLevels)
    app.component('ProgressBoard', ProgressBoard)
    app.component('Quiz', Quiz)
  }
}
