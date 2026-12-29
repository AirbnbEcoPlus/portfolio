import type { CollectionEntry } from 'astro:content';
import { slugify } from './slug';

export type BlogPost = CollectionEntry<'blog'>;

export interface Tag {
	slug: string;
	label: string;
}

export function sortPosts(posts: BlogPost[]) {
	return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getTags(posts: BlogPost[]): Tag[] {
	const bySlug = new Map<string, string>();
	for (const post of posts) {
		for (const tag of post.data.tags ?? []) {
			const slug = slugify(tag);
			if (slug && !bySlug.has(slug)) bySlug.set(slug, tag);
		}
	}
	return [...bySlug.entries()]
		.map(([slug, label]) => ({ slug, label }))
		.sort((a, b) => a.label.localeCompare(b.label, 'fr'));
}

export function postHasTag(post: BlogPost, slug: string) {
	return (post.data.tags ?? []).some((tag) => slugify(tag) === slug);
}
