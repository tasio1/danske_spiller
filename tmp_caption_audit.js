global.window = {};
require('./tidsmaskinen/data.js');
var DATA = window.TIDS_DATA;

function byNote(item, rules){
  var n = item.note || '';
  for (var i = 0; i < rules.length; i++) if (n.indexOf(rules[i][0]) === 0) return rules[i][1];
  return null;
}

var R_PAST = { lit:['past'], cap:'Datid' }, R_NOW = { lit:['present'], cap:'Nu' }, R_FUT = { lit:['future'], cap:'Fremtid' };
var M1_RULES = [
  ['Planlagte begivenheder i fremtiden', { lit:['future'], cap:'Fremtid (nutid bruges om det planlagte)' }],
  ['Tidsudtryk som', R_PAST], ['En afsluttet handling', R_PAST], ['I en fortælling om afsluttede', R_PAST], ['Vaner, der hørte til en afsluttet', R_PAST],
  ['Det, der foregår nu', R_NOW], ['Vaner, der stadig gælder', R_NOW], ['Når noget gælder stadig', R_NOW],
  ['Generelle sandheder', { lit:['present'], cap:'Nu (gælder altid)' }],
  ['Nutid kan bruges til at gøre en historisk', { lit:[], cap:'Nutid bruges om fortiden' }]
];
var M4_RULES = [
  ['Faste planer', R_FUT], ['Kommer til at bruges', R_FUT], ['Skal udtrykker en aftale', R_FUT], ['Bliver bruges om tilstande, der indtræder i fremtiden', R_FUT],
  ['Har tænkt mig at', R_FUT], ['Planlagte fremtidige', R_FUT]
];
var M6_RULES = [
  ['Åbne betingelser', 1],
  ['Efter ville i hovedsætningen står hvis-sætningen i datid', 1],
  ['Når hvis-sætningen står i datid', 1],
  ['Hypotetisk nutid', 1],
  ['Noget, der ikke skete i fortiden', 1],
  ['Følgen af en betingelse, der ikke blev opfyldt i fortiden', 1],
  ['Kontrafaktisk fortid', 1],
  ['Når betingelsen hører til fortiden, men følgen gælder nu', 1]
];
var M7_RULES = [
  ['"For at" + infinitiv udtrykker formål',1],['"Ved at" + infinitiv udtrykker måden',1],['"Til at" + infinitiv bruges',1],
  ['Efter modalverber',1],['Efter se, høre og føle',1],['"Lade" + objekt',1],['Efter mange almindelige verber',1],
  ['Efter adjektiver som',1],['"Plejer" kræver',1],['"Uden at"',1],['"Være ved at"',1],['"Få noget + participium"',1],
  ['"Få nogen til at"',1],['"Være nødt til"',1],['"Lade være med at"',1],['"Have brug for"',1],['"Glad for"',1],
  ['Stolt kræver',1],['Sikker kræver',1],['Begejstret kræver',1],['"I stedet for at"',1]
];
var M8_RULES = [
  ['Blev + participium',1],['Bliver + participium',1],['Er blevet + participium',1],
  ['Er + participium',1],['Var + participium',1],['S-passiv passer til',1],['Passiv i modalkonstruktion',1],
  ['S-passiv bruges i upersonlig',1],['S-former kan udtrykke',1],['Når subjektet selv udfører',1],['Nogle verber har s-form',1]
];

function audit(mode, rules){
  var items = DATA[mode] || [];
  var matched = 0, unmatched = [];
  items.forEach(function(it){
    var r = byNote(it, rules);
    if (r) matched++; else unmatched.push(it.id + ' :: ' + (it.note||'').slice(0,70));
  });
  console.log('=== ' + mode + ' === matched ' + matched + '/' + items.length);
  console.log('--- sample unmatched (up to 15) ---');
  unmatched.slice(0,15).forEach(function(u){ console.log('  ' + u); });
  console.log('total unmatched: ' + unmatched.length);
}

audit('present_vs_preterite', M1_RULES);
audit('future', M4_RULES);
audit('conditional', M6_RULES);
audit('infinitive', M7_RULES);
audit('passive', M8_RULES);

// modal special-case: regex /fortiden/
var modalItems = DATA.modal || [];
var modalFort = modalItems.filter(function(it){ return /fortiden/.test(it.note||''); });
console.log('=== modal === notes containing "fortiden": ' + modalFort.length + '/' + modalItems.length);
modalFort.slice(0,20).forEach(function(it){ console.log('  ' + it.id + ' :: ' + it.note); });

// imperative: check answer-based heuristic coverage
var impItems = DATA.imperative || [];
var impSkipped = impItems.filter(function(it){
  var disp = (it.accepted_answers && it.accepted_answers[0]) || it.correct || '';
  return /^[a-zæøå]/.test(disp) || /^vil /i.test(disp);
});
console.log('=== imperative === items where display answer is lowercase-start or "vil ...": ' + impSkipped.length + '/' + impItems.length);
impSkipped.slice(0,20).forEach(function(it){ console.log('  ' + it.id + ' :: ' + ((it.accepted_answers&&it.accepted_answers[0])||it.correct)); });
