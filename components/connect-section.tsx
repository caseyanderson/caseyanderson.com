import { EMAIL, SOCIAL_LINKS } from '@/app/data'
import { SiteLink } from '@/components/site-link'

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
      className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full bg-zinc-800 px-2.5 py-1 text-sm text-zinc-100 transition-colors duration-200 hover:bg-zinc-700"
    >
      {children}
    </SiteLink>
  )
}

export function ConnectSection({ className }: { className?: string }) {
  return (
    <section className={className}>
      <h2 className="mb-5 text-lg font-medium text-zinc-100">Connect</h2>
      <p className="mb-5 text-zinc-400">
        Feel free to contact me at{' '}
        <a className="underline text-zinc-300" href={`mailto:${EMAIL}`}>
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
  )
}
