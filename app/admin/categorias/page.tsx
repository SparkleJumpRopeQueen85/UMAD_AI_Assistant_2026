'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { AdminSearchBar } from '@/components/admin/admin-search-bar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const initialCategories = [
  { id: 'cat-01', name: 'Admisiones', count: 14 },
  { id: 'cat-02', name: 'Académico', count: 22 },
  { id: 'cat-03', name: 'Becas', count: 9 },
]

export default function AdminCategoriesPage() {
  const [categories] = useState(initialCategories)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Categorías</h2>
          <p className="mt-1 text-sm text-muted-foreground">Administra etiquetas y clasificaciones para documentos y preguntas frecuentes.</p>
        </div>
        <Button className="w-full max-w-xs bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">
          <Plus className="size-4" />
          Agregar categoría
        </Button>
      </div>

      <AdminSearchBar placeholder="Buscar categorías" />

      <Card className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-[var(--secondary)]">
                <tr>
                  <th className="px-6 py-4 font-medium text-foreground">Nombre</th>
                  <th className="px-6 py-4 font-medium text-foreground">Elementos</th>
                  <th className="px-6 py-4 font-medium text-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-background">
                {categories.map((category) => (
                  <tr key={category.id} className="transition hover:bg-[var(--secondary)]">
                    <td className="px-6 py-4 text-foreground">{category.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{category.count}</td>
                    <td className="px-6 py-4 space-x-2">
                      <Button variant="outline" size="sm">
                        <Pencil className="size-4" />
                        Editar
                      </Button>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="size-4" />
                        Eliminar
                      </Button>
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
