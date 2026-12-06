// First-touch marketing attribution, kept for this browser session and sent with
// the contact form, so a lead can later be credited to the ad click that brought
// it (Google Ads offline conversions). Mirrors the booking site's lib/attribution.ts.

const KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'msclkid',
]
const STORAGE_KEY = 'ht_attribution'

function readCookie(name) {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return m ? decodeURIComponent(m[1]) : ''
}

/** Call once on page load: the landing page's ad parameters are gone after the first navigation. */
export function captureAttribution() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    /* storage unavailable: fall through */
  }
  const params = new URLSearchParams(window.location.search)
  const a = {}
  for (const k of KEYS) {
    const v = params.get(k)
    if (v) a[k] = v
  }
  if (document.referrer && !document.referrer.startsWith(window.location.origin)) a.referrer = document.referrer
  a.landing_page = window.location.href
  a.lang = navigator.language || ''
  try {
    a.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    /* ignore */
  }
  a.first_seen = new Date().toISOString()
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(a))
  } catch {
    /* ignore */
  }
  return a
}

/** At submit time: the first touch plus Google's click cookie, which the tag manager sets after landing. */
export function currentAttribution() {
  const a = { ...captureAttribution() }
  const gclAw = readCookie('_gcl_aw')
  if (gclAw) a.gcl_aw = gclAw
  return a
}
