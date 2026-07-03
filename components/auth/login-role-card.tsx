import Link from 'next/link'
import { ArrowRight, BookOpen, ClipboardCheck, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface LoginRoleCardProps {
  href: string
  title: string
  description: string
  icon: 'admin' | 'student' | 'teacher'
}

const iconMap = {
  admin: ShieldCheck,
  student: BookOpen,
  teacher: ClipboardCheck,
} as const

export function LoginRoleCard({ href, title, description, icon }: LoginRoleCardProps) {
  const RoleIcon = iconMap[icon]

  return (
    <Card className="group rounded-[1.25rem] border border-border bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
      <CardHeader className="px-6 pt-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-primary text-primary-foreground transition duration-300 group-hover:bg-destructive">
          <RoleIcon className="size-5" />
        </div>
        <CardTitle className="mt-5 text-lg font-semibold text-foreground">
          {title}
        </CardTitle>
        <CardDescription className="mt-2 text-sm text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-6 pb-6 pt-4">
        <Link
          href={href}
          className="inline-flex w-full items-center justify-between rounded-3xl bg-[var(--primary)] px-4 py-3 text-sm font-medium text-[var(--primary-foreground)] transition hover:bg-[var(--primary-hover)]"
        >
          <span>Ingresar</span>
          <ArrowRight className="size-4" />
        </Link>
      </CardContent>
    </Card>
  )
}
