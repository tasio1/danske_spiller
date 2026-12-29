// One-off generator for skrivekontrollen Mode 4 (tense_consistency), 120 hand-authored items.
// Schema: same shape as find_error (improvement/specs.md does not give tense_consistency its own
// schema; Mode 4 is described as structurally identical to Mode 1 but over connected writing,
// so it reuses { id, level, mode, original, error_spans:[{start_token,end_token,original,
// accepted_replacements}], corrected, note } so the eventual renderer can share the same
// tap-the-span-and-correct component). Deleted after use (fully consumed into skrivekontrollen/data.js).
'use strict';
var fs = require('fs');

function noteA(wrong, fix) {
  return 'Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal "' + wrong + '" også rettes til datid, "' + fix + '".';
}
function noteB(wrong, fix) {
  return 'Teksten beskriver en vane eller et fast mønster i nutid; derfor skal "' + wrong + '" rettes til nutid, "' + fix + '", ikke datid.';
}
function noteC(wrong, fix) {
  return 'Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes "' + wrong + '" til "' + fix + '".';
}
function noteD(wrong, fix) {
  return 'Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes "' + wrong + '" til "' + fix + '".';
}

var entries = [];

// Bucket A (50) — past narrative (datid) broken by one stray present-tense (nutid) verb
[
  ['a01', 'B1', 'I går gik jeg tidligt i seng og sover godt hele natten.', 'sover', 'sov'],
  ['a02', 'B1', 'I morges stod Mette tidligt op og laver morgenmad til hele familien.', 'laver', 'lavede'],
  ['a03', 'B1', 'Sidste weekend besøgte vi mine forældre og spiser frokost sammen med dem.', 'spiser', 'spiste'],
  ['a04', 'B1', 'I går aftes ringede min bror og fortæller mig de gode nyheder.', 'fortæller', 'fortalte'],
  ['a05', 'B2', 'Forrige uge rejste Anders til Paris og bor der i fem dage.', 'bor', 'boede'],
  ['a06', 'B1', 'Sidste måned skiftede Søren job og starter i en ny stilling i banken.', 'starter', 'startede'],
  ['a07', 'B1', 'I går eftermiddags mødte jeg min gamle lærer og taler med hende i en time.', 'taler', 'talte'],
  ['a08', 'B2', 'Sidste sommer sejlede vi til Norge og ser mange smukke fjorde undervejs.', 'ser', 'så'],
  ['a09', 'B1', 'I torsdags lavede børnene lektier og øver sig på klaveret bagefter.', 'øver', 'øvede'],
  ['a10', 'B1', 'For to uger siden malede vi stuen og rydder op bagefter.', 'rydder', 'ryddede'],
  ['a11', 'B1', 'I går eftermiddag cyklede Ida hjem fra arbejde og handler ind på vejen.', 'handler', 'handlede'],
  ['a12', 'B1', 'Sidste fredag holdt vi fest for naboen og synger fødselsdagssang for ham.', 'synger', 'sang'],
  ['a13', 'B1', 'I går morges vågnede jeg tidligt og læser avisen i sengen.', 'læser', 'læste'],
  ['a14', 'B2', 'For en måned siden flyttede familien til Odense og finder hurtigt nye venner.', 'finder', 'fandt'],
  ['a15', 'B1', 'Forrige lørdag bagte min mor en kage og deler den med naboerne.', 'deler', 'delte'],
  ['a16', 'B1', 'I går nat sneede det kraftigt, og børnene bygger en snemand om morgenen.', 'bygger', 'byggede'],
  ['a17', 'B2', 'Sidste vinter rejste vi til Sverige og prøver at stå på ski hver dag.', 'prøver', 'prøvede'],
  ['a18', 'B1', 'I mandags mødte chefen op tidligt og holder et langt møde med hele teamet.', 'holder', 'holdt'],
  ['a19', 'B2', 'For tre år siden giftede de sig og flytter sammen i en lille lejlighed.', 'flytter', 'flyttede'],
  ['a20', 'B1', 'I går aftes så vi en god film og snakker om den bagefter.', 'snakker', 'snakkede'],
  ['a21', 'B1', 'Sidste onsdag glemte jeg min paraply derhjemme og bliver helt gennemblødt.', 'bliver', 'blev'],
  ['a22', 'B1', 'I går formiddags hjalp Peter sin far i haven og planter nye roser.', 'planter', 'plantede'],
  ['a23', 'B2', 'For et år siden begyndte hun på universitetet og læser medicin på fuld tid.', 'læser', 'læste'],
  ['a24', 'B1', 'I går eftermiddags kom gæsterne, og vi serverer kaffe og kage for dem.', 'serverer', 'serverede'],
  ['a25', 'B2', 'Sidste efterår plantede vi et træ i haven, og det gror hurtigt det første år.', 'gror', 'groede'],
  ['a26', 'B2', 'I går eftermiddags tabte holdet kampen, og spillerne skændes bagefter i omklædningsrummet.', 'skændes', 'skændtes'],
  ['a27', 'B1', 'For nogle dage siden blæste det kraftigt, og træet vælter ned over vejen.', 'vælter', 'væltede'],
  ['a28', 'B1', 'I går eftermiddags klippede frisøren mit hår og fortæller en masse historier undervejs.', 'fortæller', 'fortalte'],
  ['a29', 'B1', 'Sidste nytår lovede jeg at spare penge og sparer faktisk hele januar måned.', 'sparer', 'sparede'],
  ['a30', 'B1', 'I går morges mødte jeg Anna i bussen, og vi snakker sammen hele vejen til arbejde.', 'snakker', 'snakkede'],
  ['a31', 'B1', 'For en time siden ringede telefonen, og jeg svarer med det samme.', 'svarer', 'svarede'],
  ['a32', 'B1', 'I går eftermiddags kørte vi til stranden og bader i havet, selvom det var koldt.', 'bader', 'badede'],
  ['a33', 'B1', 'Sidste søndag inviterede vi hele familien, og alle hygger sig til langt ud på aftenen.', 'hygger', 'hyggede'],
  ['a34', 'B1', 'I går aftes lavede jeg aftensmad og vasker op bagefter.', 'vasker', 'vaskede'],
  ['a35', 'B2', 'For en uge siden mistede Thomas sit job og søger straks nye stillinger.', 'søger', 'søgte'],
  ['a36', 'B1', 'I går eftermiddags faldt der sne, og vi skovler indkørslen ren.', 'skovler', 'skovlede'],
  ['a37', 'B1', 'Sidste påske besøgte vi min mormor, og hun bager pandekager til os hver morgen.', 'bager', 'bagede'],
  ['a38', 'B1', 'I går kom posten sent, og jeg henter pakken i receptionen bagefter.', 'henter', 'hentede'],
  ['a39', 'B2', 'For to dage siden kørte bilen i stykker, og vi ringer straks til et værksted.', 'ringer', 'ringede'],
  ['a40', 'B1', 'I går eftermiddags trænede jeg i fitnesscenteret og løber derefter en tur i parken.', 'løber', 'løb'],
  ['a41', 'B1', 'I torsdags cyklede jeg til arbejde i regnvejr og bliver helt gennemblødt undervejs.', 'bliver', 'blev'],
  ['a42', 'B1', 'Sidste nat vågnede jeg af en lyd og tænder lyset for at se efter.', 'tænder', 'tændte'],
  ['a43', 'B1', 'I går eftermiddags afleverede jeg bilen til service og venter en time på værkstedet.', 'venter', 'ventede'],
  ['a44', 'B2', 'For en uge siden begyndte byggeriet, og håndværkerne arbejder hele weekenden for at blive færdige til tiden.', 'arbejder', 'arbejdede'],
  ['a45', 'B1', 'I mandags tabte jeg mine nøgler og leder efter dem i flere timer.', 'leder', 'ledte'],
  ['a46', 'B1', 'Sidste torsdag kom pakken endelig, og jeg pakker den straks ud.', 'pakker', 'pakkede'],
  ['a47', 'B1', 'I går aftes sad vi i haven og nyder den varme sommeraften.', 'nyder', 'nød'],
  ['a48', 'B2', 'For to dage siden mødte jeg en gammel klassekammerat, og vi griner meget sammen om gamle dage.', 'griner', 'grinede'],
  ['a49', 'B1', 'I søndags tog familien til skoven og samler svampe hele formiddagen.', 'samler', 'samlede'],
  ['a50', 'B2', 'Sidste år besøgte jeg Japan, og jeg lærer lidt japansk undervejs.', 'lærer', 'lærte']
].forEach(function (r) {
  entries.push({ id: 'hold-' + r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: noteA(r[3], r[4]) });
});

// Bucket B (25) — present habitual narrative (nutid) broken by one stray past-tense (datid) verb
[
  ['b01', 'B1', 'Hver morgen står jeg tidligt op og spiste havregryn til morgenmad.', 'spiste', 'spiser'],
  ['b02', 'B1', 'Om sommeren cykler vi til stranden og badede i havet hver dag.', 'badede', 'bader'],
  ['b03', 'B1', 'Som regel laver min mor mad, og vi spiste sammen klokken seks.', 'spiste', 'spiser'],
  ['b04', 'B1', 'Hver fredag mødes vennerne og spillede kort til langt ud på aftenen.', 'spillede', 'spiller'],
  ['b05', 'B1', 'Normalt arbejder jeg hjemmefra og gik en tur i frokostpausen.', 'gik', 'går'],
  ['b06', 'B1', 'Hver søndag besøger børnene bedsteforældrene og hjalp dem i haven.', 'hjalp', 'hjælper'],
  ['b07', 'B1', 'Om vinteren sner det ofte, og børnene byggede snemænd i haven.', 'byggede', 'bygger'],
  ['b08', 'B1', 'For det meste cykler Søren til arbejde og parkerede cyklen i kælderen.', 'parkerede', 'parkerer'],
  ['b09', 'B1', 'Hver aften læser jeg en bog og slukkede lyset klokken elleve.', 'slukkede', 'slukker'],
  ['b10', 'B1', 'Normalt holder vi ferie i juli og rejste til Spanien hvert år.', 'rejste', 'rejser'],
  ['b11', 'B2', 'Hver morgen vækker chefen os med en kop kaffe og spurgte om weekenden.', 'spurgte', 'spørger'],
  ['b12', 'B1', 'Om efteråret falder bladene, og vi rev dem sammen hver lørdag.', 'rev', 'river'],
  ['b13', 'B1', 'Hver uge vasker jeg tøj om søndagen og hængte det til tørre på altanen.', 'hængte', 'hænger'],
  ['b14', 'B1', 'Om morgenen børster børnene tænder og tog tasken med i skole.', 'tog', 'tager'],
  ['b15', 'B1', 'Normalt mødes vi til frokost og snakkede om ugens nyheder.', 'snakkede', 'snakker'],
  ['b16', 'B1', 'Hver dag fodrer jeg kattene og fyldte vandskålen op.', 'fyldte', 'fylder'],
  ['b17', 'B1', 'Om sommeren griller vi i haven og inviterede naboerne med.', 'inviterede', 'inviterer'],
  ['b18', 'B1', 'For det meste kører jeg på arbejde og lyttede til radioen undervejs.', 'lyttede', 'lytter'],
  ['b19', 'B1', 'Hver tirsdag træner holdet udendørs og løb ti omgange om banen.', 'løb', 'løber'],
  ['b20', 'B1', 'Om morgenen laver jeg kaffe og læste nyhederne på telefonen.', 'læste', 'læser'],
  ['b21', 'B2', 'Normalt renser vi akvariet hver måned og skiftede vandet helt.', 'skiftede', 'skifter'],
  ['b22', 'B1', 'Hver vinter tager familien på skiferie og boede på det samme hotel.', 'boede', 'bor'],
  ['b23', 'B1', 'Om eftermiddagen henter jeg børnene fra skole og lavede snack til dem.', 'lavede', 'laver'],
  ['b24', 'B1', 'For det meste arbejder Lise om natten og sov om dagen i stedet.', 'sov', 'sover'],
  ['b25', 'B1', 'Hver måned betaler vi husleje og tjekkede kontoudtoget bagefter.', 'tjekkede', 'tjekker']
].forEach(function (r) {
  entries.push({ id: 'hold-' + r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: noteB(r[3], r[4]) });
});

// Bucket C (30) — past narrative with a defined past time point broken by one stray
// present-perfect ("har/er + participle") verb where simple preterite is required
[
  ['c01', 'B2', 'I går mødte jeg min gamle ven, og vi har snakket i flere timer.', 'har snakket', 'snakkede'],
  ['c02', 'B2', 'Sidste uge besøgte vi museet, og vi har set mange spændende udstillinger.', 'har set', 'så'],
  ['c03', 'B2', 'For to år siden flyttede familien til Odense, og de har fundet et dejligt hus med det samme.', 'har fundet', 'fandt'],
  ['c04', 'B2', 'I onsdags holdt vi møde, og chefen har præsenteret det nye projekt.', 'har præsenteret', 'præsenterede'],
  ['c05', 'B2', 'Sidste sommer rejste vi til Italien, og vi har besøgt Rom og Firenze.', 'har besøgt', 'besøgte'],
  ['c06', 'B2', 'For en måned siden startede Søren i det nye job, og han har mødt mange nye kolleger.', 'har mødt', 'mødte'],
  ['c07', 'B1', 'I går aftes lavede jeg mad til hele familien, og alle har spist med god appetit.', 'har spist', 'spiste'],
  ['c08', 'B2', 'Sidste weekend malede vi hele stuen, og det har taget hele lørdagen.', 'har taget', 'tog'],
  ['c09', 'B2', 'For tre dage siden mistede jeg min pung, og politiet har fundet den i parken.', 'har fundet', 'fandt'],
  ['c10', 'B2', 'I mandags begyndte kurset, og underviseren har forklaret reglerne grundigt.', 'har forklaret', 'forklarede'],
  ['c11', 'B2', 'Sidste år vandt holdet turneringen, og træneren har fejret det med hele holdet.', 'har fejret', 'fejrede'],
  ['c12', 'B2', 'For en uge siden ankom gæsterne, og vi har vist dem hele byen.', 'har vist', 'viste'],
  ['c13', 'B2', 'I går eftermiddags faldt Peter på cyklen, og lægen har undersøgt hans arm.', 'har undersøgt', 'undersøgte'],
  ['c14', 'B2', 'Sidste tirsdag afleverede jeg opgaven, og læreren har rettet den samme eftermiddag.', 'har rettet', 'rettede'],
  ['c15', 'B2', 'For to uger siden solgte vi vores gamle bil, og køberen har hentet den samme dag.', 'har hentet', 'hentede'],
  ['c16', 'C1', 'I går morges ringede alarmen klokken seks, og jeg har stået straks op.', 'har stået', 'stod'],
  ['c17', 'B2', 'Sidste fredag mødtes vi til frokost, og vi har talt om gamle minder.', 'har talt', 'talte'],
  ['c18', 'C1', 'For fem år siden byggede de et sommerhus, og hele familien har nydt den første sommer der sammen.', 'har nydt', 'nød'],
  ['c19', 'B2', 'I går aftes bagte min mor boller, og vi har smagt dem alle sammen.', 'har smagt', 'smagte'],
  ['c20', 'B2', 'Sidste lørdag ryddede vi op i garagen, og vi har fundet mange gamle fotografier.', 'har fundet', 'fandt'],
  ['c21', 'B2', 'I tirsdags mødte jeg naboen, og vi har diskuteret havearbejdet i lang tid.', 'har diskuteret', 'diskuterede'],
  ['c22', 'B1', 'Sidste uge testede vi den nye opskrift, og familien har elsket resultatet.', 'har elsket', 'elskede'],
  ['c23', 'C1', 'For en måned siden begyndte jeg på et kursus, og underviseren har gennemgået det hele pensum den første dag.', 'har gennemgået', 'gennemgik'],
  ['c24', 'B2', 'I går formiddags ankom håndværkerne, og de har repareret taget inden frokost.', 'har repareret', 'reparerede'],
  ['c25', 'B1', 'Sidste lørdag spillede vi brætspil, og børnene har vundet hver gang.', 'har vundet', 'vandt'],
  ['c26', 'B2', 'For tre uger siden plantede vi grøntsager, og de har spiret allerede efter en uge.', 'har spiret', 'spirede'],
  ['c27', 'B2', 'I onsdags mødte jeg lægen til kontrol, og hun har forklaret resultaterne tydeligt.', 'har forklaret', 'forklarede'],
  ['c28', 'B2', 'Sidste sommer deltog vi i en konkurrence, og vores hold har vundet førstepræmien.', 'har vundet', 'vandt'],
  ['c29', 'B1', 'For en time siden kom posten, og jeg har åbnet alle pakkerne med det samme.', 'har åbnet', 'åbnede'],
  ['c30', 'C1', 'I går eftermiddags holdt vi generalforsamling, og formanden har præsenteret årsregnskabet.', 'har præsenteret', 'præsenterede']
].forEach(function (r) {
  entries.push({ id: 'hold-' + r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: noteC(r[3], r[4]) });
});

// Bucket D (15) — pluperfect needed for the earlier of two sequential past events, broken by
// a stray simple preterite on the clause that should be pluperfect
[
  ['d01', 'B2', 'Da gæsterne ankom, dækkede vi allerede bordet.', 'dækkede', 'havde dækket'],
  ['d02', 'B2', 'Da filmen begyndte, fandt vi allerede vores pladser.', 'fandt', 'havde fundet'],
  ['d03', 'B2', 'Da læreren kom ind, afsluttede eleverne allerede opgaven.', 'afsluttede', 'havde afsluttet'],
  ['d04', 'B2', 'Da toget kørte fra perronen, satte vi os allerede ned.', 'satte', 'havde sat'],
  ['d05', 'B1', 'Da jeg vågnede, lavede min mor allerede morgenmad.', 'lavede', 'havde lavet'],
  ['d06', 'B2', 'Da chefen ringede, sendte jeg allerede rapporten af sted.', 'sendte', 'havde sendt'],
  ['d07', 'B1', 'Da bussen ankom, købte vi allerede billetterne.', 'købte', 'havde købt'],
  ['d08', 'B2', 'Da regnen stoppede, pakkede børnene allerede legetøjet sammen.', 'pakkede', 'havde pakket'],
  ['d09', 'B2', 'Da festen sluttede, ryddede værterne allerede op i køkkenet.', 'ryddede', 'havde ryddet'],
  ['d10', 'C1', 'Da solen stod op, forlod fiskerne allerede havnen.', 'forlod', 'havde forladt'],
  ['d11', 'B2', 'Da dommeren fløjtede af, scorede holdet allerede tre mål.', 'scorede', 'havde scoret'],
  ['d12', 'B2', 'Da lægen kom ind på stuen, undersøgte sygeplejersken allerede patienten.', 'undersøgte', 'havde undersøgt'],
  ['d13', 'B1', 'Da jeg kom hjem fra arbejde, lavede min søn allerede sine lektier.', 'lavede', 'havde lavet'],
  ['d14', 'C1', 'Da brandvæsnet ankom, slukkede naboerne allerede det meste af ilden.', 'slukkede', 'havde slukket'],
  ['d15', 'B1', 'Da flyet landede, hentede vi allerede bagagen.', 'hentede', 'havde hentet']
].forEach(function (r) {
  entries.push({ id: 'hold-' + r[0], level: r[1], original: r[2], wrong: r[3], fix: [r[4]], note: noteD(r[3], r[4]) });
});

// ---- build items (same token-matching derivation as tmp_gen_skrive_m1.js) ----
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
    mode: 'tense_consistency',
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
if (items.length !== 120) { throw new Error('expected 120 items, got ' + items.length); }

console.log('OK:', items.length, 'items, 0 duplicate ids');

fs.writeFileSync('tmp_hold_tiden.json', JSON.stringify(items, null, 2));
