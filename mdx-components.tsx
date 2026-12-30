import type { MDXComponents } from 'mdx/types'
import type { CSSProperties } from 'react'
import Image, { type StaticImageData } from 'next/image'
import { SiteLink } from '@/components/site-link'
import { ImageCarousel } from '@/components/image-carousel'
import { ReleaseGrid } from '@/components/release-grid'

function Cover({
  image,
  alt,
  caption,
}: {
  image: StaticImageData
  alt: string
  caption?: string
}) {
  if (!alt.trim()) {
    throw new Error('Add descriptive alt text to Cover.')
  }

  return (
    <figure style={{ margin: 0 }}>
      <Image
        src={image}
        alt={alt}
        sizes="(max-width: 640px) calc(100vw - 32px), 608px"
        style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
      />
      {caption && (
        <figcaption className="mt-2 text-sm leading-relaxed text-zinc-400">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

type VideoProps = {
  src: string
  title: string
  width?: CSSProperties['width']
  height?: CSSProperties['height']
}

function VideoEmbed({
  src,
  title,
  width = '100%',
  height = 'auto',
  allow = 'fullscreen',
}: VideoProps & { allow?: string }) {
  if (!title?.trim())
    throw new Error(`Add a descriptive title to video "${src}".`)
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      style={{
        width,
        height,
        maxWidth: '100%',
        border: 0,
        aspectRatio: '16 / 9',
        display: 'block',
      }}
      allow={allow}
    />
  )
}

function YouTube(props: VideoProps) {
  return <VideoEmbed {...props} />
}

function Vimeo({ src, ...props }: VideoProps) {
  const url = new URL(src)
  for (const parameter of ['title', 'byline', 'portrait']) {
    if (!url.searchParams.has(parameter)) {
      url.searchParams.set(parameter, '0')
    }
  }

  return (
    <VideoEmbed
      {...props}
      src={url.toString()}
      allow="autoplay; fullscreen; picture-in-picture"
    />
  )
}

function Bandcamp({
  album,
  track,
  width = '100%',
  height = 120,
  title,
  artwork = 'none',
}: {
  album?: string | number
  track?: string | number
  width?: CSSProperties['width']
  height?: number
  title: string
  artwork?: 'none' | 'small' | 'large'
}) {
  if (!title?.trim()) throw new Error('Add a descriptive title to Bandcamp.')
  if (!album && !track) {
    return <div>Error: Please provide either an album or a track ID.</div>
  }
  const recording = album ? `album=${album}` : `track=${track}`
  const src = `https://bandcamp.com/EmbeddedPlayer/${recording}/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=${artwork}/transparent=true/`

  return (
    <iframe
      src={src}
      height={height}
      title={`Bandcamp ${album ? 'Album' : 'Track'}: ${title}`}
      loading="lazy"
      style={{ width, maxWidth: '100%', border: 0, display: 'block' }}
      allowFullScreen
    />
  )
}

function Audio({ src, title }: { src: string; title: string }) {
  if (!title.trim()) throw new Error('Add a descriptive title to Audio.')

  return (
    <audio
      src={src}
      controls
      preload="metadata"
      aria-label={title}
      className="block w-full"
    >
      <SiteLink href={src} download>
        Download {title}
      </SiteLink>
    </audio>
  )
}

const components = {
  a: SiteLink,
  Cover,
  Carousel: ImageCarousel,
  ReleaseGrid,
  YouTube,
  Vimeo,
  Bandcamp,
  Audio,
} satisfies MDXComponents

export function useMDXComponents(): MDXComponents {
  return components
}
