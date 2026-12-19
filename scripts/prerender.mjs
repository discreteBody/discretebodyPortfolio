// Injects the server-rendered HTML into dist/index.html so crawlers and link
// previews see the full content without running JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrEntry = pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href;
const { render } = await import(ssrEntry);

const file = path.join(root, 'dist/index.html');
const template = await readFile(file, 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('Placeholder <!--app-html--> not found in dist/index.html');

await writeFile(file, template.replace('<!--app-html-->', render()));
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('Pre-rendered dist/index.html');
