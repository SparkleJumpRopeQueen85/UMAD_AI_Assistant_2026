import { AdminSearchBar } from '@/components/admin/admin-search-bar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const documents = [
  { name: 'Guía de admisiones 2026', category: 'Admisiones', type: 'PDF', date: '12 jul 2026', status: 'Publicado' },
  { name: 'Calendario escolar', category: 'Académico', type: 'XLS', date: '08 jul 2026', status: 'Borrador' },
  { name: 'Reglamento interno', category: 'Administrativo', type: 'DOCX', date: '30 jun 2026', status: 'Publicado' },
]

export default function AdminDocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Documentos</h2>
          <p className="mt-1 text-sm text-muted-foreground">Gestiona recursos, manuales y archivos institucionales.</p>
        </div>
        <Button className="w-full max-w-xs bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">Subir Documento</Button>
      </div>

      <AdminSearchBar placeholder="Buscar documentos" />

      <Card className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-[var(--secondary)]">
                <tr>
                  <th className="px-6 py-4 font-medium text-foreground">Nombre</th>
                  <th className="px-6 py-4 font-medium text-foreground">Categoría</th>
                  <th className="px-6 py-4 font-medium text-foreground">Tipo</th>
                  <th className="px-6 py-4 font-medium text-foreground">Fecha</th>
                  <th className="px-6 py-4 font-medium text-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-background">
                {documents.map((document) => (
                  <tr key={document.name} className="transition hover:bg-[var(--secondary)]">
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-foreground">{document.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{document.category}</td>
                    <td className="px-6 py-4 text-muted-foreground">{document.type}</td>
                    <td className="px-6 py-4 text-muted-foreground">{document.date}</td>
                    <td className="px-6 py-4 space-x-2">
                      <Button variant="outline" size="sm">Editar</Button>
                      <Button variant="destructive" size="sm">Eliminar</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
