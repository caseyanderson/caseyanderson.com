import { ProsePage } from '@/components/prose-page'

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ProsePage>{children}</ProsePage>
}
