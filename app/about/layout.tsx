import { ProsePage } from '@/components/prose-page'

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ProsePage>{children}</ProsePage>
}
