import { EMAIL, SOCIAL_LINKS } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-6 border-t border-border px-6 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <p className="text-muted-foreground">
          {'© '}
          {new Date().getFullYear()} Shaheryar Afzaal
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${EMAIL}`} className="text-foreground underline-offset-4 hover:underline">
              {EMAIL}
            </a>
          </li>
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
