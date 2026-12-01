import { getCollection, type CollectionEntry } from 'astro:content';

// Date of the last change to a post.
export const updated = (post: CollectionEntry<'posts'>) => post.data.updated ?? post.data.created;

// All posts, most recently updated first.
export async function getPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => updated(b).valueOf() - updated(a).valueOf());
}

// Public path of a post, same as on the old Jekyll site.
export const path = (post: CollectionEntry<'posts'>) => `/blog/${post.id}/`;
