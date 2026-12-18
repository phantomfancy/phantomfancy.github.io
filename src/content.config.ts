import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// glob 默认从相对路径生成 ID，移动文章时可用 frontmatter 的 slug 保留原地址。
const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: z.object({
        title: z.string().trim().min(1),
        pubDate: z.coerce.date(),
    }),
})

export const collections = { blog }
