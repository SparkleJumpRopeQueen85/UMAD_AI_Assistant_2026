'use client'

import Link from 'next/link'
import { Languages } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UmadLogo } from '@/components/umad-logo'
import { useLanguage } from '@/components/language-provider'

export function SiteHeader() {
  const { t, lang, toggleLang } = useLanguage()

  const navItems = [
    { href: '/#about', label: t.nav.about },
    { href: '/#programs', label: t.nav.programs },
    { href: '/#admissions', label: t.nav.admissions },
    { href: '/#assistant', label: t.nav.assistant },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-[var(--primary)]/95 text-[var(--primary-foreground)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="UMAD AI" className="shrink-0">
          <UmadLogo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#F3F4F6] transition-colors hover:text-[var(--destructive)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={toggleLang}
            className="gap-1.5 bg-[var(--primary-foreground)] text-[var(--primary)] hover:bg-[var(--secondary)]"
            aria-label="Change language"
          >
            <Languages className="size-4" />
            <span className="text-xs font-semibold uppercase">
              {lang === 'es' ? 'EN' : 'ES'}
            </span>
          </Button>
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[var(--secondary)] px-3 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--secondary-hover)]"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/chat"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[var(--destructive)] px-3 text-sm font-medium text-[var(--primary-foreground)] transition hover:bg-[var(--destructive-hover)]"
          >
            {t.nav.openChat}
          </Link>
        </div>
      </div>
    </header>
  )
}
