'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FileText,
  Grid,
  HelpCircle,
  LogOut,
  Settings,
  Tags,
  Users,
  Shield,
} from 'lucide-react'
import { UmadLogo } from '@/components/umad-logo'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: Grid },
  { href: '/admin/documentos', label: 'Documentos', icon: FileText },
  { href: '/admin/categorias', label: 'Categorías', icon: Tags },
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/faq', label: 'Preguntas Frecuentes', icon: HelpCircle },
  { href: '/admin/configuracion', label: 'Configuración', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-72 flex-col border-r border-border/70 bg-[var(--primary)] text-[var(--sidebar-foreground)] lg:flex">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <UmadLogo className="h-9 w-9 text-[var(--sidebar-foreground)]" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sidebar-foreground)]/80">
            Panel Administrativo
          </p>
          <p className="text-sm text-[var(--sidebar-foreground)]/80">Administrador UMAD</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-6">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href} className="block">
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                size="default"
                className={`w-full justify-start gap-3 rounded-3xl border-0 px-4 py-3 text-left font-medium transition ${
                  isActive
                    ? 'bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)] shadow-lg shadow-black/10'
                    : 'text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-primary-foreground)]/10 hover:text-[var(--sidebar-foreground)]'
                }`}
              >
                <Icon className="size-4" />
                {item.label}
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-6">
        <Button
          variant="ghost"
          size="default"
          className="w-full justify-start gap-3 rounded-3xl border-0 px-4 py-3 text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-primary-foreground)]/10"
        >
          <LogOut className="size-4" />
          Cerrar sesión
        </Button>
      </div>
    </aside>
  )
}
