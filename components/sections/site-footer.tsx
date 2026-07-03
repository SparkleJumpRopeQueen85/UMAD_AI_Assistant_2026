'use client'

import Link from 'next/link'
import { UmadLogo } from '@/components/umad-logo'
import { useLanguage } from '@/components/language-provider'

export function SiteFooter() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--primary)] text-[var(--primary-foreground)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <UmadLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F3F4F6]">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#E5E7EB]">
              {t.footer.product}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E5E7EB]">
              <li>
                <Link href="/chat" className="text-slate-200 hover:text-[#CB102E] transition-colors">
                  {t.nav.assistant}
                </Link>
              </li>
              <li>
                <Link href="/#assistant" className="text-slate-200 hover:text-[#CB102E] transition-colors">
                  {t.chat.heading}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#E5E7EB]">
              {t.footer.institution}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E5E7EB]">
              <li>
                <Link href="/#about" className="text-slate-200 hover:text-[#CB102E] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/#programs" className="text-slate-200 hover:text-[#CB102E] transition-colors">
                  {t.nav.programs}
                </Link>
              </li>
              <li>
                <Link href="/#admissions" className="text-slate-200 hover:text-[#CB102E] transition-colors">
                  {t.nav.admissions}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[var(--sidebar-border)] pt-6 text-xs text-[#E5E7EB] sm:flex-row">
          <p>
            &copy; {year} Universidad Madero (UMAD). {t.footer.rights}
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}
