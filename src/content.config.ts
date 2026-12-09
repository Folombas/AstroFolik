import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.date(),
        author: z.string().default('Alex Folombas'),
    }),
});

export const collections = { articles };
