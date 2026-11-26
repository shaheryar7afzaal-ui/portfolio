import { EMAIL } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-6 border-t border-border px-6 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <p className="text-muted-foreground">
          {'© '}
          {new Date().getFullYear()} Shaheryar Afzaal
        </p>
        <a href={`mailto:${EMAIL}`} className="text-foreground underline-offset-4 hover:underline">
          {EMAIL}
        </a>
      </div>
    </footer>
  )
}
