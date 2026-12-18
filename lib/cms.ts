import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getHomepageContent() {
  const entry = await cms.getEntry('homepage', 'home')
  if (!entry) throw new Error('Missing homepage content at .v0-cms/homepage/home.md')
  return entry.data
}

export async function getOffscreenContent() {
  const entry = await cms.getEntry('offscreen', 'off-screen')
  if (!entry) throw new Error('Missing off-screen content at .v0-cms/offscreen/off-screen.md')
  return entry.data
}
