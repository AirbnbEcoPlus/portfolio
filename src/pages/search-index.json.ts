import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

function stripMarkdown(markdown: string) {
	return markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/~~~[\s\S]*?~~~/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/^#{1,6}\s+/gm, '')
		.replace(/^\s*[-*+]\s+/gm, '')
		.replace(/^\s*\d+\.\s+/gm, '')
		.replace(/[>*_`~|]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function excerpt(markdown: string, maxLength = 240) {
	const text = stripMarkdown(markdown);
	if (text.length <= maxLength) return text;
	return `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
}

export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	const projects = (await getCollection('project')).sort(
		(a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0)
	);

	const index = {
		articles: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			date: post.data.pubDate.toISOString(),
			excerpt: excerpt(post.body ?? ''),
			url: `/blog/${post.slug}/`,
		})),
		projects: projects.map((project) => ({
			title: project.data.title,
			description: project.data.description,
			date: project.data.date ? project.data.date.toISOString() : null,
			category: project.data.category,
			stack: project.data.stack,
			url: `/projects/${project.slug}/`,
		})),
	};

	return new Response(JSON.stringify(index), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
		},
	});
};
