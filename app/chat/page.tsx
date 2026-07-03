import { SiteHeader } from '@/components/site-header'
import { ChatAssistant } from '@/components/chat-assistant'

export default function ChatPage() {
  return (
    <div className="flex h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 overflow-hidden bg-[var(--background)]">
        <div className="mx-auto flex h-full max-w-3xl flex-col px-4 py-4 sm:px-6 sm:py-6">
          <ChatAssistant fullHeight />
        </div>
      </main>
    </div>
  )
}
