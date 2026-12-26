// Курсуудын жагсаалт. Дараалал = сайт дээр харагдах дараалал.
// slug = docs/courses/<slug>/ хавтасны нэр (латин үсэг, зураас).
export const LEVELS = [
  { dir: '1-suuri',   mn: 'Суурь',     en: 'Beginner' },
  { dir: '2-dund',    mn: 'Дунд шат',  en: 'Intermediate' },
  { dir: '3-gunzgii', mn: 'Гүнзгий',   en: 'Advanced' }
]

export const GROUPS = [
  { id: 'core',  mn: 'Үндэс',              en: 'Foundations' },
  { id: 'build', mn: 'Вэб ба апп',         en: 'Web & Apps' },
  { id: 'data',  mn: 'Өгөгдөл',            en: 'Data' },
  { id: 'arch',  mn: 'Архитектур ба Cloud', en: 'Architecture & Cloud' },
  { id: 'exam',  mn: 'Шалгалтын бэлтгэл',  en: 'Exam prep' }
]

export const COURSES = [
  { slug: 'programming-basics', group: 'core',  icon: '🧩', mn: 'Програмчлалын үндэс', en: 'Programming Fundamentals' },
  { slug: 'oop',                group: 'core',  icon: '🧱', mn: 'Объект хандалтат програмчлал', en: 'Object-Oriented Programming' },
  { slug: 'data-structures',    group: 'core',  icon: '🌳', mn: 'Өгөгдлийн бүтэц', en: 'Data Structures' },
  { slug: 'web-dev',            group: 'build', icon: '🌐', mn: 'Вэб хөгжүүлэлт', en: 'Web Development' },
  { slug: 'fullstack',          group: 'build', icon: '🛠️', mn: 'FullStack хөгжүүлэлт', en: 'Full-Stack Development' },
  { slug: 'mobile',             group: 'build', icon: '📱', mn: 'Мобайл хөгжүүлэлт', en: 'Mobile Development' },
  { slug: 'ux-ui',              group: 'build', icon: '🎨', mn: 'UX/UI дизайн', en: 'UX/UI Design' },
  { slug: 'database',           group: 'data',  icon: '🗄️', mn: 'Өгөгдлийн сангийн менежмент', en: 'Database Management' },
  { slug: 'data-viz',           group: 'data',  icon: '📊', mn: 'Мэдээллийн дүрслэл ба өгөгдөл боловсруулалт', en: 'Data Visualization & Processing' },
  { slug: 'architecture',       group: 'arch',  icon: '🏛️', mn: 'Програм хангамжийн архитектур ба зохиомж', en: 'Software Architecture & Design' },
  { slug: 'aws-dva',            group: 'arch',  icon: '☁️', mn: 'AWS Certified Developer – Associate зорих нь', en: 'Road to AWS Certified Developer – Associate' },
  { slug: 'itpassport-placement', group: 'exam', icon: '🧭', mn: 'IT Passport түвшин тогтоох', en: 'IT Passport Placement Test' },
  { slug: 'itpassport-prep',    group: 'exam',  icon: '🎓', mn: 'IT Passport шалгалтад бэлтгэх', en: 'IT Passport Exam Prep' }
]
