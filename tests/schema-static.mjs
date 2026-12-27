// Exact LearningResource contract for the 25 canonical game pages. Read-only:
// mutations run on in-memory strings. Scope and audit:
// docs/game-discovery/adr-agent-schema-phase2.md
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE='https://sjovtdansk.dk/';
const SUPPORT='Hjælpetekster findes på dansk, engelsk, ukrainsk og polsk.';
const SOME_ENGLISH='Nogle øvelser har svar på engelsk.';
const ALL_ENGLISH='Svarene i øvelsen er på engelsk.';
const START_LEVEL='Niveauet er et anbefalet startniveau; nogle opgaver er mere avancerede.';
const PD3='Ikke officielt prøvemateriale.';
const ENGLISH_ANSWERS={'falske-venner/index.html':ALL_ENGLISH,'danske-phraser/dansk-mester.html':SOME_ENGLISH,'adverbs.html':SOME_ENGLISH,'idiomjaeger.html':SOME_ENGLISH};
const ADVANCED=['danske-phraser/dansk-mester.html','danish-antonyms-game.html'];
// Description is the page's own HTML meta description for these.
const FROM_META=['kort-og-vej/index.html','beskedjagten/index.html','butikslisten/index.html','vaelg-et-svar/index.html','sammensatte-ord/index.html','faste-makkerpar/index.html','nutids-r-vaerksted/index.html','falske-venner/index.html'];

// [route, name, levels, teaches, description before appended sentences]
const GAMES=[
  ['danske-phraser/dansk-mester.html','Dansk Mester',['A1','A2'],['Danske fraser','Hverdagsdansk','Vendinger'],'Danske fraser for begyndere: lær hilsner, småsnak og verber med præposition, du bruger hver dag. Gratis øvelser på A1–A2-niveau – spil i browseren.'],
  ['en-og-et/index.html','En/Et-træner',['A1','A2'],['Dansk køn','En-ord','Et-ord'],'En eller et øvelser: er ordet et en-ord eller et et-ord? Stop med at gætte, og træn kønnet på danske navneord i hurtige spil. Gratis på A1–A2-niveau.'],
  ['kort-og-vej/index.html','Kort og vej',['A1','A2'],['Danske vejbeskrivelser','Retninger og steder'],'Læs en kort vejbeskrivelse på dansk, følg ruten på et bykort, og find det rigtige sted. Tre kort og 18 opgaver for begyndere.'],
  ['beskedjagten/index.html','Beskedjagten',['A1','A2'],['Læsning af korte beskeder','Dage, tider og mødesteder'],'Læs to korte beskeder, og find den nye dag, tid eller det nye mødested. Et gratis dansk læsespil for begyndere.'],
  ['butikslisten/index.html','Butikslisten',['A1','A2'],['Læsning af indkøbslister','Varer, mængder og enheder'],'Find varen, mængden og enheden på en dansk indkøbsliste. Øv dig med 18 opgaver for begyndere, helt uden tidtagning.'],
  ['tal-og-tid/index.html','Tal og tid',['A1','A2','B1'],['Klokkeslæt på dansk','Danske tal','Årstal og ordenstal','Datoer og priser'],'Øv klokken på dansk, tal, årstal, ordenstal, datoer og priser. Gratis øvelser på A1–B1-niveau.'],
  ['boejningsvaerkstedet/index.html','Bøjningsværkstedet',['A1','A2','B1','B2'],['Bøjning','Navneordsgrupper','Dansk grammatik'],'Bøj hele navneleddet på dansk: flertal, bestemt form, tillægsord og gradbøjning. Gratis grammatikøvelser på A1–B2-niveau – spil direkte i browseren.'],
  ['vaelg-et-svar/index.html','Vælg et svar',['A2'],['At bede om gentagelse, forklaring og hjælp','Samtale på dansk'],'Øv at bede om gentagelse, forklaring og hjælp på dansk med 18 små samtaler fra hverdagen, undervisningen og arbejdet.'],
  ['danish_flashcards/danish_flashcards_game/index.html','Verb-glosekort',['A2','B1'],['Danske verber','Infinitiv, nutid og datid'],'Danske verber som flashcards: vend glosekortene, og lær verbernes former i infinitiv, nutid og datid. Gratis glosekort på A2–B1-niveau i browseren.'],
  ['magiske_verber.html','Magiske Verber',['A2','B1'],['Verbumtræning','Danske verber','Bøjning'],'Bøjning af verber på dansk: træn infinitiv, nutid, datid og førnutid med hurtige quizzer, og få styr på formerne. Gratis øvelser på A2–B1-niveau.'],
  ['dansk-praepositioner.html','Præpositionsmester',['A2','B1'],['Præpositioner','Dansk grammatik','Småord'],'Danske præpositioner øvelser: træn i, på, til, af og de andre små ord i quiz og spil, så du ved, hvilket ord der passer. Gratis på A2–B1-niveau.'],
  ['sammensatte-ord/index.html','Sammensatte ord',['A2','B1'],['Sammensatte ord','Dansk stavning'],'Øv sammensatte ord på dansk. Vælg mellem ét ord og flere ord i korte spil, og få en forklaring på hvert svar. Gratis og uden login.'],
  ['faste-makkerpar/index.html','Faste makkerpar',['A2','B1'],['Faste ordforbindelser','Udsagnsord i faste udtryk'],'Øv faste danske ordforbindelser i 18 små sætninger fra hverdagen, undervisningen og arbejdet.'],
  ['nutids-r-vaerksted/index.html','Nutids-r-værksted',['A2','B1'],['Nutids-r','Navnemåde og nutid'],'Træn nutids-r i 24 danske sætninger. Brug spise-prøven til at vælge mellem navnemåde og nutid, og ret eller behold ordet.'],
  ['falske-venner/index.html','Falske venner',['A2','B1'],'Betydning af falske venner mellem dansk og engelsk','Øv falske venner på dansk og engelsk med 18 korte sætninger. Find den rigtige betydning, undgå den engelske fælde, og øv dine fejl på A2–B1-niveau.'],
  ['pronomenmysteriet/index.html','Pronomenmysteriet',['A2','B1','B2'],['Personlige pronominer','Possessive pronominer','Sin eller hans','Nogen, nogle og noget'],'Pronominer på dansk øvelser: opklar sagen om jeg/mig, min/mit/mine, sin eller hans og nogen/nogle. Gratis grammatikøvelser på A2–B2-niveau – spil nu.'],
  ['tidsmaskinen/index.html','Tidsmaskinen',['A2','B1','B2','C1'],['Danske tider','Datid','Førnutid','Fremtid','Modalverber'],'Danske tider øvelser: vælg mellem nutid, datid, førnutid, førdatid og fremtid i små tekster, og øv modalverber. Gratis grammatik på A2–C1-niveau.'],
  ['saetningsmaskinen/index.html','Sætningsmaskinen',['A2','B1','B2','C1'],['Ledsætninger','Placering af ikke','Direkte og indirekte spørgsmål','Dansk ordstilling'],'Ledsætninger på dansk øvelser: byg sætninger med ordblokke, placer ikke rigtigt, og øv direkte og indirekte spørgsmål. Gratis på A2–C1-niveau.'],
  ['konjunktioner/konjunktioner.html','Konjunktion Crush',['B1'],['Konjunktioner','Bindeord','Dansk grammatik'],'Konjunktioner på dansk: øv fordi, og, men, selvom og de andre ord, der binder sætninger sammen, i et hurtigt spil. Gratis grammatikøvelser på B1-niveau.'],
  ['forbindenor/Forbindenor.html','Forbindeord',['B1'],['Forbindeord','Sammenhæng i tekst'],'Forbindeord på dansk: vælg det rigtige ord i sætningerne, og lær, hvordan teksten hænger sammen. Gratis øvelser med svar på B1-niveau – spil nu.'],
  ['danish-antonyms-game.html','Danske Antonymer',['B1','B2'],['Antonymer','Ordforråd','Danske ord'],'Øv danske modsætningsord med en gratis quiz eller et parspil. Vælg let, middel, svær eller blandet, og find ord, der betyder det modsatte.'],
  ['ordstilling-detektiv/index.html','Ordstillingsdetektiven',['B1','B2'],['Ordstilling','V2-reglen','Dansk grammatik'],'Dansk ordstilling øvelser: sæt rodede sætninger i den rigtige rækkefølge, og lær V2-reglen, så verbet står rigtigt. Gratis øvelser på B1–B2-niveau.'],
  ['adverbs.html','Adverbier og bindeord',['B1','B2'],['Adverbier','Konjunktioner','Dansk grammatik'],'Adverbier på dansk øvelser: byg sætninger med adverbier og bindeord, og lær, hvor ordene skal stå. Gratis grammatikøvelser på B1–B2-niveau i browseren.'],
  ['laeseforstaaelse/index.html','Læseforståelse',['B1','B2'],['Læseforståelse','Læsning af danske tekster','Bindeord i sammenhæng'],'Læseforståelse dansk: øv at læse tekster og svare på spørgsmål i formatet fra Prøve i Dansk 3. Gratis øvelser, B1–B2. '+PD3],
  ['idiomjaeger.html','Idiomjægeren',['B2'],['Danske idiomer','Talemåder'],'Gæt betydningen af danske talemåder, og se, hvordan de bruges i en sætning. Spil gratis i browseren.']
];

// Source evidence for the English-answer sentences. If a game stops scoring
// English answers, the schema sentence has to be reviewed.
const ENGLISH_EVIDENCE={
  'falske-venner/index.html':'betyder på engelsk',
  'danske-phraser/dansk-mester.html':"const answer     = ask==='da2en'? q.it.en : q.it.da;",
  'adverbs.html':'distractors("meaning", 3)',
  'idiomjaeger.html':'options:mcq(d.m,otherMeanings(d,null,3))'
};

function expected([route,name,levels,teaches,base]){
  const sentences=[base];
  if(ENGLISH_ANSWERS[route])sentences.push(ENGLISH_ANSWERS[route]);
  if(ADVANCED.includes(route))sentences.push(START_LEVEL);
  sentences.push(SUPPORT);
  return {
    '@context':'https://schema.org','@type':'LearningResource',name,description:sentences.join(' '),url:SITE+route,
    isPartOf:{'@type':'WebSite',name:'Sjovt Dansk',url:SITE},
    teaches,educationalLevel:levels,inLanguage:'da',isAccessibleForFree:true,learningResourceType:['Spil','Øvelse']
  };
}

// The type value may be quoted or unquoted; unquoted must end at whitespace or ">".
const LD=/<script\b[^>]*type\s*=\s*(?:["']application\/ld\+json["']|application\/ld\+json(?=[\s>]))[^>]*>([\s\S]*?)<\/script\s*>/gi;
const uncommented=html=>html.replace(/<!--[\s\S]*?-->/g,'');
function blocks(html,label){
  return [...uncommented(html).matchAll(LD)].map(m=>{
    try{return JSON.parse(m[1]);}catch(e){assert.fail('malformed JSON-LD in '+label+': '+e.message);}
  });
}
function resources(node,out=[]){
  if(node&&typeof node==='object'){
    if([node['@type']].flat().includes('LearningResource'))out.push(node);
    for(const child of Object.values(node))resources(child,out);
  }
  return out;
}
const decode=s=>s.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi,(_,k)=>k[0]==='#'
  ?String.fromCodePoint(k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1)))
  :({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '})[k.toLowerCase()]);

function checkPage(html,row){
  const route=row[0];
  const found=resources(blocks(html,route));
  assert.equal(found.length,1,'exactly one LearningResource '+route);
  const head=uncommented(html).match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1];
  assert.ok(head,'missing head '+route);
  assert.equal(resources(blocks(head,route)).length,1,'LearningResource belongs in head '+route);
  assert.deepStrictEqual(found[0],expected(row),'LearningResource '+route);
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"\s*\/?>/)?.[1],SITE+route,'canonical '+route);
  assert.equal(html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1],'da','page language '+route);
  if(FROM_META.includes(route)){
    const meta=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(meta,'meta description '+route);
    assert.equal(decode(meta),row[4],'meta description parity '+route);
  }
  if(ENGLISH_EVIDENCE[route])assert.ok(html.includes(ENGLISH_EVIDENCE[route]),'English-answer evidence '+route);
}

export function checkSchema(root,label='source'){
  const read=rel=>fs.readFileSync(path.join(root,rel),'utf8').replace(/\r\n/g,'\n');
  const catalog=JSON.parse(read('catalog.json'));
  assert.equal(GAMES.length,25);
  assert.deepEqual(GAMES.map(g=>SITE+g[0]).sort(),catalog.games.map(g=>g.url).sort(),'25 canonical games');
  const cefr=['A1','A2','B1','B2','C1','C2'];
  for(const row of GAMES){
    const game=catalog.games.find(g=>g.url===SITE+row[0]);
    assert.equal(row[1],game.title.da,'catalog title '+row[0]);
    assert.deepEqual(row[2],cefr.slice(cefr.indexOf(game.cefr.min),cefr.indexOf(game.cefr.max)+1),'catalog CEFR range '+row[0]);
    checkPage(read(row[0]),row);
  }
  const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.ok(urls.length>25,'sitemap routes');
  // Every sitemap page must parse. Schema types outside the game pages are not restricted.
  for(const url of urls){
    assert.ok(url.startsWith(SITE),'foreign sitemap route '+url);
    const rel=decodeURIComponent(url.slice(SITE.length))||'index.html';
    blocks(read(rel),rel);
  }
  console.log('PASS '+label+': 25 exact LearningResource blocks, valid JSON-LD on '+urls.length+' sitemap pages');
  return read;
}

function mutations(read){
  const row=route=>GAMES.find(g=>g[0]===route);
  const reject=(label,route,change)=>{
    const original=read(route),changed=change(original);
    assert.notEqual(changed,original,label+' actually changed the page');
    assert.throws(()=>checkPage(changed,row(route)),assert.AssertionError,label);
    console.log('PASS reject schema '+label);
  };
  const block=html=>[...html.matchAll(LD)].find(m=>/"LearningResource"/.test(m[1]));
  const edit=change=>html=>{
    const m=block(html),data=JSON.parse(m[1]);change(data);
    return html.replace(m[0],()=>'<script type="application/ld+json">'+JSON.stringify(data)+'</script>');
  };
  const kort='kort-og-vej/index.html';
  reject('missing block',kort,h=>h.replace(block(h)[0],''));
  reject('duplicate block',kort,h=>h.replace(block(h)[0],m=>m+m));
  const unquoted=body=>'<script type=application/ld+json>'+body+'</script>';
  reject('duplicate block with unquoted type',kort,h=>{const m=block(h);return h.replace(m[0],()=>m[0]+unquoted(m[1]));});
  reject('malformed duplicate with unquoted type',kort,h=>{const m=block(h);return h.replace(m[0],()=>m[0]+unquoted(m[1].replace('"@type"','@type')));});
  reject('malformed JSON',kort,h=>h.replace(block(h)[0],m=>m.replace('"@type"','@type')));
  reject('block moved to body',kort,h=>{const m=block(h)[0];return h.replace(m,'').replace('</main>',()=>m+'</main>');});
  reject('wrong URL',kort,edit(d=>d.url=SITE+'index.html'));
  reject('private route',kort,edit(d=>d.url=SITE+'docs/internal.html'));
  reject('wrong name',kort,edit(d=>d.name='Kort'));
  reject('wrong level',kort,edit(d=>d.educationalLevel=['A1','A2','B1']));
  reject('level as range string','falske-venner/index.html',edit(d=>d.educationalLevel='A2–B1'));
  reject('wrong page locale',kort,edit(d=>d.inLanguage='en'));
  reject('not free',kort,edit(d=>d.isAccessibleForFree=false));
  reject('wrong resource type',kort,edit(d=>d.learningResourceType=['Spil']));
  reject('missing support languages',kort,edit(d=>d.description=d.description.replace(' '+SUPPORT,'')));
  reject('extra support language',kort,edit(d=>d.description=d.description.replace('og polsk','polsk og tysk')));
  reject('invented author',kort,edit(d=>d.author={'@type':'Organization',name:'Sjovt Dansk'}));
  reject('invented provider',kort,edit(d=>d.provider={'@type':'Person',name:'Teacher'}));
  reject('invented publisher',kort,edit(d=>d.publisher={'@type':'Organization',name:'Sjovt Dansk ApS'}));
  reject('fake WebSite identity',kort,edit(d=>d.isPartOf['@type']='EducationalOrganization'));
  reject('fake rating',kort,edit(d=>d.aggregateRating={'@type':'AggregateRating',ratingValue:5,reviewCount:100}));
  reject('fake review',kort,edit(d=>d.review={'@type':'Review'}));
  reject('fake credential',kort,edit(d=>d.educationalCredentialAwarded='Dansk certifikat'));
  reject('assessment claim',kort,edit(d=>d.assesses='Prøve i Dansk 3'));
  for(const route of Object.keys(ENGLISH_ANSWERS))reject('removed English-answer exception '+route,route,edit(d=>d.description=d.description.replace(' '+ENGLISH_ANSWERS[route],'')));
  for(const route of ADVANCED)reject('removed starting-level note '+route,route,edit(d=>d.description=d.description.replace(' '+START_LEVEL,'')));
  reject('removed PD3 disclaimer','laeseforstaaelse/index.html',edit(d=>d.description=d.description.replace(' '+PD3,'')));
}

export function runSchemaStatic(root,{dist=false}={}){
  mutations(checkSchema(root));
  if(dist)checkSchema(path.join(root,'dist'),'dist');
}
