import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from './data/projects'
import { I18n } from './components/I18n'
import { translations, type Locale } from './i18n/translations'
import './App.css'

const LANG_KEY = 'portfolio-lang'

const navItems = [
  { href: '#about', key: 'about' as const },
  { href: '#projects', key: 'projects' as const },
  { href: '#process', key: 'process' as const },
  { href: '#contact', key: 'contact' as const },
]

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={`reveal ${className}`.trim()}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'ru' || stored === 'en') return stored
  } catch {
    /* ignore */
  }
  return 'ru'
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('ru')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduce = useReducedMotion()
  const t = translations[locale]
  const ru = translations.ru
  const en = translations.en

  useEffect(() => {
    setLocale(readStoredLocale())
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t.metaTitle
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', t.metaDescription)
    try {
      localStorage.setItem(LANG_KEY, locale)
    } catch {
      /* ignore */
    }
  }, [locale, t.metaDescription, t.metaTitle])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const setLang = (next: Locale) => {
    if (next === locale) return
    setLocale(next)
  }

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav__inner">
          <a className="nav__brand" href="#top" onClick={closeMenu}>
            stanislaw linevich
          </a>
          <ul className={`nav__links${menuOpen ? ' is-open' : ''}`}>
            {navItems.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  <I18n
                    locale={locale}
                    ru={ru.nav[link.key]}
                    en={en.nav[link.key]}
                  />
                </a>
              </li>
            ))}
            <li>
              <div
                className="lang-switch"
                role="group"
                aria-label={t.lang.label}
              >
                <button
                  type="button"
                  className={`lang-switch__btn${locale === 'ru' ? ' is-active' : ''}`}
                  aria-pressed={locale === 'ru'}
                  onClick={() => setLang('ru')}
                >
                  RU
                </button>
                <button
                  type="button"
                  className={`lang-switch__btn${locale === 'en' ? ' is-active' : ''}`}
                  aria-pressed={locale === 'en'}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
              </div>
            </li>
            <li>
              <a className="nav__cta" href="#contact" onClick={closeMenu}>
                <I18n locale={locale} ru={ru.nav.write} en={en.nav.write} />
              </a>
            </li>
          </ul>
          <button
            className="nav__burger"
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              style={
                menuOpen
                  ? { transform: 'translateY(3.25px) rotate(45deg)' }
                  : undefined
              }
            />
            <span style={menuOpen ? { opacity: 0 } : undefined} />
            <span
              style={
                menuOpen
                  ? { transform: 'translateY(-3.25px) rotate(-45deg)' }
                  : undefined
              }
            />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero shell" aria-label={t.hero.aria}>
          <div className="hero__copy">
            <motion.h1
              className="hero__brand"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              stanislaw linevich
            </motion.h1>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <I18n
                as="p"
                className="hero__headline"
                locale={locale}
                ru={ru.hero.headline}
                en={en.hero.headline}
              />
            </motion.div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <I18n
                as="p"
                className="hero__lead"
                locale={locale}
                ru={ru.hero.lead}
                en={en.hero.lead}
              />
            </motion.div>
            <motion.div
              className="hero__actions"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a className="btn btn--primary" href="#projects">
                <I18n
                  locale={locale}
                  ru={ru.hero.viewProjects}
                  en={en.hero.viewProjects}
                />
              </a>
              <a className="btn btn--ghost" href="#contact">
                <I18n
                  locale={locale}
                  ru={ru.hero.contact}
                  en={en.hero.contact}
                />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero__visual"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              className="hero__photo"
              src="/images/hero.jpg"
              alt=""
              loading="eager"
            />
            <div className="hero__visual-plane" />
            <div className="hero__mark">SL</div>
          </motion.div>
        </section>

        <section className="section" id="about">
          <div className="shell">
            <Reveal>
              <div className="section__head">
                <I18n
                  as="p"
                  className="section__eyebrow"
                  locale={locale}
                  ru={ru.about.eyebrow}
                  en={en.about.eyebrow}
                />
                <I18n
                  as="h2"
                  className="section__title"
                  locale={locale}
                  ru={ru.about.title}
                  en={en.about.title}
                />
              </div>
            </Reveal>
            <div className="about__grid">
              <Reveal className="about__body">
                <I18n
                  as="p"
                  locale={locale}
                  ru={ru.about.p1}
                  en={en.about.p1}
                />
                <I18n
                  as="p"
                  locale={locale}
                  ru={ru.about.p2}
                  en={en.about.p2}
                />
                <div className="i18n about__tags-slot">
                  <div
                    className={`i18n__layer about__tags${locale === 'ru' ? ' is-on' : ''}`}
                    lang="ru"
                    aria-hidden={locale !== 'ru'}
                  >
                    {ru.about.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`i18n__layer about__tags${locale === 'en' ? ' is-on' : ''}`}
                    lang="en"
                    aria-hidden={locale !== 'en'}
                  >
                    {en.about.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="about__panel">
                  <img
                    className="about__photo"
                    src="/images/about.jpg"
                    alt=""
                    loading="lazy"
                  />
                  <I18n
                    className="about__panel-label"
                    locale={locale}
                    ru={ru.about.panel}
                    en={en.about.panel}
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="shell">
            <Reveal>
              <div className="section__head">
                <I18n
                  as="p"
                  className="section__eyebrow"
                  locale={locale}
                  ru={ru.projects.eyebrow}
                  en={en.projects.eyebrow}
                />
                <I18n
                  as="h2"
                  className="section__title"
                  locale={locale}
                  ru={ru.projects.title}
                  en={en.projects.title}
                />
                <I18n
                  as="p"
                  className="section__text"
                  locale={locale}
                  ru={ru.projects.text}
                  en={en.projects.text}
                />
              </div>
            </Reveal>
            <div className="projects__grid">
              {projects.map((project, index) => {
                const body = (
                  <>
                    <div className="project__media">
                      {project.image ? (
                        <img
                          className="project__cover"
                          src={project.image}
                          alt={project.title[locale]}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="project__swatch"
                          style={{
                            background: `linear-gradient(145deg, ${project.accent}, color-mix(in srgb, ${project.accent} 55%, #dfe8e1))`,
                          }}
                        />
                      )}
                      <span className="project__year">{project.year}</span>
                    </div>
                    <div className="project__body">
                      <I18n
                        as="h3"
                        className="project__title"
                        locale={locale}
                        ru={project.title.ru}
                        en={project.title.en}
                      />
                      <I18n
                        as="p"
                        className="project__summary"
                        locale={locale}
                        ru={project.summary.ru}
                        en={project.summary.en}
                      />
                      <div className="project__tags">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <I18n
                        className="project__link"
                        locale={locale}
                        ru={
                          project.href ? ru.projects.open : ru.projects.soon
                        }
                        en={
                          project.href ? en.projects.open : en.projects.soon
                        }
                      />
                    </div>
                  </>
                )

                return (
                  <Reveal key={project.id} delay={index * 0.06}>
                    {project.href ? (
                      <a
                        className="project"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {body}
                      </a>
                    ) : (
                      <article className="project">{body}</article>
                    )}
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="shell">
            <Reveal>
              <div className="section__head">
                <I18n
                  as="p"
                  className="section__eyebrow"
                  locale={locale}
                  ru={ru.process.eyebrow}
                  en={en.process.eyebrow}
                />
                <I18n
                  as="h2"
                  className="section__title"
                  locale={locale}
                  ru={ru.process.title}
                  en={en.process.title}
                />
                <I18n
                  as="p"
                  className="section__text"
                  locale={locale}
                  ru={ru.process.text}
                  en={en.process.text}
                />
              </div>
            </Reveal>
            <div className="process__grid">
              {ru.process.steps.map((step, index) => (
                <Reveal key={step.n} delay={index * 0.05}>
                  <article className="process__card">
                    <span className="process__n">{step.n}</span>
                    <I18n
                      as="h3"
                      className="process__title"
                      locale={locale}
                      ru={ru.process.steps[index].title}
                      en={en.process.steps[index].title}
                    />
                    <I18n
                      as="p"
                      className="process__text"
                      locale={locale}
                      ru={ru.process.steps[index].text}
                      en={en.process.steps[index].text}
                    />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="shell">
            <Reveal>
              <div className="contact__panel">
                <div>
                  <I18n
                    as="h2"
                    className="contact__title"
                    locale={locale}
                    ru={ru.contact.title}
                    en={en.contact.title}
                  />
                  <I18n
                    as="p"
                    className="contact__text"
                    locale={locale}
                    ru={ru.contact.text}
                    en={en.contact.text}
                  />
                  <div className="contact__actions">
                    <a
                      className="btn btn--primary"
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=stanislaw.linevich.dev@gmail.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <I18n
                        locale={locale}
                        ru={ru.contact.email}
                        en={en.contact.email}
                      />
                    </a>
                    <a
                      className="btn btn--ghost"
                      href="https://t.me/asukahizena"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Telegram
                    </a>
                  </div>
                </div>
                <div className="contact__aside">
                  <div className="contact__row">
                    <I18n
                      locale={locale}
                      ru={ru.contact.location}
                      en={en.contact.location}
                    />
                    <I18n
                      locale={locale}
                      ru={ru.contact.locationValue}
                      en={en.contact.locationValue}
                    />
                  </div>
                  <div className="contact__row">
                    <I18n
                      locale={locale}
                      ru={ru.contact.reply}
                      en={en.contact.reply}
                    />
                    <I18n
                      locale={locale}
                      ru={ru.contact.replyValue}
                      en={en.contact.replyValue}
                    />
                  </div>
                  <div className="contact__row">
                    <I18n
                      locale={locale}
                      ru={ru.contact.format}
                      en={en.contact.format}
                    />
                    <I18n
                      locale={locale}
                      ru={ru.contact.formatValue}
                      en={en.contact.formatValue}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div>
            <p className="footer__brand">stanislaw linevich</p>
            <I18n
              as="p"
              className="footer__blurb"
              locale={locale}
              ru={ru.footer.blurb}
              en={en.footer.blurb}
            />
          </div>
          <div className="footer__col">
            <I18n
              as="h3"
              locale={locale}
              ru={ru.footer.sections}
              en={en.footer.sections}
            />
            <ul>
              {navItems.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    <I18n
                      locale={locale}
                      ru={ru.nav[link.key]}
                      en={en.nav[link.key]}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <I18n
              as="h3"
              locale={locale}
              ru={ru.footer.connect}
              en={en.footer.connect}
            />
            <ul>
              <li>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=stanislaw.linevich.dev@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Email
                </a>
              </li>
              <li>
                <a href="https://t.me/asukahizena" target="_blank" rel="noreferrer">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} stanislaw linevich</span>
          <I18n
            locale={locale}
            ru={ru.footer.made}
            en={en.footer.made}
          />
        </div>
      </footer>
    </>
  )
}
