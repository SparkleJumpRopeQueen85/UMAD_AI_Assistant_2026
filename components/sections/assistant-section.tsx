'use client'

import { ChatAssistant } from '@/components/chat-assistant'
import { useLanguage } from '@/components/language-provider'

export function AssistantSection() {
  const { t } = useLanguage()

  return (
    <section
      id="assistant"
      className="border-b border-border bg-secondary/30"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t.chat.heading}
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.chat.title}
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            {t.chat.subtitle}
          </p>
          <ul className="mt-6 space-y-3">
            {t.chat.suggestions.map((s) => (
              <li
                key={s}
                className="flex items-start gap-2 text-sm text-foreground"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <ChatAssistant />
      </div>
    </section>
  )
}
