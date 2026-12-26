#!/usr/bin/env node
/**
 * Addresses of EPLC's earlier websites keep working on GitHub Pages: each old address gets a tiny page that
 * forwards to the new one (e.g. /board-of-directors/ -> /board). Usage: node scripts/pages-redirects.mjs dist [/base]
 * (On the HostGator site the same forwards are in public/.htaccess.)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const [out = 'dist', base = ''] = process.argv.slice(2);
const MAP = {
  home: '/', 'board-of-directors': '/board', affiliates: '/partners', services: '/programs', 'events-cal': '/events',
  'nura-aman': '/board', 'nora-hachemi': '/board', 'grace-diaz': '/board', 'fouzia-noor': '/board', 'annette-gordan': '/board', 'yasin-awed': '/board',
  'category/board-of-directors': '/board',
};
for (const [from, to] of Object.entries(MAP)) {
  const target = base + (to === '/' ? '/' : to);
  const html = `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>EPLC</title><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${target}"><a href="${target}">${target}</a>`;
  mkdirSync(resolve(out, from), { recursive: true });
  writeFileSync(resolve(out, from, 'index.html'), html);
}
console.log(`Old addresses forwarded: ${Object.keys(MAP).length}`);
