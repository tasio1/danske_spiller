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
      return 'Når en direkte tale efterfølges af en omtaleled som "sagde hun", skal der stå komma før det afsluttende anførselstegn; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'punct-list':
      return 'I en simpel opremsning med "og" sætter man ikke komma foran "og"; kommaet fjernes derfor.';
    case 'inf-add':
      return 'Efter dette udtryk kræves infinitivmærket "at" foran det følgende udsagnsord; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'inf-remove':
      return 'Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden "at"; derfor rettes "' + wrong + '" til "' + fix + '".';
    case 'inf-remove-lade':
      return '"Lade" styrer en bar infinitiv (objekt + infinitiv uden "at"); derfor rettes "' + wrong + '" til "' + fix + '".';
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

// Bucket 10 — dobbelt bestemthed, round 2 (22)
[
  ['fe-dobbelt-15', 'B1', 'Den spændende bogen ligger på bordet.', 'bogen', 'bog'],
  ['fe-dobbelt-16', 'B1', 'Den gamle stolen stod i hjørnet.', 'stolen', 'stol'],
  ['fe-dobbelt-17', 'B2', 'Den nye computeren virker ikke.', 'computeren', 'computer'],
  ['fe-dobbelt-18', 'B2', 'Den dyre telefonen gik i stykker.', 'telefonen', 'telefon'],
  ['fe-dobbelt-19', 'B2', 'Den populære restauranten var fuld i aftes.', 'restauranten', 'restaurant'],
  ['fe-dobbelt-20', 'B1', 'Den lange vejen fører til byen.', 'vejen', 'vej'],
  ['fe-dobbelt-21', 'B1', 'Den store parken ligger midt i byen.', 'parken', 'park'],
  ['fe-dobbelt-22', 'B2', 'Den dybe søen fryser til om vinteren.', 'søen', 'sø'],
  ['fe-dobbelt-23', 'B2', 'Den tætte skoven strækker sig langt mod nord.', 'skoven', 'skov'],
  ['fe-dobbelt-24', 'B1', 'Den lille lejligheden ligger på tredje sal.', 'lejligheden', 'lejlighed'],
  ['fe-dobbelt-25', 'B2', 'Den hyggelige caféen serverer god kaffe.', 'caféen', 'café'],
  ['fe-dobbelt-26', 'B1', 'Den gamle kirken ligger midt i landsbyen.', 'kirken', 'kirke'],
  ['fe-dobbelt-27', 'B2', 'Den smalle broen går over floden.', 'broen', 'bro'],
  ['fe-dobbelt-28', 'B1', 'Den travle gaden er fuld af butikker.', 'gaden', 'gade'],
  ['fe-dobbelt-29', 'B2', 'Den lille butikken sælger kun økologiske varer.', 'butikken', 'butik'],
  ['fe-dobbelt-30', 'B2', 'De glade børnene legede i gården.', 'børnene', 'børn'],
  ['fe-dobbelt-31', 'B1', 'Den kolde vinteren varede længe i år.', 'vinteren', 'vinter'],
  ['fe-dobbelt-32', 'B1', 'Den varme sommeren gjorde alle glade.', 'sommeren', 'sommer'],
  ['fe-dobbelt-33', 'B2', 'Den lange turen tog hele dagen.', 'turen', 'tur'],
  ['fe-dobbelt-34', 'B2', 'Det store rummet var fyldt med bøger.', 'rummet', 'rum'],
  ['fe-dobbelt-35', 'C1', 'Den dybe tristheden varede i flere uger.', 'tristheden', 'tristhed'],
  ['fe-dobbelt-36', 'B2', 'De høje bjergene rejste sig i horisonten.', 'bjergene', 'bjerge']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('dobbelt', r[3], r[4]) });
});

// Bucket 11 — adjective agreement, round 2 (22), custom notes
entries.push(
  { id: 'fe-adj-15', level: 'B1', original: 'Hendes hus er stor.', wrong: 'stor.', fix: ['stort.'], note: '"Hus" er et intetkønsord, og adjektivet står prædikativt, så det skal have endelsen -t.' },
  { id: 'fe-adj-16', level: 'B1', original: 'Denne sol er varmt i dag.', wrong: 'varmt', fix: ['varm'], note: '"Sol" er et fælleskønsord (en-ord), så det prædikative adjektiv skal stå uden -t.' },
  { id: 'fe-adj-17', level: 'B2', original: 'Vores nye lejlighed er lys og rummelig, men lidt dyrt.', wrong: 'dyrt.', fix: ['dyr.'], note: '"Lejlighed" er et fælleskønsord, så det sidste prædikative adjektiv skal stå uden -t.' },
  { id: 'fe-adj-18', level: 'B1', original: 'Mødet var langt og kedelig.', wrong: 'kedelig.', fix: ['kedeligt.'], note: '"Møde" er et intetkønsord, så det prædikative adjektiv skal have endelsen -t.' },
  { id: 'fe-adj-19', level: 'B1', original: 'Bordene i køkkenet er gammel.', wrong: 'gammel.', fix: ['gamle.'], note: 'Adjektivet står prædikativt til flertalssubjektet "bordene" og skal derfor have endelsen -e.' },
  { id: 'fe-adj-20', level: 'B1', original: 'Pigerne var meget glad for gaven.', wrong: 'glad', fix: ['glade'], note: 'Adjektivet står prædikativt til flertalssubjektet "pigerne" og skal derfor have endelsen -e.' },
  { id: 'fe-adj-21', level: 'B1', original: 'Vi har et dejlig hus ved stranden.', wrong: 'dejlig', fix: ['dejligt'], note: '"Hus" er et intetkønsord, så adjektivet foran det i ubestemt ental skal have endelsen -t.' },
  { id: 'fe-adj-22', level: 'B1', original: 'De boede i et gammel hus på landet.', wrong: 'gammel', fix: ['gammelt'], note: '"Hus" er et intetkønsord, så adjektivet i ubestemt ental skal have endelsen -t.' },
  { id: 'fe-adj-23', level: 'B2', original: 'Hun fortalte en spændende men langt historie.', wrong: 'langt', fix: ['lang'], note: '"Historie" er et fælleskønsord, så adjektivet foran det skal stå uden -t.' },
  { id: 'fe-adj-24', level: 'C1', original: 'Det var et kort men intens møde.', wrong: 'intens', fix: ['intenst'], note: '"Møde" er et intetkønsord, så det andet adjektiv skal også have endelsen -t.' },
  { id: 'fe-adj-25', level: 'B1', original: 'Han har to god venner i København.', wrong: 'god', fix: ['gode'], note: 'Adjektivet foran et flertalsnavneord ("venner") skal have endelsen -e.' },
  { id: 'fe-adj-26', level: 'B2', original: 'Der stod tre lille huse i rækken.', wrong: 'lille', fix: ['små'], note: '"Lille" har en uregelmæssig flertalsform: i flertal hedder det "små", ikke "lille".' },
  { id: 'fe-adj-27', level: 'B1', original: 'Hun har mange dygtig kolleger.', wrong: 'dygtig', fix: ['dygtige'], note: 'Adjektivet foran et flertalsnavneord skal have endelsen -e.' },
  { id: 'fe-adj-28', level: 'B2', original: 'Det nye tog er meget hurtigt og komfortabel.', wrong: 'komfortabel.', fix: ['komfortabelt.'], note: '"Tog" er et intetkønsord, så det andet prædikative adjektiv skal også have endelsen -t.' },
  { id: 'fe-adj-29', level: 'B1', original: 'Æblet smagte friskt og sød.', wrong: 'sød.', fix: ['sødt.'], note: '"Æble" er et intetkønsord, så det andet prædikative adjektiv skal også have endelsen -t.' },
  { id: 'fe-adj-30', level: 'B2', original: 'Byens gamle bygninger er smuk om aftenen.', wrong: 'smuk', fix: ['smukke'], note: 'Adjektivet står prædikativt til flertalssubjektet "bygninger" og skal derfor have endelsen -e.' },
  { id: 'fe-adj-31', level: 'B1', original: 'Deres nye bil er rød og meget hurtigt.', wrong: 'hurtigt.', fix: ['hurtig.'], note: '"Bil" er et fælleskønsord, så det prædikative adjektiv skal stå uden -t.' },
  { id: 'fe-adj-32', level: 'B1', original: 'Vinduet i stuen er stor, men lyst.', wrong: 'stor,', fix: ['stort,'], note: '"Vindue" er et intetkønsord, så det prædikative adjektiv skal have endelsen -t.' },
  { id: 'fe-adj-33', level: 'B1', original: 'Jakken var varmt, men lidt tung.', wrong: 'varmt,', fix: ['varm,'], note: '"Jakke" er et fælleskønsord, så det prædikative adjektiv skal stå uden -t.' },
  { id: 'fe-adj-34', level: 'B2', original: 'Brevet var kort, men meget personlig.', wrong: 'personlig.', fix: ['personligt.'], note: '"Brev" er et intetkønsord, så det prædikative adjektiv skal have endelsen -t.' },
  { id: 'fe-adj-35', level: 'B2', original: 'Hendes forældre er gammel, men stadig aktive.', wrong: 'gammel,', fix: ['gamle,'], note: 'Adjektivet står prædikativt til flertalssubjektet "forældre" og skal derfor have endelsen -e.' },
  { id: 'fe-adj-36', level: 'B1', original: 'Møblerne i stuen er ny og meget flotte.', wrong: 'ny', fix: ['nye'], note: 'Adjektivet står prædikativt til flertalssubjektet "møblerne" og skal derfor have endelsen -e.' }
);

// Bucket 12 — tense consistency, round 2 (25)
[
  ['fe-tense-16', 'B1', 'Vi kørte til stranden, og bagefter bader vi i havet.', 'bader', 'badede', 'tense-nutid'],
  ['fe-tense-17', 'B1', 'Hun lavede middag, mens børnene leger i haven.', 'leger', 'legede', 'tense-nutid'],
  ['fe-tense-18', 'B1', 'Jeg læste bogen færdig og lægger den tilbage på hylden.', 'lægger', 'lagde', 'tense-nutid'],
  ['fe-tense-19', 'B2', 'De cyklede gennem skoven og ser mange dyr undervejs.', 'ser', 'så', 'tense-nutid'],
  ['fe-tense-20', 'B1', 'Han skrev brevet og sender det samme dag.', 'sender', 'sendte', 'tense-nutid'],
  ['fe-tense-21', 'B1', 'Vi pakkede taskerne og tager af sted tidligt om morgenen.', 'tager', 'tog', 'tense-nutid'],
  ['fe-tense-22', 'B1', 'Hun ringede til mig og fortæller om turen.', 'fortæller', 'fortalte', 'tense-nutid'],
  ['fe-tense-23', 'B1', 'Drengene spillede fodbold, til det bliver mørkt.', 'bliver', 'blev', 'tense-nutid'],
  ['fe-tense-24', 'B1', 'Jeg vågnede sent og skynder mig på arbejde.', 'skynder', 'skyndte', 'tense-nutid'],
  ['fe-tense-25', 'B2', 'Hun malede stuen hvid og hænger nye gardiner op.', 'hænger', 'hængte', 'tense-nutid'],
  ['fe-tense-26', 'B1', 'Vi gik i biografen og køber popcorn til filmen.', 'køber', 'købte', 'tense-nutid'],
  ['fe-tense-27', 'B1', 'Han reparerede cyklen og cykler videre mod skolen.', 'cykler', 'cyklede', 'tense-nutid'],
  ['fe-tense-28', 'B2', 'De flyttede til Odense og finder hurtigt nye venner.', 'finder', 'fandt', 'tense-nutid'],
  ['fe-tense-29', 'B1', 'Jeg bagte boller, og de dufter skønt i hele huset.', 'dufter', 'duftede', 'tense-nutid'],
  ['fe-tense-30', 'B1', 'Hun lånte min bog og læser den på en weekend.', 'læser', 'læste', 'tense-nutid'],
  ['fe-tense-31', 'B1', 'Vi mødtes ved stationen og går sammen til koncerten.', 'går', 'gik', 'tense-nutid'],
  ['fe-tense-32', 'B1', 'Han tabte sine nøgler og leder efter dem i timevis.', 'leder', 'ledte', 'tense-nutid'],
  ['fe-tense-33', 'B2', 'De byggede et sommerhus og maler det grønt om foråret.', 'maler', 'malede', 'tense-nutid']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl(r[5], r[3], r[4]) });
});
entries.push(
  { id: 'fe-tense-34', level: 'B2', original: 'Jeg har set den film i sidste måned.', wrong: 'har set', fix: ['så'], note: tpl('tense-foernutid', 'har set', 'så') },
  { id: 'fe-tense-35', level: 'B2', original: 'Hun har flyttet til Aarhus for tre år siden.', wrong: 'har flyttet', fix: ['flyttede'], note: tpl('tense-foernutid', 'har flyttet', 'flyttede') },
  { id: 'fe-tense-36', level: 'B2', original: 'Vi har spist på den restaurant i lørdags.', wrong: 'har spist', fix: ['spiste'], note: tpl('tense-foernutid', 'har spist', 'spiste') },
  { id: 'fe-tense-37', level: 'B2', original: 'Han har mødt sin kone for ti år siden.', wrong: 'har mødt', fix: ['mødte'], note: tpl('tense-foernutid', 'har mødt', 'mødte') },
  { id: 'fe-tense-38', level: 'B2', original: 'De har solgt huset i januar sidste år.', wrong: 'har solgt', fix: ['solgte'], note: tpl('tense-foernutid', 'har solgt', 'solgte') },
  { id: 'fe-tense-39', level: 'B1', original: 'Jeg har afleveret opgaven i mandags.', wrong: 'har afleveret', fix: ['afleverede'], note: tpl('tense-foernutid', 'har afleveret', 'afleverede') },
  { id: 'fe-tense-40', level: 'B2', original: 'Hun har fundet jobbet for to måneder siden.', wrong: 'har fundet', fix: ['fandt'], note: tpl('tense-foernutid', 'har fundet', 'fandt') }
);

// Bucket 13 — subordinate clause adverb word order, round 2 (25)
[
  ['fe-wo-17', 'B1', 'Hun spurgte, hvorfor jeg kommer ikke til festen.', 'kommer ikke', 'ikke kommer'],
  ['fe-wo-18', 'B2', 'Da hun var ung, rejste hun meget, fordi hendes forældre boede altid i udlandet.', 'boede altid', 'altid boede'],
  ['fe-wo-19', 'B1', 'Vi undrede os over, at han spiste ikke morgenmad.', 'spiste ikke', 'ikke spiste'],
  ['fe-wo-20', 'B2', 'Hun ved, at jeg arbejder gerne hjemmefra.', 'arbejder gerne', 'gerne arbejder'],
  ['fe-wo-21', 'B1', 'Han sagde, at han havde ikke tid til mødet.', 'havde ikke', 'ikke havde'],
  ['fe-wo-22', 'B2', 'Jeg tror, at de har aldrig boet i udlandet.', 'har aldrig', 'aldrig har'],
  ['fe-wo-23', 'B1', 'Hun spurgte, om jeg vil gerne hjælpe hende i weekenden.', 'vil gerne', 'gerne vil'],
  ['fe-wo-24', 'B1', 'Vi ved godt, at hun kan ikke lide kulde.', 'kan ikke', 'ikke kan'],
  ['fe-wo-25', 'B2', 'Fordi bussen kører altid for sent om morgenen, tager jeg cyklen i stedet.', 'kører altid', 'altid kører'],
  ['fe-wo-26', 'B2', 'Jeg er glad for, at du har jo ret i det.', 'har jo', 'jo har'],
  ['fe-wo-27', 'B1', 'Han undrede sig over, at hunden gøede ikke ad fremmede.', 'gøede ikke', 'ikke gøede'],
  ['fe-wo-28', 'B2', 'Hun fortalte, at hendes chef er altid sur om mandagen.', 'er altid', 'altid er'],
  ['fe-wo-29', 'B2', 'Vi tror, at hun kommer nok for sent.', 'kommer nok', 'nok kommer'],
  ['fe-wo-30', 'B1', 'Han spurgte, hvorfor jeg ringede ikke i går.', 'ringede ikke', 'ikke ringede'],
  ['fe-wo-31', 'B1', 'Jeg er bange for, at vi når ikke toget.', 'når ikke', 'ikke når'],
  ['fe-wo-32', 'B1', 'Hun sagde, at børnene legede ikke udenfor i regnvejr.', 'legede ikke', 'ikke legede'],
  ['fe-wo-33', 'B1', 'Vi opdagede, at nøglen lå ikke, hvor vi havde lagt den.', 'lå ikke,', 'ikke lå,'],
  ['fe-wo-34', 'B2', 'Han lovede, at han kommer altid til tiden fra nu af.', 'kommer altid', 'altid kommer'],
  ['fe-wo-35', 'B1', 'Jeg er overrasket over, at hun svarede ikke på invitationen.', 'svarede ikke', 'ikke svarede'],
  ['fe-wo-36', 'B2', 'Vi tvivler på, at planen virker nok i praksis.', 'virker nok', 'nok virker'],
  ['fe-wo-37', 'B2', 'Han forklarede, at maskinen larmer altid om morgenen.', 'larmer altid', 'altid larmer'],
  ['fe-wo-38', 'B2', 'Hun indrømmede, at hun havde ikke læst kontrakten ordentligt.', 'havde ikke', 'ikke havde'],
  ['fe-wo-39', 'B1', 'Vi så, at butikken holdt ikke åbent om søndagen.', 'holdt ikke', 'ikke holdt'],
  ['fe-wo-40', 'B2', 'Han bemærkede, at prisen steg jo igen i denne måned.', 'steg jo', 'jo steg'],
  ['fe-wo-41', 'B2', 'Jeg tror, at de bor stadig i samme lejlighed.', 'bor stadig', 'stadig bor']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('wordorder', r[3], r[4]) });
});

// Bucket 14 — infinitive marker, round 2 (20)
[
  ['fe-inf-13', 'B1', 'Hun lovede komme til festen.', 'lovede komme', 'lovede at komme', 'inf-add'],
  ['fe-inf-14', 'B1', 'Vi ønskede rejse til Japan en dag.', 'ønskede rejse', 'ønskede at rejse', 'inf-add'],
  ['fe-inf-15', 'B1', 'Han elsker læse gamle romaner.', 'elsker læse', 'elsker at læse', 'inf-add'],
  ['fe-inf-16', 'B2', 'De foretrækker bo på landet frem for i byen.', 'foretrækker bo', 'foretrækker at bo', 'inf-add'],
  ['fe-inf-17', 'B1', 'Jeg er bange for glemme mødet i morgen.', 'bange for glemme', 'bange for at glemme', 'inf-add'],
  ['fe-inf-18', 'B2', 'Hun besluttede sig for skifte job til næste år.', 'for skifte', 'for at skifte', 'inf-add'],
  ['fe-inf-19', 'B1', 'Vi fortsatte med arbejde, selvom det blev sent.', 'fortsatte med arbejde,', 'fortsatte med at arbejde,', 'inf-add'],
  ['fe-inf-20', 'B1', 'Han lærte spille klaver som barn.', 'lærte spille', 'lærte at spille', 'inf-add'],
  ['fe-inf-21', 'B1', 'Hun begyndte male billeder i sin fritid.', 'begyndte male', 'begyndte at male', 'inf-add'],
  ['fe-inf-22', 'B2', 'Vi har tid til se museet i morgen.', 'tid til se', 'tid til at se', 'inf-add'],
  ['fe-inf-23', 'B1', 'Vi tør at prøve den nye ret.', 'tør at prøve', 'tør prøve', 'inf-remove'],
  ['fe-inf-24', 'B1', 'Hun lod mig at låne sin cykel.', 'lod mig at låne', 'lod mig låne', 'inf-remove-lade'],
  ['fe-inf-25', 'B1', 'Jeg skal at hente børnene klokken tre.', 'skal at hente', 'skal hente', 'inf-remove'],
  ['fe-inf-26', 'B1', 'De vil at flytte til udlandet næste år.', 'vil at flytte', 'vil flytte', 'inf-remove'],
  ['fe-inf-27', 'B1', 'Han må at gå nu, ellers kommer han for sent.', 'må at gå', 'må gå', 'inf-remove'],
  ['fe-inf-28', 'B1', 'Vi bør at lytte mere til hinanden.', 'bør at lytte', 'bør lytte', 'inf-remove'],
  ['fe-inf-29', 'B1', 'Kan du at hjælpe mig med kufferten?', 'du at hjælpe', 'du hjælpe', 'inf-remove'],
  ['fe-inf-30', 'B1', 'Hun kan at tale tre sprog flydende.', 'kan at tale', 'kan tale', 'inf-remove'],
  ['fe-inf-31', 'B1', 'Vi skal at mødes igen på fredag.', 'skal at mødes', 'skal mødes', 'inf-remove'],
  ['fe-inf-32', 'B1', 'De vil at se den nye udstilling i weekenden.', 'vil at se', 'vil se', 'inf-remove']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl(r[5], r[3], r[4]) });
});

// Bucket 15 — passive voice / dated past events, round 2 (15)
[
  ['fe-pass-13', 'C1', 'Universitetet åbnes i 1479 som et af de ældste i Norden.', 'åbnes', 'blev åbnet'],
  ['fe-pass-14', 'B2', 'Hospitalet opføres i 1910 uden for byens centrum.', 'opføres', 'blev opført'],
  ['fe-pass-15', 'B2', 'Avisen grundlægges i 1872 af en gruppe journalister.', 'grundlægges', 'blev grundlagt'],
  ['fe-pass-16', 'B2', 'Teatret indvies i 1874 med en stor forestilling.', 'indvies', 'blev indviet'],
  ['fe-pass-17', 'B2', 'Monumentet afsløres i 1965 til ære for de faldne.', 'afsløres', 'blev afsløret'],
  ['fe-pass-18', 'C1', 'Søndagsskolen etableres i 1901 af den lokale menighed.', 'etableres', 'blev etableret'],
  ['fe-pass-19', 'B2', 'Kanalen graves i 1850\'erne for at forbedre handlen.', 'graves', 'blev gravet'],
  ['fe-pass-20', 'B2', 'Dæmningen opføres i 1932 for at forhindre oversvømmelser.', 'opføres', 'blev opført'],
  ['fe-pass-21', 'B2', 'Fabrikken udvides i 1955 med en ny produktionshal.', 'udvides', 'blev udvidet'],
  ['fe-pass-22', 'C1', 'Byrådet nedlægges i 1970 i forbindelse med kommunesammenlægningen.', 'nedlægges', 'blev nedlagt'],
  ['fe-pass-23', 'B2', 'Skibet søsættes i 1912 fra det lokale værft.', 'søsættes', 'blev søsat'],
  ['fe-pass-24', 'B2', 'Parken anlægges i 1925 på en tidligere mark.', 'anlægges', 'blev anlagt'],
  ['fe-pass-25', 'B2', 'Biblioteket udbygges i 1980 med en ny læsesal.', 'udbygges', 'blev udbygget'],
  ['fe-pass-26', 'C1', 'Kongen krones i 1047 efter en lang arvestrid.', 'krones', 'blev kronet'],
  ['fe-pass-27', 'B2', 'Møllen genopbygges i 1923 efter en brand.', 'genopbygges', 'blev genopbygget']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('passive', r[3], r[4]) });
});

// Bucket 16 — quantifier agreement, round 2 (20)
[
  ['fe-quant-13', 'B1', 'Vi så meget fugle ved søen i morges.', 'meget fugle', 'mange fugle'],
  ['fe-quant-14', 'B1', 'Der er lidt stole tilbage i salen.', 'lidt stole', 'få stole'],
  ['fe-quant-15', 'B1', 'Hun har meget bøger stående på hylden.', 'meget bøger', 'mange bøger'],
  ['fe-quant-16', 'B1', 'Vi mødte lidt turister på vandreturen i går.', 'lidt turister', 'få turister'],
  ['fe-quant-17', 'B1', 'Byen har meget parker, som folk nyder om sommeren.', 'meget parker,', 'mange parker,'],
  ['fe-quant-18', 'B1', 'Der kom meget klager efter koncerten.', 'meget klager', 'mange klager'],
  ['fe-quant-19', 'B1', 'Vi har desværre lidt pladser tilbage på holdet.', 'lidt pladser', 'få pladser'],
  ['fe-quant-20', 'B1', 'Hun kender meget mennesker i denne by.', 'meget mennesker', 'mange mennesker'],
  ['fe-quant-21', 'B1', 'Der er lidt elever, der vælger det her fag.', 'lidt elever,', 'få elever,'],
  ['fe-quant-22', 'B1', 'Virksomheden fik meget ordrer i december.', 'meget ordrer', 'mange ordrer'],
  ['fe-quant-23', 'B1', 'Vi havde lidt oplysninger om sagen dengang.', 'lidt oplysninger', 'få oplysninger'],
  ['fe-quant-24', 'B1', 'Der blev stillet meget spørgsmål efter foredraget.', 'meget spørgsmål', 'mange spørgsmål'],
  ['fe-quant-25', 'B1', 'Byen tiltrækker meget turister hvert år.', 'meget turister', 'mange turister'],
  ['fe-quant-26', 'B1', 'Vi har kun lidt beviser i denne sag.', 'lidt beviser', 'få beviser'],
  ['fe-quant-27', 'B1', 'Der sidder meget studerende i kantinen nu.', 'meget studerende', 'mange studerende'],
  ['fe-quant-28', 'B1', 'Hun modtog lidt svar på sin ansøgning.', 'lidt svar', 'få svar'],
  ['fe-quant-29', 'B1', 'Der opstod meget problemer under byggeriet.', 'meget problemer', 'mange problemer'],
  ['fe-quant-30', 'B1', 'Vi inviterede meget gæster til receptionen.', 'meget gæster', 'mange gæster'],
  ['fe-quant-31', 'B1', 'Der er lidt muligheder for job i den branche lige nu.', 'lidt muligheder', 'få muligheder'],
  ['fe-quant-32', 'B1', 'Skolen har meget elever i år.', 'meget elever', 'mange elever']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('quantifier', r[3], r[4]) });
});

// Bucket 17 — pronoun case, round 2 (22)
entries.push(
  { id: 'fe-pron-09', level: 'B1', original: 'Direktøren roste du og jeg for projektet.', wrong: 'du og jeg', fix: ['dig og mig'], note: tpl('pron-obj', 'du og jeg', 'dig og mig') },
  { id: 'fe-pron-10', level: 'B1', original: 'Hun gav billetterne til han og mig.', wrong: 'til han', fix: ['til ham'], note: tpl('pron-obj', 'til han', 'til ham') },
  { id: 'fe-pron-11', level: 'B1', original: 'De inviterede du og hende til brylluppet.', wrong: 'du og hende', fix: ['dig og hende'], note: tpl('pron-obj', 'du og hende', 'dig og hende') },
  { id: 'fe-pron-12', level: 'B1', original: 'Vi så frem til at møde de til festen.', wrong: 'møde de', fix: ['møde dem'], note: tpl('pron-obj', 'møde de', 'møde dem') },
  { id: 'fe-pron-13', level: 'B1', original: 'Lærerne gav opgaven til jeg og min ven.', wrong: 'til jeg', fix: ['til mig'], note: tpl('pron-obj', 'til jeg', 'til mig') },
  { id: 'fe-pron-14', level: 'B1', original: 'Han stolede på du mere end på nogen anden.', wrong: 'på du', fix: ['på dig'], note: tpl('pron-obj', 'på du', 'på dig') },
  { id: 'fe-pron-15', level: 'B1', original: 'Naboerne vinkede til vi, da vi kørte forbi.', wrong: 'til vi,', fix: ['til os,'], note: tpl('pron-obj', 'til vi', 'til os') },
  { id: 'fe-pron-16', level: 'B1', original: 'Jeg skrev et brev til han i sidste uge.', wrong: 'til han', fix: ['til ham'], note: tpl('pron-obj', 'til han', 'til ham') },
  { id: 'fe-pron-17', level: 'B1', original: 'Chefen takkede de for det gode arbejde.', wrong: 'takkede de', fix: ['takkede dem'], note: tpl('pron-obj', 'takkede de', 'takkede dem') },
  { id: 'fe-pron-18', level: 'B1', original: 'Vi ventede på hun i mere end en time.', wrong: 'på hun', fix: ['på hende'], note: tpl('pron-obj', 'på hun', 'på hende') },
  { id: 'fe-pron-19', level: 'B1', original: 'Hun lagde mærke til han med det samme.', wrong: 'til han', fix: ['til ham'], note: tpl('pron-obj', 'til han', 'til ham') },
  { id: 'fe-pron-20', level: 'B2', original: 'Dem skal rejse til Spanien i næste uge.', wrong: 'Dem skal', fix: ['De skal'], note: tpl('pron-subj', 'Dem skal', 'De skal') },
  { id: 'fe-pron-21', level: 'B1', original: 'Hun og jeg mødte dem og han i parken.', wrong: 'og han', fix: ['og ham'], note: tpl('pron-obj', 'og han', 'og ham') },
  { id: 'fe-pron-22', level: 'B1', original: 'De gav gaven til dig og de.', wrong: 'og de.', fix: ['og dem.'], note: tpl('pron-obj', 'og de', 'og dem') },
  { id: 'fe-pron-23', level: 'B2', original: 'Mig og han skal på ferie sammen i sommer.', wrong: 'Mig og han', fix: ['Jeg og han'], note: tpl('pron-subj', 'Mig og han', 'Jeg og han') },
  { id: 'fe-pron-24', level: 'B2', original: 'Ham og jeg var de eneste, der kom til tiden.', wrong: 'Ham og jeg', fix: ['Han og jeg'], note: tpl('pron-subj', 'Ham og jeg', 'Han og jeg') },
  { id: 'fe-pron-25', level: 'B1', original: 'Hun sendte postkortet til jeg sidste sommer.', wrong: 'til jeg', fix: ['til mig'], note: tpl('pron-obj', 'til jeg', 'til mig') },
  { id: 'fe-pron-26', level: 'B1', original: 'Vi så dem, men de så ikke vi.', wrong: 'ikke vi.', fix: ['ikke os.'], note: tpl('pron-obj', 'ikke vi', 'ikke os') },
  { id: 'fe-pron-27', level: 'B1', original: 'Læreren roste de for den gode opgave.', wrong: 'roste de', fix: ['roste dem'], note: tpl('pron-obj', 'roste de', 'roste dem') },
  { id: 'fe-pron-28', level: 'B1', original: 'Min bror og jeg mødte han i byen i går.', wrong: 'mødte han', fix: ['mødte ham'], note: tpl('pron-obj', 'mødte han', 'mødte ham') },
  { id: 'fe-pron-29', level: 'B1', original: 'Hun takkede han for hjælpen med flytningen.', wrong: 'takkede han', fix: ['takkede ham'], note: tpl('pron-obj', 'takkede han', 'takkede ham') },
  { id: 'fe-pron-30', level: 'B1', original: 'De gav bogen til vi i gave.', wrong: 'til vi', fix: ['til os'], note: tpl('pron-obj', 'til vi', 'til os') }
);

// Bucket 18 — punctuation, round 2 (20)
[
  ['fe-punct-07', 'B2', '"Jeg er sulten" sagde drengen højt.', 'sulten"', 'sulten,"'],
  ['fe-punct-08', 'B2', '"Pas på trappen" advarede hun venligt.', 'trappen"', 'trappen,"'],
  ['fe-punct-09', 'B2', '"Det regner igen" sukkede han.', 'igen"', 'igen,"'],
  ['fe-punct-10', 'B2', '"Vi ses i morgen" lovede veninderne hinanden.', 'morgen"', 'morgen,"'],
  ['fe-punct-11', 'B2', '"Her er meget smukt" udbrød turisterne.', 'smukt"', 'smukt,"'],
  ['fe-punct-12', 'B2', '"Tag din jakke på" mindede moderen ham om.', 'på"', 'på,"']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('punct-quote', r[3], r[4]) });
});
[
  ['fe-punct-list-01', 'B1', 'Vi købte mælk, brød, og ost.', 'brød, og', 'brød og'],
  ['fe-punct-list-02', 'B1', 'Hun pakkede en kjole, et par sko, og en hat.', 'sko, og', 'sko og'],
  ['fe-punct-list-03', 'B2', 'De besøgte Paris, Rom, og Berlin på deres rejse.', 'Rom, og', 'Rom og'],
  ['fe-punct-list-04', 'B1', 'Jeg skal bruge papir, en blyant, og en lineal.', 'blyant, og', 'blyant og'],
  ['fe-punct-list-05', 'B1', 'Vi så løver, elefanter, og giraffer i zoologisk have.', 'elefanter, og', 'elefanter og'],
  ['fe-punct-list-06', 'B2', 'Hun inviterede sin søster, sin bror, og sine forældre.', 'bror, og', 'bror og'],
  ['fe-punct-list-07', 'B1', 'Vi spiste suppe, fisk, og dessert til middag.', 'fisk, og', 'fisk og'],
  ['fe-punct-list-08', 'B2', 'De malede væggene hvide, lofterne grå, og dørene sorte.', 'grå, og', 'grå og'],
  ['fe-punct-list-09', 'B1', 'Jeg tog mit pas, mine penge, og min telefon med.', 'penge, og', 'penge og'],
  ['fe-punct-list-10', 'B1', 'Hun samlede æbler, pærer, og blommer i haven.', 'pærer, og', 'pærer og'],
  ['fe-punct-list-11', 'B2', 'Vi mødte lærere, elever, og forældre til arrangementet.', 'elever, og', 'elever og'],
  ['fe-punct-list-12', 'B1', 'De solgte borde, stole, og lamper på loppemarkedet.', 'stole, og', 'stole og'],
  ['fe-punct-list-13', 'B1', 'Jeg hørte fugle, bølger, og vinden i træerne.', 'bølger, og', 'bølger og'],
  ['fe-punct-list-14', 'B1', 'Hun bagte boller, kager, og en lagkage til festen.', 'kager, og', 'kager og']
].forEach(function (r) {
  entries.push({ id: r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: tpl('punct-list', r[3], r[4]) });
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
