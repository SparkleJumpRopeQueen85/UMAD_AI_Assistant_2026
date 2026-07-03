import { ConversationHistory } from '@/components/auth/conversation-history'

export default function DocentePage() {
  return (
    <main className="min-h-screen bg-[var(--secondary)] py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="mb-10 rounded-[2rem] border border-border bg-card p-8 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">Espacio de docente</p>
              <h1 className="mt-2 text-3xl font-semibold text-foreground">Tu historial de conversaciones</h1>
              <p className="mt-2 text-sm text-muted-foreground">Accede a tus consultas guardadas y continúa tu trabajo académico sin perder el hilo.</p>
            </div>
          </div>
        </div>
        <ConversationHistory />
      </div>
    </main>
  )
}
