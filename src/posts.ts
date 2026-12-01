import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from './site';

type Entry = CollectionEntry<'content'>;

// Date of the last change to an entry.
export const updated = (entry: Entry) => entry.data.updated ?? entry.data.created;

// Day of a date as "YYYY-MM-DD" in the site time zone.
const day = (date: Date) => date.toLocaleDateString('en-CA', { timeZone: site.timezone });

// All entries, most recently updated day first, then most recently created.
export async function getEntries() {
  const entries = await getCollection('content');
  return entries.sort((a, b) =>
    day(updated(b)).localeCompare(day(updated(a))) ||
    b.data.created.valueOf() - a.data.created.valueOf());
}

// All posts, which have "post" as the first tag.
export async function getPosts() {
  const entries = await getEntries();
  return entries.filter((entry) => entry.data.tags[0] === 'post');
}

// Tags that entries use, most used first, then alphabetical.
export async function getTags() {
  const entries = await getCollection('content');
  const groups = Map.groupBy(entries.flatMap((entry) => entry.data.tags), (tag) => tag);
  return [...groups]
    .sort(([a, x], [b, y]) => y.length - x.length || a.localeCompare(b))
    .map(([tag]) => tag);
}

// Public path of an entry.
export const path = (entry: Entry) => `/${entry.id}/`;
