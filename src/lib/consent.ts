export type Consent = 'granted' | 'denied'

const STORAGE_KEY = 'analytics-consent'
const CHANGE_EVENT = 'analytics-consent-change'
// Ask again after 6 months, as recommended by the CNIL
const VALIDITY_MS = 182 * 24 * 60 * 60 * 1000

export function getConsent(): Consent | null {
  try {
    const { value, date } = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') ?? {}
    if (value !== 'granted' && value !== 'denied') return null
    return Date.now() - date < VALIDITY_MS ? value : null
  } catch {
    return null
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, date: Date.now() }))
  } catch {
    // Storage unavailable: no consent is recorded, so Analytics stays off
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/** Clears the choice and the Analytics cookies, then reloads so the banner shows again. */
export function resetConsent() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing stored
  }
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!name.startsWith('_ga')) continue
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname}`
  }
  location.reload()
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback)
  return () => window.removeEventListener(CHANGE_EVENT, callback)
}
