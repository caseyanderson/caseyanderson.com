import { SiteLink } from '@/components/site-link'
import { WorkList } from '@/components/work-list'
import { EMAIL, SOCIAL_LINKS } from './data'
import type { WorkPost } from '@/lib/get-work'

function SocialLink({
  children,
  link,
  accessibleLabel,
}: {
  children: React.ReactNode
  link: string
  accessibleLabel?: string
}) {
  return (
    <SiteLink
      href={link}
      aria-label={accessibleLabel}
      className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full bg-zinc-100 px-2.5 py-1 text-sm text-black transition-colors duration-200 hover:bg-zinc-950 hover:text-zinc-50 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
    >
      {children}
      <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-3 w-3"
      >
        <path
          d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
        ></path>
      </svg>
    </SiteLink>
  )
}

export default function Personal({ posts }: { posts: WorkPost[] }) {
  return (
    <main className="space-y-24">
      <h1 className="sr-only">Casey Anderson</h1>
      <section>
        <div className="flex-1">
          <p className="text-zinc-600 dark:text-zinc-400">
            Designing and repurposing technologies to activate participatory
            practice, primarily involving explorations of sound, in diverse
            cultures and communities.{' '}
            (<SiteLink
              href="/about"
              className="underline hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              about
            </SiteLink>)
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium">work</h2>
        <WorkList posts={posts} />
      </section>

      <section>
        <h2 className="mb-5 text-lg font-medium">Connect</h2>
        <p className="mb-5 text-zinc-600 dark:text-zinc-400">
          Feel free to contact me at{' '}
          <a className="underline dark:text-zinc-300" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>
        <div className="flex items-center justify-start space-x-3">
          {SOCIAL_LINKS.map((link) => (
            <SocialLink
              key={link.label}
              link={link.link}
              accessibleLabel={link.accessibleLabel}
            >
              {link.label}
            </SocialLink>
          ))}
        </div>
      </section>
    </main>
  )
}
