'use client'

import { ReactNode } from 'react'
import { AdminHeader } from '@/components/admin/admin-header'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--secondary)] text-[var(--foreground)]">
      <div className="flex min-h-screen overflow-hidden">
        <AdminSidebar />

        <div className="flex min-h-screen flex-1 flex-col bg-[var(--background)]">
          <AdminHeader />
          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">{children}</div>
          </main>
          <footer className="border-t border-border/70 bg-[var(--background)] px-4 py-4 text-xs text-muted-foreground sm:px-6 lg:px-8">
            Panel Administrativo · Universidad Madero
          </footer>
        </div>
      </div>
    </div>
  )
}
