import Image from 'next/image'
import { SiteLink } from '@/components/site-link'
import { WORK_IMAGES } from '@/lib/work-images'

type Release = {
  number: string
  title: string
  src: string
  href: string
}

export function ReleaseGrid({
  label,
  releases,
}: {
  label: string
  releases: Release[]
}) {
  if (!label.trim() || !releases.length) {
    throw new Error('Add a label and releases to ReleaseGrid.')
  }

  return (
    <div
      aria-label={label}
      className="grid grid-cols-2 gap-1 md:grid-cols-3"
    >
      {releases.map((release) => {
        const image = WORK_IMAGES[release.src]
        if (!image) {
          throw new Error(
            `Register "${release.src}" in lib/work-images.ts before using ReleaseGrid.`,
          )
        }

        return (
          <div key={release.src}>
            <SiteLink
              href={release.href}
              className="group block"
              aria-label={`${release.number} ${release.title}, opens the a wave release page`}
            >
              <span className="block aspect-square">
                <Image
                  src={image.image}
                  alt={image.alt}
                  className="h-full w-full object-contain transition-opacity group-hover:opacity-80"
                  sizes="(max-width: 767px) 50vw, 33vw"
                />
              </span>
            </SiteLink>
          </div>
        )
      })}
    </div>
  )
}
