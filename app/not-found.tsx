import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-background px-6 text-foreground md:px-10 lg:px-16">
      <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">404</p>
      <h1 className="text-balance font-serif text-5xl leading-tight tracking-tight md:text-7xl">
        This page flatlined.
      </h1>
      <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
        {"The page you're looking for doesn't exist or has moved."}
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
      >
        Back to home
      </Link>
    </main>
  )
}
