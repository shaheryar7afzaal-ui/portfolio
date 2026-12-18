import { AsciiSea } from '@/components/ascii-sea'
import { HomeTiles } from '@/components/home-tiles'
import { ScrollCard } from '@/components/scroll-card'
import { getHomepageContent } from '@/lib/cms'
import { LINKEDIN_URL, X_URL } from '@/lib/links'

export default async function HomePage() {
  const content = await getHomepageContent()
  const socialParts = content.socialCopy.split(/(X|LinkedIn|email)/g)

  return (
    <>
      <main className="relative z-10 mx-auto min-h-dvh w-full max-w-[720px] px-6 pb-12 pt-24 text-foreground sm:pt-24">
        <section className="flex min-h-dvh flex-col">
          <div className="mt-8 flex flex-col gap-4 text-[24px] leading-[1.4] tracking-tight sm:mt-8">
            <p>{content.introFirst}</p>
            <p>{content.introSecond}</p>
          </div>

          <p className="mt-6 text-[16px] leading-relaxed text-muted-foreground">
            {socialParts.map((part, index) => {
              if (part === 'X') {
                return (
                  <a key={`${part}-${index}`} href={X_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors hover:text-foreground">
                    X
                  </a>
                )
              }
              if (part === 'LinkedIn') {
                return (
                  <a key={`${part}-${index}`} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors hover:text-foreground">
                    LinkedIn
                  </a>
                )
              }
              if (part === 'email') {
                return (
                  <a key={`${part}-${index}`} href={`mailto:${content.emailAddress}`} className="underline underline-offset-2 transition-colors hover:text-foreground">
                    email
                  </a>
                )
              }
              return <span key={`copy-${index}`}>{part}</span>
            })}
          </p>

          <HomeTiles experienceTag={content.experienceTag} projectsTag={content.projectsTag} />
        </section>
        <div aria-hidden="true" className="h-[150vh]" />
      </main>
      <AsciiSea />
      <ScrollCard />
    </>
  )
}
