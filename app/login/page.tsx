import { LoginRoleCard } from '@/components/auth/login-role-card'
import { BackButton } from '@/components/auth/back-button'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[var(--secondary)] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <BackButton />
        <section className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--primary)]">
            Acceso seguro
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Elige tu perfil y comienza con UMAD AI.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Accede como administrador, docente o estudiante. Cada espacio tiene su propio panel y su experiencia preparada.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <LoginRoleCard
            href="/login/admin"
            title="Administrador"
            description="Accede al panel de gestión institucional para supervisar usuarios, documentos y configuraciones del sistema."
            icon="admin"
          />
          <LoginRoleCard
            href="/login/estudiante"
            title="Estudiante"
            description="Inicia sesión para consultar tu historial de conversaciones, progreso y asistencia personalizada."
            icon="student"
          />
          <LoginRoleCard
            href="/login/docente"
            title="Docente"
            description="Entra al espacio docente para gestionar tus sesiones, revisar consultas y acceder a herramientas académicas."
            icon="teacher"
          />
        </div>
      </div>
    </main>
  )
}
