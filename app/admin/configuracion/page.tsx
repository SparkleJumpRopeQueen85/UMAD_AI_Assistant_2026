import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const sections = [
  { title: 'General', description: 'Ajustes de marca, región y apariencia del sistema.' },
  { title: 'Chatbot', description: 'Parámetros de respuesta, estilo y límites de interacción.' },
  { title: 'Sistema', description: 'Configuraciones de rendimiento, datos y accesos.' },
  { title: 'Seguridad', description: 'Control de contraseñas, sesiones y permisos.' },
]

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">Configuración</h2>
        <p className="mt-1 text-sm text-muted-foreground">Ajusta opciones generales y de seguridad para el panel administrativo.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {sections.map((section) => (
          <Card key={section.title} className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
            <CardHeader className="px-6 py-6">
              <CardTitle className="text-lg font-semibold text-foreground">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <p className="text-sm text-muted-foreground">{section.description}</p>
              <div className="mt-5 space-y-3">
                <Button variant="outline" className="w-full">Ver configuración</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
