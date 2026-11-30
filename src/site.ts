// Site wide settings, used in page metadata and the about page.
export const site = {
  title: 'rubin55.org',
  description: "Rubin's internet site on the internet. Ah yes well™",
  timezone: 'Europe/Amsterdam',
  author: {
    name: 'Rubin Simons',
    bio: 'Ah yes well.',
    avatar: '/rubin.gif',
    links: [
      { label: 'The Hague, NL', url: 'https://en.wikipedia.org/wiki/The_Hague' },
      { label: 'GitHub', url: 'https://github.com/rubin55' },
    ],
  },
};

// Format a date like "July 3, 2023", in the site time zone.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: site.timezone });
