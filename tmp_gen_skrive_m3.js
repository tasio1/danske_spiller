// One-off generator for skrivekontrollen Mode 3 (sentence_boundary), 160 hand-authored items.
// Schema: { id, level, mode:'sentence_boundary', issue_type, original, options:[correct,original,distractorC], correct, note }
// Deleted after use (fully consumed into skrivekontrollen/data.js).
'use strict';
const fs = require('fs');

function mk(prefix, issue_type, rows) {
  rows = rows.map(r => r.length === 6 ? [r[0], r[1], r[2], r[4], r[5]] : r);
  return rows.map(([level, original, correct, distractorC, note], i) => ({
    id: prefix + '-' + String(i + 1).padStart(2, '0'),
    level, mode: 'sentence_boundary', issue_type,
    original,
    options: [correct, original, distractorC],
    correct, note
  }));
}

const commaSplice = mk('sb-splice', 'comma_splice', [
['B1','Jeg kom for sent, bussen var forsinket.','Jeg kom for sent, fordi bussen var forsinket.','Jeg kom for sent, selvom bussen var forsinket.','Komma splice rettes med en begrundende ledsætning ("fordi"); "selvom" ville betyde det modsatte (indrømmelse).'],
['B1','Hun var træt, hun gik tidligt i seng.','Hun var træt, så hun gik tidligt i seng.','Hun var træt, men hun gik tidligt i seng.','"så" udtrykker konsekvens; "men" angiver forkert en modsætning, der ikke findes i sætningen.'],
['B1','Det regnede, vi blev hjemme.','Det regnede, så vi blev hjemme.','Det regnede, før vi blev hjemme.','"så" viser resultat; "før" skaber en tidslig betydning, der ikke giver mening her.'],
['B1','Han var syg, han blev hjemme fra arbejde.','Han var syg, så han blev hjemme fra arbejde.','Han var syg, mens han blev hjemme fra arbejde.','"mens" beskriver samtidighed, ikke årsag-virkning; det giver ikke mening her.'],
['B1','Vi skyndte os, toget kørte om to minutter.','Vi skyndte os, fordi toget kørte om to minutter.','Vi skyndte os, efter toget kørte om to minutter.','"efter" vender rækkefølgen om; grunden til at skynde sig var toget, ikke en senere handling.'],
['B1','Hun smilede, hun var glad for nyheden.','Hun smilede, fordi hun var glad for nyheden.','Hun smilede, selvom hun var glad for nyheden.','"selvom" indebærer en modsætning; her er der ingen modsætning mellem at smile og at være glad.'],
['B1','Det var mørkt, vi tændte lyset.','Det var mørkt, så vi tændte lyset.','Det var mørkt, fordi vi tændte lyset.','"fordi" vender årsag og virkning om; mørket er årsagen, ikke en følge af at tænde lys.'],
['B1','Bussen var forsinket, jeg kom for sent til mødet.','Bussen var forsinket, så jeg kom for sent til mødet.','Bussen var forsinket, men jeg kom for sent til mødet.','Der er ingen modsætning her, kun en konsekvens.'],
['B1','Han glemte paraplyen, han blev våd.','Han glemte paraplyen, så han blev våd.','Han glemte paraplyen, før han blev våd.','"før" antyder forkert rækkefølge; at glemme paraplyen er årsagen til at blive våd.'],
['B1','Vi havde ikke penge nok, vi tog ikke på ferie.','Vi havde ikke penge nok, så vi tog ikke på ferie.','Vi havde ikke penge nok, selvom vi tog ikke på ferie.','"selvom" ville betyde, at de tog på ferie alligevel, hvilket modsiger sætningen.'],
['B1','Hun øvede hver dag, hun blev bedre til klaver.','Hun øvede hver dag, så hun blev bedre til klaver.','Hun øvede hver dag, fordi hun blev bedre til klaver.','"fordi" vender årsag og virkning om; øvelsen er årsagen til forbedringen.'],
['B1','Vejret var godt, vi gik en lang tur.','Vejret var godt, så vi gik en lang tur.','Vejret var godt, mens vi gik en lang tur.','"mens" beskriver kun samtidighed og udtrykker ikke, at det gode vejr var grunden til turen.'],
['B2','Han havde glemt sin telefon, han kunne ikke ringe.','Han havde glemt sin telefon, så han kunne ikke ringe.','Han havde glemt sin telefon, men han kunne ikke ringe.','Der er ingen modsætning, kun en følge.'],
['B2','Hun var allergisk over for katte, hun kunne ikke besøge sin veninde.','Hun var allergisk over for katte, så hun kunne ikke besøge sin veninde.','Hun var allergisk over for katte, selvom hun kunne ikke besøge sin veninde.','"selvom" ville betyde, at hun alligevel besøgte veninden, hvilket er forkert.'],
['B2','Prisen steg, færre kunder købte produktet.','Prisen steg, så færre kunder købte produktet.','Prisen steg, før færre kunder købte produktet.','"før" vender rækkefølgen; prisstigningen er årsagen til det faldende salg.'],
['B2','Motoren brød sammen, vi måtte stoppe midt på motorvejen.','Motoren brød sammen, så vi måtte stoppe midt på motorvejen.','Motoren brød sammen, mens vi måtte stoppe midt på motorvejen.','"mens" angiver samtidighed og dækker ikke årsagssammenhængen.'],
['B2','Hun fik frynsegoder, hun var glad for sit nye job.','Hun fik frynsegoder, så hun var glad for sit nye job.','Hun fik frynsegoder, fordi hun var glad for sit nye job.','"fordi" vender årsag og virkning om.'],
['B2','Det var koldt udenfor, børnene legede inde hele dagen.','Det var koldt udenfor, så børnene legede inde hele dagen.','Det var koldt udenfor, selvom børnene legede inde hele dagen.','"selvom" giver en forkert modsætning; der er en klar årsagssammenhæng.'],
['B2','Han manglede erfaring, han fik ikke jobbet.','Han manglede erfaring, så han fik ikke jobbet.','Han manglede erfaring, men han fik ikke jobbet.','Ingen modsætning, kun en følge.'],
['B2','Toget var forsinket en time, mange passagerer missede deres forbindelse.','Toget var forsinket en time, så mange passagerer missede deres forbindelse.','Toget var forsinket en time, før mange passagerer missede deres forbindelse.','"før" vender rækkefølgen om; forsinkelsen er årsagen.'],
['B2','Hun læste bogen to gange, hun forstod den stadig ikke.','Hun læste bogen to gange, men hun forstod den stadig ikke.','Hun læste bogen to gange, så hun forstod den stadig ikke.','Her er der en modsætning (hun læste den, men forstod den alligevel ikke), ikke en logisk følge.'],
['C1','Han var træt af at vente, han gik hjem uden at sige farvel.','Han var træt af at vente, så han gik hjem uden at sige farvel.','Han var træt af at vente, selvom han gik hjem uden at sige farvel.','"selvom" giver en forkert modsætning; det er en direkte følge.'],
['C1','Firmaet tabte penge i tre år, de måtte fyre halvdelen af de ansatte.','Firmaet tabte penge i tre år, så de måtte fyre halvdelen af de ansatte.','Firmaet tabte penge i tre år, mens de måtte fyre halvdelen af de ansatte.','"mens" angiver samtidighed, ikke den årsagssammenhæng, sætningen beskriver.'],
['C1','Hun sagde undskyld, han blev ikke vred længere.','Hun sagde undskyld, så han blev ikke vred længere.','Hun sagde undskyld, fordi han blev ikke vred længere.','"fordi" vender årsag og virkning om.'],
]);

const runOn = mk('sb-runon', 'run_on', [
['B1','Jeg stod op klokken seks jeg lavede morgenmad til hele familien.','Jeg stod op klokken seks. Jeg lavede morgenmad til hele familien.','Jeg stod op klokken seks jeg lavede. Morgenmad til hele familien.','En løbende sætning deles mellem to selvstændige helsætninger, ikke midt i et led.'],
['B1','Hun arbejdede hele natten hun var udmattet om morgenen.','Hun arbejdede hele natten. Hun var udmattet om morgenen.','Hun arbejdede hele natten hun. Var udmattet om morgenen.','Punktummet skal stå mellem to hele sætninger, ikke mellem subjekt og verbum.'],
['B1','Vi gik en tur i skoven vi så tre rådyr.','Vi gik en tur i skoven. Vi så tre rådyr.','Vi gik en tur i. Skoven vi så tre rådyr.','Sætningsgrænsen skal ligge, hvor den første helsætning slutter.'],
['B1','Han ringede til sin mor hun var ikke hjemme.','Han ringede til sin mor. Hun var ikke hjemme.','Han ringede til sin. Mor hun var ikke hjemme.','Man kan ikke dele en sætning midt i et navneord og dets bestemmelse.'],
['B1','Butikken lukkede klokken fem vi nåede lige at handle ind.','Butikken lukkede klokken fem. Vi nåede lige at handle ind.','Butikken lukkede klokken. Fem vi nåede lige at handle ind.','Tidsangivelsen hører til den første sætning og skal ikke adskilles fra verbet.'],
['B1','Det begyndte at regne vi løb hjem så hurtigt vi kunne.','Det begyndte at regne. Vi løb hjem så hurtigt vi kunne.','Det begyndte at. Regne vi løb hjem så hurtigt vi kunne.','Det finitte verbum og dets styrelse hører sammen og må ikke adskilles af et punktum.'],
['B1','Hun studerede medicin i fem år hun blev endelig læge.','Hun studerede medicin i fem år. Hun blev endelig læge.','Hun studerede medicin i fem. År hun blev endelig læge.','Et talord og dets efterfølgende navneord hører sammen.'],
['B1','Drengen tabte sin bold den rullede ud på vejen.','Drengen tabte sin bold. Den rullede ud på vejen.','Drengen tabte sin. Bold den rullede ud på vejen.','Subjekt og objekt hører til samme helsætning.'],
['B1','Vi ventede i en time toget kom aldrig.','Vi ventede i en time. Toget kom aldrig.','Vi ventede i en. Time toget kom aldrig.','Tidsudtrykket "en time" må ikke splittes.'],
['B1','Hun lavede kaffe til alle gæsterne drak den med glæde.','Hun lavede kaffe til alle. Gæsterne drak den med glæde.','Hun lavede kaffe til. Alle gæsterne drak den med glæde.','Sætningsgrænsen skal falde efter en hel helsætning, ikke midt i en præpositionsforbindelse.'],
['B2','Han skrev et langt brev han sendte det aldrig.','Han skrev et langt brev. Han sendte det aldrig.','Han skrev et langt. Brev han sendte det aldrig.','Adjektiv og navneord hører sammen og må ikke skilles af et punktum.'],
['B2','Familien flyttede til Aarhus børnene startede i ny skole.','Familien flyttede til Aarhus. Børnene startede i ny skole.','Familien flyttede til. Aarhus børnene startede i ny skole.','Stedsangivelsen hører til den første sætning.'],
['B2','Hun mistede sit job hun søgte straks nyt arbejde.','Hun mistede sit job. Hun søgte straks nyt arbejde.','Hun mistede sit. Job hun søgte straks nyt arbejde.','Possessivt pronomen og det tilhørende navneord hører sammen.'],
['B2','Vejret blev dårligt vi aflyste grillfesten.','Vejret blev dårligt. Vi aflyste grillfesten.','Vejret blev. Dårligt vi aflyste grillfesten.','Finit verbum og dets prædikativ hører sammen.'],
['B2','Han øvede sig hver dag han vandt til sidst konkurrencen.','Han øvede sig hver dag. Han vandt til sidst konkurrencen.','Han øvede sig hver. Dag han vandt til sidst konkurrencen.','Adjektivet "hver" hører sammen med det efterfølgende navneord.'],
['B2','Hunden gøede hele natten naboerne klagede til sidst.','Hunden gøede hele natten. Naboerne klagede til sidst.','Hunden gøede hele. Natten naboerne klagede til sidst.','Adjektiv og navneord i tidsudtrykket hører sammen.'],
['B2','Vi mistede forbindelsen midtvejs i samtalen hun ringede aldrig tilbage.','Vi mistede forbindelsen midtvejs i samtalen. Hun ringede aldrig tilbage.','Vi mistede forbindelsen midtvejs i. Samtalen hun ringede aldrig tilbage.','Præpositionsleddet hører sammen med sit styrelsesord.'],
['B2','Han glemte sin kode han måtte nulstille sin adgangskonto.','Han glemte sin kode. Han måtte nulstille sin adgangskonto.','Han glemte sin. Kode han måtte nulstille sin adgangskonto.','Possessivt pronomen og navneord hører sammen.'],
['B2','Prisen på benzin steg markant mange valgte at cykle til arbejde i stedet.','Prisen på benzin steg markant. Mange valgte at cykle til arbejde i stedet.','Prisen på benzin steg. Markant mange valgte at cykle til arbejde i stedet.','Adverbiet "markant" hører til den første helsætning og kan ikke flyttes til den næste.'],
['B2','Byrådet vedtog den nye plan borgerne protesterede alligevel.','Byrådet vedtog den nye plan. Borgerne protesterede alligevel.','Byrådet vedtog den nye. Plan borgerne protesterede alligevel.','Adjektiv og navneord hører sammen.'],
['C1','Hun pakkede kufferten aftenen før hun nåede flyet med et kvarter tilbage.','Hun pakkede kufferten aftenen før. Hun nåede flyet med et kvarter tilbage.','Hun pakkede kufferten aftenen. Før hun nåede flyet med et kvarter tilbage.','Tidsadverbiet "før" hører til den første sætning her og må ikke rykkes over i den næste.'],
['C1','Computeren gik ned midt i præsentationen han måtte starte forfra.','Computeren gik ned midt i præsentationen. Han måtte starte forfra.','Computeren gik ned midt i. Præsentationen han måtte starte forfra.','Præpositionsleddet hører sammen med sit styrelsesord.'],
['C1','Vi stod i kø i tre kvarter billetterne var udsolgt da vi nåede frem.','Vi stod i kø i tre kvarter. Billetterne var udsolgt, da vi nåede frem.','Vi stod i kø i tre. Kvarter billetterne var udsolgt da vi nåede frem.','Talordet og det tilhørende navneord hører sammen.'],
]);

const fragment = mk('sb-frag', 'fragment', [
['B1','Hun elsker at rejse. Og opleve nye kulturer.','Hun elsker at rejse og opleve nye kulturer.','Hun elsker at rejse, og opleve nye kulturer.','Der sættes ikke komma foran "og", når det forbinder to udsagnsled, der deler samme subjekt og "at"; sætningen er ikke to selvstændige helsætninger.'],
['B1','Han håber at bestå eksamen. Og komme videre på studiet.','Han håber at bestå eksamen og komme videre på studiet.','Han håber at bestå eksamen, og komme videre på studiet.','Fragmentet er del af samme "at"-konstruktion og skal ikke stå som egen sætning eller med komma foran "og".'],
['B1','Vi planlægger at male stuen. Og skifte gulvet i weekenden.','Vi planlægger at male stuen og skifte gulvet i weekenden.','Vi planlægger at male stuen, og skifte gulvet i weekenden.','To udsagnsled under samme "at" hører til én helsætning uden komma foran "og".'],
['B1','De håber at tage på ferie. Og besøge familien i Spanien.','De håber at tage på ferie og besøge familien i Spanien.','De håber at tage på ferie, og besøge familien i Spanien.','Fragmentet hører sammen med hovedsætningen og skal ikke adskilles af punktum eller komma.'],
['B1','Hun drømmer om at lære fransk. Og bo i udlandet et år.','Hun drømmer om at lære fransk og bo i udlandet et år.','Hun drømmer om at lære fransk, og bo i udlandet et år.','De to udsagnsled deler samme "om at"-konstruktion og må ikke splittes.'],
['B1','De besluttede at spare op. Og købe en lejlighed næste år.','De besluttede at spare op og købe en lejlighed næste år.','De besluttede at spare op, og købe en lejlighed næste år.','Udsagnsleddene hører sammen under samme "at" og skal ikke adskilles.'],
['B1','Hun nyder at lave mad. Og bage brød i weekenden.','Hun nyder at lave mad og bage brød i weekenden.','Hun nyder at lave mad, og bage brød i weekenden.','To sideordnede udsagnsled under samme "at" udgør én helsætning.'],
['B2','Han trænede for at vinde konkurrencen. Og gøre sin familie stolt.','Han trænede for at vinde konkurrencen og gøre sin familie stolt.','Han trænede for at vinde konkurrencen, og gøre sin familie stolt.','Fragmentet hører til "for at"-konstruktionen og skal ikke stå alene.'],
['B2','Hun håber at skrive en bog. Og udgive den selv.','Hun håber at skrive en bog og udgive den selv.','Hun håber at skrive en bog, og udgive den selv.','De to udsagnsled hører sammen under samme "at".'],
['B2','De overvejer at flytte til udlandet. Og finde nyt arbejde der.','De overvejer at flytte til udlandet og finde nyt arbejde der.','De overvejer at flytte til udlandet, og finde nyt arbejde der.','Fragmentet er ikke en selvstændig helsætning, men del af samme konstruktion.'],
['B2','Han ønsker at sælge huset. Og rejse jorden rundt.','Han ønsker at sælge huset og rejse jorden rundt.','Han ønsker at sælge huset, og rejse jorden rundt.','To udsagnsled under samme "at" skal skrives som én helsætning.'],
['B2','Hun planlægger at åbne egen butik. Og sælge hjemmelavede smykker.','Hun planlægger at åbne egen butik og sælge hjemmelavede smykker.','Hun planlægger at åbne egen butik, og sælge hjemmelavede smykker.','Fragmentet hører til "at"-konstruktionen og må ikke splittes fra den.'],
['B2','Han håber at blive færdig med uddannelsen. Og søge job i udlandet.','Han håber at blive færdig med uddannelsen og søge job i udlandet.','Han håber at blive færdig med uddannelsen, og søge job i udlandet.','De to udsagnsled hører sammen under samme "at".'],
['B2','Hun skal til at tage kørekort. Og købe sin første bil.','Hun skal til at tage kørekort og købe sin første bil.','Hun skal til at tage kørekort, og købe sin første bil.','Fragmentet er del af samme konstruktion og skal ikke stå som egen sætning.'],
['B2','De besluttede at lære at svømme. Og deltage i en triatlon.','De besluttede at lære at svømme og deltage i en triatlon.','De besluttede at lære at svømme, og deltage i en triatlon.','To sideordnede udsagnsled under samme "at" udgør én helsætning.'],
['B2','Han valgte at starte egen virksomhed. Og ansætte flere medarbejdere.','Han valgte at starte egen virksomhed og ansætte flere medarbejdere.','Han valgte at starte egen virksomhed, og ansætte flere medarbejdere.','Fragmentet hører til "at"-konstruktionen.'],
['B2','Hun besluttede at holde op med at ryge. Og spare penge i stedet.','Hun besluttede at holde op med at ryge og spare penge i stedet.','Hun besluttede at holde op med at ryge, og spare penge i stedet.','De to udsagnsled hører sammen under samme "at".'],
['B2','De valgte at renovere køkkenet. Og invitere venner på middag bagefter.','De valgte at renovere køkkenet og invitere venner på middag bagefter.','De valgte at renovere køkkenet, og invitere venner på middag bagefter.','Fragmentet er ikke en selvstændig helsætning.'],
['B2','Hun ønsker at besøge Japan. Og lære lidt japansk inden.','Hun ønsker at besøge Japan og lære lidt japansk inden.','Hun ønsker at besøge Japan, og lære lidt japansk inden.','To udsagnsled under samme "at" skal skrives som én helsætning.'],
['C1','De overvejede at adoptere en hund. Og gå lange ture hver dag.','De overvejede at adoptere en hund og gå lange ture hver dag.','De overvejede at adoptere en hund, og gå lange ture hver dag.','Fragmentet hører til "at"-konstruktionen og skal ikke stå alene.'],
['C1','Hun besluttede at skifte karriere. Og blive lærer i stedet.','Hun besluttede at skifte karriere og blive lærer i stedet.','Hun besluttede at skifte karriere, og blive lærer i stedet.','De to udsagnsled hører sammen under samme "at".'],
['C1','Han valgte at vinde præmien og donere pengene. Til velgørenhed bagefter.','Han valgte at vinde præmien og donere pengene til velgørenhed bagefter.','Han valgte at vinde præmien og donere pengene, til velgørenhed bagefter.','Det afsluttende præpositionsled hører til hovedsætningen og skal ikke stå som egen sætning.'],
['C1','Hun håber at lære at spille guitar. Og optræde til festen i sommer.','Hun håber at lære at spille guitar og optræde til festen i sommer.','Hun håber at lære at spille guitar, og optræde til festen i sommer.','To udsagnsled under samme "at" udgør én helsætning.'],
]);

const missingFiniteVerb = mk('sb-finite', 'missing_finite_verb', [
['B1','Hun til arbejde hver dag med bus.','Hun tager til arbejde hver dag med bus.','Hun til arbejde hver dag med bus.','Hun har taget til arbejde hver dag med bus.','En helsætning skal have et finit verbum i den rette tid; "har taget" passer ikke til en vanehandling i nutid.'],
['B1','Vi middag klokken syv hver aften.','Vi spiser middag klokken syv hver aften.','Vi middag klokken syv hver aften.','Vi spist middag klokken syv hver aften.','"spist" er et participium og kan ikke stå alene som finit verbum.'],
['B1','Han altid sent hjem fra arbejde.','Han kommer altid sent hjem fra arbejde.','Han altid sent hjem fra arbejde.','Han altid sent komme hjem fra arbejde.','Infinitiv ("komme") kan ikke bruges som sætningens finitte verbum.'],
['B1','De tre børn og en hund derhjemme.','De har tre børn og en hund derhjemme.','De tre børn og en hund derhjemme.','De haft tre børn og en hund derhjemme.','Participium kan ikke stå alene som finit verbum; sætningen mangler et egentligt finit udsagnsled.'],
['B1','Jeg meget glad for min nye lejlighed.','Jeg er meget glad for min nye lejlighed.','Jeg meget glad for min nye lejlighed.','Jeg været meget glad for min nye lejlighed.','Participium "været" kan ikke erstatte det finitte verbum "er".'],
['B1','Hun studerende på universitetet i København.','Hun studerer på universitetet i København.','Hun studerende på universitetet i København.','Hun studere på universitetet i København.','Formen "studere" er navneform, ikke finit nutidsform; det finitte verbum er "studerer".'],
['B1','Vi glade for at se jer i morgen.','Vi er glade for at se jer i morgen.','Vi glade for at se jer i morgen.','Vi var glade for at se jer i morgen.','For en fremtidig begivenhed skal det finitte verbum stå i nutid ("er"), ikke datid.'],
['B1','De deres lektier færdige inden middag.','De gjorde deres lektier færdige inden middag.','De deres lektier færdige inden middag.','De gøre deres lektier færdige inden middag.','"gøre" er navneform og kan ikke stå som sætningens finitte verbum.'],
['B1','Han ked af at høre om ulykken.','Han er ked af at høre om ulykken.','Han ked af at høre om ulykken.','Han blive ked af at høre om ulykken.','"blive" i navneform kan ikke stå som finit verbum; her kræves "er" eller "blev".'],
['B1','Jeg sikker på at hun kommer i morgen.','Jeg er sikker på, at hun kommer i morgen.','Jeg sikker på at hun kommer i morgen.','Jeg vær sikker på, at hun kommer i morgen.','"vær" er en bydeform og passer ikke som finit verbum i en udsagnssætning.'],
['B2','Vi klar til at tage af sted nu.','Vi er klar til at tage af sted nu.','Vi klar til at tage af sted nu.','Vi være klar til at tage af sted nu.','Navneformen "være" kan ikke stå alene som sætningens finitte verbum.'],
['B2','Hun bange for edderkopper siden hun var barn.','Hun har været bange for edderkopper, siden hun var barn.','Hun bange for edderkopper siden hun var barn.','Hun bange for edderkopper siden hun var barn haft.','Sætningen mangler helt et finit verbum; en tilfældig eftersat form retter ikke problemet.'],
['B2','Han interesseret i gamle biler og motorcykler.','Han er interesseret i gamle biler og motorcykler.','Han interesseret i gamle biler og motorcykler.','Han blev interesseret i gamle biler og motorcykler altid.','"altid" passer ikke med datid "blev"; den rette løsning er nutid "er".'],
['B2','De stolte af deres søns eksamen.','De er stolte af deres søns eksamen.','De stolte af deres søns eksamen.','De vare stolte af deres søns eksamen.','"vare" findes ikke som bøjningsform af "være"; den korrekte form er "var" eller her nutid "er".'],
['B2','Jeg træt efter den lange rejse.','Jeg er træt efter den lange rejse.','Jeg træt efter den lange rejse.','Jeg trætte efter den lange rejse.','"trætte" er en bøjning af adjektivet, ikke et verbum; sætningen mangler det finitte verbum "er".'],
['B2','Vi færdige med projektet til tiden.','Vi blev færdige med projektet til tiden.','Vi færdige med projektet til tiden.','Vi færdiggøre projektet til tiden.','"færdiggøre" er navneform og kan ikke stå alene som finit verbum.'],
['B2','Hun nervøs før den store præsentation.','Hun var nervøs før den store præsentation.','Hun nervøs før den store præsentation.','Hun nervøse før den store præsentation.','"nervøse" er en bøjning af adjektivet, ikke et verbum; sætningen mangler "var" eller "er".'],
['B2','De enige om at sælge huset.','De blev enige om at sælge huset.','De enige om at sælge huset.','De enes om at sælge huset selv.','"enes" er navneform/bydeform og dækker ikke en afsluttet handling her.'],
['B2','Jeg overbevist om at han har ret.','Jeg er overbevist om, at han har ret.','Jeg overbevist om at han har ret.','Jeg overbevise om, at han har ret.','"overbevise" er navneform og kan ikke stå som finit verbum.'],
['B2','Han ansvarlig for hele projektet nu.','Han er ansvarlig for hele projektet nu.','Han ansvarlig for hele projektet nu.','Han ansvarlige for hele projektet nu.','"ansvarlige" er en bøjningsform af adjektivet, ikke et verbum.'],
['B2','Vi uenige om hvor vi skal holde ferie.','Vi er uenige om, hvor vi skal holde ferie.','Vi uenige om hvor vi skal holde ferie.','Vi uenes om, hvor vi skal holde ferie.','"uenes" findes ikke som en brugelig verbalform her; sætningen mangler "er".'],
['C1','Hun forelsket i ham fra første øjeblik.','Hun blev forelsket i ham fra første øjeblik.','Hun forelsket i ham fra første øjeblik.','Hun forelske i ham fra første øjeblik.','"forelske" er navneform og kan ikke stå alene som finit verbum.'],
['C1','De spændte på resultatet af valget.','De var spændte på resultatet af valget.','De spændte på resultatet af valget.','De spænde på resultatet af valget.','"spænde" er navneform; sætningen mangler et finit verbum som "var" eller "er".'],
['C1','Virksomheden overbevist om at strategien ville virke.','Virksomheden var overbevist om, at strategien ville virke.','Virksomheden overbevist om at strategien ville virke.','Virksomheden overbevise om, at strategien ville virke.','"overbevise" er navneform og kan ikke stå alene som finit verbum.'],
]);

fs.writeFileSync('tmp_skrive_m3_part1.json', JSON.stringify({commaSplice, runOn, fragment, missingFiniteVerb}), 'utf8');
console.log('part1 counts', commaSplice.length, runOn.length, fragment.length, missingFiniteVerb.length);
