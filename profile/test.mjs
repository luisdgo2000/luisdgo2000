import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));const cfg=JSON.parse(fs.readFileSync(path.join(root,'profile/config.json'),'utf8'));
assert.match(cfg.name,/^[A-Za-z]{1,8}$/);assert.ok(cfg.stack.length<=16);assert.equal(cfg.projects.length,4);assert.equal(cfg.links.length,4);
const cards=path.join(root,'profile/cards'),files=fs.readdirSync(cards).filter(n=>n.endsWith('.svg'));assert.equal(files.length,32);
for(const name of files){const s=fs.readFileSync(path.join(cards,name),'utf8');assert.match(s,/^<svg\b/);assert.match(s,/<\/svg>$/);assert.match(s,/prefers-reduced-motion/);assert.doesNotMatch(s,/<script\b|<foreignObject\b|NaN|undefined|href="https?:/);}
const readme=fs.readFileSync(path.join(root,'README.md'),'utf8');assert.equal((readme.match(/<picture>/g)||[]).length,12+cfg.links.filter(l=>l.url).length);for(const m of readme.matchAll(/(?:src|srcset)="\.\/([^\"]+)"/g))assert.ok(fs.existsSync(path.join(root,m[1])),m[1]);
console.log('PASS: config, 32 SVGs, theme references, motion preferences, no remote SVG dependencies.');
