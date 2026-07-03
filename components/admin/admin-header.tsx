'use client'

import { Bell, Search, UserCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const breadcrumbs = [
  { label: 'Admin', href: '/admin' },
  { label: 'Dashboard', href: '/admin' },
]

export function AdminHeader() {
  return (
    <header className="border-b border-border/70 bg-[var(--background)] px-4 py-4 shadow-sm sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.href} className="flex items-center gap-2">
                <span className="font-medium text-[var(--foreground)]">{crumb.label}</span>
                {index < breadcrumbs.length - 1 && <span className="text-[var(--muted-foreground)]">/</span>}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Bienvenido al panel</h1>
              <p className="mt-1 text-sm text-muted-foreground">Revisa métricas, administra usuarios y controla la plataforma desde un solo lugar.</p>
            </div>
            <div className="text-sm text-muted-foreground">Hoy, {new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <div className="flex w-full items-center gap-2 rounded-3xl border border-border bg-[var(--secondary)] px-3 py-2 shadow-sm sm:max-w-sm">
            <Search className="size-4 text-muted-foreground" />
            <Input type="search" placeholder="Buscar en el panel" className="border-0 bg-transparent px-0 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-0" />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary-hover)]">
              <Bell className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary-hover)]">
              <UserCircle2 className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
