import { defineConfig } from 'astro/config'

export default defineConfig({
    site: 'https://phantomfancy.github.io',
    prerenderConflictBehavior: 'error',
    markdown: {
        shikiConfig: {
            theme: 'css-variables',
            // Shiki 暂不支持 Doxyfile 和 gitattributes
            langAlias: { doxyfile: 'ini', gitattributes: 'properties' },
        },
    },
})
