import { getWorkPosts } from '@/lib/get-work'
import { WORK_TAGS, type WorkTag } from '@/lib/work-tags'
import Personal from './personal'

type PageProps = {
  searchParams: Promise<{ tag?: string | string[] }>
}

function getSelectedTag(value: string | string[] | undefined): WorkTag | null {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return null
  const normalized = raw.toLowerCase()
  return WORK_TAGS.find((tag) => tag.toLowerCase() === normalized) ?? null
}

export default async function Page({ searchParams }: PageProps) {
  const { tag } = await searchParams
  const posts = getWorkPosts()
  return <Personal posts={posts} selectedTag={getSelectedTag(tag)} />
}
