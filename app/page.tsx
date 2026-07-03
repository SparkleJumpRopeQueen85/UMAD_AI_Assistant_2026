import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Features } from '@/components/sections/features'
import { AssistantSection } from '@/components/sections/assistant-section'
import { Faq } from '@/components/sections/faq'
import { SiteFooter } from '@/components/sections/site-footer'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Features />
        <AssistantSection />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  )
}
