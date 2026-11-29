'use client'

import Image, { type StaticImageData } from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'
import type { KeyboardEvent } from 'react'

type CarouselSlide = {
  image: StaticImageData
  alt: string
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
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start' })
  const [index, setIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setIndex(emblaApi.selectedScrollSnap())
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect).on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect).off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollPrev()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollNext()
    }
  }

  return (
    <figure style={{ margin: 0 }}>
      <div role="region" aria-roledescription="carousel" aria-label={label}>
        <div
          ref={emblaRef}
          tabIndex={0}
          aria-label="Photos; use left and right arrow keys to browse"
          className="overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500"
          onKeyDown={onKeyDown}
        >
          <div className="flex">
            {slides.map((slide, slideIndex) => (
              <div
                key={slide.image.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slideIndex + 1} of ${slides.length}`}
                className="aspect-[3/2] min-w-0 flex-[0_0_100%]"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  loading="lazy"
                  sizes="(max-width: 640px) calc(100vw - 32px), 608px"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                    margin: 0,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 text-sm">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous photo"
            className="min-h-11 cursor-pointer px-2 text-zinc-700 disabled:cursor-default disabled:opacity-35 dark:text-zinc-300"
          >
            ← Previous
          </button>
          <span
            aria-live="polite"
            aria-atomic="true"
            className="text-zinc-500 dark:text-zinc-400"
          >
            Photo {index + 1} of {slides.length}
          </span>
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next photo"
            className="min-h-11 cursor-pointer px-2 text-zinc-700 disabled:cursor-default disabled:opacity-35 dark:text-zinc-300"
          >
            Next →
          </button>
        </div>
      </div>
      {credit && (
        <figcaption className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {credit}
        </figcaption>
      )}
    </figure>
  )
}
