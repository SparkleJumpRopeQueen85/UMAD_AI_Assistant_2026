import { cn } from '@/lib/utils'

export function UmadLogo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-lg bg-[var(--destructive)] text-[var(--primary-foreground)]"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-bold tracking-tight text-[#D1D5DB]">
          UMAD<span className="text-[var(--destructive)]"> AI</span>
        </span>
        <span className="text-[10px] font-medium uppercase tracking-widest text-[#E5E7EB]">
          Universidad Madero
        </span>
      </span>
    </span>
  )
}
