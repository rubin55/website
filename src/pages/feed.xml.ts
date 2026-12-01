import type { APIRoute } from 'astro';
import { getPosts, path, updated } from '../posts';
import { site } from '../site';

// Escape text for use in XML content and attributes.
const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async (context) => {
  const posts = await getPosts();
  const url = (path: string) => new URL(path, context.site).href;
  const latest = updated(posts[0]);

  // Keep the ids of the old Jekyll feed, so readers see no duplicates.
  const entries = posts.map((post) => `
  <entry>
    <title>${escape(post.data.title)}</title>
    <link href="${url(path(post))}"/>
    <id>${url(`/blog/${post.id}`)}</id>
    <published>${post.data.created.toISOString()}</published>
    <updated>${updated(post).toISOString()}</updated>
    <summary>${escape(post.data.description)}</summary>
    <content type="html">${escape(post.rendered?.html ?? '')}</content>
  </entry>`);

  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:base="${url('/')}">
  <title>${escape(site.title)}</title>
  <subtitle>${escape(site.description)}</subtitle>
  <link href="${url('/feed.xml')}" rel="self"/>
  <link href="${url('/')}"/>
  <id>${url('/feed.xml')}</id>
  <updated>${latest.toISOString()}</updated>
  <author><name>${escape(site.author)}</name></author>
  <icon>${url('/android-chrome-192x192.png')}</icon>${entries.join('')}
</feed>
`);
};
