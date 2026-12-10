const fs = require('fs');
const path = 'tidsmaskinen/data.js';
let src = fs.readFileSync(path, 'utf8');
const marker = 'window.TIDS_DATA = ';
let idx = -1, all = [];
while ((idx = src.indexOf(marker, idx + 1)) !== -1) all.push(idx);
const codeIdx = all[all.length - 1];
const headerEnd = codeIdx;
const bodyStart = codeIdx + marker.length;
let body = src.slice(bodyStart).trim().replace(/;\s*$/, '');
const obj = JSON.parse(body);

// Items whose Danish usage is genuinely doubtful and needs an actual native-speaker check.
// Everything else in the original 124 verify:true set was resolved by this run's grammar-rule audit.
const KEEP_VERIFY = new Set([
  'jeg-var-rejst-allerede-da-du-ringede',
  'da-jeg-kom-til-stationen-var-toget-allerede-koert',
  'da-vi-naaede-stationen-var-toget-ikke-engang-naaet-frem',
  'vi-skal-moedes-foran-biografen-i-aften',
  'jeg-skal-besoege-min-mormor-i-weekenden',
  'vi-skal-flytte-ind-i-det-nye-hus-i-naeste-uge',
  'vi-skal-ses-paa-mandag',
]);

let cleared = 0, kept = 0, fixed = 0;
for (const mode in obj) {
  for (const item of obj[mode]) {
    if (item.verify === true) {
      if (KEEP_VERIFY.has(item.id)) {
        kept++;
      } else {
        delete item.verify;
        cleared++;
      }
    }

    if (item.id === 'hun-fortalte-at-hun-allerede-havde-forberedet-alt-til') {
      const i = item.options.indexOf('forberedt');
      if (i !== -1) { item.options[i] = 'forberedte'; fixed++; }
    }
    if (item.id === 'vi-maatte-aldrig-blive-ude-efter-klokken-ti') {
      item.note = 'Måtte ikke/aldrig udtrykker et forbud i fortiden.';
      fixed++;
    }
    if (item.id === 'jeg-skal-nok-klare-det-saa-du-skal-ikke-bekymre-dig' ||
        item.id === 'jeg-skal-nok-ringe-naar-jeg-er-hjemme') {
      item.note = 'Skal nok udtrykker et løfte eller en forsikring om, at noget vil gå godt.';
      fixed++;
    }
  }
}

console.log('cleared verify:', cleared, '| kept verify:', kept, '| content fixes:', fixed);

const newBody = JSON.stringify(obj, null, 2);
const newSrc = src.slice(0, headerEnd) + marker + newBody + ';\n';
fs.writeFileSync(path, newSrc, 'utf8');
console.log('wrote', path);
