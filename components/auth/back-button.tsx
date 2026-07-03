"use client"

import { useCallback } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BackButton() {
  const router = useRouter()

  const handleBack = useCallback(() => {
    router.push("/")
  }, [router])

  return (
    <div className="mb-4">
      <Button
        onClick={handleBack}
        variant="ghost"
        size="sm"
        className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-[var(--secondary)]"
        aria-label="Regresar"
      >
        <ArrowLeft className="size-4" />
        <span>Regresar</span>
      </Button>
    </div>
  )
}
