import type { Locale } from '../i18n/translations'

type I18nProps = {
  locale: Locale
  ru: React.ReactNode
  en: React.ReactNode
  as?: 'span' | 'div' | 'p' | 'h2' | 'h3'
  className?: string
}

/**
 * Keeps both locales in one grid cell so the box sizes to the larger
 * string, then crossfades — no layout jump on language switch.
 */
export function I18n({
  locale,
  ru,
  en,
  as: Tag = 'span',
  className = '',
}: I18nProps) {
  return (
    <Tag className={`i18n ${className}`.trim()}>
      <span
        className={`i18n__layer${locale === 'ru' ? ' is-on' : ''}`}
        lang="ru"
        aria-hidden={locale !== 'ru'}
      >
        {ru}
      </span>
      <span
        className={`i18n__layer${locale === 'en' ? ' is-on' : ''}`}
        lang="en"
        aria-hidden={locale !== 'en'}
      >
        {en}
      </span>
    </Tag>
  )
}
