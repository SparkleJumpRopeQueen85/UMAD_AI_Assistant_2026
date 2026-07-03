'use client'

import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function AdminSearchBar({ placeholder = 'Buscar...' }: { placeholder?: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-3 rounded-3xl border border-border bg-[var(--secondary)] px-3 py-2">
        <Search className="size-4 text-muted-foreground" />
        <Input type="search" placeholder={placeholder} className="border-0 bg-transparent px-0 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-0" />
      </div>
      <Button className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] sm:w-auto">
        Nuevo elemento
      </Button>
    </div>
  )
}
