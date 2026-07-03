import { AuthForm } from '@/components/auth/auth-form'

export default function LoginEstudiantePage() {
  return (
    <main className="min-h-screen bg-[var(--secondary)] py-16">
      <AuthForm
        title="Ingreso de estudiante"
        subtitle="Accede a tu historial de conversaciones y retoma tus dudas donde las dejaste."
        returnHref="/login"
      />
    </main>
  )
}
