// One-off: merge tmp_comma_new.json (130 conjunction items) + new diverse-category
// comma items into skrivekontrollen/data.js's COMMA array. Deleted after use.
const fs = require('fs');

const fresh = JSON.parse(fs.readFileSync('tmp_comma_new.json', 'utf8'));

function item(id, level, text, startC, noStartC, note) {
  return {
    id, level, mode: 'comma',
    text_without_commas: text,
    accepted: { start_comma: [startC], no_start_comma: [noStartC] },
    note
  };
}

const LIST_NOTE = 'I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med "og"; dette gælder uanset kommapraksis.';
const lists = [
  ['Hun pakkede en frakke en kjole og et par sko', 'Hun pakkede en frakke, en kjole og et par sko.'],
  ['Vi så løver elefanter giraffer og zebraer i safariparken', 'Vi så løver, elefanter, giraffer og zebraer i safariparken.'],
  ['Han talte tysk fransk spansk og lidt italiensk', 'Han talte tysk, fransk, spansk og lidt italiensk.'],
  ['De spiste suppe kylling og is til dessert', 'De spiste suppe, kylling og is til dessert.'],
  ['Jeg skal handle ind vaske tøj og lave mad i aften', 'Jeg skal handle ind, vaske tøj og lave mad i aften.'],
  ['Hun er klog flittig og meget hjælpsom', 'Hun er klog, flittig og meget hjælpsom.'],
  ['Byen har et gammelt slot en smuk kirke og et travlt torv', 'Byen har et gammelt slot, en smuk kirke og et travlt torv.'],
  ['Vi besøgte Paris Rom Berlin og Wien i sommerferien', 'Vi besøgte Paris, Rom, Berlin og Wien i sommerferien.'],
  ['Han samler frimærker mønter og gamle postkort', 'Han samler frimærker, mønter og gamle postkort.'],
  ['Hun kan lide at løbe svømme og cykle om morgenen', 'Hun kan lide at løbe, svømme og cykle om morgenen.'],
  ['Mødet handlede om budgettet personalet og de nye regler', 'Mødet handlede om budgettet, personalet og de nye regler.'],
  ['De unge lærte at læse at skrive og at regne', 'De unge lærte at læse, at skrive og at regne.'],
  ['Vejret var koldt vådt og blæsende hele weekenden', 'Vejret var koldt, vådt og blæsende hele weekenden.'],
  ['Vi inviterede naboerne familien og et par gamle venner', 'Vi inviterede naboerne, familien og et par gamle venner.'],
  ['Hun skrev en bog en artikel og flere digte sidste år', 'Hun skrev en bog, en artikel og flere digte sidste år.'],
  ['Han reparerede cyklen malede hegnet og ryddede garagen i weekenden', 'Han reparerede cyklen, malede hegnet og ryddede garagen i weekenden.'],
  ['Butikken sælger bøger blade og postkort', 'Butikken sælger bøger, blade og postkort.'],
  ['De diskuterede planen budgettet og tidsplanen på mødet', 'De diskuterede planen, budgettet og tidsplanen på mødet.'],
  ['Vi pakkede telt sovepose og madrasser til turen', 'Vi pakkede telt, sovepose og madrasser til turen.'],
  ['Hun elsker musik kunst og litteratur', 'Hun elsker musik, kunst og litteratur.']
].map(([t, c], i) => item(
  'komma-liste-' + String(i + 1).padStart(2, '0'),
  i < 10 ? 'B1' : 'B2',
  t, c, c, LIST_NOTE
));

const APP_NOTE = 'En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis.';
const appositions = [
  ['Vi besøgte København Danmarks hovedstad', 'Vi besøgte København, Danmarks hovedstad.'],
  ['Han arbejder for Mærsk et af Danmarks største firmaer', 'Han arbejder for Mærsk, et af Danmarks største firmaer.'],
  ['Hun læste om Marie Curie den første kvinde der vandt en Nobelpris', 'Hun læste om Marie Curie, den første kvinde der vandt en Nobelpris.'],
  ['De rejste til Rom hovedstaden i Italien', 'De rejste til Rom, hovedstaden i Italien.'],
  ['Vi mødte Anders vores nye nabo', 'Vi mødte Anders, vores nye nabo.'],
  ['Han studerer ved Københavns Universitet Danmarks ældste universitet', 'Han studerer ved Københavns Universitet, Danmarks ældste universitet.'],
  ['Hun arbejder sammen med Peter den dygtigste i afdelingen', 'Hun arbejder sammen med Peter, den dygtigste i afdelingen.'],
  ['Vi så Kronborg slottet fra Hamlet', 'Vi så Kronborg, slottet fra Hamlet.'],
  ['Han elsker at læse om Einstein en af historiens største videnskabsmænd', 'Han elsker at læse om Einstein, en af historiens største videnskabsmænd.'],
  ['De besøgte Tivoli en af verdens ældste forlystelsesparker', 'De besøgte Tivoli, en af verdens ældste forlystelsesparker.'],
  ['Hun giftede sig med Lars hendes barndomsven', 'Hun giftede sig med Lars, hendes barndomsven.'],
  ['Vi spiste på Noma en af verdens mest berømte restauranter', 'Vi spiste på Noma, en af verdens mest berømte restauranter.'],
  ['Han bor i Odense Danmarks tredjestørste by', 'Han bor i Odense, Danmarks tredjestørste by.'],
  ['Hun interviewede borgmesteren byens øverste politiker', 'Hun interviewede borgmesteren, byens øverste politiker.'],
  ['De læste om vikingerne et folk der sejlede langt omkring', 'De læste om vikingerne, et folk der sejlede langt omkring.']
].map(([t, c], i) => item(
  'komma-apposition-' + String(i + 1).padStart(2, '0'),
  i < 8 ? 'B2' : 'C1',
  t, c, c, APP_NOTE
));

const FRONT_NOTE_BY_CONJ = {
  hvis: 'Når en ledsætning med "hvis" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  når: 'Når en ledsætning med "når" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  selvom: 'Når en ledsætning med "selvom" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  mens: 'Når en ledsætning med "mens" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  da: 'Når en ledsætning med "da" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  før: 'Når en ledsætning med "før" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  'efter at': 'Når en ledsætning med "efter at" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.',
  eftersom: 'Når en ledsætning med "eftersom" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis.'
};
const _counters = {};
function fronted_counter(key) {
  _counters[key] = (_counters[key] || 0) + 1;
  return _counters[key];
}
const fronted = [
  ['hvis', 'Hvis det regner i morgen bliver vi hjemme', 'Hvis det regner i morgen, bliver vi hjemme.'],
  ['hvis', 'Hvis du skynder dig når vi toget', 'Hvis du skynder dig, når vi toget.'],
  ['hvis', 'Hvis hun ringer så sig at jeg er optaget', 'Hvis hun ringer, så sig at jeg er optaget.'],
  ['når', 'Når solen skinner tager vi til stranden', 'Når solen skinner, tager vi til stranden.'],
  ['når', 'Når han er færdig med arbejdet ringer han til mig', 'Når han er færdig med arbejdet, ringer han til mig.'],
  ['når', 'Når børnene sover kan vi tale sammen', 'Når børnene sover, kan vi tale sammen.'],
  ['selvom', 'Selvom det var koldt gik vi en tur', 'Selvom det var koldt, gik vi en tur.'],
  ['selvom', 'Selvom hun var træt blev hun færdig med opgaven', 'Selvom hun var træt, blev hun færdig med opgaven.'],
  ['selvom', 'Selvom vi havde ventet længe gav vi ikke op', 'Selvom vi havde ventet længe, gav vi ikke op.'],
  ['mens', 'Mens hun læste lektier lavede han mad', 'Mens hun læste lektier, lavede han mad.'],
  ['mens', 'Mens toget holdt stille steg mange passagerer af', 'Mens toget holdt stille, steg mange passagerer af.'],
  ['mens', 'Mens vi ventede på bussen snakkede vi om weekenden', 'Mens vi ventede på bussen, snakkede vi om weekenden.'],
  ['da', 'Da jeg kom hjem var alle gået i seng', 'Da jeg kom hjem, var alle gået i seng.'],
  ['da', 'Da regnen stoppede gik vi ud igen', 'Da regnen stoppede, gik vi ud igen.'],
  ['da', 'Da hun så ham genkendte hun ham straks', 'Da hun så ham, genkendte hun ham straks.'],
  ['før', 'Før du går skal du huske nøglerne', 'Før du går, skal du huske nøglerne.'],
  ['før', 'Før mødet begyndte læste alle papirerne igennem', 'Før mødet begyndte, læste alle papirerne igennem.'],
  ['før', 'Før hun rejste sagde hun farvel til alle', 'Før hun rejste, sagde hun farvel til alle.'],
  ['efter at', 'Efter at vi havde spist gik vi en tur', 'Efter at vi havde spist, gik vi en tur.'],
  ['efter at', 'Efter at hun var blevet færdig ringede hun til sin mor', 'Efter at hun var blevet færdig, ringede hun til sin mor.'],
  ['efter at', 'Efter at regnen var stoppet kom solen frem', 'Efter at regnen var stoppet, kom solen frem.'],
  ['eftersom', 'Eftersom det var sent tog vi en taxa hjem', 'Eftersom det var sent, tog vi en taxa hjem.'],
  ['eftersom', 'Eftersom butikken var lukket måtte vi vente til i morgen', 'Eftersom butikken var lukket, måtte vi vente til i morgen.'],
  ['eftersom', 'Eftersom han ikke havde penge lånte han nogle af sin bror', 'Eftersom han ikke havde penge, lånte han nogle af sin bror.']
].map(([conj, t, c], i) => {
  const idConj = conj.replace(/\s+/g, '-');
  const n = fronted_counter(idConj);
  return item('komma-fremskudt-' + idConj + '-' + String(n).padStart(2, '0'), 'B1', t, c, c, FRONT_NOTE_BY_CONJ[conj]);
});

const newDiverse = [...lists, ...appositions, ...fronted];

const allNew = [...fresh, ...newDiverse];

const ids = new Set();
allNew.forEach(it => {
  if (ids.has(it.id)) throw new Error('dup id ' + it.id);
  ids.add(it.id);
});

const text = fs.readFileSync('skrivekontrollen/data.js', 'utf8');
const marker = '\n  ];\n\n\n  global.SKRIVEKONTROLLEN_DATA = {';
const idx = text.indexOf(marker);
if (idx === -1) throw new Error('marker not found');

function formatItem(it) {
  return JSON.stringify(it, null, 2).split('\n').map(l => '    ' + l).join('\n');
}

const inserted = ',\n' + allNew.map(formatItem).join(',\n');
const before = text.slice(0, idx); // ends right after the last existing item's closing "}"
const after = text.slice(idx); // starts with "\n  ];\n\n\n  global.SKRIVEKONTROLLEN_DATA = {"

const newText = before + inserted + after;
fs.writeFileSync('skrivekontrollen/data.js', newText, 'utf8');
console.log('inserted', allNew.length, 'items. fresh=', fresh.length, 'diverse=', newDiverse.length);
console.log('lists', lists.length, 'appositions', appositions.length, 'fronted', fronted.length);
