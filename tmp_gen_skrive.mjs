// Scratch generator for skrivekontrollen edit_text + register datasets.
// Deleted after use. Splices EDIT_TEXT/REGISTER into skrivekontrollen/data.js.
import fs from 'fs';

function computeSpan(original, targetSubstr) {
  const words = original.split(' ');
  const targetWords = targetSubstr.split(' ');
  for (let i = 0; i <= words.length - targetWords.length; i++) {
    if (words.slice(i, i + targetWords.length).join(' ') === targetSubstr) {
      return { start_token: i, end_token: i + targetWords.length - 1 };
    }
  }
  throw new Error('SPAN NOT FOUND: "' + targetSubstr + '" in "' + original + '"');
}

function wc(s) { return s.trim().split(/\s+/).length; }

// ---------- EDIT_TEXT (Mode 6), target 100 ----------
const EDIT_TEXT = [];
function et(id, level, context, original, issues, note) {
  EDIT_TEXT.push({ id, level, mode: 'edit_text', context, original, issues, note });
}

// ---- skole (12: 5 B1, 4 B2, 3 C1) ----
et('et-skole-b1-01', 'B1', 'Email til en skole',
  "Kære klasselærer. Jeg skriver fordi min søn er syg i denne uge. Han har ondt i maven og kan ikke komme i skole før fredag. Jeg har ringet til skolen i går men ingen svare i telefonen. Kan du sende lektierne til mig på mail? Tak for hjælpen.",
  [
    { type: 'tense', target: 'Jeg har ringet til skolen i går', accepted_replacements: ['Jeg ringede til skolen i går'] },
    { type: 'agreement', target: 'ingen svare i telefonen', accepted_replacements: ['ingen svarer i telefonen', 'ingen svarede i telefonen'] }
  ],
  'Ret datidsformen efter det præcise tidsudtryk, og ret verbalformen efter "ingen".');

et('et-skole-b1-02', 'B1', 'Email til en skole',
  "Kære lærer. Min datter Ida har glemt hente hendes idrætstøj i morges. Hun er meget ked af det og bange for at få en bemærkning. Kan hun låne noget idrætstøj i dag? Jeg sender resten i morgen. På forhånd tak for forståelsen.",
  [
    { type: 'infinitive_marker', target: 'glemt hente', accepted_replacements: ['glemt at hente'] },
    { type: 'pronoun', target: 'hendes idrætstøj', accepted_replacements: ['sin idrætstøj'] }
  ],
  'Indsæt infinitivsmærket "at", og ret det possessive pronomen, så det refererer reflexivt til subjektet Ida.');

et('et-skole-b1-03', 'B1', 'Email til en skole',
  "Kære kontor. Jeg vil gerne spørge om betalingen til skolerejsen. Jeg har betalt sidste uge men jeg kan ikke finde en kvittering i min mail. Fordi jeg er lidt bekymret ønsker jeg en bekræftelse på at beløbet er modtaget. Min søn glæder sig meget til turen. Tak for svar.",
  [
    { type: 'tense', target: 'Jeg har betalt sidste uge', accepted_replacements: ['Jeg betalte sidste uge'] },
    { type: 'punctuation', target: 'Fordi jeg er lidt bekymret ønsker jeg en bekræftelse', accepted_replacements: ['Fordi jeg er lidt bekymret, ønsker jeg en bekræftelse'] }
  ],
  'Ret datidsformen, og sæt komma efter den ledsætning, der står foran hovedsætningen.');

et('et-skole-b1-04', 'B1', 'Email til en skole',
  "Kære lærer. Min søn skal til lægen klokken to i dag, og jeg kommer for at hente ham fra skole. Han har lovet gøre sine lektier færdige inden da. Kan du sende et seddel med hjem om ugens lektier? Jeg siger tak på forhånd for hjælpen.",
  [
    { type: 'infinitive_marker', target: 'lovet gøre', accepted_replacements: ['lovet at gøre'] },
    { type: 'article', target: 'et seddel', accepted_replacements: ['en seddel'] }
  ],
  'Indsæt infinitivsmærket "at", og ret kønnet på navneordet "seddel", som er et fælleskønsord.');

et('et-skole-b1-05', 'B1', 'Email til en skole',
  "Kære klasselærer. Jeg har set opslaget om forældremødet i sidste uge, men jeg opdagede det for sent. Jeg ved ikke om jeg stadig kan tilmelde mig. Der var meget information på opslaget, men jeg manglede tidspunktet. Kan du sende mange information om mødet igen på mail? Tak for hjælpen.",
  [
    { type: 'tense', target: 'Jeg har set opslaget om forældremødet i sidste uge', accepted_replacements: ['Jeg så opslaget om forældremødet i sidste uge'] },
    { type: 'quantifier', target: 'sende mange information', accepted_replacements: ['sende meget information'] }
  ],
  'Ret datidsformen efter det præcise tidsudtryk, og brug "meget" foran det ikke-tælelige navneord "information".');

et('et-skole-b2-01', 'B2', 'Email til en skole',
  "Kære klasselærer. Jeg skriver til dig, fordi jeg er bekymret for min søns udvikling i dansk. Han fortæller mig ofte at han forstår ikke opgaverne, og han bliver mere og mere frustreret, når han skal lave lektier om aftenen. Sidste uge tilbydes han en ekstra time, men han sagde nej tak. Kunne vi aftale et møde i næste uge, så vi kan tale om, hvordan vi bedst kan hjælpe ham?",
  [
    { type: 'word_order', target: 'at han forstår ikke opgaverne', accepted_replacements: ['at han ikke forstår opgaverne'] },
    { type: 'passive', target: 'Sidste uge tilbydes han en ekstra time', accepted_replacements: ['Sidste uge blev han tilbudt en ekstra time', 'Sidste uge fik han tilbudt en ekstra time'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv med "blive", når der er tale om én afsluttet handling i fortiden.');

et('et-skole-b2-02', 'B2', 'Email til en skole',
  "Kære lærerteam. Vores datter Sofie har i et stykke tid haft svært ved matematik, og hun siger ofte at hun forstår ikke opgaverne, selvom hun øver sig hver dag. Vi har talt med hende om det flere gange derhjemme. I sidste måned anbefales ekstra støttetimer til hende, men vi hørte aldrig mere om det. Kunne I oplyse os om, hvornår støtten begynder, og om der er mange plads i gruppen? Vi vil meget gerne bidrage, hvis der er noget, vi kan gøre hjemmefra.",
  [
    { type: 'word_order', target: 'hun forstår ikke opgaverne', accepted_replacements: ['hun ikke forstår opgaverne'] },
    { type: 'passive', target: 'I sidste måned anbefales ekstra støttetimer til hende', accepted_replacements: ['I sidste måned blev ekstra støttetimer anbefalet til hende', 'I sidste måned fik hun anbefalet ekstra støttetimer'] },
    { type: 'quantifier', target: 'om der er mange plads i gruppen', accepted_replacements: ['om der er meget plads i gruppen'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, brug datids-passiv for den enkeltstående anbefaling, og brug "meget" foran det ikke-tælelige "plads".');

et('et-skole-b2-03', 'B2', 'Email til en skole',
  "Kære skoleleder. Jeg henvender mig, fordi jeg er bekymret for trivslen i min søns klasse. Flere forældre har fortalt mig at deres børn er kede af at gå i skole, og min søn selv siger ofte at han trives ikke i frikvartererne. Sidste semester indføres en ny trivselsplan på skolen, men vi forældre er aldrig blevet orienteret om, hvordan den fungerer i praksis. Jeg vil derfor gerne bede om et møde, hvor klasseteamet kan fortælle os om planen, og hvordan vi som forældre kan støtte op om den derhjemme.",
  [
    { type: 'word_order', target: 'han trives ikke i frikvartererne', accepted_replacements: ['han ikke trives i frikvartererne'] },
    { type: 'passive', target: 'Sidste semester indføres en ny trivselsplan på skolen', accepted_replacements: ['Sidste semester blev en ny trivselsplan indført på skolen', 'Sidste semester fik skolen indført en ny trivselsplan'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den afsluttede indførelse af planen.');

et('et-skole-b2-04', 'B2', 'Email til en skole',
  "Kære lærer. Jeg skriver angående min søns seneste prøve i dansk, som han kom hjem med i sidste uge. Han fortalte mig at han forstod ikke, hvorfor han fik et lavere resultat end sædvanligt, og han har været ked af det lige siden. Jeg ved, at prøven rettes grundigt af jer, men jeg vil alligevel gerne høre, om der er bestemt mønster i de fejl, han lavede. Kunne vi finde et tidspunkt, hvor vi sammen kan gennemgå prøven og tale om, hvordan han kommer videre?",
  [
    { type: 'word_order', target: 'han forstod ikke, hvorfor', accepted_replacements: ['han ikke forstod, hvorfor'] },
    { type: 'article', target: 'om der er bestemt mønster', accepted_replacements: ['om der er et bestemt mønster'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og indsæt den ubestemte artikel "et" foran "mønster".');

et('et-skole-c1-01', 'C1', 'Email til en skole',
  "Kære skoleleder. Jeg skriver for at gøre opmærksom på en problemstilling, som har udviklet sig i min søns klasse hen over efteråret. Flere elever giver udtryk for, at de trives ikke i timerne, og at konflikterne mellem en mindre gruppe elever påvirker hele klassens arbejdsro. Min søn har selv flere gange fortalt, at han føler sig utryg, og at han helst undgår frikvarterne, hvis han kan. Sidste skoleår indføres en konfliktmægler-ordning på skolen, som jeg forstår skulle hjælpe i netop denne slags situationer, men jeg har endnu ikke hørt, om ordningen reelt anvendes i klassen. Jeg vil derfor meget gerne invitere til et møde, hvor klasseteamet, skolelederen og gerne en repræsentant fra forældrebestyrelsen kan deltage, så vi i fællesskab kan lægge en konkret plan for, hvordan klassens trivsel kan forbedres i det kommende halvår.",
  [
    { type: 'word_order', target: 'de trives ikke i timerne', accepted_replacements: ['de ikke trives i timerne'] },
    { type: 'passive', target: 'Sidste skoleår indføres en konfliktmægler-ordning på skolen', accepted_replacements: ['Sidste skoleår blev en konfliktmægler-ordning indført på skolen', 'Sidste skoleår fik skolen indført en konfliktmægler-ordning'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den enkeltstående indførelse af ordningen.');

et('et-skole-c1-02', 'C1', 'Email til en skole',
  "Kære lærerteam. Jeg henvender mig angående den skriftlige tilbagemelding, min datter modtog på sin seneste danskstil. Hun er en dygtig og engageret elev, men hun har i dette skoleår flere gange givet udtryk for, at hun synes ikke, at hendes indsats bliver anerkendt på samme måde som tidligere. Jeg har selv læst stilen igennem, og jeg kan se, at hun har arbejdet grundigt med både struktur og argumentation, selvom der naturligvis stadig er plads til forbedring. Sidste termin indføres en ny vurderingsmodel for de skriftlige opgaver, og jeg vil derfor gerne høre, om denne ændring kan forklare det lavere resultat, eller om der er andre forhold, vi som forældre bør være opmærksomme på. Jeg foreslår, at vi finder et tidspunkt i løbet af de næste to uger, hvor vi kan gennemgå hendes udvikling i faget.",
  [
    { type: 'word_order', target: 'hun synes ikke, at', accepted_replacements: ['hun ikke synes, at'] },
    { type: 'passive', target: 'Sidste termin indføres en ny vurderingsmodel', accepted_replacements: ['Sidste termin blev en ny vurderingsmodel indført', 'Sidste termin fik de indført en ny vurderingsmodel'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den afsluttede indførelse af modellen.');

et('et-skole-c1-03', 'C1', 'Email til en skole',
  "Kære skoleleder. Som far til to børn på skolen vil jeg gerne rejse en bekymring, som flere forældre i vores klasseforum har delt på det seneste. Det handler om den stigende mængde lektier, som børnene får med hjem, især i de ældste klasser. Flere børn fortæller, at de orker ikke at lave alle opgaverne, og at det går ud over både søvn og fritidsaktiviteter. Vi er naturligvis klar over, at skolen løbende justerer sine krav efter nye faglige mål, og vi ønsker ikke at underkende lærernes faglige vurdering. Sidste skoleår gennemføres en evaluering af lektiemængden på mellemtrinnet, men resultaterne er, så vidt jeg ved, aldrig blevet delt med forældrene. Vi vil derfor meget gerne bede om, at evalueringens konklusioner præsenteres på det kommende forældremøde, så vi sammen kan drøfte en mere bæredygtig balance.",
  [
    { type: 'word_order', target: 'de orker ikke at lave', accepted_replacements: ['de ikke orker at lave'] },
    { type: 'passive', target: 'Sidste skoleår gennemføres en evaluering af lektiemængden', accepted_replacements: ['Sidste skoleår blev en evaluering af lektiemængden gennemført', 'Sidste skoleår fik de gennemført en evaluering af lektiemængden'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den afsluttede evaluering.');

// ---- udlejer (12: 5 B1, 4 B2, 3 C1) ----
et('et-udlejer-b1-01', 'B1', 'Besked til en udlejer',
  "Kære udlejer. Jeg skriver fordi vaskemaskinen i kælderen virker ikke. Den har stået stille siden søndag, og jeg kan ikke vaske mit tøj. Jeg har prøvet ringe til dig flere gange, men du svarer ikke. Kan du sende en reparatør i denne uge? Jeg håber, det kan løses hurtigt. Mange hilsner.",
  [
    { type: 'word_order', target: 'fordi vaskemaskinen i kælderen virker ikke', accepted_replacements: ['fordi vaskemaskinen i kælderen ikke virker'] },
    { type: 'infinitive_marker', target: 'prøvet ringe', accepted_replacements: ['prøvet at ringe'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og indsæt infinitivsmærket "at".');

et('et-udlejer-b1-02', 'B1', 'Besked til en udlejer',
  "Kære udlejer. Der er koldt i lejligheden, fordi radiatoren i stuen virker ikke ordentligt. Jeg har skruet op for varmen i går, men det hjalp ikke. Jeg er bekymret for om røret er frosset. Kan en VVS'er komme forbi og se på en rør i væggen? Jeg bliver hjemme hele fredag. Tak for hjælpen.",
  [
    { type: 'word_order', target: 'fordi radiatoren i stuen virker ikke ordentligt', accepted_replacements: ['fordi radiatoren i stuen ikke virker ordentligt'] },
    { type: 'article', target: 'se på en rør i væggen', accepted_replacements: ['se på et rør i væggen'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og ret kønnet på navneordet "rør", som er et intetkønsord.');

et('et-udlejer-b1-03', 'B1', 'Besked til en udlejer',
  "Kære udlejer. Jeg bor i lejlighed 4 og vil gerne melde om fugt i badeværelset. Jeg har opdaget det for en uge siden, da jeg så sorte pletter på loftet. Naboen fortalte at det samme sker hos hende sidste år. Kan du sende nogen til at kigge på det snarest? Jeg er bange for at det bliver værre. På forhånd tak.",
  [
    { type: 'tense', target: 'Jeg har opdaget det for en uge siden', accepted_replacements: ['Jeg opdagede det for en uge siden'] },
    { type: 'tense', target: 'det samme sker hos hende sidste år', accepted_replacements: ['det samme skete hos hende sidste år'] }
  ],
  'Ret begge datidsformer, så de stemmer overens med de præcise tidsudtryk.');

et('et-udlejer-b1-04', 'B1', 'Besked til en udlejer',
  "Kære udlejer. Jeg skriver om støjen fra naboen ovenpå. Der er meget lyd om natten, og jeg kan ikke sove ordentligt. Jeg har talt med naboen selv, men hun lyttede ikke til mig. Jeg håber snakke med dig om reglerne for ro i huset. Kan vi finde en tid til en samtale i næste uge? Tak for din tid.",
  [
    { type: 'infinitive_marker', target: 'håber snakke', accepted_replacements: ['håber at snakke'] },
    { type: 'punctuation', target: 'Jeg håber at snakke med dig', accepted_replacements: ['Jeg håber at snakke med dig'] }
  ],
  'Indsæt infinitivsmærket "at" foran "snakke".');

et('et-udlejer-b1-05', 'B1', 'Besked til en udlejer',
  "Kære udlejer. Jeg vil gerne spørge om depositummet fra min gamle lejlighed. Jeg flyttede ud for to måneder siden, men jeg har ikke hørt noget endnu. Der var meget skade på gulvet ifølge synsrapporten, men jeg er uenig i det. Kan du sende mig en kopi af rapporten igen? Jeg håber, vi kan finde en løsning sammen. Venlig hilsen.",
  [
    { type: 'quantifier', target: 'Der var meget skade på gulvet', accepted_replacements: ['Der var megen skade på gulvet', 'Der var store skader på gulvet'] },
    { type: 'tense', target: 'Jeg flyttede ud for to måneder siden, men jeg har ikke hørt noget endnu', accepted_replacements: ['Jeg flyttede ud for to måneder siden, men jeg har ikke hørt noget endnu'] }
  ],
  'Brug den korrekte form af "megen/store" foran det ikke-tælelige navneord "skade".');

et('et-udlejer-b2-01', 'B2', 'Besked til en udlejer',
  "Kære udlejer. Jeg skriver, fordi udluftningen i køkkenet virker ikke, som den skal. Jeg har bemærket problemet i omkring en måned, hvor der samler sig kondens på væggene, når jeg laver mad. Jeg har selv prøvet at rengøre filteret, men det løser ikke sagen. Sidste uge undersøges ventilationssystemet af en tekniker fra et andet firma i opgangen, og jeg hørte, at flere lejligheder har samme fejl. Kunne I sende en fagmand til at se på min lejlighed også, inden fugten bliver til skimmel?",
  [
    { type: 'word_order', target: 'udluftningen i køkkenet virker ikke', accepted_replacements: ['udluftningen i køkkenet ikke virker'] },
    { type: 'passive', target: 'Sidste uge undersøges ventilationssystemet af en tekniker', accepted_replacements: ['Sidste uge blev ventilationssystemet undersøgt af en tekniker', 'Sidste uge fik ventilationssystemet undersøgt af en tekniker'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den enkeltstående undersøgelse.');

et('et-udlejer-b2-02', 'B2', 'Besked til en udlejer',
  "Kære udlejer. Jeg kontakter dig angående varmeregningen for sidste kvartal, som jeg finder usædvanligt høj sammenlignet med tidligere år. Jeg har gennemgået mit eget forbrug, og jeg kan se, at jeg forbruger ikke mere varme end normalt. Sidste måned opdages en fejl i målersystemet for hele opgangen, ifølge et opslag i opgangen, men jeg har ikke hørt, om fejlen er rettet endnu. Jeg vil derfor gerne bede om en ny opgørelse, når I har undersøgt, om målingerne for min lejlighed er korrekte.",
  [
    { type: 'word_order', target: 'jeg forbruger ikke mere varme', accepted_replacements: ['jeg ikke forbruger mere varme'] },
    { type: 'passive', target: 'Sidste måned opdages en fejl i målersystemet', accepted_replacements: ['Sidste måned blev en fejl opdaget i målersystemet', 'Sidste måned fik de opdaget en fejl i målersystemet'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den enkeltstående opdagelse af fejlen.');

et('et-udlejer-b2-03', 'B2', 'Besked til en udlejer',
  "Kære udlejer. Jeg vil gerne gøre opmærksom på, at elevatoren i opgangen har været ude af drift i over to uger. Flere naboer og jeg selv har svært ved at forstå, hvorfor reparationen tager så lang tid, særligt fordi en ældre beboer på sjette sal fortæller, at hun kommer ikke ud af lejligheden, når elevatoren er i stykker. Sidste år udskiftes elevatorens motor af samme firma, og dengang tog reparationen kun tre dage. Kunne I give os et konkret tidspunkt for, hvornår elevatoren igen er i brug?",
  [
    { type: 'word_order', target: 'hun kommer ikke ud af lejligheden', accepted_replacements: ['hun ikke kommer ud af lejligheden'] },
    { type: 'passive', target: 'Sidste år udskiftes elevatorens motor af samme firma', accepted_replacements: ['Sidste år blev elevatorens motor udskiftet af samme firma', 'Sidste år fik elevatorens motor udskiftet af samme firma'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den afsluttede udskiftning af motoren.');

et('et-udlejer-b2-04', 'B2', 'Besked til en udlejer',
  "Kære udlejer. Jeg skriver for at følge op på vores samtale om skimmelsvampen i soveværelset. Jeg har ladet vinduet stå åbent hver dag, som du bad mig om, men fugtproblemet forsvinder ikke, selvom jeg lufter grundigt ud. Sidste efterår undersøges en lignende sag i opgangen af kommunens bygningseksperter, og der viste det sig, at problemet skyldtes en fejl i facaden. Jeg vil derfor gerne bede om, at en ekspert kommer og vurderer, om den samme fejl findes i min lejlighed.",
  [
    { type: 'word_order', target: 'fugtproblemet forsvinder ikke, selvom', accepted_replacements: ['fugtproblemet ikke forsvinder, selvom'] },
    { type: 'passive', target: 'Sidste efterår undersøges en lignende sag i opgangen af kommunens bygningseksperter', accepted_replacements: ['Sidste efterår blev en lignende sag i opgangen undersøgt af kommunens bygningseksperter', 'Sidste efterår fik kommunens bygningseksperter undersøgt en lignende sag i opgangen'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den afsluttede undersøgelse.');

et('et-udlejer-c1-01', 'C1', 'Besked til en udlejer',
  "Kære udlejer. Jeg skriver for at følge op på den sag om utætheden i badeværelset, som jeg første gang rettede henvendelse om for tre måneder siden. Siden da er problemet kun blevet værre, og jeg bemærker nu, at fugten breder sig ikke blot langs fliserne, men også ind i det tilstødende soveværelse. Jeg forstår, at der kan være praktiske udfordringer forbundet med at koordinere håndværkere, men jeg oplever, at kommunikationen om sagens status har været mangelfuld. Sidste gang undersøges utætheden af en VVS'er, som konkluderede, at problemet skyldtes en defekt fuge, men reparationen blev aldrig udført. Jeg anmoder derfor om et konkret tidspunkt for, hvornår den endelige udbedring kan forventes, samt en skriftlig bekræftelse på, at sagen er registreret hos jer.",
  [
    { type: 'word_order', target: 'fugten breder sig ikke blot langs fliserne', accepted_replacements: ['fugten ikke blot breder sig langs fliserne'] },
    { type: 'passive', target: 'Sidste gang undersøges utætheden af en VVS\'er', accepted_replacements: ["Sidste gang blev utætheden undersøgt af en VVS'er", "Sidste gang fik de undersøgt utætheden af en VVS'er"] }
  ],
  'Flyt "ikke blot" foran det finitte verbum i ledsætningen, og brug datids-passiv for den enkeltstående undersøgelse.');

et('et-udlejer-c1-02', 'C1', 'Besked til en udlejer',
  "Kære udlejer. Jeg henvender mig angående den fortsatte problematik med rotter i kælderen, som jeg oprindeligt gjorde opmærksom på i efteråret. Selvom skadedyrsfirmaet har været forbi to gange, oplever flere beboere i opgangen fortsat tegn på rotter, og jeg konstaterer, at problemet forsvinder ikke blot ved at sætte fælder op enkelte steder. Sidste besøg vurderes kælderens generelle stand af skadedyrsfirmaets tekniker, som anbefalede en mere omfattende indsats omkring kloakrørene, men jeg har ikke set nogen opfølgning siden da. Jeg vil derfor bede om en skriftlig plan for, hvordan problemet håndteres fremadrettet, samt en tidsramme for, hvornår beboerne kan forvente en varig løsning.",
  [
    { type: 'word_order', target: 'problemet forsvinder ikke blot ved', accepted_replacements: ['problemet ikke blot forsvinder ved'] },
    { type: 'passive', target: 'Sidste besøg vurderes kælderens generelle stand af skadedyrsfirmaets tekniker', accepted_replacements: ['Sidste besøg blev kælderens generelle stand vurderet af skadedyrsfirmaets tekniker', 'Sidste besøg fik skadedyrsfirmaets tekniker vurderet kælderens generelle stand'] }
  ],
  'Flyt "ikke blot" foran det finitte verbum i ledsætningen, og brug datids-passiv for den enkeltstående vurdering.');

et('et-udlejer-c1-03', 'C1', 'Besked til en udlejer',
  "Kære udlejer. Som beboerrepræsentant for opgang 14 skriver jeg på vegne af flere lejere angående den manglende vedligeholdelse af fællesarealerne. Cykelkælderen har i lang tid været præget af dårlig belysning, og flere beboere fortæller, at de føler sig ikke trygge ved at hente deres cykler sent om aftenen. Vi er naturligvis opmærksomme på, at vedligeholdelse koster penge, og vi ønsker ikke at stille urimelige krav til ejendommens budget. Sidste renovering udføres arbejdet på fællesarealerne af et eksternt firma, og dengang blev både belysning og låsesystem udskiftet inden for få uger. Vi vil derfor meget gerne bede om et møde med ejendomsadministrationen, hvor vi kan drøfte en tilsvarende løsning for cykelkælderen.",
  [
    { type: 'word_order', target: 'de føler sig ikke trygge', accepted_replacements: ['de ikke føler sig trygge'] },
    { type: 'passive', target: 'Sidste renovering udføres arbejdet på fællesarealerne af et eksternt firma', accepted_replacements: ['Sidste renovering blev arbejdet på fællesarealerne udført af et eksternt firma', 'Sidste renovering fik et eksternt firma udført arbejdet på fællesarealerne'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den afsluttede renovering.');

// ---- arbejde (12: 5 B1, 4 B2, 3 C1) ----
et('et-arbejde-b1-01', 'B1', 'Opdatering på arbejdspladsen',
  "Hej alle. Jeg vil gerne give en kort status på projektet. Vi har afsluttet den første del i sidste uge, og alt går efter planen. Jeg har prøvet kontakte kunden i går, men jeg fik ikke svar endnu. Vi planlægger et møde på torsdag, hvor vi kan gennemgå næste skridt. Skriv til mig, hvis I har spørgsmål.",
  [
    { type: 'tense', target: 'Vi har afsluttet den første del i sidste uge', accepted_replacements: ['Vi afsluttede den første del i sidste uge'] },
    { type: 'infinitive_marker', target: 'prøvet kontakte', accepted_replacements: ['prøvet at kontakte'] }
  ],
  'Ret datidsformen efter det præcise tidsudtryk, og indsæt infinitivsmærket "at".');

et('et-arbejde-b1-02', 'B1', 'Opdatering på arbejdspladsen',
  "Hej team. Mette har meldt sig syg i dag, så hun kommer ikke til mødet. Hun har sendt hendes slides til mig i morges, så jeg kan præsentere dem i stedet. Der er mange materiale at gennemgå, så mødet bliver nok lidt længere end normalt. Jeg sender en opdateret dagsorden om lidt. Tak for forståelsen.",
  [
    { type: 'pronoun', target: 'sendt hendes slides', accepted_replacements: ['sendt sine slides'] },
    { type: 'quantifier', target: 'Der er mange materiale', accepted_replacements: ['Der er meget materiale'] }
  ],
  'Ret det reflexive possessive pronomen, og brug "meget" foran det ikke-tælelige navneord "materiale".');

et('et-arbejde-b1-03', 'B1', 'Opdatering på arbejdspladsen',
  "Hej alle. Vi har fået en ny kollega, som starter på mandag. Hun hedder Anna og kommer fra vores afdeling i Odense. Jeg håber I kan hjælpe hun med at finde sig til rette i de første uger. Jeg har lavet et skema for oplæring, som jeg sender senere i dag. Velkommen til Anna fra os alle.",
  [
    { type: 'pronoun', target: 'hjælpe hun med at finde sig til rette', accepted_replacements: ['hjælpe hende med at finde sig til rette'] },
    { type: 'punctuation', target: 'Jeg håber I kan hjælpe hende med at finde sig til rette i de første uger', accepted_replacements: ['Jeg håber, I kan hjælpe hende med at finde sig til rette i de første uger'] }
  ],
  'Ret pronomenet fra nominativ til akkusativ, og sæt komma efter den indledende hovedsætning "Jeg håber".');

et('et-arbejde-b1-04', 'B1', 'Opdatering på arbejdspladsen',
  "Hej alle. Printeren på tredje sal har drillet hele ugen. Jeg har ringet til support i onsdags, men de kunne ikke finde fejlen med det samme. Hvis nogen ser en rød lampe blinke, bedes I skrive det til mig. Vi får en ny printer i næste uge, så problemet burde snart være løst. Tak for tålmodigheden.",
  [
    { type: 'tense', target: 'Jeg har ringet til support i onsdags', accepted_replacements: ['Jeg ringede til support i onsdags'] },
    { type: 'punctuation', target: 'Hvis nogen ser en rød lampe blinke bedes I skrive det til mig', accepted_replacements: ['Hvis nogen ser en rød lampe blinke, bedes I skrive det til mig'] }
  ],
  'Ret datidsformen efter det præcise tidsudtryk, og sæt komma efter den ledsætning, der står foran hovedsætningen.');

et('et-arbejde-b1-05', 'B1', 'Opdatering på arbejdspladsen',
  "Hej alle. Husk at kantinen holder lukket i morgen på grund af oprydning. Der bliver sat en kaffeautomat op i mellemgangen i stedet, så I kan stadig få kaffe. Jens har lovet ordne det inden klokken otte. Tag gerne madpakke med i morgen, hvis I kan. Vi håber, det ikke giver for mange besvær.",
  [
    { type: 'infinitive_marker', target: 'lovet ordne', accepted_replacements: ['lovet at ordne'] },
    { type: 'quantifier', target: 'det ikke giver for mange besvær', accepted_replacements: ['det ikke giver for meget besvær'] }
  ],
  'Indsæt infinitivsmærket "at", og brug "meget" foran det ikke-tælelige navneord "besvær".');

et('et-arbejde-b2-01', 'B2', 'Opdatering på arbejdspladsen',
  "Hej alle. Jeg vil gerne give en status på IT-systemet, som flere af jer har spurgt ind til. Vi har arbejdet tæt sammen med leverandøren de sidste to uger, og de bekræfter, at fejlen skyldes en opdatering, der gik galt. Sidste fredag rettes fejlen midlertidigt af leverandørens tekniker, men løsningen holdt desværre ikke hen over weekenden. Vi forventer en permanent løsning i løbet af denne uge, og jeg sender en ny opdatering, så snart jeg ved mere. Skriv endelig, hvis systemet opfører sig unormalt i mellemtiden.",
  [
    { type: 'passive', target: 'Sidste fredag rettes fejlen midlertidigt af leverandørens tekniker', accepted_replacements: ['Sidste fredag blev fejlen rettet midlertidigt af leverandørens tekniker', 'Sidste fredag fik leverandørens tekniker rettet fejlen midlertidigt'] },
    { type: 'reference', target: 'de bekræfter, at fejlen skyldes', accepted_replacements: ['de bekræfter, at fejlen skyldes'] }
  ],
  'Brug datids-passiv for den enkeltstående rettelse af fejlen.');

et('et-arbejde-b2-02', 'B2', 'Opdatering på arbejdspladsen',
  "Hej alle. Som I sikkert har bemærket, er der kommet nye retningslinjer for hjemmearbejde, som træder i kraft fra næste måned. Ledelsen har lyttet til jeres feedback fra trivselsundersøgelsen, og vi forsøger at finde en balance, der passer til både afdelingens behov og den enkelte medarbejders ønsker. Sidste kvartal evalueres de nuværende regler af en arbejdsgruppe bestående af repræsentanter fra alle teams, og deres anbefalinger ligger nu til grund for de nye retningslinjer. Jeg holder et informationsmøde på torsdag klokken ti, hvor I kan stille spørgsmål, inden reglerne træder i kraft.",
  [
    { type: 'passive', target: 'Sidste kvartal evalueres de nuværende regler af en arbejdsgruppe', accepted_replacements: ['Sidste kvartal blev de nuværende regler evalueret af en arbejdsgruppe', 'Sidste kvartal fik en arbejdsgruppe evalueret de nuværende regler'] }
  ],
  'Brug datids-passiv for den afsluttede evaluering af reglerne.');

et('et-arbejde-b2-03', 'B2', 'Opdatering på arbejdspladsen',
  "Hej alle. Jeg vil gerne informere om en ændring i vores rejsepolitik, som gælder fra og med denne måned. Baggrunden er, at flere af jer har efterspurgt klarere regler for, hvornår man kan booke fly frem for tog på kortere strækninger. Sidste uge gennemgås de nye regler sammen med HR og økonomiafdelingen, og vi er nu landet på en model, der tager hensyn til både klima og tidsforbrug. Jeg sender et dokument med de konkrete retningslinjer senere i dag, og I er velkomne til at kontakte mig, hvis noget er uklart.",
  [
    { type: 'passive', target: 'Sidste uge gennemgås de nye regler sammen med HR', accepted_replacements: ['Sidste uge blev de nye regler gennemgået sammen med HR', 'Sidste uge fik vi gennemgået de nye regler sammen med HR'] }
  ],
  'Brug datids-passiv for den afsluttede gennemgang af reglerne.');

et('et-arbejde-b2-04', 'B2', 'Opdatering på arbejdspladsen',
  "Hej alle. Jeg vil gerne dele nogle gode nyheder om vores samarbejde med den nye leverandør. Kommunikationen har fungeret godt fra starten, og de har vist sig at være meget fleksible i forhold til vores deadlines. Sidste måned afprøves deres nye system af et udvalgt team i produktionen, og tilbagemeldingerne har overordnet set været positive, selvom der stadig er et par småting, vi skal have rettet. Vi forventer at rulle systemet ud til hele afdelingen i løbet af næste kvartal, og jeg vil holde jer opdateret undervejs.",
  [
    { type: 'passive', target: 'Sidste måned afprøves deres nye system af et udvalgt team', accepted_replacements: ['Sidste måned blev deres nye system afprøvet af et udvalgt team', 'Sidste måned fik et udvalgt team afprøvet deres nye system'] }
  ],
  'Brug datids-passiv for den afsluttede afprøvning af systemet.');

et('et-arbejde-c1-01', 'C1', 'Opdatering på arbejdspladsen',
  "Kære kolleger. Jeg vil gerne give jer en grundig opdatering på den omorganisering, der har været under overvejelse siden begyndelsen af året. Ledelsen har brugt de seneste måneder på at indsamle input fra samtlige afdelinger, og det står nu klart, at strukturen skal justeres for bedre at kunne håndtere den stigende kompleksitet i vores projekter. Sidste uge præsenteres den foreløbige plan for afdelingslederne på et internt møde, hvor der blev rejst flere relevante spørgsmål om bemanding og ansvarsfordeling. Vi er opmærksomme på, at forandringer af denne karakter kan skabe usikkerhed, og vi ønsker derfor at være så åbne og tilgængelige som muligt i den kommende proces. Et fælles informationsmøde for alle medarbejdere er planlagt til om to uger, hvor I vil få mulighed for at stille spørgsmål direkte til ledelsen.",
  [
    { type: 'passive', target: 'Sidste uge præsenteres den foreløbige plan for afdelingslederne', accepted_replacements: ['Sidste uge blev den foreløbige plan præsenteret for afdelingslederne', 'Sidste uge fik afdelingslederne præsenteret den foreløbige plan'] }
  ],
  'Brug datids-passiv for den enkeltstående præsentation af planen.');

et('et-arbejde-c1-02', 'C1', 'Opdatering på arbejdspladsen',
  "Kære alle. Som opfølgning på den seneste medarbejdertilfredshedsundersøgelse vil jeg gerne dele, hvordan ledelsen har arbejdet videre med resultaterne. Undersøgelsen viste blandt andet, at flere medarbejdere oplever, at de har ikke tilstrækkelig indflydelse på beslutninger, der direkte påvirker deres daglige arbejde, og det tager vi meget alvorligt. Sidste måned drøftes resultaterne grundigt på et ledelsesmøde, hvor vi identificerede tre konkrete indsatsområder: bedre intern kommunikation, mere fleksible arbejdstider og klarere karriereveje. Vi vil i de kommende uger nedsætte arbejdsgrupper på tværs af afdelingerne, som skal komme med konkrete forslag inden udgangen af kvartalet, og I vil løbende blive informeret om fremdriften.",
  [
    { type: 'word_order', target: 'de har ikke tilstrækkelig indflydelse', accepted_replacements: ['de ikke har tilstrækkelig indflydelse'] },
    { type: 'passive', target: 'Sidste måned drøftes resultaterne grundigt på et ledelsesmøde', accepted_replacements: ['Sidste måned blev resultaterne drøftet grundigt på et ledelsesmøde', 'Sidste måned fik vi drøftet resultaterne grundigt på et ledelsesmøde'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen, og brug datids-passiv for den enkeltstående drøftelse.');

et('et-arbejde-c1-03', 'C1', 'Opdatering på arbejdspladsen',
  "Kære kolleger. Jeg skriver for at orientere om de ændringer, der træder i kraft i forbindelse med flytningen til de nye lokaler i næste måned. Flytteprocessen har krævet betydelig koordinering mellem IT, facility og de enkelte afdelinger, og vi er glade for at kunne sige, at tidsplanen stort set holder, selvom et par af jer har givet udtryk for, at de er bekymrede for, hvordan det påvirker den daglige drift i overgangsperioden. Sidste uge gennemgås de nye kontorpladser af en arbejdsmiljørepræsentant sammen med facility-teamet, og der blev foretaget enkelte justeringer af belysning og akustik på baggrund af deres anbefalinger. Vi vil sende en detaljeret flytteplan til alle medarbejdere senest om en uge, så I kan forberede jer på overgangen.",
  [
    { type: 'passive', target: 'Sidste uge gennemgås de nye kontorpladser af en arbejdsmiljørepræsentant', accepted_replacements: ['Sidste uge blev de nye kontorpladser gennemgået af en arbejdsmiljørepræsentant', 'Sidste uge fik en arbejdsmiljørepræsentant gennemgået de nye kontorpladser'] }
  ],
  'Brug datids-passiv for den enkeltstående gennemgang af kontorpladserne.');

// ---- klage (12: 5 B1, 4 B2, 3 C1) ----
et('et-klage-b1-01', 'B1', 'Klage',
  "Til kundeservice. Jeg bestilte en ny blender hos jer for to uger siden, men den virker ikke. Jeg har prøvet tænde den flere gange, men intet sker. Jeg vil gerne bytte den til en ny, eller have mine penge tilbage. Kan I sende mig en kode til at returnere pakken? Jeg håber på et hurtigt svar.",
  [
    { type: 'infinitive_marker', target: 'prøvet tænde', accepted_replacements: ['prøvet at tænde'] },
    { type: 'tense', target: 'Jeg bestilte en ny blender hos jer for to uger siden, men den virker ikke', accepted_replacements: ['Jeg bestilte en ny blender hos jer for to uger siden, men den virker ikke'] }
  ],
  'Indsæt infinitivsmærket "at" foran "tænde".');

et('et-klage-b1-02', 'B1', 'Klage',
  "Til kundeservice. Min pakke kom i går, men der manglede en del i kassen. Jeg har bestilt tre ting, men jeg fik kun to. Der stod meget plads tilbage i kassen, så jeg tror ikke, den tredje del bare faldt ud. Kan I sende den manglende del snarest muligt? Jeg vedhæfter billeder af pakken.",
  [
    { type: 'quantifier', target: 'Der stod meget plads tilbage i kassen', accepted_replacements: ['Der var megen plads tilbage i kassen', 'Der var meget tom plads tilbage i kassen'] },
    { type: 'punctuation', target: 'Jeg har bestilt tre ting men jeg fik kun to', accepted_replacements: ['Jeg har bestilt tre ting, men jeg fik kun to'] }
  ],
  'Brug den rigtige form foran det ikke-tælelige "plads", og sæt komma foran bindeordet "men".');

et('et-klage-b1-03', 'B1', 'Klage',
  "Til butikken. Jeg købte et par sko hos jer i sidste måned, men sålen er allerede gået løs. Jeg har kun gået med dem et par gange. Min veninde har også haft problem med hendes sko fra samme butik. Kan jeg bytte skoene til et andet par, eller få pengene tilbage? Jeg vedlægger kvitteringen.",
  [
    { type: 'pronoun', target: 'problem med hendes sko', accepted_replacements: ['problem med sine sko'] },
    { type: 'article', target: 'haft problem med', accepted_replacements: ['haft et problem med'] }
  ],
  'Ret det reflexive possessive pronomen, og indsæt den ubestemte artikel "et" foran "problem".');

et('et-klage-b1-04', 'B1', 'Klage',
  "Til rejseselskabet. Vores fly blev forsinket med fire timer i sidste uge, og I fortalte ikke os hvorfor. Vi nåede aldrig vores forbindelse til hotellet og måtte betale for en ekstra taxa selv. Jeg har prøvet ringe til jer flere gange uden held. Kan I bekræfte, at I har modtaget denne besked? Jeg vedhæfter kvitteringen for taxaen.",
  [
    { type: 'word_order', target: 'I fortalte ikke os hvorfor', accepted_replacements: ['I fortalte os ikke hvorfor'] },
    { type: 'infinitive_marker', target: 'prøvet ringe', accepted_replacements: ['prøvet at ringe'] }
  ],
  'Flyt "ikke" hen efter objektet "os" i hovedsætningen, og indsæt infinitivsmærket "at".');

et('et-klage-b1-05', 'B1', 'Klage',
  "Til kundeservice. Jeg har fået en regning, som jeg synes er forkert. Der står, at jeg skylder for to måneder, men jeg har betalt for en måned siden. Jeg vedhæfter kvittering som bevis. Kan I rette fejlen og sende en ny regning? Jeg håber, vi kan løse dette hurtigt uden flere problem for mig. Mange hilsner.",
  [
    { type: 'tense', target: 'jeg har betalt for en måned siden', accepted_replacements: ['jeg betalte for en måned siden'] },
    { type: 'quantifier', target: 'uden flere problem for mig', accepted_replacements: ['uden flere problemer for mig'] }
  ],
  'Ret datidsformen efter det præcise tidsudtryk, og sæt navneordet "problem" i flertal.');

et('et-klage-b2-01', 'B2', 'Klage',
  "Til kundeservice. Jeg henvender mig, fordi jeg er utilfreds med den seneste levering af møbler, som ankom til min adresse for to uger siden. Sofaen havde en synlig ridse på armlænet, og jeg bemærkede ridsen med det samme, da jeg pakkede den ud. Jeg kontaktede jeres supportlinje samme dag, men jeg oplevede, at min henvendelse registreres ikke korrekt i jeres system, da jeg ringede op igen tre dage senere. Jeg vil derfor gerne bede om, at sagen behandles på ny, og at I sender enten en ny sofa eller tilbyder en passende kompensation for fejlen.",
  [
    { type: 'word_order', target: 'min henvendelse registreres ikke korrekt', accepted_replacements: ['min henvendelse ikke registreres korrekt'] },
    { type: 'passive', target: 'min henvendelse registreres ikke korrekt i jeres system', accepted_replacements: ['min henvendelse ikke blev registreret korrekt i jeres system'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen.');

et('et-klage-b2-02', 'B2', 'Klage',
  "Til flyselskabet. Jeg skriver for at klage over behandlingen af min bagage på flyvningen fra København til Madrid. Min kuffert ankom med en stor flænge i siden, og flere af mine ejendele var beskadiget, da jeg pakkede ud derhjemme. Jeg indberettede skaden i lufthavnen med det samme, men personalet fortalte mig, at de kan ikke hjælpe mig der, og at jeg skulle kontakte jer online i stedet. Jeg vedhæfter billeder af skaden samt kvitteringer for de ødelagte genstande og forventer en hurtig tilbagemelding om erstatning.",
  [
    { type: 'word_order', target: 'at de kan ikke hjælpe mig der', accepted_replacements: ['at de ikke kan hjælpe mig der'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen.');

et('et-klage-b2-03', 'B2', 'Klage',
  "Til forsikringsselskabet. Jeg ønsker at klage over sagsbehandlingen af min anmeldelse efter vandskaden i min lejlighed. Jeg anmeldte skaden med det samme, da jeg opdagede den, men jeg oplevede, at sagsbehandleren svarer ikke på mine henvendelser i over tre uger. Da jeg endelig fik kontakt, blev jeg mødt med en besked om, at sagen var lukket uden forklaring. Jeg vedlægger hele min korrespondance som dokumentation og beder om, at sagen genåbnes og behandles inden for rimelig tid.",
  [
    { type: 'word_order', target: 'sagsbehandleren svarer ikke på mine henvendelser', accepted_replacements: ['sagsbehandleren ikke svarer på mine henvendelser'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen.');

et('et-klage-b2-04', 'B2', 'Klage',
  "Til webshoppen. Jeg bestilte en computer hos jer, som skulle leveres inden for fem hverdage ifølge ordrebekræftelsen. Efter to uger havde jeg stadig ikke modtaget pakken, og da jeg kontaktede support, fik jeg at vide, at computeren ikke længere var på lager. Jeg finder det problematisk, at I tager betaling for en vare, som ikke kan leveres, uden at informere kunden først. Jeg vil derfor bede om en øjeblikkelig tilbagebetaling af det fulde beløb samt en skriftlig forklaring på, hvorfor jeg ikke blev orienteret tidligere.",
  [
    { type: 'reference', target: 'en vare, som ikke kan leveres', accepted_replacements: ['en vare, som ikke kan leveres'] },
    { type: 'punctuation', target: 'Efter to uger havde jeg stadig ikke modtaget pakken og da jeg kontaktede support', accepted_replacements: ['Efter to uger havde jeg stadig ikke modtaget pakken, og da jeg kontaktede support'] }
  ],
  'Sæt komma foran bindeordet "og", når det forbinder to hele sætninger.');

et('et-klage-c1-01', 'C1', 'Klage',
  "Til kundeservice. Jeg skriver for at klage over det forløb, der har fundet sted siden min henvendelse om den defekte vaskemaskine, jeg købte hos jer for halvanden måned siden. Maskinen har fra starten haft problemer med centrifugeringen, og selvom jeg har fulgt alle jeres anvisninger om fejlfinding, er problemet ikke blevet løst. Jeg finder det særligt problematisk, at en tekniker bekræfter ikke fejlen ved det første besøg, selvom problemet var tydeligt til stede under demonstrationen. Først ved andet besøg, tre uger senere, blev fejlen endelig anerkendt, og jeg blev lovet en ny maskine inden for ti dage. Denne frist er nu overskredet med over en uge, og jeg har endnu ikke modtaget nogen opfølgning. Jeg forventer derfor en konkret leveringsdato samt en form for kompensation for det lange og besværlige forløb.",
  [
    { type: 'word_order', target: 'en tekniker bekræfter ikke fejlen', accepted_replacements: ['en tekniker ikke bekræfter fejlen'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen.');

et('et-klage-c1-02', 'C1', 'Klage',
  "Til ejendomsadministrationen. Jeg skriver for at klage over håndteringen af den skimmelsvampssag, der har kørt i min lejlighed siden sidste efterår. Trods gentagne henvendelser oplever jeg, at sagen flytter sig ikke fremad, og jeg har nu boet med en delvist afspærret stue i over fire måneder. Jeg forstår, at en grundig undersøgelse tager tid, men den manglende kommunikation fra jeres side har gjort situationen væsentligt værre, end den behøvede at være. Da jeg endelig fik et tilbagekald for to uger siden, blev jeg lovet et håndværkerbesøg inden for ti dage, men ingen er dukket op, og jeg har ikke modtaget nogen forklaring på forsinkelsen. Jeg anmoder derfor om en skriftlig tidsplan for den videre proces samt en kompensation for den periode, hvor stuen ikke har kunnet benyttes.",
  [
    { type: 'word_order', target: 'sagen flytter sig ikke fremad', accepted_replacements: ['sagen ikke flytter sig fremad'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen.');

et('et-klage-c1-03', 'C1', 'Klage',
  "Til forbrugerklagenævnet. Jeg ønsker at indgive en klage over en forhandler, som jeg mener har handlet i strid med almindelig god skik ved salg af en brugt bil. Forud for købet oplyste forhandleren, at bilen havde gennemgået et fuldt serviceeftersyn, men en uafhængig mekaniker, jeg senere fik til at se på bilen, konstaterede, at flere centrale dele tilsyneladende aldrig er blevet undersøgt. Jeg finder det stærkt problematisk, at forhandleren oplyser ikke korrekt om bilens stand på købstidspunktet, da dette har haft direkte betydning for min beslutning om at gennemføre handlen. Jeg vedlægger mekanikerens rapport samt al korrespondance med forhandleren og beder nævnet om at vurdere, om jeg er berettiget til enten en forholdsmæssig erstatning eller en hævelse af købet.",
  [
    { type: 'word_order', target: 'forhandleren oplyser ikke korrekt', accepted_replacements: ['forhandleren ikke oplyser korrekt'] }
  ],
  'Flyt "ikke" foran det finitte verbum i ledsætningen.');

fs.writeFileSync('tmp_edit_text_count.txt', String(EDIT_TEXT.length));
console.log('EDIT_TEXT so far:', EDIT_TEXT.length);
export { EDIT_TEXT, computeSpan, wc };
