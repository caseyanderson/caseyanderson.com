'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { WorkPost } from '@/lib/get-work'
import { WORK_TAGS, type WorkTag } from '@/lib/work-tags'

export function WorkList({
  posts,
  selectedTag,
}: {
  posts: WorkPost[]
  selectedTag: WorkTag | null
}) {
  const pathname = usePathname()
  const router = useRouter()
  const tags = WORK_TAGS.filter((tag) =>
    posts.some((post) => post.tags.includes(tag)),
  )
  const visiblePosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts

  function selectTag(tag: WorkTag | null) {
    if (tag === selectedTag) return

    const params = new URLSearchParams()
    if (tag) {
      params.set('tag', tag.toLowerCase())
    }
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  return (
    <>
      <div className="mb-4 flex items-center gap-3 sm:hidden">
        <label
          htmlFor="work-tag-select"
          className="text-base text-zinc-400"
        >
          filter
        </label>
        <select
          id="work-tag-select"
          value={selectedTag ?? ''}
          aria-controls="work-results"
          onChange={(event) => {
            const value = event.target.value.toLowerCase()
            const nextTag =
              WORK_TAGS.find((tag) => tag.toLowerCase() === value) ?? null
            selectTag(nextTag)
          }}
          className="min-h-11 min-w-40 cursor-pointer rounded-md bg-zinc-900 px-3 text-base text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <option value="">all</option>
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag.toLowerCase()}
            </option>
          ))}
        </select>
      </div>
      <div
        role="group"
        aria-label="Filter work by tag"
        className="mb-4 hidden flex-wrap gap-x-4 gap-y-1 sm:flex"
      >
        {[null, ...tags].map((tag) => (
          <button
            key={tag ?? 'all'}
            type="button"
            aria-pressed={selectedTag === tag}
            aria-controls="work-results"
            onClick={() => selectTag(tag)}
            className="min-h-9 cursor-pointer rounded-sm text-sm text-zinc-400 underline-offset-4 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 aria-pressed:text-zinc-100 aria-pressed:underline"
          >
            {tag?.toLowerCase() ?? 'all'}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visiblePosts.length} {visiblePosts.length === 1 ? 'project' : 'projects'}
        {selectedTag ? ` tagged ${selectedTag}` : ' across all tags'}
      </p>
      <ul id="work-results" className="flex list-none flex-col">
        {visiblePosts.map((post) => (
          <li key={post.uid}>
            <Link
              className="-mx-3 block rounded-xl px-3 py-3 transition-colors hover:bg-zinc-900/80 focus-visible:outline-2 focus-visible:outline-offset-2"
              href={post.link}
            >
              <div className="flex flex-col space-y-1">
                <h3 className="font-normal text-zinc-100">{post.title}</h3>
                <p className="text-zinc-400">
                  {post.description}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
