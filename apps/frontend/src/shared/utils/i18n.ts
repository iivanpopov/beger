import ky from 'ky'

import type { Locale } from '@/providers'

export async function loadLocale(locale: Locale) {
  return (await ky.get(`/locales/${locale}.json`).json()) as Record<string, string>
}
