import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { aboutTranslations } from './about-translations.en'

export type AboutLocale = 'zh' | 'en'
const STORAGE_KEY = 'about_locale'
const translations: Record<string, string> = Object.assign(Object.create(null), ...Object.values(aboutTranslations))

export function resolveAboutLocale(preferred?: string | null, browserLanguage?: string): AboutLocale {
  if (preferred === 'zh' || preferred === 'en') return preferred
  const first = browserLanguage?.split(',')[0]?.trim().split(';')[0]?.toLowerCase()
  return !first || /^zh(?:[-_]|$)/.test(first) ? 'zh' : 'en'
}

function decodeText(value: string) {
  return value.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
}
const defaultContext = {
  locale: 'zh' as AboutLocale,
  setLocale: (_locale: AboutLocale) => {},
  t: (value: string) => decodeText(value),
  localize: <T,>(value: T): T => value
}
const AboutContext = createContext(defaultContext)

export function AboutLocaleProvider({ initialLocale, children }: { initialLocale: AboutLocale; children: ReactNode }) {
  const [locale, updateLocale] = useState(initialLocale)
  useEffect(() => {
    let stored: string | null = null
    try { stored = window.localStorage.getItem(STORAGE_KEY) } catch {}
    const cookie = document.cookie.split(';').map(value => value.trim()).find(value => value.startsWith(STORAGE_KEY + '='))?.split('=')[1]
    updateLocale(resolveAboutLocale(stored === 'zh' || stored === 'en' ? stored : cookie, navigator.languages?.[0] || navigator.language))
  }, [])
  useEffect(() => {
    const prior = document.documentElement.lang
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    return () => { document.documentElement.lang = prior }
  }, [locale])
  const setLocale = useCallback((next: AboutLocale) => {
    updateLocale(next)
    try { window.localStorage.setItem(STORAGE_KEY, next) } catch {}
    document.cookie = STORAGE_KEY + '=' + next + '; Path=/about; Max-Age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '')
  }, [])
  const value = useMemo(() => {
    const t = (text: string): string => {
      if (locale === 'zh') return decodeText(text)
      const key = text.trim()
      const translated = translations[key]
      if (translated === undefined) return decodeText(text)
      const localized = text.replace(key, translated)
      return /:$/.test(translated) && !/\s$/.test(localized) ? localized + " " : localized
    }
    const cache = new WeakMap<object, unknown>()
    function localize<T>(input: T): T {
      if (locale === 'zh') return input
      if (typeof input === 'string') return t(input) as T
      if (input === null || typeof input !== 'object') return input
      if (cache.has(input)) return cache.get(input) as T
      const result = Array.isArray(input)
        ? input.map(localize)
        : Object.fromEntries(Object.entries(input).map(([key, child]) => [key, localize(child)]))
      cache.set(input, result)
      return result as T
    }
    return { locale, setLocale, t, localize }
  }, [locale, setLocale])
  return <AboutContext.Provider value={value}>{children}</AboutContext.Provider>
}

export function useAboutTranslation() { return useContext(AboutContext) }
