/**
 * Portfolio projects — bilingual copy; tags = stack from package.json.
 */
export type Project = {
  id: string
  title: { ru: string; en: string }
  summary: { ru: string; en: string }
  tags: string[]
  year: string
  href?: string
  accent: string
  image?: string
}

export const projects: Project[] = [
  {
    id: 'boroda',
    title: { ru: 'Борода', en: 'Boroda' },
    summary: {
      ru: 'Лендинг барбершопа с онлайн-записью: услуги, мастера, работы и форма заявки в Telegram.',
      en: 'Barbershop landing with online booking: services, barbers, works, and Telegram request form.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    href: 'https://boroda-concept.vercel.app',
    accent: '#3D5A45',
    image: '/images/boroda.jpg',
  },
  {
    id: 'pulse',
    title: { ru: 'Pulse', en: 'Pulse' },
    summary: {
      ru: 'Платформа для фитнес-студии: лендинг, расписание, абонементы и кабинеты клиента, тренера и админа.',
      en: 'Fitness studio platform: landing, schedule, memberships, and client / trainer / admin cabinets.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    year: '2026',
    href: 'https://pulse-concept-eight.vercel.app',
    accent: '#2F4A5C',
    image: '/images/pulse.jpg',
  },
  {
    id: 'lensly',
    title: { ru: 'Lensly', en: 'Lensly' },
    summary: {
      ru: 'Лендинг screen-recording приложения: auto-zoom, мини-редактор, before/after и тарифы Pro.',
      en: 'Screen-recording app landing: auto-zoom, mini editor, before/after, and Pro pricing.',
    },
    tags: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    year: '2026',
    href: 'https://lensly-concept.vercel.app',
    accent: '#1A1F2C',
    image: '/images/lensly.jpg',
  },
  {
    id: 'monoroll',
    title: { ru: 'MONO//ROLL', en: 'MONO//ROLL' },
    summary: {
      ru: 'Браузерный piano roll и полифонический синтезатор: пресеты, Web Audio, экспорт WAV и шаринг проекта по ссылке.',
      en: 'Browser piano roll and polyphonic synth: presets, Web Audio, WAV export, and shareable project links.',
    },
    tags: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Web Audio'],
    year: '2026',
    href: 'https://monoroll-concept.vercel.app',
    accent: '#FF4D00',
    image: '/images/monoroll.jpg',
  },
]
