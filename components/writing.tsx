import { Reveal } from './reveal'

type Post = {
  title: string
  description: string
  href?: string
}

const POSTS: Post[] = [
  {
    title: 'Enforcing OHIP billing caps in code',
    description: 'Notes on building an FHO+ billing engine where a single wrong claim costs real money.',
  },
  {
    title: 'WatoLink Motor Imagery Decoding: Technical Report',
    description:
      'Classical EEG decoders, electrode layouts, and why Euclidean Alignment lifts accuracy on new users by 4 to 8 points.',
    href: '/writing/watolink-motor-imagery',
  },
  {
    title: 'Federated vs centralized load forecasting',
    description: 'What it took to match centralized accuracy without ever pooling raw grid data.',
  },
]

export function Writing() {
  return (
    <section aria-labelledby="writing-heading" className="bg-background pb-28 text-foreground md:pb-40">
      <div className="mx-auto w-full max-w-3xl px-6 md:px-10">
        <h2
          id="writing-heading"
          className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground"
        >
          Technical writing
        </h2>

        <ul className="mt-12 flex flex-col gap-10">
          {POSTS.map((post) => (
            <li key={post.title}>
              <Reveal>
                {post.href ? (
                  <a
                    href={post.href}
                    className="text-lg font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </a>
                ) : (
                  <p className="flex flex-wrap items-baseline gap-x-3 text-lg font-medium text-foreground">
                    {post.title}
                    <span className="text-xs font-normal uppercase tracking-[0.2em] text-muted-foreground">
                      Coming soon
                    </span>
                  </p>
                )}
                <p className="mt-2 text-pretty text-lg leading-relaxed text-muted-foreground">{post.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
