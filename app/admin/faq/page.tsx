import { AdminSearchBar } from '@/components/admin/admin-search-bar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit3, Trash2 } from 'lucide-react'

const faqs = [
  { question: '¿Cómo me registro como estudiante?', answer: 'Completa la solicitud en línea y presenta la documentación requerida en Ventanilla Única.' },
  { question: '¿Qué requisitos tiene la beca deportiva?', answer: 'Mantener promedio mínimo y participar en actividades deportivas oficiales de la universidad.' },
]

export default function AdminFaqPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Preguntas Frecuentes</h2>
          <p className="mt-1 text-sm text-muted-foreground">Crea y edita respuestas frecuentes para estudiantes y aspirantes.</p>
        </div>
        <Button className="w-full max-w-xs bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">
          <Plus className="size-4" />
          Nueva pregunta
        </Button>
      </div>

      <AdminSearchBar placeholder="Buscar preguntas" />

      <div className="grid gap-4">
        {faqs.map((faq) => (
          <Card key={faq.question} className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
            <CardContent className="space-y-4 px-6 py-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-foreground">{faq.question}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Edit3 className="size-4" />
                    Editar
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="size-4" />
                    Eliminar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
