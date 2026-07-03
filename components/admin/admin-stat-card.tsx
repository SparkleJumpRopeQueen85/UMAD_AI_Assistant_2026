import { type LucideIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface AdminStatCardProps {
  title: string
  value: string
  meta: string
  icon: LucideIcon
  growth: string
}

export function AdminStatCard({ title, value, meta, icon: Icon, growth }: AdminStatCardProps) {
  return (
    <Card className="overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <CardHeader className="flex items-start justify-between gap-4 px-5 pt-5">
        <div>
          <CardTitle className="text-sm font-semibold text-foreground">{title}</CardTitle>
          <p className="mt-2 text-3xl font-semibold text-foreground">{value}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[var(--primary)] text-[var(--primary-foreground)]">
          <Icon className="size-5" />
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5 pt-4">
        <CardDescription className="text-sm text-muted-foreground">{meta}</CardDescription>
        <div className="mt-3 inline-flex rounded-full bg-[var(--secondary)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
          {growth}
        </div>
      </CardContent>
    </Card>
  )
}
