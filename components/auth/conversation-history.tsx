'use client'

import { useMemo, useState } from 'react'
import { Archive, ArchiveRestore, Edit3, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ConversationItem {
  id: string
  title: string
  updatedAt: string
  excerpt: string
}

const DEFAULT_CONVERSATIONS: ConversationItem[] = [
  {
    id: 'conv-01',
    title: 'Plan de estudios y horarios',
    updatedAt: 'Hace 12 minutos',
    excerpt: 'Consulta sobre materias, opciones de carga académica y horarios disponibles.',
  },
  {
    id: 'conv-02',
    title: 'Trámites de beca',
    updatedAt: 'Ayer',
    excerpt: 'Resumen de pasos para gestionar una beca y documentos requeridos.',
  },
  {
    id: 'conv-03',
    title: 'Admisiones 2026',
    updatedAt: 'Hace 3 días',
    excerpt: 'Preguntas sobre fechas de convovatoria y requisitos de inscripción.',
  },
]

export function ConversationHistory() {
  const [conversations, setConversations] = useState(DEFAULT_CONVERSATIONS)
  const [selectedConversation, setSelectedConversation] = useState<string | null>(DEFAULT_CONVERSATIONS[0]?.id ?? null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [titleDraft, setTitleDraft] = useState('')

  const selected = useMemo(
    () => conversations.find((item) => item.id === selectedConversation) ?? conversations[0] ?? null,
    [conversations, selectedConversation],
  )

  const startEdit = (item: ConversationItem) => {
    setEditingId(item.id)
    setTitleDraft(item.title)
  }

  const saveTitle = () => {
    if (!editingId) return
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === editingId ? { ...conversation, title: titleDraft } : conversation,
      ),
    )
    setEditingId(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_2fr]">
      <Card className="rounded-[1.75rem] border border-border bg-background shadow-sm">
        <CardHeader className="px-6 py-6">
          <div>
            <CardTitle className="text-xl font-semibold text-foreground">Historial de conversaciones</CardTitle>
            <CardDescription className="mt-2 text-sm text-muted-foreground">
              Administra tus sesiones y vuelve a cualquier conversación en segundos.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 px-6 pb-6">
          <Button variant="secondary" size="lg" className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">
            <Plus className="size-4" />
            Nueva conversación
          </Button>
          <div className="space-y-3">
            {conversations.map((conversation) => {
              const isActive = conversation.id === selected?.id
              return (
                <div
                  key={conversation.id}
                  className={cn(
                    'group flex cursor-pointer flex-col gap-2 rounded-3xl border p-4 transition duration-200',
                    isActive ? 'border-primary/20 bg-primary/5' : 'border-border bg-background hover:border-primary/30 hover:bg-[var(--secondary)]',
                  )}
                  onClick={() => setSelectedConversation(conversation.id)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      {editingId === conversation.id ? (
                        <input
                          value={titleDraft}
                          onChange={(event) => setTitleDraft(event.target.value)}
                          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      ) : (
                        <p className="text-sm font-semibold text-foreground">{conversation.title}</p>
                      )}
                      <p className="text-xs text-muted-foreground">{conversation.updatedAt}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                      <button type="button" onClick={() => startEdit(conversation)} aria-label="Renombrar conversación">
                        <Edit3 className="size-4 transition hover:text-[var(--primary)]" />
                      </button>
                      <button type="button" onClick={() => setConversations((current) => current.filter((item) => item.id !== conversation.id))} aria-label="Eliminar conversación">
                        <Trash2 className="size-4 transition hover:text-[var(--destructive)]" />
                      </button>
                    </div>
                  </div>
                  {editingId === conversation.id ? (
                    <div className="flex items-center gap-2">
                      <Button type="button" size="sm" className="bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]" onClick={saveTitle}>
                        Guardar
                      </Button>
                      <Button type="button" variant="outline" size="sm" className="w-full" onClick={() => setEditingId(null)}>
                        Cancelar
                      </Button>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">{conversation.excerpt}</p>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-[1.75rem] border border-border bg-background shadow-sm">
        <CardHeader className="px-6 py-6">
          <div>
            <CardTitle className="text-xl font-semibold text-foreground">Conversación actual</CardTitle>
            <CardDescription className="mt-2 text-sm text-muted-foreground">
              Continúa la conversación donde la dejaste y guarda tus ideas.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 px-6 pb-6">
          {selected ? (
            <div className="space-y-4 rounded-3xl border border-border bg-[var(--secondary)] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-foreground">{selected.title}</p>
                  <p className="text-sm text-muted-foreground">Última actualización {selected.updatedAt}</p>
                </div>
                <Archive className="size-6 text-[var(--primary)]" />
              </div>
              <p className="text-sm leading-relaxed text-foreground/80">{selected.excerpt}</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" size="sm" className="text-[var(--primary)]">
                  Abrir conversación
                </Button>
                <Button variant="outline" size="sm" className="text-[var(--foreground)]">
                  Renombrar conversación
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-border bg-[var(--secondary)] p-5 text-sm text-muted-foreground">
              No hay conversaciones abiertas todavía.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
