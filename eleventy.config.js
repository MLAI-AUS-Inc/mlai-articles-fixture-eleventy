export default function (config) {
  config.addPassthroughCopy('blog/*/pictures/**');
  config.addPassthroughCopy('blog/*/files/**');

  config.addFilter('day', date => date.toISOString().slice(0, 10));
  config.addFilter('readableDate', date => new Date(date).toLocaleDateString('en-AU', {
    dateStyle: 'long', timeZone: 'UTC'
  }));
  config.addFilter('absoluteUrl', (path, pageUrl) =>
    new URL(path, new URL(pageUrl, 'https://mlai-aus-inc.github.io')).href
  );

  return { pathPrefix: process.env.PAGES_BASE_PATH ?? '/mlai-articles-fixture-eleventy' };
}
