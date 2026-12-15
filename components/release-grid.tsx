import Image, { type StaticImageData } from 'next/image'
import { SiteLink } from '@/components/site-link'

type Release = {
  number: string
  title: string
  image: StaticImageData
  alt: string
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
    <section aria-labelledby="release-grid-heading">
      <h2 id="release-grid-heading" className="sr-only">
        {label}
      </h2>
      <ul className="m-0 grid list-none grid-cols-2 gap-1 p-0 md:grid-cols-3">
        {releases.map((release) => (
          <li key={release.number}>
            <SiteLink
              href={release.href}
              className="group block"
              showNewTabIndicator={false}
              aria-label={`${release.number} ${release.title}`}
            >
              <span className="block aspect-square">
                <Image
                  src={release.image}
                  alt={release.alt}
                  className="h-full w-full object-contain transition-opacity group-hover:opacity-80"
                  sizes="(max-width: 767px) 50vw, 33vw"
                />
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
