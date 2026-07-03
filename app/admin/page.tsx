import { AdminStatCard } from '@/components/admin/admin-stat-card'
import { BarChart3, Layers, MessageCircle, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  { title: 'Usuarios registrados', value: '5,280', meta: 'Total de cuentas activas', icon: ShieldCheck, growth: '+12% esta semana' },
  { title: 'Estudiantes', value: '3,120', meta: 'Alumnos con acceso al chat', icon: MessageCircle, growth: '+8% esta semana' },
  { title: 'Docentes', value: '980', meta: 'Profesores con sesión activa', icon: Layers, growth: '+10% esta semana' },
  { title: 'Conversaciones', value: '8,740', meta: 'Interacciones generadas', icon: BarChart3, growth: '+15% esta semana' },
]

const recentActivity = [
  { action: 'Docente creado', detail: 'Nueva cuenta registrada por RRHH', time: '10 min' },
  { action: 'Documento subido', detail: 'Guía de clases 2026', time: '30 min' },
  { action: 'Categoría actualizada', detail: 'Nueva etiqueta de becas', time: '1 h' },
]

const systemStatus = [
  { label: 'API', status: 'Operativo' },
  { label: 'Chat', status: 'Estable' },
  { label: 'Base de datos', status: 'Sincronizada' },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[repeat(4,1fr)]">
        {stats.map((stat) => (
          <AdminStatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
          <CardHeader className="px-6 py-6">
            <CardTitle className="text-lg font-semibold text-foreground">Actividad reciente</CardTitle>
            <CardDescription className="mt-2 text-sm text-muted-foreground">Las acciones más recientes en el panel administrativo.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-6 pb-6">
            <div className="space-y-4">
              {recentActivity.map((item) => (
                <div key={item.action} className="rounded-3xl border border-border bg-[var(--secondary)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-foreground">{item.action}</p>
                    <span className="text-xs font-medium text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
          <CardHeader className="px-6 py-6">
            <CardTitle className="text-lg font-semibold text-foreground">Estado del sistema</CardTitle>
            <CardDescription className="mt-2 text-sm text-muted-foreground">Monitorea la salud de los servicios críticos.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-6 pb-6">
            {systemStatus.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-3xl border border-border bg-[var(--secondary)] px-4 py-4">
                <div>
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.status}</p>
                </div>
                <span className="rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-[var(--primary-foreground)]">OK</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
