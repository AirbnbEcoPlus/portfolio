import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	type: 'content',
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		tags: z.array(z.string()).default([]),
	}),
});

const project = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		heroImage: z.string().optional(),
		link: z.string().optional(),
		stack: z.array(z.string()).default([]),
		period: z.string().optional(),
		category: z.enum(['professionnel', 'universitaire', 'personnel']).default('personnel'),
		// Sert uniquement au tri des fiches.
		date: z.coerce.date().optional(),
	}),
});

export const collections = { blog, project };
