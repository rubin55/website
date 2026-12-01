import { getCollection, type CollectionEntry } from 'astro:content';

type Entry = CollectionEntry<'content'>;

// Date of the last change to an entry.
export const updated = (entry: Entry) => entry.data.updated ?? entry.data.created;

// All entries, most recently updated first.
export async function getEntries() {
  const entries = await getCollection('content');
  return entries.sort((a, b) => updated(b).valueOf() - updated(a).valueOf());
}

// All posts, which have "post" as the first tag.
export async function getPosts() {
  const entries = await getEntries();
  return entries.filter((entry) => entry.data.tags[0] === 'post');
}

// Public path of an entry.
export const path = (entry: Entry) => `/${entry.id}/`;
