// Short-link forwarding done by 404.html (js/shortlink.js). Pure logic, no server:
//   node --test test/shortlink.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { target } = createRequire(import.meta.url)('../js/shortlink.js');

test('x-prefixed paths forward to the shortener without the x', () => {
  assert.equal(target('/xK2Jj', '', ''), 'https://s.cgk.sh/K2Jj');
});

test('a trailing slash is tolerated', () => {
  assert.equal(target('/xK2Jj/', '', ''), 'https://s.cgk.sh/K2Jj');
});

test('query and fragment are carried along', () => {
  assert.equal(target('/xK2Jj', '?a=1', '#top'), 'https://s.cgk.sh/K2Jj?a=1#top');
});

test('whatever follows the x is passed through as-is', () => {
  assert.equal(target('/xmy-Link_2', '', ''), 'https://s.cgk.sh/my-Link_2');
});

test('everything else stays a normal 404', () => {
  for (const p of ['/', '/x', '/x/', '/XK2Jj', '/blog/missing', '/xK2/Jj']) {
    assert.equal(target(p, '', ''), null, p);
  }
});
