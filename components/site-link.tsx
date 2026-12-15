import type { ComponentProps } from 'react'
import Link from 'next/link'
import { WEBSITE_URL } from '@/lib/constants'

const siteOrigin = new URL(WEBSITE_URL).origin

export function SiteLink({
  href,
  target,
  rel,
  children,
  showNewTabIndicator = true,
  'aria-label': ariaLabel,
  ...props
}: ComponentProps<'a'> & { showNewTabIndicator?: boolean }) {
  const url = href ? new URL(href, WEBSITE_URL) : null
  const isInternal =
    !!href && !href.startsWith('#') && url?.origin === siteOrigin
  const isExternal = !!href && /^(https?:)?\/\//i.test(href) && !isInternal
  const linkTarget = target ?? (isExternal ? '_blank' : undefined)
  const linkRel =
    linkTarget === '_blank'
      ? [rel, 'noopener', 'noreferrer'].filter(Boolean).join(' ')
      : rel
  const opensNewTab = linkTarget === '_blank'
  const accessibleLabel =
    opensNewTab && ariaLabel
      ? `${ariaLabel} (opens in a new tab)`
      : ariaLabel
  const content = (
    <>
      {children}
      {opensNewTab && (
        <>
          {showNewTabIndicator && (
            <span aria-hidden="true">
              {'\u00a0'}↗
            </span>
          )}
          {!ariaLabel && (
            <span className="sr-only"> (opens in a new tab)</span>
          )}
        </>
      )}
    </>
  )

  if (isInternal && href) {
    return (
      <Link
        href={href}
        target={linkTarget}
        rel={linkRel}
        aria-label={accessibleLabel}
        {...props}
      >
        {content}
      </Link>
    )
  }
  return (
    <a
      href={href}
      target={linkTarget}
      rel={linkRel}
      aria-label={accessibleLabel}
      {...props}
    >
      {content}
    </a>
  )
}
