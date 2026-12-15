import { SiteLink } from '@/components/site-link'
import { WorkList } from '@/components/work-list'
import { ConnectSection } from '@/components/connect-section'
import type { WorkPost } from '@/lib/get-work'
import type { WorkTag } from '@/lib/work-tags'

export default function Personal({
  posts,
  selectedTag,
}: {
  posts: WorkPost[]
  selectedTag: WorkTag | null
}) {
  return (
    <main className="space-y-24">
      <h1 className="sr-only">Casey Anderson</h1>
      <section>
        <div className="flex-1">
          <p className="text-zinc-400">
            Designing and repurposing technologies to activate participatory
            practice, primarily involving explorations of sound, in diverse
            cultures and communities.{' '}
            <SiteLink
              href="/about"
              className="text-zinc-100 transition-colors hover:text-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500"
            >
              (
              <span className="underline underline-offset-4">more info...</span>
              )
            </SiteLink>
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium">work</h2>
        <WorkList posts={posts} selectedTag={selectedTag} />
      </section>

      <ConnectSection />
    </main>
  )
}
