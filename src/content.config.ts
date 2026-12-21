import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const frontMatter = z.object({
    title: z.string().trim().min(1),
    date: z.union([z.string(), z.date()]).pipe(z.coerce.date()),
})

const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: z.preprocess((data: Record<string, unknown>) => {
        // 兼容 Joplin 导出稿
        if (!('date' in data) && 'created' in data) {
            return { ...data, date: data.created }
        }
        return data
    }, frontMatter),
})

export const collections = { blog }
