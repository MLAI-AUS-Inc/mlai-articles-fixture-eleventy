export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('blog-media');
  eleventyConfig.ignores.add('blog-media/**');

  return { pathPrefix: process.env.PAGES_BASE_PATH || '/' };
}
