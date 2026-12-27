import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'project'>;

export const CATEGORIES = ['personnel', 'universitaire', 'professionnel'] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
	personnel: 'Personnel',
	universitaire: 'Universitaire',
	professionnel: 'Professionnel',
};

export function sortProjects(projects: Project[]) {
	return [...projects].sort(
		(a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0)
	);
}

export function slugifyTechnology(name: string) {
	return name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export interface Technology {
	slug: string;
	label: string;
}

export function getTechnologies(projects: Project[]): Technology[] {
	const bySlug = new Map<string, string>();
	for (const project of projects) {
		for (const tech of project.data.stack) {
			const slug = slugifyTechnology(tech);
			if (slug && !bySlug.has(slug)) bySlug.set(slug, tech);
		}
	}
	return [...bySlug.entries()]
		.map(([slug, label]) => ({ slug, label }))
		.sort((a, b) => a.label.localeCompare(b.label, 'fr'));
}
