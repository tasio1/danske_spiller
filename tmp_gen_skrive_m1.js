// Scratch generator for skrivekontrollen Mode 1 (find_error) items.
// Hand-authored sentence pairs below; this script only derives token
// spans and the corrected sentence mechanically to avoid miscounting.
'use strict';
var fs = require('fs');

function tpl(kind, wrong, fix) {
  switch (kind) {
    case 'dobbelt':
      return 'Når der står et foranstillet "den/det/de" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'wordorder':
      return 'I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'passive':
      return 'Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'quantifier':
      return '"' + wrong.split(' ')[0] + '" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være "' + fix.split(' ')[0] + '".';
    case 'pron-obj':
      return 'Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'pron-subj':
      return 'Pronomenet er en del af sætningens subjekt og skal derfor stå i grundform; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'punct-quote':
      return 'Når en direkte tale efterfølges af en omtaleled som "sagde hun", skal der stå komma før det afsluttende anførselstegn, lige før ordet ' + wrong.replace(/"/g, '') + '.';
    case 'inf-add':
      return 'Efter dette udtryk kræves infinitivmærket "at" foran det følgende udsagnsord; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'inf-remove':
      return 'Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden "at"; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'tense-nutid':
      return 'Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'tense-foernutid':
      return 'Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes "' + wrong + '" til "' + fix + '".';
    default:
      return null;
  }
}

var entries = [];

// Bucket 1 — dobbelt bestemthed (14)
[
  ['fe-dobbelt-01', 'B1', 'Det store huset ligger ved stranden.', 'huset', 'hus'],
  ['fe-dobbelt-02', 'B1', 'Den gamle bilen holder foran skolen.', 'bilen', 'bil'],
  ['fe-dobbelt-03', 'B1', 'De nye bøgerne står på hylden.', 'bøgerne', 'bøger'],
  ['fe-dobbelt-04', 'B1', 'Det lille vinduet var åbent hele natten.', 'vinduet', 'vindue'],
  ['fe-dobbelt-05', 'B1', 'Den smukke byen ligger ved kysten.', 'byen', 'by'],
  ['fe-dobbelt-06', 'B1', 'Det søde barnet legede i haven.', 'barnet', 'barn'],
  ['fe-dobbelt-07', 'B1', 'De røde blomsterne dufter dejligt.', 'blomsterne', 'blomster'],
  ['fe-dobbelt-08', 'B1', 'De modne æblerne faldt fra træet.', 'æblerne', 'æbler'],
  ['fe-dobbelt-09', 'B1', 'Den nye skolen ligger langt væk.', 'skolen', 'skole'],
  ['fe-dobbelt-10', 'B1', 'Det store problemet skal løses i dag.', 'problemet', 'problem'],
  ['fe-dobbelt-11', 'B2', 'Det lange brevet lå på bordet.', 'brevet', 'brev'],
  ['fe-dobbelt-12', 'B2', 'Den gamle haven er fuld af ukrudt.', 'haven', 'have'],
  ['fe-dobbelt-13', 'B2', 'Den sorte katten sover på sofaen.', 'katten', 'kat'],
  ['fe-dobbelt-14', 'B2', 'De store hundene løb i parken.', 'hundene', 'hunde']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('dobbelt', r[3], r[4]) });
});

// Bucket 2 — adjective agreement (14), custom notes
entries.push(
  { id: 'fe-adj-01', level: 'B1', original: 'Det er et stor hus.', wrong: 'stor', fix: ['stort'], note: 'Foranstillet adjektiv foran et intetkønsord i ental ubestemt form skal have endelsen -t.' },
  { id: 'fe-adj-02', level: 'B1', original: 'Vi så et gammel slot på turen.', wrong: 'gammel', fix: ['gammelt'], note: '"Slot" er et intetkønsord, så adjektivet i ubestemt ental skal have endelsen -t.' },
  { id: 'fe-adj-03', level: 'B1', original: 'Det var en dyrt rejse.', wrong: 'dyrt', fix: ['dyr'], note: '"Rejse" er et fælleskønsord (en-ord), så adjektivet i ubestemt ental skal stå uden endelse.' },
  { id: 'fe-adj-04', level: 'B1', original: 'Hun har en hurtigt bil.', wrong: 'hurtigt', fix: ['hurtig'], note: '"Bil" er et fælleskønsord, så adjektivet skal stå i grundform uden -t.' },
  { id: 'fe-adj-05', level: 'B1', original: 'Vi mangler mange god idéer.', wrong: 'god', fix: ['gode'], note: 'Adjektivet foran et navneord i flertal skal have endelsen -e.' },
  { id: 'fe-adj-06', level: 'B1', original: 'Der var mange glad børn til festen.', wrong: 'glad', fix: ['glade'], note: 'Adjektivet foran et flertalsnavneord skal have endelsen -e.' },
  { id: 'fe-adj-07', level: 'B2', original: 'Han havde to lille børn.', wrong: 'lille', fix: ['små'], note: '"Lille" har en uregelmæssig flertalsform: i flertal hedder det "små", ikke "lille".' },
  { id: 'fe-adj-08', level: 'B2', original: 'Kollegerne er meget dygtig.', wrong: 'dygtig.', fix: ['dygtige.'], note: 'Adjektivet står i udsagnsled (prædikativt) til et flertalssubjekt og skal derfor have endelsen -e.' },
  { id: 'fe-adj-09', level: 'B1', original: 'Bilerne var rød.', wrong: 'rød.', fix: ['røde.'], note: 'Adjektivet står prædikativt til flertalssubjektet "bilerne" og skal derfor have endelsen -e.' },
  { id: 'fe-adj-10', level: 'B2', original: 'Vi købte et billigt bord og to billig stole.', wrong: 'billig', fix: ['billige'], note: 'Adjektivet foran et flertalsnavneord ("stole") skal have endelsen -e.' },
  { id: 'fe-adj-11', level: 'B2', original: 'Hendes nye kjole er smuk, men dyrt.', wrong: 'dyrt.', fix: ['dyr.'], note: '"Kjole" er et fælleskønsord, så det prædikative adjektiv skal stå uden -t.' },
  { id: 'fe-adj-12', level: 'B2', original: 'Æblerne i haven er modent.', wrong: 'modent.', fix: ['modne.'], note: 'Adjektivet står prædikativt til flertalssubjektet "æblerne" og skal derfor stå i flertalsform.' },
  { id: 'fe-adj-13', level: 'B1', original: 'Det var et spændende og lærerig foredrag.', wrong: 'lærerig', fix: ['lærerigt'], note: '"Foredrag" er et intetkønsord, så adjektivet i ubestemt ental skal have endelsen -t.' },
  { id: 'fe-adj-14', level: 'B1', original: 'Vores nabo har tre sød katte.', wrong: 'sød', fix: ['søde'], note: 'Adjektivet foran et flertalsnavneord skal have endelsen -e.' }
);

// Bucket 3 — tense consistency (15)
[
  ['fe-tense-01', 'B1', 'I går spiser jeg morgenmad klokken syv.', 'spiser', 'spiste', 'tense-nutid'],
  ['fe-tense-04', 'B1', 'Da jeg var barn, bor jeg i Aarhus.', 'bor', 'boede', 'tense-nutid'],
  ['fe-tense-05', 'B1', 'Hun arbejdede på kontoret og laver kaffe til alle.', 'laver', 'lavede', 'tense-nutid'],
  ['fe-tense-06', 'B1', 'I morges stod jeg tidligt op og spiser en banan.', 'spiser', 'spiste', 'tense-nutid'],
  ['fe-tense-07', 'B1', 'Vi gik en tur, og bagefter spiller vi kort.', 'spiller', 'spillede', 'tense-nutid'],
  ['fe-tense-09', 'B2', 'Sidste sommer rejste vi til Italien og besøger mange museer.', 'besøger', 'besøgte', 'tense-nutid'],
  ['fe-tense-10', 'B2', 'Min far arbejdede som lærer i tyve år, før han bliver pensioneret.', 'bliver', 'blev', 'tense-nutid'],
  ['fe-tense-11', 'B1', 'Da bussen endelig kom, stiger alle passagerer på.', 'stiger', 'steg', 'tense-nutid'],
  ['fe-tense-12', 'B2', 'I 1990\'erne flyttede mange danskere til byerne og finder nyt arbejde.', 'finder', 'fandt', 'tense-nutid'],
  ['fe-tense-13', 'B2', 'Han studerede jura i fem år og arbejder derefter som advokat i ti år.', 'arbejder', 'arbejdede', 'tense-nutid'],
  ['fe-tense-14', 'B1', 'Vi havde travlt hele ugen, så vi glemmer at ringe til dig.', 'glemmer', 'glemte', 'tense-nutid'],
  ['fe-tense-15', 'B2', 'Efter krigen vendte mange soldater hjem og begynder et nyt liv.', 'begynder', 'begyndte', 'tense-nutid']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl(r[5], r[3], r[4]) });
});
entries.push(
  { id: 'fe-tense-02', level: 'B2', original: 'Jeg har besøgt min bedstemor i sidste uge.', wrong: 'har besøgt', fix: ['besøgte'], note: 'Et bestemt tidspunkt i fortiden ("i sidste uge") kræver datid, ikke førnutid.' },
  { id: 'fe-tense-03', level: 'B2', original: 'Vi har boet i Odense for to år siden.', wrong: 'har boet', fix: ['boede'], note: 'Et bestemt tidspunkt i fortiden ("for to år siden") kræver datid, ikke førnutid.' },
  { id: 'fe-tense-08', level: 'C1', original: 'Han sagde, at han kommer for sent i går.', wrong: 'kommer', fix: ['kom'], note: 'I genfortalt tale om en afsluttet handling med et fortidsmarkør ("i går") skal verbet stå i datid.' }
);

// Bucket 4 — subordinate clause word order (16)
[
  ['fe-wo-01', 'B1', 'Jeg tror, at han kommer ikke i dag.', 'kommer ikke', 'ikke kommer'],
  ['fe-wo-02', 'B2', 'Hun sagde, at hun har aldrig set filmen.', 'har aldrig', 'aldrig har'],
  ['fe-wo-03', 'B2', 'Fordi det regner altid om vinteren her, tager jeg altid en paraply med.', 'regner altid', 'altid regner'],
  ['fe-wo-04', 'B1', 'Han spurgte, om jeg kunne ikke komme til festen.', 'kunne ikke', 'ikke kunne'],
  ['fe-wo-05', 'B1', 'Jeg er ked af, at du kan ikke komme.', 'kan ikke', 'ikke kan'],
  ['fe-wo-06', 'B1', 'Han ved godt, at hun vil ikke acceptere det.', 'vil ikke', 'ikke vil'],
  ['fe-wo-07', 'B2', 'Fordi vejret var altid dårligt den vinter, tog vi bussen i stedet for cyklen.', 'var altid', 'altid var'],
  ['fe-wo-08', 'B1', 'Hun fortalte, at børnene spiste aldrig grøntsager uden protest.', 'spiste aldrig', 'aldrig spiste'],
  ['fe-wo-09', 'B1', 'Lærerne undrede sig over, at eleverne forstod ikke opgaven.', 'forstod ikke', 'ikke forstod'],
  ['fe-wo-10', 'B1', 'Jeg er bange for, at vi kommer for sent, hvis bussen kører ikke nu.', 'kører ikke', 'ikke kører'],
  ['fe-wo-11', 'B2', 'Det er rart, at du vil gerne hjælpe mig med flytningen.', 'vil gerne', 'gerne vil'],
  ['fe-wo-12', 'B1', 'Chefen bemærkede, at projektet gik ikke som planlagt.', 'gik ikke', 'ikke gik'],
  ['fe-wo-13', 'B2', 'Hun indrømmede, at hun havde jo ret hele tiden.', 'havde jo', 'jo havde'],
  ['fe-wo-14', 'B1', 'Vi var overraskede over, at toget ankom ikke til tiden.', 'ankom ikke', 'ikke ankom'],
  ['fe-wo-15', 'B1', 'Det undrer mig, at han svarede ikke på mine beskeder.', 'svarede ikke', 'ikke svarede'],
  ['fe-wo-16', 'B1', 'Han forklarede, at kunderne kunne ikke lide den nye emballage.', 'kunne ikke', 'ikke kunne']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('wordorder', r[3], r[4]) });
});

// Bucket 5 — infinitive marker (12)
[
  ['fe-inf-01', 'B1', 'Jeg vil at rejse til Spanien næste år.', 'vil at rejse', 'vil rejse', 'inf-remove'],
  ['fe-inf-02', 'B1', 'Hun glemte ringe til sin mor.', 'glemte ringe', 'glemte at ringe', 'inf-add'],
  ['fe-inf-03', 'B1', 'Vi skal at mødes klokken ti.', 'skal at mødes', 'skal mødes', 'inf-remove'],
  ['fe-inf-04', 'B1', 'Han prøvede finde et nyt job i flere måneder.', 'prøvede finde', 'prøvede at finde', 'inf-add'],
  ['fe-inf-05', 'B2', 'De håber kunne besøge os til sommer.', 'håber kunne', 'håber at kunne', 'inf-add'],
  ['fe-inf-06', 'B1', 'Jeg er nødt til gå nu.', 'nødt til gå', 'nødt til at gå', 'inf-add'],
  ['fe-inf-07', 'B1', 'Hun har lyst til se den nye film.', 'lyst til se', 'lyst til at se', 'inf-add'],
  ['fe-inf-08', 'B1', 'Vi kan at svømme i søen om sommeren.', 'kan at svømme', 'kan svømme', 'inf-remove'],
  ['fe-inf-09', 'B1', 'Han besluttede rejse alene.', 'besluttede rejse', 'besluttede at rejse', 'inf-add'],
  ['fe-inf-10', 'B1', 'Må jeg at låne din bog?', 'at låne', 'låne', 'inf-remove'],
  ['fe-inf-11', 'B2', 'De plejer spise morgenmad sammen hver søndag.', 'plejer spise', 'plejer at spise', 'inf-add'],
  ['fe-inf-12', 'B1', 'Vi bør at tjekke vejret, før vi tager afsted.', 'bør at tjekke', 'bør tjekke', 'inf-remove']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl(r[5], r[3], r[4]) });
});

// Bucket 6 — passive voice / dated past events (12)
[
  ['fe-pass-01', 'B2', 'Huset bygges i 1950.', 'bygges', 'blev bygget'],
  ['fe-pass-02', 'B2', 'Broen åbnes i 1935 efter fem års arbejde.', 'åbnes', 'blev åbnet'],
  ['fe-pass-03', 'B2', 'Maleriet stjæles fra museet i 1972 og er aldrig fundet igen.', 'stjæles', 'blev stjålet'],
  ['fe-pass-04', 'B2', 'Skolen grundlægges i 1890 af en lokal købmand.', 'grundlægges', 'blev grundlagt'],
  ['fe-pass-05', 'C1', 'Loven vedtages i 2005 efter lang debat i Folketinget.', 'vedtages', 'blev vedtaget'],
  ['fe-pass-06', 'B2', 'Fabrikken lukkes i 1998, og mange mistede deres arbejde.', 'lukkes', 'blev lukket'],
  ['fe-pass-07', 'B2', 'Bogen oversættes til dansk i 1963 for første gang.', 'oversættes', 'blev oversat'],
  ['fe-pass-08', 'B2', 'Slottet renoveres i 1920\'erne efter en brand.', 'renoveres', 'blev renoveret'],
  ['fe-pass-09', 'C1', 'Kirken indvies i 1888 i overværelse af kongen.', 'indvies', 'blev indviet'],
  ['fe-pass-10', 'B2', 'Virksomheden grundlægges i 1947 af to brødre.', 'grundlægges', 'blev grundlagt'],
  ['fe-pass-11', 'C1', 'Jernbanen anlægges i 1870\'erne gennem hele landet.', 'anlægges', 'blev anlagt'],
  ['fe-pass-12', 'B2', 'Statuen rejses i 1910 til minde om krigens ofre.', 'rejses', 'blev rejst']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('passive', r[3], r[4]) });
});

// Bucket 7 — quantifier agreement meget/mange, lidt/få (12)
[
  ['fe-quant-01', 'B1', 'Der var meget mennesker til koncerten i går.', 'meget mennesker', 'mange mennesker'],
  ['fe-quant-02', 'B1', 'Jeg har lidt venner her i byen.', 'lidt venner', 'få venner'],
  ['fe-quant-03', 'B1', 'Hun drak meget kopper kaffe i morges.', 'meget kopper', 'mange kopper'],
  ['fe-quant-04', 'B1', 'Vi har kun lidt problemer med den nye maskine.', 'lidt problemer', 'få problemer'],
  ['fe-quant-05', 'B1', 'Der er meget biler på vejen i dag.', 'meget biler', 'mange biler'],
  ['fe-quant-06', 'B1', 'Han har lidt erfaringer inden for faget.', 'lidt erfaringer', 'få erfaringer'],
  ['fe-quant-07', 'B1', 'Der blev solgt meget billetter til showet.', 'meget billetter', 'mange billetter'],
  ['fe-quant-08', 'B1', 'Vi mødte lidt mennesker, som kunne hjælpe os.', 'lidt mennesker,', 'få mennesker,'],
  ['fe-quant-09', 'B1', 'Byen har meget indbyggere sammenlignet med nabobyen.', 'meget indbyggere', 'mange indbyggere'],
  ['fe-quant-10', 'B1', 'Der er desværre lidt muligheder for at parkere her.', 'lidt muligheder', 'få muligheder'],
  ['fe-quant-11', 'B1', 'Virksomheden ansatte meget medarbejdere sidste år.', 'meget medarbejdere', 'mange medarbejdere'],
  ['fe-quant-12', 'B1', 'Der kom lidt gæster til festen, end vi havde ventet.', 'lidt gæster', 'få gæster']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('quantifier', r[3], r[4]) });
});

// Bucket 8 — pronoun case (8)
entries.push(
  { id: 'fe-pron-01', level: 'B1', original: 'Det er en hemmelighed mellem du og jeg.', wrong: 'du og jeg.', fix: ['dig og mig.'], note: tpl('pron-obj', 'du og jeg', 'dig og mig') },
  { id: 'fe-pron-02', level: 'B1', original: 'Hun gav gaven til hun og jeg.', wrong: 'hun og jeg.', fix: ['hende og mig.'], note: tpl('pron-obj', 'hun og jeg', 'hende og mig') },
  { id: 'fe-pron-03', level: 'B1', original: 'Kan du komme med mig og han i morgen?', wrong: 'mig og han', fix: ['mig og ham'], note: tpl('pron-obj', 'mig og han', 'mig og ham') },
  { id: 'fe-pron-04', level: 'B2', original: 'Dem og vi skal mødes på torsdag.', wrong: 'Dem og vi', fix: ['De og vi'], note: tpl('pron-subj', 'Dem og vi', 'De og vi') },
  { id: 'fe-pron-05', level: 'B1', original: 'Vi så frem til at rejse med de på ferien.', wrong: 'med de', fix: ['med dem'], note: tpl('pron-obj', 'med de', 'med dem') },
  { id: 'fe-pron-06', level: 'B1', original: 'Lærerne roste han for sin indsats.', wrong: 'roste han', fix: ['roste ham'], note: tpl('pron-obj', 'roste han', 'roste ham') },
  { id: 'fe-pron-07', level: 'B1', original: 'Chefen bad hun om at blive lidt længere.', wrong: 'bad hun', fix: ['bad hende'], note: tpl('pron-obj', 'bad hun', 'bad hende') },
  { id: 'fe-pron-08', level: 'B1', original: 'Naboerne inviterede vi til deres fest i weekenden.', wrong: 'inviterede vi', fix: ['inviterede os'], note: tpl('pron-obj', 'inviterede vi', 'inviterede os') }
);

// Bucket 9 — punctuation, quote + comma before reporting clause (6)
[
  ['fe-punct-01', 'B2', '"Jeg kommer snart" sagde hun.', 'snart"', 'snart,"'],
  ['fe-punct-02', 'B2', '"Kom nu" råbte han utålmodigt.', 'nu"', 'nu,"'],
  ['fe-punct-03', 'B2', '"Vi skal mødes i morgen" skrev hun i beskeden.', 'morgen"', 'morgen,"'],
  ['fe-punct-04', 'B2', '"Det er ikke sandt" protesterede drengen.', 'sandt"', 'sandt,"'],
  ['fe-punct-05', 'B2', '"Jeg elsker denne by" sagde turisten begejstret.', 'by"', 'by,"'],
  ['fe-punct-06', 'B2', '"Vent lidt" bad hun stille.', 'lidt"', 'lidt,"']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('punct-quote', r[3], r[4]) });
});

// ---- build items ----
function buildItem(e) {
  var tokens = e.original.split(' ');
  var wrongTokens = e.wrong.split(' ');
  var startIdx = -1;
  for (var i = 0; i + wrongTokens.length <= tokens.length; i++) {
    var match = true;
    for (var j = 0; j < wrongTokens.length; j++) {
      if (tokens[i + j] !== wrongTokens[j]) { match = false; break; }
    }
    if (match) { startIdx = i; break; }
  }
  if (startIdx === -1) {
    throw new Error('No token match for "' + e.wrong + '" in "' + e.original + '" (id=' + e.id + ')');
  }
  var endIdx = startIdx + wrongTokens.length - 1;
  var fixTokens = e.fix[0].split(' ');
  var correctedTokens = tokens.slice(0, startIdx).concat(fixTokens).concat(tokens.slice(endIdx + 1));
  if (!e.note) { throw new Error('Missing note for id=' + e.id); }
  return {
    id: e.id,
    level: e.level,
    mode: 'find_error',
    original: e.original,
    error_spans: [{
      start_token: startIdx,
      end_token: endIdx,
      original: e.wrong,
      accepted_replacements: e.fix
    }],
    corrected: correctedTokens.join(' '),
    note: e.note
  };
}

var items = entries.map(buildItem);

// sanity checks
var ids = {};
items.forEach(function (it) {
  if (ids[it.id]) { throw new Error('duplicate id ' + it.id); }
  ids[it.id] = true;
  if (['A1', 'A2', 'B1', 'B2', 'C1'].indexOf(it.level) === -1) { throw new Error('bad level ' + it.id); }
  if (!it.error_spans[0].accepted_replacements.length) { throw new Error('empty replacements ' + it.id); }
  if (it.corrected === it.original) { throw new Error('corrected === original for ' + it.id); }
});

var header = '// skrivekontrollen/data.js\n' +
  '// Skrivekontrollen datasets. Schema and targets: improvement/specs.md § 8.6-8.7.\n' +
  '// find_error (Mode 1) target 300; other modes still pending authoring.\n' +
  '(function (global) {\n' +
  '  \'use strict\';\n\n' +
  '  var FIND_ERROR = ' + JSON.stringify(items, null, 2) + ';\n\n' +
  '  global.SKRIVEKONTROLLEN_DATA = {\n' +
  '    find_error: FIND_ERROR,\n' +
  '    comma: [],\n' +
  '    sentence_boundary: [],\n' +
  '    tense_consistency: [],\n' +
  '    reference: [],\n' +
  '    edit_text: [],\n' +
  '    register: []\n' +
  '  };\n' +
  '})(typeof window !== \'undefined\' ? window : globalThis);\n';

fs.writeFileSync('skrivekontrollen/data.js', header);
console.log('Wrote', items.length, 'find_error items to skrivekontrollen/data.js');
