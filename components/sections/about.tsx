'use client'

import { useLanguage } from '@/components/language-provider'

export function About() {
  const { lang } = useLanguage()

  const copy =
    lang === 'es'
      ? {
          label: 'Universidad Madero',
          title: 'Una comunidad que forma personas, no solo profesionales',
          body: 'La Universidad Madero (UMAD) es una institución de educación superior de inspiración metodista en Puebla, México. Con un modelo centrado en la persona, ofrece bachillerato, licenciaturas y posgrados orientados a la formación integral, los valores y el compromiso social. UMAD AI pone toda esa información a un mensaje de distancia.',
        }
      : {
          label: 'Universidad Madero',
          title: 'A community that shapes people, not just professionals',
          body: 'Universidad Madero (UMAD) is a Methodist-inspired higher-education institution in Puebla, Mexico. With a person-centered model, it offers high school, undergraduate and graduate programs focused on integral formation, values and social commitment. UMAD AI puts all of that information one message away.',
        }

  return (
    <section id="about" className="border-b border-border bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">
          {copy.label}
        </span>
        <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {copy.body}
        </p>
      </div>
    </section>
  )
}
