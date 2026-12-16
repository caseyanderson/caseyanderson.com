'use client'

import Image, { type StaticImageData } from 'next/image'
import { useMemo, useRef, useState } from 'react'
import Lightbox, { type ControllerRef, type RenderSlideProps } from 'yet-another-react-lightbox'
import Inline from 'yet-another-react-lightbox/plugins/inline'
import 'yet-another-react-lightbox/styles.css'

type CarouselSlide = {
  image: StaticImageData
  alt: string
}

function SlideImage({ slide, rect }: RenderSlideProps) {
  const width = Math.min(rect.width, (rect.height / (slide.height || 1)) * (slide.width || 1))
  const height = Math.min(rect.height, (rect.width / (slide.width || 1)) * (slide.height || 1))

  return (
    <Image
      src={slide.src}
      alt={slide.alt || ''}
      width={slide.width}
      height={slide.height}
      sizes={`${Math.ceil(width)}px`}
      style={{ width, height, objectFit: 'contain', display: 'block', margin: 0 }}
    />
  )
}

export function ImageCarousel({
  slides,
  label,
  credit,
}: {
  slides: CarouselSlide[]
  label: string
  credit?: string
}) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const controller = useRef<ControllerRef>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const images = useMemo(() => slides.map(({ image, alt }) => ({
    src: image.src,
    width: image.width,
    height: image.height,
    alt,
  })), [slides])

  return (
    <figure style={{ margin: 0 }}>
      <div role="region" aria-roledescription="carousel" aria-label={label}>
        <Lightbox
          plugins={[Inline]}
          slides={images}
          index={index}
          inline={{ style: { aspectRatio: '3 / 2', width: '100%' } }}
          carousel={{ finite: true, padding: 0, spacing: 0, imageFit: 'contain' }}
          controller={{ ref: controller, aria: true }}
          styles={{ container: { backgroundColor: 'transparent' } }}
          on={{ view: ({ index: current }) => setIndex(current) }}
          render={{
            slide: SlideImage,
            buttonPrev: () => null,
            buttonNext: () => null,
            slideContainer: ({ children, slide }) => (
              <button
                ref={slide === images[index] ? trigger : undefined}
                type="button"
                aria-label={`Enlarge image: ${slide.alt}`}
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
                className="flex h-full w-full cursor-pointer items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-500"
              >
                {children}
              </button>
            ),
          }}
        />
        <div className="mt-3 flex items-center justify-between gap-4 text-sm">
          <button
            type="button"
            onClick={() => controller.current?.prev()}
            disabled={index === 0}
            aria-label="Previous photo"
            className="min-h-11 cursor-pointer px-2 text-zinc-300 disabled:cursor-default disabled:opacity-35"
          >
            ← Previous
          </button>
          <span aria-live="polite" aria-atomic="true" className="text-zinc-400">
            Photo {index + 1} of {slides.length}
          </span>
          <button
            type="button"
            onClick={() => controller.current?.next()}
            disabled={index === slides.length - 1}
            aria-label="Next photo"
            className="min-h-11 cursor-pointer px-2 text-zinc-300 disabled:cursor-default disabled:opacity-35"
          >
            Next →
          </button>
        </div>
      </div>
      {credit && (
        <figcaption className="mt-2 text-sm leading-relaxed text-zinc-400">
          {credit}
        </figcaption>
      )}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={images}
        index={index}
        carousel={{ finite: true, imageFit: 'contain' }}
        controller={{ aria: true, closeOnBackdropClick: true }}
        on={{
          view: ({ index: current }) => setIndex(current),
          exited: () => trigger.current?.focus(),
        }}
        render={{ slide: SlideImage }}
      />
    </figure>
  )
}
