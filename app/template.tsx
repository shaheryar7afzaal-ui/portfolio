import { PageIntro } from '@/components/page-intro'

// A template re-mounts on every navigation, so the intro replays each time.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageIntro>{children}</PageIntro>
}
