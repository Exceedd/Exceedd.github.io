import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esc, md } from '../src/components.mjs';
import { render } from '../build.mjs';
import { nav } from '../src/content.mjs';

test('content is escaped before italics are applied', () => {
  assert.equal(esc(`<a href="x">'&`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;');
  assert.equal(md('a *b* <i>'), 'a <em>b</em> &lt;i&gt;');
});

test('rendered page is complete', () => {
  const html = render();
  assert.ok(!html.includes('undefined'), 'no undefined content');
  assert.match(html, /<link rel="canonical" href="https:\/\/exceedd\.github\.io\/">/);
  assert.match(html, /<meta name="description" content="[^"]{50,}">/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, 'exactly one h1');
  for (const { id } of nav) assert.ok(html.includes(`id="${id}"`), `nav target #${id} exists`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'ids are unique');
});
