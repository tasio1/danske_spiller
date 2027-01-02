const fs = require('fs');
const path = require('path');

const newItems = require('./tmp_new_edit_text.js');
const dataPath = path.join(__dirname, 'skrivekontrollen', 'data.js');
let text = fs.readFileSync(dataPath, 'utf8');

// --- sanity checks on the new items before touching the file ---
const seenIds = new Set();
for (const item of newItems) {
  if (!item.id || seenIds.has(item.id)) throw new Error('bad/duplicate id: ' + item.id);
  seenIds.add(item.id);
  if (!['A1','A2','B1','B2','C1'].includes(item.level)) throw new Error('bad level on ' + item.id);
  if (item.mode !== 'edit_text') throw new Error('bad mode on ' + item.id);
  if (!item.context || !item.original || !item.note) throw new Error('missing field on ' + item.id);
  if (!Array.isArray(item.issues) || item.issues.length < 2 || item.issues.length > 3) {
    throw new Error('issues count out of [2,3] on ' + item.id);
  }
  // check every target is an exact substring of original, and spans don't overlap
  const spans = [];
  for (const iss of item.issues) {
    if (!['word_order','tense','agreement','quantifier','article','reference','infinitive_marker','pronoun','register','passive_form'].includes(iss.type)) {
      throw new Error('bad issue type ' + iss.type + ' on ' + item.id);
    }
    const idx = item.original.indexOf(iss.target);
    if (idx === -1) throw new Error('target not found verbatim in original on ' + item.id + ': "' + iss.target + '"');
    if (!Array.isArray(iss.accepted_replacements) || iss.accepted_replacements.length === 0) {
      throw new Error('empty accepted_replacements on ' + item.id);
    }
    spans.push([idx, idx + iss.target.length]);
  }
  spans.sort((a,b) => a[0]-b[0]);
  for (let i = 1; i < spans.length; i++) {
    if (spans[i][0] < spans[i-1][1]) throw new Error('overlapping issue spans on ' + item.id);
  }
}
// check against existing ids in the file already (avoid collisions)
for (const item of newItems) {
  if (text.includes('"' + item.id + '"')) throw new Error('id already present in data.js: ' + item.id);
}

// --- locate the EDIT_TEXT array's closing bracket (the one right before global.SKRIVEKONTROLLEN_DATA) ---
const marker = 'global.SKRIVEKONTROLLEN_DATA = {';
const markerIdx = text.indexOf(marker);
if (markerIdx === -1) throw new Error('marker not found');
const before = text.slice(0, markerIdx);
const closeIdx = before.lastIndexOf('\n];');
if (closeIdx === -1) throw new Error('closing bracket not found');

const head = text.slice(0, closeIdx); // ends right after the last item's closing "}"
const tail = text.slice(closeIdx); // starts with "\n];\n\n  global.SKRIVEKONTROLLEN_DATA..."

const serialized = newItems.map(item => {
  const json = JSON.stringify(item, null, 2);
  return json.split('\n').map(line => '  ' + line).join('\n');
}).join(',\n');

const newText = head + ',\n' + serialized + tail;
fs.writeFileSync(dataPath, newText, 'utf8');
console.log('Inserted', newItems.length, 'items. New file length:', newText.length);
