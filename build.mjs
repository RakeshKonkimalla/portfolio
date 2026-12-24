import { build, transform } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Render at build time: all content and project disclosures work without JS.
await mkdir('node_modules/.cache', { recursive: true });
await build({ entryPoints: ['src/Portfolio.jsx'], outfile: 'node_modules/.cache/portfolio.mjs', bundle: true, platform: 'node', format: 'esm', external: ['react'] });
const { default: Portfolio } = await import('./node_modules/.cache/portfolio.mjs');
const { code: css } = await transform(await readFile('src/site.css', 'utf8'), { loader: 'css', minify: true });
const page = renderToStaticMarkup(React.createElement(Portfolio));
await mkdir('docs', { recursive: true });
await writeFile('docs/index.html', `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a1226"><meta name="description" content="Rakesh Konkimalla’s software engineering portfolio. Explore Android, browser engineering, document retrieval and marketplace projects."><title>Rakesh Konkimalla | Software Engineering Portfolio</title><style>${css}</style></head><body>${page}</body></html>\n`);
