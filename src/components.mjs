// Small template components. Every content string goes through esc() or md().

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// *word* -> <em>word</em>, after escaping.
export const md = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

const ext = (href, label) => `<a class="link" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}<span aria-hidden="true"> ↗</span></a>`;

export const Head = (site) => `
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(site.description)}">
<link rel="canonical" href="${esc(site.url)}">
<meta name="theme-color" content="#F7F6F2">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(site.title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:url" content="${esc(site.url)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#5F6B3C"/><text x="32" y="45" font-family="Georgia,serif" font-size="38" font-style="italic" text-anchor="middle" fill="#F7F6F2">k</text></svg>')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300..500&display=swap">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'AI Engineer Intern',
  worksFor: { '@type': 'Organization', name: 'Showpad' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'BITS Pilani, Goa Campus' },
  sameAs: site.social.map((s) => s.href),
}).replace(/</g, '\\u003c')}</script>`;

export const Nav = (site, items) => `
<a class="skip" href="#main">Skip to content</a>
<div class="progress" id="progress" aria-hidden="true"></div>
<header class="topbar">
  <div class="wrap topbar-inner">
    <a class="wordmark" href="#top">${esc(site.name.split(' ')[0])}<em>.</em></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" class="menu" aria-label="Sections">
      <ul>${items.map((i) => `<li><a href="#${esc(i.id)}">${esc(i.label)}</a></li>`).join('')}</ul>
    </nav>
  </div>
</header>`;

export const Hero = (h) => `
<section class="hero" id="top">
  <div class="wrap grid">
    <p class="label hero-kicker rise">${esc(h.kicker)}</p>
    <h1 class="display rise" style="--d:80ms">${md(h.headline)}</h1>
    <p class="hero-aside rise" style="--d:220ms">${md(h.aside)}</p>
    <dl class="facts rise" style="--d:320ms">
      ${h.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}
    </dl>
  </div>
</section>`;

export const Section = ({ id, label, title, intro = '', body }) => `
<section id="${esc(id)}" class="section" aria-labelledby="${esc(id)}-title">
  <div class="wrap grid">
    <div class="section-label"><p class="label">${esc(label)}</p></div>
    <div class="section-main">
      <h2 id="${esc(id)}-title" class="h2 reveal">${md(title)}</h2>
      ${intro ? `<p class="intro reveal">${md(intro)}</p>` : ''}
      ${body}
    </div>
  </div>
</section>`;

export const About = (a) => `
<div class="about reveal">
  <div class="prose">${a.paragraphs.map((p) => `<p>${md(p)}</p>`).join('')}</div>
  <aside class="record" aria-label="Roles">
    <p class="label">Record</p>
    <ol>${a.record.map((r) => `<li><span class="when">${esc(r.when)}</span><span class="role">${esc(r.role)}</span><span class="org">${esc(r.org)}</span></li>`).join('')}</ol>
  </aside>
</div>`;

export const Shelf = (p) => `
<article class="project shelf reveal">
  <div class="project-text">
    <p class="label">${esc(p.kind)}</p>
    <h3 class="project-name">${esc(p.name)}</h3>
    <p class="project-summary">${md(p.summary)}</p>
    <ul class="ticks">${p.details.map((d) => `<li>${md(d)}</li>`).join('')}</ul>
    <p class="stack">${p.stack.map(esc).join(' · ')}</p>
  </div>
  <figure class="pipeline" aria-label="How an item moves through Shelf">
    <figcaption class="label">Each saved item</figcaption>
    <ol>${p.stages.map((s, i) => `<li><span class="step">${String(i + 1).padStart(2, '0')}</span>${esc(s)}</li>`).join('')}</ol>
  </figure>
</article>`;

export const MoneyTrail = (p) => `
<article class="project trail reveal">
  <div class="masthead">
    <p class="masthead-rule"><span>Weekly</span><span>Finance</span><span>Thursdays</span></p>
    <h3 class="masthead-name">${esc(p.name)}</h3>
  </div>
  <div class="trail-body">
    <p class="label">${esc(p.kind)}</p>
    <p class="project-summary">${md(p.summary)}</p>
    <dl class="stats">${p.stats.map((s) => `<div><dt>${esc(s.l)}</dt><dd>${esc(s.n)}</dd></div>`).join('')}</dl>
  </div>
</article>`;

export const Interests = (items) => `
<ul class="interests">${items
  .map((i) => `<li class="reveal"><h3>${md(i.name)}</h3><p>${md(i.text)}</p></li>`)
  .join('')}</ul>`;

export const Thursdays = (w) => `
<figure class="thursdays reveal">
  <div class="dots" role="img" aria-label="${esc(w.issues)} issues">${'<span></span>'.repeat(w.issues)}<span class="more" aria-hidden="true">+</span></div>
  <figcaption>${md(w.caption)}</figcaption>
</figure>`;

export const Now = (n) => `
<p class="updated reveal">Updated ${esc(n.updated)}</p>
<dl class="now reveal">${n.items.map((i) => `<div><dt>${esc(i.k)}</dt><dd>${md(i.v)}</dd></div>`).join('')}</dl>`;

export const Contact = (c, site) => `
<section id="contact" class="contact" aria-labelledby="contact-title">
  <div class="wrap grid">
    <div class="section-label"><p class="label">Contact</p></div>
    <div class="section-main">
      <h2 id="contact-title" class="display contact-title reveal">${md(c.title)}</h2>
      <p class="intro reveal">${md(c.text)}</p>
      <div class="email reveal">
        <a class="email-addr" id="email" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        <button class="copy" id="copy" type="button">Copy</button>
        <span class="sr" id="copy-status" role="status"></span>
      </div>
      <ul class="social reveal">${site.social.map((s) => `<li>${ext(s.href, s.label)}</li>`).join('')}</ul>
    </div>
  </div>
</section>`;

export const Footer = (site) => `
<footer class="footer">
  <div class="wrap footer-inner">
    <p>© ${new Date().getFullYear()} ${esc(site.name)}</p>
    <a class="link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
  </div>
</footer>`;
