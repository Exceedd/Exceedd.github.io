// Renders src/ into index.html, sitemap.xml and robots.txt. No dependencies.
import { readFileSync, writeFileSync } from 'node:fs';
import * as c from './src/content.mjs';
import { Head, Nav, Hero, Section, About, Shelf, MoneyTrail, Interests, Thursdays, Now, Contact, Footer } from './src/components.mjs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

export function render() {
  const css = read('./src/styles.css');
  const js = read('./src/main.js');
  return `<!doctype html>
<html lang="en">
<head>${Head(c.site)}
<style>${css}</style>
</head>
<body>
${Nav(c.site, c.nav)}
<main id="main">
${Hero(c.hero)}
${Section({ id: 'about', label: 'About', title: c.about.title, body: About(c.about) })}
${Section({ id: 'projects', label: 'Selected projects', title: c.projects.title, body: Shelf(c.projects.shelf) + MoneyTrail(c.projects.moneyTrail) })}
${Section({ id: 'interests', label: 'Interests & curiosities', title: c.interests.title, body: Interests(c.interests.items) })}
${Section({ id: 'writing', label: 'Writing', title: c.writing.title, intro: c.writing.intro, body: Thursdays(c.writing) })}
${Section({ id: 'now', label: 'Currently', title: c.now.title, body: Now(c.now) })}
${Contact(c.contact, c.site)}
</main>
${Footer(c.site)}
<script>${js}</script>
</body>
</html>
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(new URL('./index.html', import.meta.url), render());
  writeFileSync(new URL('./robots.txt', import.meta.url), `User-agent: *\nAllow: /\nSitemap: ${c.site.url}sitemap.xml\n`);
  writeFileSync(
    new URL('./sitemap.xml', import.meta.url),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${c.site.url}</loc></url></urlset>\n`
  );
  console.log('Built index.html, robots.txt, sitemap.xml');
}
