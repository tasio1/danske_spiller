// Render the selected Dannebrog SVG sources into their transparent PNG derivatives.
// From the repo root: npm ci --prefix tests --ignore-scripts; node shared/icons/build-icons.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {launch} from '../../tests/lib/harness.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));
const files=[['brand-logo-light.svg','brand-logo-light.png',2080,456],['brand-logo-dark.svg','brand-logo-dark.png',2080,456],['brand-mark.svg','brand-mark.png',456,456],['brand-mark.svg','favicon-36.png',36,36],['brand-mark.svg','apple-touch-icon.png',180,180]];
const browser=await launch();
try{const p=await browser.newPage();for(const [source,dest,width,height] of files){const svg=await fs.readFile(path.join(here,source),'utf8');await p.setViewport({width,height,deviceScaleFactor:1});await p.setContent('<!doctype html><meta charset="utf-8"><style>html,body{margin:0;width:100%;height:100%;background:transparent}svg{display:block;width:100%;height:100%}</style>'+svg);await p.screenshot({path:path.join(here,dest),omitBackground:true});}await fs.copyFile(path.join(here,'brand-mark.svg'),path.join(here,'favicon.svg'));}finally{await browser.close();}