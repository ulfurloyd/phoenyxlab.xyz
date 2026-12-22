import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projectSchema = z.object({
    title: z.string(),
    description: z.string(),
    github: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(999),
});

export const collections = {
    projects: defineCollection({
        loader: glob({
            pattern: "**/*.md",
            base: "./src/content/projects",
        }),
        schema: projectSchema,
    }),

    retiredProjects: defineCollection({
        loader: glob({
            pattern: "**/*.md",
            base: "./src/content/retired-projects",
        }),
        schema: projectSchema,
    }),
};
