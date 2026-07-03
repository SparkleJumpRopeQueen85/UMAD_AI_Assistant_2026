'use client'

import { useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { ArrowUp, RefreshCw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'

function MessageText({ text }: { text: string }) {
  // Render paragraphs and simple line breaks from the model output.
  const blocks = text.split(/\n{2,}/).filter(Boolean)
  return (
    <div className="space-y-2 text-pretty leading-relaxed">
      {blocks.map((block, i) => (
        <p key={i} className="whitespace-pre-wrap">
          {block}
        </p>
      ))}
    </div>
  )
}

export function ChatAssistant({
  className,
  fullHeight = false,
}: {
  className?: string
  fullHeight?: boolean
}) {
  const { t } = useLanguage()
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  })

  const isBusy = status === 'submitted' || status === 'streaming'

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      })
    })
  }

  const submit = (text: string) => {
    const value = text.trim()
    if (!value || isBusy) return
    sendMessage({ text: value })
    setInput('')
    scrollToBottom()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submit(input)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const native = e.nativeEvent as unknown as { isComposing?: boolean; keyCode?: number }
    if (native.isComposing || native.keyCode === 229) return
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit(input)
    }
  }

  const hasMessages = messages.length > 0

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm',
        fullHeight ? 'h-full' : 'h-[34rem]',
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-[var(--secondary)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Sparkles className="size-4" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-[var(--primary)]">UMAD AI</p>
            <p className="text-xs text-[var(--muted-foreground)]">
              {t.chat.title}
            </p>
          </div>
        </div>
        {hasMessages && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-[var(--primary)]"
            onClick={() => setMessages([])}
          >
            <RefreshCw className="size-3.5" />
            <span className="hidden sm:inline">{t.chat.newChat}</span>
          </Button>
        )}
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
      >
        {!hasMessages && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
              <Sparkles className="size-6 text-[var(--primary)]" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-[var(--primary)]">
              {t.chat.emptyTitle}
            </h3>
            <p className="mt-1 max-w-xs text-sm text-[var(--muted-foreground)]">
              {t.chat.emptySubtitle}
            </p>
            <div className="mt-5 flex w-full max-w-md flex-wrap justify-center gap-2">
              {t.chat.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => submit(s)}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--primary)] hover:bg-[var(--secondary)]"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => {
          const isUser = message.role === 'user'
          const text = message.parts
            .filter((p) => p.type === 'text')
            .map((p) => (p as { text: string }).text)
            .join('')
          return (
            <div
              key={message.id}
              className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm',
                  isUser
                    ? 'rounded-br-md bg-[var(--destructive)] text-[var(--primary-foreground)]'
                    : 'rounded-bl-md bg-[var(--secondary)] text-[var(--foreground)]',
                )}
              >
                {text ? (
                  <MessageText text={text} />
                ) : (
                  <span className="text-muted-foreground">{t.chat.thinking}</span>
                )}
              </div>
            </div>
          )
        })}

        {status === 'submitted' && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-[var(--secondary)] px-4 py-3">
              <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {t.chat.error}
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-border bg-card px-3 py-3"
      >
        <div className="flex items-end gap-2 rounded-xl border border-border bg-background p-2 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--ring)]/20">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder={t.chat.placeholder}
            className="max-h-32 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-foreground outline-none placeholder:text-[var(--muted-foreground)]"
          />
          <Button
            type="submit"
            size="icon"
            disabled={isBusy || !input.trim()}
            className="size-9 shrink-0 rounded-lg bg-[var(--destructive)] text-[var(--primary-foreground)] hover:bg-[var(--destructive-hover)]"
            aria-label={t.chat.send}
          >
            <ArrowUp className="size-4" />
          </Button>
        </div>
        <p className="mt-2 px-1 text-center text-[11px] text-[var(--muted-foreground)]">
          {t.chat.disclaimer}
        </p>
      </form>
    </div>
  )
}
