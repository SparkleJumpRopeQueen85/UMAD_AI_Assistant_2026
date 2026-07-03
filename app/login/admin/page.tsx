import { AuthForm } from '@/components/auth/auth-form'

export default function LoginAdminPage() {
  return (
    <main className="min-h-screen bg-[var(--secondary)] py-16">
      <AuthForm
        title="Ingreso de administrador"
        subtitle="Conéctate al panel administrativo con tu correo institucional y contraseña."
        returnHref="/login"
      />
    </main>
  )
}
