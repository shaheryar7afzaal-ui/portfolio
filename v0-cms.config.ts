import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    homepage: defineCollection({
      label: 'Homepage',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        introFirst: fields.textarea(),
        introSecond: fields.textarea(),
        socialCopy: fields.textarea(),
        emailAddress: fields.text(),
        experienceTag: fields.text(),
        projectsTag: fields.text(),
      }),
    }),
    offscreen: defineCollection({
      label: 'Off the screen',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        subtitle: fields.textarea(),
        outsideWork: fields.textarea(),
      }),
    }),
  },
})
