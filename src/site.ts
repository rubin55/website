// Site wide settings, used in page metadata and the feed.
export const site = {
  title: 'rubin55.org',
  description: "Rubin's internet site on the internet. Ah yes well™",
  timezone: 'Europe/Amsterdam',
  author: 'Rubin Simons',
};

// Format a date like "July 3, 2023", in the site time zone.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: site.timezone });
