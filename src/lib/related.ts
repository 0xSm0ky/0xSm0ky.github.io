import type { CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'blog'>;

// Posts to suggest at the end of a post: same language first, then most shared tags, then newest.
export function relatedPosts(post: Post, all: Post[], count = 2): Post[] {
  const score = (p: Post) =>
    (p.data.lang === post.data.lang ? 100 : 0) +
    p.data.tags.filter((t) => post.data.tags.includes(t)).length;
  return all
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a) || b.data.date.getTime() - a.data.date.getTime())
    .slice(0, count);
}
