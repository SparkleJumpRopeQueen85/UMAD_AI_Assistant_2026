'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/components/language-provider'

export function Hero() {
  const { t } = useLanguage()

  const stats = [
    { value: t.hero.stat1, label: t.hero.stat1label },
    { value: t.hero.stat2, label: t.hero.stat2label },
    { value: t.hero.stat3, label: t.hero.stat3label },
  ]

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/umad-campus.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
            <Sparkles className="size-3.5 text-primary" />
            {t.hero.badge}
          </span>

          <h1 className="mt-5 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/chat"
              className="inline-flex h-12 items-center gap-2 rounded-3xl bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[var(--primary-hover)]"
            >
              <MessageSquare className="size-4" />
              {t.hero.ctaPrimary}
            </Link>
            <Link
              href="#about"
              className="inline-flex h-12 items-center gap-2 rounded-3xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition hover:bg-[var(--secondary)]"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-heading text-lg font-bold text-foreground">
                  {s.value}
                </dt>
                <dd className="text-xs text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden lg:block">
          <div className="rounded-2xl border border-border bg-card p-2 shadow-xl">
            <div className="rounded-xl bg-secondary/40 p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">UMAD AI</p>
                  <p className="text-xs text-muted-foreground">En línea</p>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2 text-primary-foreground">
                  {t.chat.suggestions[1]}
                </p>
                <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-card px-4 py-2 text-card-foreground shadow-sm">
                  {t.features.items[1].desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
