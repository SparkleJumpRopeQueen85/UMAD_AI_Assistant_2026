import { AuthForm } from '@/components/auth/auth-form'

export default function LoginDocentePage() {
  return (
    <main className="min-h-screen bg-[var(--secondary)] py-16">
      <AuthForm
        title="Ingreso de docente"
        subtitle="Entra a tu cuenta para consultar conversaciones, materiales y soporte académico."  
        returnHref="/login"
      />
    </main>
  )
}
