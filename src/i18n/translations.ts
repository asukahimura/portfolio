export type Locale = 'ru' | 'en'

export const translations = {
  ru: {
    metaTitle: 'stanislaw linevich — портфолио',
    metaDescription:
      'stanislaw linevich — портфолио дизайнера и разработчика. Минимальные интерфейсы и продуктовые проекты.',
    nav: {
      about: 'Обо мне',
      projects: 'Проекты',
      process: 'Процесс',
      contact: 'Контакты',
      write: 'Написать',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      aria: 'Главный экран',
      headline: 'Дизайн и разработка цифровых продуктов',
      lead: 'Минимальные интерфейсы с ясным ритмом — от идеи до аккуратной реализации.',
      viewProjects: 'Смотреть проекты',
      contact: 'Связаться',
    },
    about: {
      eyebrow: 'Обо мне',
      title: 'Тихо, чётко, по делу',
      p1: 'Я собираю цифровые продукты, где типографика, пространство и движение работают вместе — без лишнего шума и декоративных слоёв.',
      p2: 'В портфолио — живые проекты: барбершоп «Борода», фитнес-платформа Pulse, лендинг Lensly и браузерный синтезатор MONO//ROLL.',
      tags: ['Product UI', 'Web', 'Прототипы', 'Дизайн-системы'],
      panel: 'Фокус на ясности',
    },
    projects: {
      eyebrow: 'Проекты',
      title: 'Избранные работы',
      text: 'Нажми на карточку — откроется живой сайт проекта.',
      open: 'Открыть сайт →',
      soon: 'Скоро кейс →',
    },
    process: {
      eyebrow: 'Процесс',
      title: 'Как обычно иду',
      text: 'Короткий цикл от смысла к форме — чтобы результат был понятен и устойчив.',
      steps: [
        {
          n: '01',
          title: 'Смысл',
          text: 'Уточняю задачу, аудиторию и ограничения. Без этого визуал — декорация.',
        },
        {
          n: '02',
          title: 'Каркас',
          text: 'Строю структуру экранов и сценарии. Сначала ясность, потом детали.',
        },
        {
          n: '03',
          title: 'Форма',
          text: 'Типографика, ритм, цвет и движение — чтобы интерфейс ощущался цельным.',
        },
        {
          n: '04',
          title: 'Шлифовка',
          text: 'Проверяю на реальных размерах, убираю шум, готовлю к передаче в разработку.',
        },
      ],
    },
    contact: {
      title: 'Давайте сделаем следующий проект',
      text: 'Пишите о задаче, сроках и формате — отвечу и предложу понятный следующий шаг.',
      email: 'Написать на email',
      location: 'Локация',
      locationValue: 'Удалённо',
      reply: 'Ответ',
      replyValue: 'Обычно в течение дня',
      format: 'Формат',
      formatValue: 'Продукт · лендинг · UI',
    },
    footer: {
      blurb: 'Портфолио — минимальная витрина проектов с запасом на рост.',
      sections: 'Разделы',
      connect: 'Связь',
      made: 'Сделано спокойно и по делу',
    },
    lang: {
      label: 'Язык',
      ru: 'RU',
      en: 'EN',
    },
  },
  en: {
    metaTitle: 'stanislaw linevich — portfolio',
    metaDescription:
      'stanislaw linevich — designer and developer portfolio. Minimal interfaces and product work.',
    nav: {
      about: 'About',
      projects: 'Projects',
      process: 'Process',
      contact: 'Contact',
      write: 'Get in touch',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      aria: 'Hero',
      headline: 'Design and development of digital products',
      lead: 'Minimal interfaces with a clear rhythm — from idea to careful implementation.',
      viewProjects: 'View projects',
      contact: 'Contact',
    },
    about: {
      eyebrow: 'About',
      title: 'Quiet, clear, to the point',
      p1: 'I build digital products where typography, space, and motion work together — without noise or decorative layers.',
      p2: 'The portfolio features live projects: Boroda barbershop, Pulse fitness platform, Lensly, and the MONO//ROLL browser synth.',
      tags: ['Product UI', 'Web', 'Prototypes', 'Design systems'],
      panel: 'Clarity first',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected work',
      text: 'Click a card to open the live project site.',
      open: 'Open site →',
      soon: 'Case soon →',
    },
    process: {
      eyebrow: 'Process',
      title: 'How I usually work',
      text: 'A short path from meaning to form — so the result stays clear and durable.',
      steps: [
        {
          n: '01',
          title: 'Meaning',
          text: 'I clarify the brief, audience, and constraints. Without that, visuals are decoration.',
        },
        {
          n: '02',
          title: 'Structure',
          text: 'I map screens and flows. Clarity first, details later.',
        },
        {
          n: '03',
          title: 'Form',
          text: 'Typography, rhythm, color, and motion — so the interface feels whole.',
        },
        {
          n: '04',
          title: 'Polish',
          text: 'I check real sizes, cut the noise, and prepare for handoff.',
        },
      ],
    },
    contact: {
      title: "Let's build the next project",
      text: "Tell me about the brief, timeline, and format — I'll reply with a clear next step.",
      email: 'Email me',
      location: 'Location',
      locationValue: 'Remote',
      reply: 'Reply',
      replyValue: 'Usually within a day',
      format: 'Format',
      formatValue: 'Product · landing · UI',
    },
    footer: {
      blurb: 'Portfolio — a minimal showcase of projects with room to grow.',
      sections: 'Sections',
      connect: 'Connect',
      made: 'Made calmly and with care',
    },
    lang: {
      label: 'Language',
      ru: 'RU',
      en: 'EN',
    },
  },
} as const

export type Dictionary = (typeof translations)[Locale]
