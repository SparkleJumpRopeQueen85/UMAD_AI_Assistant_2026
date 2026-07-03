import { UserCheck, UserPlus } from 'lucide-react'
import { AdminSearchBar } from '@/components/admin/admin-search-bar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const users = [
  { name: 'María Torres', email: 'maria.torres@umad.edu.mx', role: 'Estudiante', status: 'Activo', lastLogin: 'Hace 2 horas' },
  { name: 'Carlos Ramírez', email: 'carlos.ramirez@umad.edu.mx', role: 'Docente', status: 'Activo', lastLogin: 'Ayer' },
  { name: 'Laura Gómez', email: 'laura.gomez@umad.edu.mx', role: 'Administrador', status: 'Inactivo', lastLogin: 'Hace 3 días' },
]

function RoleBadge({ role }: { role: string }) {
  const variant = role === 'Administrador' ? 'destructive' : role === 'Docente' ? 'secondary' : 'default'
  return <Badge variant={variant}>{role}</Badge>
}

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Usuarios</h2>
          <p className="mt-1 text-sm text-muted-foreground">Visualiza roles, estados y actividad reciente del equipo.</p>
        </div>
        <Button className="w-full max-w-xs bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">
          <UserPlus className="size-4" />
          Nuevo usuario
        </Button>
      </div>

      <AdminSearchBar placeholder="Buscar usuarios" />

      <Card className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-[var(--secondary)]">
                <tr>
                  <th className="px-6 py-4 font-medium text-foreground">Nombre</th>
                  <th className="px-6 py-4 font-medium text-foreground">Correo</th>
                  <th className="px-6 py-4 font-medium text-foreground">Rol</th>
                  <th className="px-6 py-4 font-medium text-foreground">Estado</th>
                  <th className="px-6 py-4 font-medium text-foreground">Último acceso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-background">
                {users.map((user) => (
                  <tr key={user.email} className="transition hover:bg-[var(--secondary)]">
                    <td className="px-6 py-4 text-foreground">{user.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{user.email}</td>
                    <td className="px-6 py-4">{<RoleBadge role={user.role} />}</td>
                    <td className="px-6 py-4 text-muted-foreground">{user.status}</td>
                    <td className="px-6 py-4 text-muted-foreground">{user.lastLogin}</td>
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
