import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../../../../consts';
import { getTags, postHasTag, sortPosts } from '../../../../utils/tags';

export async function getStaticPaths() {
	const posts = await getCollection('blog');
	const tags = getTags(posts);
	return tags.map((tag) => ({
		params: { tag: tag.slug },
	}));
}

export async function GET(context) {
	const allPosts = await getCollection('blog');
	const tags = getTags(allPosts);
	const slug = context.params.tag;
	const label = tags.find((tag) => tag.slug === slug)?.label ?? slug;
	const posts = sortPosts(allPosts.filter((post) => postHasTag(post, slug)));

	return rss({
		title: `${SITE_TITLE} — Blog — ${label}`,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			categories: post.data.tags,
			link: `/blog/${post.slug}/`,
		})),
	});
}
