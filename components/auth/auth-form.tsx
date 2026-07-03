'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface AuthFormProps {
  title: string
  subtitle: string
  returnHref: string
}

export function AuthForm({ title, subtitle, returnHref }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:px-6">
      <Card className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl shadow-slate-200/10">
        <CardHeader className="border-b border-border px-6 py-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-semibold text-foreground">
                {title}
              </CardTitle>
              <CardDescription className="mt-2 text-sm text-muted-foreground">
                {subtitle}
              </CardDescription>
            </div>
            <Link
              href={returnHref}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-clip-padding text-[var(--primary)] transition hover:bg-[var(--secondary)]"
              aria-label="Volver"
            >
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 px-6 py-8">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-foreground">Correo</label>
            <Input type="email" placeholder="correo@umad.edu.mx" />
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-foreground">Contraseña</label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Escribe tu contraseña"
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border border-border bg-background text-[var(--primary)] focus-visible:ring-2 focus-visible:ring-ring/50"
              />
              <span>Recordarme</span>
            </label>
            <Link href="/login" className="text-sm font-medium text-[var(--primary)] hover:text-[var(--destructive)]">
              Olvidé mi contraseña
            </Link>
          </div>
          <div className="space-y-3">
            <Button type="submit" className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]">
              Iniciar sesión
            </Button>
            <Link
              href="/login"
              className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--secondary)]"
            >
              Regresar
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
