# Editing the portfolio

For setup and local checks, see [README.md](./README.md).

## Add or edit a project

Each project lives at `app/work/<slug>/page.mdx`. The folder name becomes its URL,
for example `/work/kaos-kids`. Use lowercase, hyphen-separated names for new pages.
Keep existing slugs unchanged so old links continue to work.

```mdx
---
title: Project title
description: A short description for the homepage
order: 1
tags: [Sound, Technology]
---

import { getWorkMetadata } from '@/lib/get-work'
import cover from '@/public/images/project.jpg'

export const metadata = getWorkMetadata('your-project-slug')

# Project title

Your content here.

## A section within the project

<Cover image={cover} alt="A description of the image" />
```

Lower `order` numbers appear first on the homepage. The homepage and sitemap
automatically discover project folders; there is no separate list to maintain.
Use your folder name in `getWorkMetadata('your-project-slug')`. This exports
Next.js page metadata using the existing frontmatter title and description,
so the browser tab/search metadata and homepage list share one source.
The root layout adds the `| Casey Anderson` suffix through a title template.
Frontmatter is not displayed as page content.

### Homepage tag filters

Optional `tags` are a YAML list in each project's frontmatter. Supported labels,
in filter order, are Sound, Education, Community, Production, Technology,
Publishing, and Writing. These labels are defined in `lib/work-tags.ts`.
Unsupported labels cause a build error; projects without tags still appear
under All.

The homepage starts with All selected. Selecting a tag filters the existing list
without changing project order. Selecting All or clicking the active tag again
restores the full list. Filters with no matching projects are omitted.
Labels display in lowercase. Below 640px, a labeled native select replaces the
tag buttons; both controls share the same selection when the viewport changes.
The prototype uses local React state, so the selection is not saved in the URL
and resets on a full page reload.

Project files are read on the server. Only the interactive work list is a Client
Component (`components/work-list.tsx`), receiving serializable project metadata.
The filter follows the Next.js 15 Server/Client Component guidance, React's
derived-list state pattern, and WAI-ARIA toggle-button semantics:

- https://nextjs.org/docs/15/app/getting-started/server-and-client-components
- https://react.dev/learn/thinking-in-react
- https://www.w3.org/WAI/ARIA/apg/patterns/button/

Use one `#` heading for the project title, `##` for sections, and `###` for
subsections. Their visual sizes and spacing are controlled by
`app/work/layout.tsx`, not by the browser's default heading sizes.

## Add an image

1. Put the original in `public/images`.
2. Import it directly in the MDX page.
3. Use `<Cover image={cover} alt="A description" />` in the page. Use `alt=""`
   only for decorative images.

Static imports supply the real width and height, preventing layout jumps.
Next.js generates responsive optimized images on demand; SVGs stay as SVGs.
The first request for a new optimized image may take longer than later requests.
Original files remain available under their `/images/...` URLs.

If an image needs a corrected size because of EXIF orientation, spread the
import where it is used:

```mdx
<Cover
  image={{ ...cover, width: 3000, height: 4000 }}
  alt="A description of the image"
/>
```

## Image carousel

Use `<Carousel>` when a project needs several related photos in one place.
Import each image directly in the MDX page and pass an explicit `slides` array.

```mdx
import first from '@/public/images/project/first.jpg'
import second from '@/public/images/project/second.jpg'

<Carousel
  label="Project photographs"
  credit="Photographs by Name"
  slides={[
    { image: first, alt: 'A description of the first photo' },
    { image: second, alt: 'A description of the second photo' }
  ]}
/>
```

- `label` is required and names the carousel region for screen readers.
- `slides` must be an explicit array of imported images with alternative text.
- `credit` is optional and appears below the controls as a small caption.
- The carousel uses Embla Carousel for scroll behavior. Viewers can use the
  Previous and Next buttons, or left and right arrow keys when the photo area
  has focus.
- Slides use a 3:2 frame with `object-fit: contain`, so images are not cropped.
- The carousel does not autoplay.

## Release grid

Use `<ReleaseGrid>` for a grid of linked release covers. Import each cover in
the MDX page and pass it in the `releases` array.

```mdx
<ReleaseGrid
  label="Release catalog"
  releases={[
    {
      number: 'awp001',
      title: 'Release title',
      image: cover,
      alt: 'Cover of awp001, Release title',
      href: 'https://example.com/release'
    }
  ]}
/>
```

The component adds a visually hidden section heading and list semantics.

## Embed media

```mdx
<YouTube src="https://www.youtube.com/embed/VIDEO_ID" title="Video title" />

<Vimeo src="https://player.vimeo.com/video/VIDEO_ID" title="Video title" />

<Bandcamp album="ALBUM_ID" title="Album title" />

<Bandcamp track="TRACK_ID" title="Track title" />
```

Embeds load lazily to avoid fetching every third-party player immediately.
They still need internet access, even when the site runs locally.
Every player needs a descriptive `title` identifying its content for screen
readers. Video dimensions are controlled through CSS (16:9 by default).
Bandcamp's optional `height` is a numeric pixel value, for example `height={120}`.

## Links

Normal Markdown links to internal pages use Next.js navigation in the same tab.
External HTTP(S) links open in a new tab. Section anchors, email links, and
telephone links retain normal browser behavior. Link titles and other anchor
attributes are preserved; explicit `target` values override the default.

## Before publishing

Run `npm run lint`, `npm run typecheck`, and `npm run build`.
Preview with `npm start` (or `npm start -- --port 3002` alongside development),
then run `npm run test:smoke -- http://localhost:3002`.
Check the mobile layout in a browser before deployment. The site is dark-only,
so it should look identical with the OS set to light or dark.
