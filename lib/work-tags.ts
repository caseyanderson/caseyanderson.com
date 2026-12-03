export const WORK_TAGS = [
  'Sound',
  'Education',
  'Community',
  'Production',
  'Technology',
  'Publishing',
  'Writing',
] as const

export type WorkTag = (typeof WORK_TAGS)[number]
