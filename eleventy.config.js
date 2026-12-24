export default function (config) {
  for (const folder of ["images", "files"]) {
    const assets = `blog/*/${folder}/**`;
    config.ignores.add(assets);
    config.addPassthroughCopy(assets);
  }

  const day = new Intl.DateTimeFormat("en-AU", { dateStyle: "long", timeZone: "UTC" });
  config.addFilter("displayDate", date => day.format(date));
  config.addFilter("isoDate", date => date.toISOString().slice(0, 10));

  return { pathPrefix: process.env.PAGES_BASE_PATH || "/" };
}
