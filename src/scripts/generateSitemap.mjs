import { writeFileSync } from "node:fs";
import { siteMetadata } from "../data/siteMetaData.mjs";

const PATHS = ["/", "/about", "/projects"];

const urls = PATHS.map(
  (path) => `  <url>\n    <loc>${siteMetadata.siteUrl}${path}</loc>\n  </url>`,
).join("\n");

writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
);
writeFileSync(
  "public/robots.txt",
  `User-agent: *
Allow: /
Sitemap: ${siteMetadata.siteUrl}/sitemap.xml
`,
);

console.log("Generated public/sitemap.xml and public/robots.txt");
