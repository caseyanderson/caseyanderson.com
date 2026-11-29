const DEFAULT_SITE_URL = 'https://caseyanderson.com'

export const WEBSITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
).replace(/\/$/, '')
