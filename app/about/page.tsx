import type { Metadata } from 'next'
import Image from 'next/image'
import { ConnectSection } from '@/components/connect-section'
import { SiteLink } from '@/components/site-link'
import aboutPhoto from '@/public/images/illuminated-heritage-masks/dsc04865.jpg'

export const metadata: Metadata = {
  title: 'about',
  description: 'Biography and background for Casey Anderson',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <article>
      <h1>about</h1>

      <figure style={{ margin: 0 }}>
        <Image
          src={aboutPhoto}
          alt="Casey Anderson demonstrates a white mask while addressing the workshop"
          sizes="(max-width: 640px) calc(100vw - 32px), 608px"
          style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
        />
        <figcaption className="mt-2 text-sm leading-relaxed text-zinc-400">
          Photograph by Elizabeth Flores
        </figcaption>
      </figure>

      <p>
        Casey Anderson (they / them) is designing and repurposing technologies to
        activate participatory practice, primarily involving explorations of
        sound, in diverse cultures and communities. Performances, exhibitions,
        and residencies include MOCA - Los Angeles (CA), ISSUE Project Room (NY),
        STEIM (NL), Atlantic Center for the Arts (FL), MASS MoCA (MA), The Walker
        Art Center (MN), and The Geffen Contemporary at MOCA (CA). In 2025 they
        were selected as a{' '}
        <SiteLink href="https://culture.lacity.gov/programs-and-initiatives/dca-cultural-trailblazers-2025">
          DCA Cultural Trailblazer
        </SiteLink>{' '}
        by the City of Los Angeles Department of Cultural Affairs.
      </p>

      <p>
        Over the last two decades they have led numerous initiatives at the
        intersection of arts programming and community organization, including
        hybrid web-journal/festivals (the Experimental Music Yearbook, with John
        P. Hastings and Scott Cazan), as well as community arts centers/venues
        like{' '}
        <SiteLink href="https://www.gototradeschool.org/en">
          Trade School
        </SiteLink>{' '}
        (with Arden Stern), the wulf.,{' '}
        <SiteLink href="https://betalevel.com/">BETALEVEL</SiteLink>, and{' '}
        <SiteLink href="https://machineproject.com/">
          Machine Project
        </SiteLink>
        .
      </p>

      <p>
        As an educator they have taught at ArtCenter College of Design, the
        University of California, Los Angeles, Arizona State University&apos;s
        Design School (California Center), and{' '}
        <SiteLink href="https://www.matenwa.org/">
          Lekòl Kominote Matènwa
        </SiteLink>
        , a community school in rural Haiti.
      </p>

      <p>
        They currently live in Los Angeles,
        California, own and operate the organizational initiative{' '}
        <SiteLink href="https://www.awave.la/en">a wave</SiteLink>, teach at{' '}
        <SiteLink href="https://www.kaosnetworkz.com/">KAOS Network</SiteLink>,
        and work as a Show Audio Designer for{' '}
        <SiteLink href="https://meowwolf.com/visit/los-angeles">Meow Wolf</SiteLink>.
      </p>
    </article>
      <ConnectSection className="not-prose mt-24" />
    </>
  )
}
