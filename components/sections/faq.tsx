'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { useLanguage } from '@/components/language-provider'

export function Faq() {
  const { t } = useLanguage()

  return (
    <section id="admissions" className="border-b border-border bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <h2 className="text-balance text-center font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t.faq.title}
        </h2>
        <Accordion multiple={false} className="mt-10 w-full">
          {t.faq.items.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-heading text-base font-semibold">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
