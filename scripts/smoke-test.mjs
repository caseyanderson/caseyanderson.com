import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { performance } from 'node:perf_hooks'
import matter from 'gray-matter'

const base = new URL(process.argv[2] || 'http://localhost:3000')
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://caseyanderson.com'
).replace(/\/$/, '')
const siteOrigin = new URL(siteUrl).origin
const workDirectory = new URL('../app/work/', import.meta.url)
const slugs = (await readdir(workDirectory, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
const checkedImages = new Set()

function decodeHtml(value) {
  return value
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')
}

function checkLinks(html, path) {
  for (const [anchor, href] of html.matchAll(
    /<a\b[^>]*\bhref="([^"]*)"[^>]*>/g,
  )) {
    const url = new URL(decodeHtml(href), siteUrl)
    const external =
      /^https?:$/.test(url.protocol) && url.origin !== siteOrigin
    if (external) {
      assert.match(
        anchor,
        /\btarget="_blank"/,
        `${path}: external link needs a new tab`,
      )
      const rel = anchor.match(/\brel="([^"]*)"/)?.[1].split(/\s+/) || []
      assert.ok(rel.includes('noopener') && rel.includes('noreferrer'))
    } else {
      assert.doesNotMatch(
        anchor,
        /\btarget="_blank"/,
        `${path}: internal/email/anchor link should not open a new tab`,
      )
    }
  }
}

function checkHeadingHierarchy(html, path) {
  const headings = [...html.matchAll(/<h([1-6])(?:\s[^>]*)?>/g)].map((match) =>
    Number(match[1]),
  )
  assert.equal(headings[0], 1, `${path}: first heading must be h1`)
  assert.equal(
    headings.filter((level) => level === 1).length,
    1,
    `${path}: page must have exactly one h1`,
  )
  headings.forEach((level, index) => {
    if (index > 0) {
      assert.ok(
        level <= headings[index - 1] + 1,
        `${path}: skipped heading level`,
      )
    }
  })
}

function countComponentImages(mdx, component) {
  const blocks = [
    ...mdx.matchAll(new RegExp(`<${component}\\b[\\s\\S]*?/>`, 'g')),
  ]
  return blocks.reduce(
    (total, [block]) =>
      total + [...block.matchAll(/\bimage[:=]/g)].length,
    0,
  )
}

async function get(path) {
  const start = performance.now()
  const response = await fetch(new URL(path, base))
  const text = await response.text()
  assert.equal(response.status, 200, `${path}: expected HTTP 200`)
  console.log(`${path}: ${Math.round(performance.now() - start)} ms`)
  return text
}

const home = await get('/')
checkLinks(home, '/')
checkHeadingHierarchy(home, '/')
assert.ok(home.includes('Casey Anderson'), 'Homepage title is missing')
const homeCanonical = home.match(/rel="canonical" href="([^"]+)"/)?.[1]
assert.ok(
  homeCanonical === siteUrl || homeCanonical === `${siteUrl}/`,
  'Homepage canonical is missing or uses the wrong URL',
)
assert.ok(
  !home.includes('filter:blur(8px)'),
  'Homepage content is hidden by an entrance animation',
)
assert.ok(home.includes('href="/about"'), 'Homepage about link is missing')
assert.ok(
  home.includes('name="color-scheme" content="dark"'),
  'Homepage color-scheme is not dark',
)
assert.ok(
  !home.includes('Switch to Light theme'),
  'Theme switch is still present',
)

const ogImage = home.match(/property="og:image" content="([^"]+)"/)?.[1]
assert.equal(
  decodeHtml(ogImage ?? ''),
  `${siteUrl}/og.jpg`,
  'Homepage og:image is missing or uses the wrong URL',
)
assert.ok(
  home.includes('property="og:image:width" content="1200"'),
  'Homepage og:image width is missing',
)
assert.ok(
  home.includes('property="og:image:height" content="630"'),
  'Homepage og:image height is missing',
)
assert.ok(
  home.includes(
    'property="og:image:alt" content="Casey Anderson demonstrates a white mask while addressing the workshop"',
  ),
  'Homepage og:image alt is missing',
)
const twitterImage = home.match(
  /name="twitter:image" content="([^"]+)"/,
)?.[1]
assert.equal(
  decodeHtml(twitterImage ?? ''),
  `${siteUrl}/og.jpg`,
  'Homepage twitter:image is missing or uses the wrong URL',
)
const ogResponse = await fetch(new URL('/og.jpg', base))
assert.equal(ogResponse.status, 200, '/og.jpg: expected HTTP 200')
assert.equal(
  ogResponse.headers.get('content-type'),
  'image/jpeg',
  '/og.jpg: expected image/jpeg',
)
await ogResponse.arrayBuffer()

const about = await get('/about')
checkLinks(about, '/about')
checkHeadingHierarchy(about, '/about')
const aboutTitle = about.match(/<title>([^<]*)<\/title>/)?.[1]
assert.equal(decodeHtml(aboutTitle ?? ''), 'about | Casey Anderson')
const aboutDescription = about.match(
  /<meta name="description" content="([^"]*)"/,
)?.[1]
assert.equal(
  decodeHtml(aboutDescription ?? ''),
  'Biography and background for Casey Anderson',
)
assert.ok(
  about.includes(`rel="canonical" href="${siteUrl}/about"`),
  '/about: canonical is missing',
)
assert.ok(about.includes('>about</h1>'), '/about: lowercase heading is missing')
assert.ok(
  about.includes('Photograph by Elizabeth Flores'),
  '/about: photo credit is missing',
)
assert.ok(
  about.includes('DCA Cultural Trailblazer'),
  '/about: DCA recognition is missing',
)
assert.ok(about.includes('2025'), '/about: DCA year is missing')
const aboutBioLinks = [
  'https://culture.lacity.gov/programs-and-initiatives/dca-cultural-trailblazers-2025',
  'https://www.gototradeschool.org/en',
  'https://betalevel.com/',
  'https://machineproject.com/',
  'https://www.matenwa.org/',
  'https://www.awave.la/en',
  'https://www.kaosnetworkz.com/',
]
for (const href of aboutBioLinks) {
  assert.ok(about.includes(`href="${href}"`), `/about: missing link ${href}`)
}
const aboutImage = about.match(/<img\b[^>]*>/)?.[0]
assert.ok(aboutImage, '/about: image is missing')
assert.match(
  aboutImage,
  /alt="Casey Anderson demonstrates a white mask while addressing the workshop"/,
  '/about: image alt text is missing',
)
assert.match(aboutImage, /\bwidth="\d+"/, '/about: image missing width')
assert.match(aboutImage, /\bheight="\d+"/, '/about: image missing height')
const aboutImageSrc = aboutImage
  .match(/\bsrc="([^"]+)"/)?.[1]
  .replaceAll('&amp;', '&')
assert.ok(aboutImageSrc, '/about: image missing src')
const aboutImageResponse = await fetch(new URL(aboutImageSrc, base), {
  headers: { Accept: 'image/webp' },
})
assert.equal(aboutImageResponse.status, 200, `Image failed: ${aboutImageSrc}`)
assert.match(
  aboutImageResponse.headers.get('content-type') || '',
  /^image\//,
)
checkedImages.add(aboutImageSrc)

for (const slug of slugs) {
  assert.ok(home.includes(`/work/${slug}`), `Homepage link missing: ${slug}`)
  const path = `/work/${slug}`
  const html = await get(path)
  checkLinks(html, path)
  const mdx = await readFile(new URL(`${slug}/page.mdx`, workDirectory), 'utf8')
  const { data } = matter(mdx)
  assert.ok(html.includes('<main'), `${path}: missing main content`)
  assert.ok(
    !html.includes('Bandcamp iframe src:'),
    `${path}: debug logging in output`,
  )
  assert.ok(
    !html.includes('---\ntitle:'),
    `${path}: frontmatter leaked into content`,
  )
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const description = html.match(
    /<meta name="description" content="([^"]*)"/,
  )?.[1]
  assert.ok(title, `${path}: missing page title`)
  assert.ok(description, `${path}: missing page description`)
  assert.equal(decodeHtml(title), `${data.title} | Casey Anderson`)
  assert.equal(decodeHtml(description), data.description)
  assert.ok(
    html.includes(`rel="canonical" href="${siteUrl}${path}"`),
    `${path}: canonical is missing`,
  )

  checkHeadingHierarchy(html, path)

  const expectedCovers = countComponentImages(mdx, 'Cover')
  const expectedCarouselSlides = countComponentImages(mdx, 'Carousel')
  const expectedReleaseImages = countComponentImages(mdx, 'ReleaseGrid')
  const expectedImages =
    expectedCovers + expectedCarouselSlides + expectedReleaseImages
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0])
  assert.equal(
    images.length,
    expectedImages,
    `${path}: unexpected image count`,
  )
  if (expectedCarouselSlides) {
    assert.match(html, /aria-roledescription="carousel"/)
    assert.match(html, /aria-label="Previous photo"/)
    assert.match(html, /aria-label="Next photo"/)
  }
  for (const image of images) {
    assert.match(
      image,
      /\balt="[^"]*"/,
      `${path}: image missing alternative text`,
    )
    assert.match(image, /\bwidth="\d+"/, `${path}: image missing width`)
    assert.match(image, /\bheight="\d+"/, `${path}: image missing height`)
    const src = image.match(/\bsrc="([^"]+)"/)?.[1].replaceAll('&amp;', '&')
    assert.ok(src, `${path}: image missing src`)
    if (!checkedImages.has(src)) {
      const response = await fetch(new URL(src, base), {
        headers: { Accept: 'image/webp' },
      })
      assert.equal(response.status, 200, `Image failed: ${src}`)
      assert.match(response.headers.get('content-type') || '', /^image\//)
      const bytes = (await response.arrayBuffer()).byteLength
      console.log(`  image: ${Math.round(bytes / 1024)} KB`)
      checkedImages.add(src)
    }
  }

  const expectedEmbeds = [...mdx.matchAll(/<(?:YouTube|Vimeo|Bandcamp)\b/g)]
    .length
  const frames = [...html.matchAll(/<iframe\b[^>]*>/g)]
  assert.equal(frames.length, expectedEmbeds, `${path}: unexpected embed count`)
  for (const [frame] of frames) {
    assert.match(frame, /\bloading="lazy"/, `${path}: embed is not lazy-loaded`)
    assert.match(frame, /\btitle="[^"]+"/, `${path}: embed missing title`)
    assert.doesNotMatch(
      frame,
      /\btitle="(?:Embedded content|Vimeo Video|Bandcamp (?:Album|Track): Bandcamp Player)"/,
      `${path}: generic embed title`,
    )
    for (const [, attribute, value] of frame.matchAll(
      /\b(width|height)="([^"]*)"/g,
    )) {
      assert.match(value, /^\d+$/, `${path}: invalid iframe ${attribute}`)
    }
  }
}

const sitemap = await get('/sitemap.xml')
assert.ok(sitemap.includes(siteUrl), 'Sitemap has wrong domain')
assert.ok(!sitemap.includes('nim-fawn'), 'Sitemap references template')
assert.ok(
  sitemap.includes(`${siteUrl}/about</loc>`),
  'Sitemap entry missing: about',
)
for (const slug of slugs) {
  assert.ok(
    sitemap.includes(`/work/${slug}</loc>`),
    `Sitemap entry missing: ${slug}`,
  )
}
const robots = await get('/robots.txt')
assert.ok(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`))
const redirect = await fetch(new URL('/blog/kaos-kids', base), {
  redirect: 'manual',
})
assert.equal(redirect.status, 308)
assert.equal(
  new URL(redirect.headers.get('location'), base).pathname,
  '/work/kaos-kids',
)
const missing = await fetch(new URL('/work/this-page-does-not-exist', base))
assert.equal(missing.status, 404)
console.log(
  `Passed: homepage, about page, ${slugs.length} projects, frontmatter metadata, heading hierarchy, ${checkedImages.size} images, descriptive embeds with valid dimensions, canonical URLs, sitemap, robots, redirect, and 404.`,
)
