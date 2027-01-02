// Scratch draft for skrivekontrollen Mode 6 (edit_text). Not part of the game; deleted before commit.
var EDIT_TEXT = [
  {
    "id": "mail-skole-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om fravær",
    "original": "Kære kontor, jeg skriver for at fortælle, at min søn Mikkel kommer ikke i skole i morgen, fordi han er syg. Han havde feber siden i går aftes, og jeg håber, at hun er rask igen på mandag. Med venlig hilsen, Anna Jensen.",
    "issues": [
      { "type": "word_order", "target": "Mikkel kommer ikke i skole", "accepted_replacements": ["Mikkel ikke kommer i skole"] },
      { "type": "tense", "target": "Han havde feber siden i går aftes", "accepted_replacements": ["Han har haft feber siden i går aftes"] },
      { "type": "pronoun", "target": "jeg håber, at hun er rask igen", "accepted_replacements": ["jeg håber, at han er rask igen"] }
    ],
    "note": "I ledsætninger står ikke før det finitte verbum; en tilstand, der begyndte i fortiden og fortsætter, kræver førnutid med \"siden\"; pronomenet skal stemme overens med \"min søn Mikkel\" (han, ikke hun)."
  },
  {
    "id": "mail-skole-02",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om en skoleudflugt",
    "original": "Hej, jeg har et spørgsmål om udflugten på fredag. Min datter Ida glemte sin tilladelsesseddel derhjemme. Kan jeg sende en ny seddel på mail, eller skal hun aflevere den selv papir? Jeg håber, at det er muligt, fordi vi har ikke en printer mere.",
    "issues": [
      { "type": "preposition", "target": "aflevere den selv papir", "accepted_replacements": ["aflevere den selv på papir"] },
      { "type": "word_order", "target": "fordi vi har ikke en printer mere", "accepted_replacements": ["fordi vi ikke har en printer mere"] }
    ],
    "note": "Efter \"selv\" skal der en præposition til før \"papir\" (\"på papir\"); i ledsætninger (\"fordi...\") står ikke før det finitte verbum (\"ikke har\")."
  },
  {
    "id": "mail-skole-03",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til skolen om en konflikt i klassen",
    "original": "Kære klasselærer, jeg skriver, fordi min søn Oskar fortalte mig, at der var en konflikt i frikvarteret i går. Han siger, at en anden dreng skubbede til ham, og at han faldt og slog sin knæ. Jeg blev meget bekymret, da jeg hørte det, og jeg vil gerne vide, hvordan I håndterer den slags episoder på skolen. Vi har talt med Oskar om, at han altid skal kommer til en voksen, hvis noget lignende sker igen. Jeg vil sætte stor pris på et svar fra jer, så vi kan tale videre om det sammen.",
    "issues": [
      { "type": "agreement", "target": "slog sin knæ", "accepted_replacements": ["slog sit knæ"] },
      { "type": "infinitive_marker", "target": "altid skal kommer", "accepted_replacements": ["altid skal komme"] }
    ],
    "note": "\"Knæ\" er et intetkønsord, så possessivet skal være \"sit\", ikke \"sin\"; efter modalverbet \"skal\" skal hovedverbet stå i infinitiv uden \"at\" (\"skal komme\")."
  },
  {
    "id": "mail-skole-04",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om et forældremøde",
    "original": "Hej alle sammen, jeg vil gerne minde om forældremødet på torsdag klokken 17. Mødet holdes i klasseværelset, og vi skal snakke om det nye lejrtur. Hvis I ikke kan komme, må I sender en besked til mig senest onsdag. Vi ses forhåbentlig til mødet!",
    "issues": [
      { "type": "agreement", "target": "om det nye lejrtur", "accepted_replacements": ["om den nye lejrtur"] },
      { "type": "infinitive_marker", "target": "må I sender en besked", "accepted_replacements": ["må I sende en besked"] }
    ],
    "note": "\"Lejrtur\" er et fælleskønsord, så det hedder \"den nye lejrtur\", ikke \"det\"; efter modalverbet \"må\" skal hovedverbet stå i infinitiv (\"sende\"), ikke i nutid (\"sender\")."
  },
  {
    "id": "mail-skole-05",
    "level": "C1",
    "mode": "edit_text",
    "context": "Mail til skolelederen om en ansøgning om enkeltmandsundervisning",
    "original": "Kære skoleleder, jeg skriver i anledning af min datters skolegang, som desværre har været præget af udfordringer gennem det seneste halve år. Camilla har svært ved at koncentrere sig i store klasser, og hendes lærere har flere gange nævnt, at hun virker urolig og ukoncentreret i timerne. Vi har derfor overvejet at ansøge om et forløb med enkeltmandsundervisning, hvor hun kunne arbejder i et roligere miljø et par timer om ugen. Jeg ved, at sådan en ordning kræver en udredning fra PPR, men jeg håber, at skolen kan hjælpe os med at komme videre i processen. Det har været svært at se hende mistede glæden ved at gå i skole, og vi vil gerne gøre alt, hvad vi kan, for at vende udviklingen. Jeg hører meget gerne fra dig snarest muligt.",
    "issues": [
      { "type": "infinitive_marker", "target": "hun kunne arbejder i et roligere", "accepted_replacements": ["hun kunne arbejde i et roligere"] },
      { "type": "tense", "target": "at se hende mistede glæden", "accepted_replacements": ["at se hende miste glæden"] }
    ],
    "note": "Efter modalverbet \"kunne\" skal hovedverbet stå i infinitiv (\"arbejde\"); efter \"at se hende\" (objekt + infinitivkonstruktion) skal verbet stå i infinitiv (\"miste\"), ikke i datid."
  },
  {
    "id": "mail-skole-06",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til skolen om bytte af klasse",
    "original": "Hej, vi vil gerne bede om at få vores søn Villads flyttet til den anden 4. klasse. Han har ikke mange venner i sin nuværende klasse, og han kommer ofte hjem og er ked af det. Vi har talt med hans lærer, men hun mener ikke, at en flytning er nødvendig lige nu. Vi vil gerne høre, om I kunne overveje det alligevel, da vi tror, at det vil gøre en stor forskel for Villads trivsel. Vi er klar over, at det er en stor beslutning, men vi håber, at I forstår ikke os.",
    "issues": [
      { "type": "article", "target": "for Villads trivsel", "accepted_replacements": ["for Villads' trivsel"] },
      { "type": "word_order", "target": "at I forstår ikke os", "accepted_replacements": ["at I ikke forstår os"] }
    ],
    "note": "Egennavne, der ender på -s, får apostrof foran genitiv-s (\"Villads' trivsel\"); i ledsætninger (\"at...\") står ikke før det finitte verbum (\"ikke forstår\")."
  },
  {
    "id": "mail-skole-07",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om madpakke-allergi",
    "original": "Hej, jeg vil lige gøre opmærksom på, at min søn Liam er allergisk over for nødder. Han må ikke spiser noget, der indeholder nødder eller nøddeolie. Sidste uge fik han noget fra en klassekammerat, som gjorde hende meget dårlig. Kan I minde de andre forældre om det igen? Tak for hjælpen.",
    "issues": [
      { "type": "infinitive_marker", "target": "må ikke spiser noget", "accepted_replacements": ["må ikke spise noget"] },
      { "type": "pronoun", "target": "som gjorde hende meget dårlig", "accepted_replacements": ["som gjorde ham meget dårlig"] }
    ],
    "note": "Efter modalverbet \"må\" skal hovedverbet stå i infinitiv (\"spise\"); pronomenet skal stemme overens med \"min søn Liam\" (ham, ikke hende)."
  },
  {
    "id": "mail-skole-08",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til skolen om lektier",
    "original": "Kære lærer, vores datter Freja bruger rigtig meget tid på lektier om aftenen, og det går ud over hendes søvn. Hun fortæller, at mange af opgaverne er svære, og at hun ikke forstår dem uden hjælp. Vi prøver at hjælper hende, men vi har ikke altid tid, fordi vi arbejder begge to. Kunne I overveje at sender en liste over, hvilke emner opgaverne dækker, så vi bedre kan støtte hende? Det ville gøre en stor forskel for os.",
    "issues": [
      { "type": "infinitive_marker", "target": "Vi prøver at hjælper hende", "accepted_replacements": ["Vi prøver at hjælpe hende"] },
      { "type": "infinitive_marker", "target": "overveje at sender en liste", "accepted_replacements": ["overveje at sende en liste"] }
    ],
    "note": "Efter infinitivmærket \"at\" skal hovedverbet stå i infinitiv (\"hjælpe\", \"sende\"), ikke i nutid."
  },
  {
    "id": "mail-skole-09",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om cykelparkering",
    "original": "Hej, jeg vil gerne fortælle, at min søn Jonas cykel er blevet ødelagt på skolens parkeringsplads to gange nu. Han er meget ked af det, og vi synes, at der mangler bedre plads til cyklerne. Kunne skolen sætte flere cykelstativer op? Det ville hjælper rigtig mange elever.",
    "issues": [
      { "type": "article", "target": "min søn Jonas cykel", "accepted_replacements": ["min søn Jonas' cykel", "min søn Jonas's cykel"] },
      { "type": "infinitive_marker", "target": "Det ville hjælper rigtig mange", "accepted_replacements": ["Det ville hjælpe rigtig mange"] }
    ],
    "note": "Navne på -s får apostrof i genitiv (\"Jonas' cykel\"); efter modalverbet \"ville\" skal hovedverbet stå i infinitiv (\"hjælpe\")."
  },
  {
    "id": "mail-skole-10",
    "level": "C1",
    "mode": "edit_text",
    "context": "Mail til skolen om mobning",
    "original": "Kære skoleledelse, jeg kontakter jer, fordi jeg er dybt bekymret for min søn Nikolajs trivsel. Gennem de seneste måneder har han flere gange fortalt, at han blev holdt udenfor af en gruppe drenge i klassen, og han har udtrykt, at han ikke længere har lyst til at gå i skole. Vi har forsøgt at tale med ham om, hvordan han kunne håndtere situationen selv, men det virker som om problemet gentager sig uanset, hvad han prøvede. Jeg ved, at skolen har et handleplan mod mobning, men jeg savner at se den blive brugt konkret i denne sag. Jeg vil derfor bede om et møde, hvor vi sammen kan gennemgik, hvilke skridt der allerede er taget, og hvilke der mangler. Jeg håber, at I tager henvendelsen alvorligt, da det har stor betydning for Nikolajs fremtidige trivsel i klassen.",
    "issues": [
      { "type": "agreement", "target": "skolen har et handleplan mod mobning", "accepted_replacements": ["skolen har en handleplan mod mobning"] },
      { "type": "tense", "target": "sammen kan gennemgik, hvilke skridt", "accepted_replacements": ["sammen kan gennemgå, hvilke skridt"] }
    ],
    "note": "\"Handleplan\" er et fælleskønsord, så det hedder \"en handleplan\", ikke \"et\"; efter modalverbet \"kan\" skal hovedverbet stå i infinitiv (\"gennemgå\"), ikke i datid (\"gennemgik\")."
  },
  {
    "id": "mail-skole-11",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om en glemt rygsæk",
    "original": "Hej, min datter Laura glemte sin rygsæk i klasseværelset i fredags. Den har hendes navn på, og der ligger en rød jakke i den. Jeg har kigget i tabt-og-fundet-kassen, men jeg fandt ikke den der. Kunne I lede efter den, eller ved I, om nogen har afleveret den noget sted?",
    "issues": [
      { "type": "word_order", "target": "men jeg fandt ikke den der", "accepted_replacements": ["men jeg fandt den ikke der"] },
      { "type": "quantifier", "target": "afleveret den noget sted", "accepted_replacements": ["afleveret den et sted"] }
    ],
    "note": "Et ubetonet pronominalt objekt (\"den\") flyttes foran sætningsadverbialet \"ikke\"; her beskrives et konkret, tælleligt sted, så det hedder \"et sted\", ikke \"noget sted\"."
  },
  {
    "id": "mail-skole-12",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til skolen om deltagelse i en sportsdag",
    "original": "Kære lærer, vi vil gerne melde vores søn Emil til sportsdagen den 14. maj. Han elsker at løbe, og han har trænet meget derhjemme for at forberede til løbekonkurrencen. Sidste år deltog han ikke, fordi han var syg, så han glæder sig meget i år. Kan I fortælle os, hvilket tidspunkt hans klasse skal møde, og om forældre må bliver for at se løbet?",
    "issues": [
      { "type": "word_order", "target": "trænet meget derhjemme for at forberede til løbekonkurrencen", "accepted_replacements": ["trænet meget derhjemme for at forberede sig til løbekonkurrencen"] },
      { "type": "infinitive_marker", "target": "forældre må bliver for at se", "accepted_replacements": ["forældre må blive for at se"] }
    ],
    "note": "\"Forberede\" er et refleksivt verbum, som kræver \"sig\" (\"forberede sig til\"); efter modalverbet \"må\" skal hovedverbet stå i infinitiv (\"blive\")."
  },
  {
    "id": "mail-skole-13",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til skolen om en ny adresse",
    "original": "Hej, vi er lige flyttet, og vores søn Thor har derfor en ny adresse nu. Jeg vedhæfter den nye adresse her i mailen. Vi mangler stadig nogen kasser, men det er ikke skolens problem. Kan I også opdatere telefonnummeret, fordi vores gammel nummer ikke virker mere?",
    "issues": [
      { "type": "quantifier", "target": "Vi mangler stadig nogen kasser", "accepted_replacements": ["Vi mangler stadig nogle kasser"] },
      { "type": "agreement", "target": "vores gammel nummer", "accepted_replacements": ["vores gamle nummer"] }
    ],
    "note": "\"Nogle\" bruges om en ubestemt, tællelig flertalsmængde i en udsagnssætning; adjektivet skal stå i bestemt form efter possessivet \"vores\" (\"vores gamle nummer\")."
  },
  {
    "id": "besked-udlejer-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til udlejer om en defekt radiator",
    "original": "Hej, jeg skriver, fordi radiatoren i stuen virker ikke. Jeg har prøvet at skrue op for den, men den bliver aldrig varm. Det er koldt i lejligheden nu, hvor det er vinter. Kan I sende en reparatør hurtigt som muligt?",
    "issues": [
      { "type": "word_order", "target": "radiatoren i stuen virker ikke", "accepted_replacements": ["radiatoren i stuen ikke virker"] },
      { "type": "article", "target": "hurtigt som muligt", "accepted_replacements": ["hurtigst muligt"] }
    ],
    "note": "\"Fordi\" er en ledsætning, hvor ikke skal stå før det finitte verbum (\"ikke virker\"); den faste vending er \"hurtigst muligt\", ikke \"hurtigt som muligt\"."
  },
  {
    "id": "besked-udlejer-02",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til udlejer om støj fra naboen",
    "original": "Kære udlejer, jeg skriver, fordi jeg har haft gentagne problemer med støj fra naboen ovenpå. I de sidste par uger har der været høj musik sent om aftenen, og det er svært at sove. Jeg har selv banket i loftet og bedt naboen om at skruer ned, men det hjælper kun kortvarigt. Jeg vil gerne spørge, om I kan kontakte naboen officielt, eller om der er et andet sted, jeg kan henvende sig. Jeg sætter pris på, hvis I kan hjælpe med sagen hurtigt.",
    "issues": [
      { "type": "infinitive_marker", "target": "bedt naboen om at skruer ned", "accepted_replacements": ["bedt naboen om at skrue ned"] },
      { "type": "pronoun", "target": "et andet sted, jeg kan henvende sig", "accepted_replacements": ["et andet sted, jeg kan henvende mig"] }
    ],
    "note": "Efter infinitivmærket \"at\" skal hovedverbet stå i infinitiv (\"skrue\"); det refleksive pronomen skal stemme overens med subjektet \"jeg\" (\"henvende mig\"), ikke tredje person (\"sig\")."
  },
  {
    "id": "besked-udlejer-03",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til udlejer om vandskade",
    "original": "Hej, der er en vandskade i badeværelset. Vandet kommer fra loftet, og gulvet er allerede blevet vådt. Jeg tror, at det kommer fra lejligheden ovenover. Kan nogen kommer og se på det i dag, hvis det er muligt?",
    "issues": [
      { "type": "infinitive_marker", "target": "Kan nogen kommer og se på det", "accepted_replacements": ["Kan nogen komme og se på det"] }
    ],
    "note": "Efter modalverbet \"kan\" skal hovedverbet stå i infinitiv (\"komme\"), ikke i nutid (\"kommer\")."
  },
  {
    "id": "besked-udlejer-04",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til udlejer om opsigelse af lejlighed",
    "original": "Kære udlejer, hermed giver jeg besked om, at jeg ønsker at opsige min lejlighed på Nørregade 14 med virkning fra den 1. marts. Ifølge kontrakten er opsigelsesvarslet tre måneder, og jeg har derfor beregnet datoen ud fra dette. Jeg vil gerne bede om en bekræftelse på, at opsigelsen er modtaget, samt en aftale om en fraflytningssyn, hvor vi sammen kan gennemgå lejlighedens stand. Jeg har boet her i fire år og har generelt været meget tilfreds med lejligheden, selvom der har være nogle mindre problemer med varmen om vinteren. Jeg håber, at fraflytningen kan forløbe uden komplikationer, og jeg står naturligvis til rådighed for spørgsmål i perioden frem til flytningen.",
    "issues": [
      { "type": "agreement", "target": "en aftale om en fraflytningssyn", "accepted_replacements": ["en aftale om et fraflytningssyn"] },
      { "type": "tense", "target": "selvom der har være nogle mindre problemer", "accepted_replacements": ["selvom der har været nogle mindre problemer"] }
    ],
    "note": "\"Syn\" (besigtigelse) er et intetkønsord, så det hedder \"et fraflytningssyn\"; efter hjælpeverbet \"har\" skal hovedverbet stå i førnutid/participium (\"været\"), ikke infinitiv (\"være\")."
  },
  {
    "id": "besked-udlejer-05",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til udlejer om nyt køkken",
    "original": "Hej, opvaskemaskinen i køkkenet er gået i stykker. Den laver en mærkelig lyd og stopper midt i et program. Jeg har prøvet at tænde den flere gange, men det hjælper ikke. Kunne en reparatør komme forbi i næste uge?",
    "issues": [],
    "note": "Ingen fejl fundet; teksten er grammatisk korrekt."
  },
  {
    "id": "besked-udlejer-06",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til udlejer om fælles vaskekælder",
    "original": "Hej, jeg vil gerne gøre opmærksom på, at vaskemaskinen i fælles vaskekælderen ofte er i stykker. Sidste måned var den ude af drift i næsten to uger, og flere beboere har klaget over den. Vi har prøvet at skriver til serviceselskabet selv, men de siger, at det er udlejers ansvar at bestille reparationen. Kunne I tage kontakt til dem hurtigst muligt, så vi alle kan bruge vaskekælderen igen?",
    "issues": [
      { "type": "infinitive_marker", "target": "prøvet at skriver til serviceselskabet", "accepted_replacements": ["prøvet at skrive til serviceselskabet"] }
    ],
    "note": "Efter infinitivmærket \"at\" skal hovedverbet stå i infinitiv (\"skrive\"), ikke i nutid."
  },
  {
    "id": "besked-udlejer-07",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til udlejer om opgang der ikke bliver rengjort",
    "original": "Hej, opgangen er ikke blevet gjort ren i flere uger. Trapperne er støvede, og der ligger affald ved postkasserne. Jeg ved ikke, hvem der har ansvaret nu, men kan I finde ud af det og give mig besked?",
    "issues": [],
    "note": "Ingen fejl fundet; teksten er grammatisk korrekt."
  },
  {
    "id": "besked-udlejer-08",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til udlejer om huslejestigning",
    "original": "Kære udlejer, jeg har modtaget jeres brev om huslejestigningen med virkning fra næste kvartal, og jeg vil gerne bede om en nærmere begrundelse for stigningens størrelse. Ifølge lejekontrakten skal en eventuel regulering ske i overensstemmelse med nettoprisindekset, men den varslede stigning virker væsentligt højere, end jeg havde forventede ud fra tidligere års udvikling. Jeg er naturligvis åben for en rimelig regulering, men jeg vil gerne se dokumentation, før jeg kan godkende ændringen. Kunne I fremsende de beregninger, som stigningen er baseret på? Jeg ser frem til at høre fra jer, så vi kan afklare sagen i fællesskab, inden fristen for indsigelse udløber.",
    "issues": [
      { "type": "tense", "target": "end jeg havde forventede ud fra", "accepted_replacements": ["end jeg havde forventet ud fra"] }
    ],
    "note": "Efter hjælpeverbet \"havde\" skal hovedverbet stå i førnutid/participium (\"forventet\"), ikke i datid (\"forventede\")."
  },
  {
    "id": "besked-udlejer-09",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til udlejer om en knust rude",
    "original": "Hej, der er en knust rude i soveværelset. Jeg tror, at den knækkede, fordi det blæste meget kraftigt i nat. Jeg har tapet et stykke plastik over hul, men det er meget koldt nu. Kan nogen komme og skifte ruden snart?",
    "issues": [
      { "type": "article", "target": "tapet et stykke plastik over hul", "accepted_replacements": ["tapet et stykke plastik over hullet"] }
    ],
    "note": "Der refereres til et bestemt, tidligere nævnt hul (i ruden), så det skal stå i bestemt form (\"hullet\")."
  },
  {
    "id": "besked-udlejer-10",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til udlejer om skimmelsvamp",
    "original": "Kære udlejer, jeg har opdaget mørke pletter på væggen i badeværelset, som jeg mistænker er skimmelsvamp. Det lugter også lidt mugent, når man kommer ind i rummet. Jeg har læst, at skimmelsvamp kan være sundhedsskadeligt, så jeg vil gerne have det undersøgt snarest. Kunne I sende en fagmand ud for at kigger på det og vurdere, om der er brug for en reparation?",
    "issues": [
      { "type": "infinitive_marker", "target": "sende en fagmand ud for at kigger", "accepted_replacements": ["sende en fagmand ud for at kigge"] }
    ],
    "note": "Efter infinitivmærket \"at\" skal hovedverbet stå i infinitiv (\"kigge\"), ikke i nutid."
  },
  {
    "id": "besked-udlejer-11",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til udlejer om postkasse",
    "original": "Hej, låsen på min postkasse er gået i stykker, og jeg kan ikke lukke den længere. Jeg er bange for, at nogen tager min post. Kan I reparere den eller give mig en ny nøgle?",
    "issues": [],
    "note": "Ingen fejl fundet; teksten er grammatisk korrekt."
  },
  {
    "id": "besked-udlejer-12",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til udlejer om altan",
    "original": "Hej, jeg vil gerne spørge, om det er tilladt at sætte en grill op på altanen. Jeg har set, at nogle naboer gør det, men jeg vil gerne være sikker på, at det ikke strider mod husordenen. Jeg har også bemærket, at altandøren er svær at lukket helt, og der trækker koldt ind om vinteren. Kunne I se på begge ting, når det passer jer?",
    "issues": [
      { "type": "passive_form", "target": "altandøren er svær at lukket helt", "accepted_replacements": ["altandøren er svær at lukke helt"] }
    ],
    "note": "Efter \"svær at\" skal verbet stå i infinitiv (\"lukke\"), ikke i passiv participiumsform (\"lukket\")."
  },
  {
    "id": "besked-udlejer-13",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til udlejer om fælles have",
    "original": "Kære udlejer, på vegne af flere beboere i opgangen vil jeg gerne rejse spørgsmålet om den fælles have bag bygningen, som i øjeblikket fremstår temmelig forsømt. Græsset bliver sjældent slået, og buskene langs hegnet er vokset sig så høje, at de næsten skjuler indgangen til haven. Flere af os ville gerne kunne bruger haven mere aktivt om sommeren, men som den ser ud nu, er den hverken indbydende eller praktisk at opholde sig i. Vi vil derfor gerne høre, om der er planer om vedligeholdelse, eller om beboerne eventuelt selv kan tage initiativ til at ordne haven, hvis I stiller redskaber til rådighed. Vi hører gerne jeres tanker om sagen.",
    "issues": [
      { "type": "infinitive_marker", "target": "ville gerne kunne bruger haven", "accepted_replacements": ["ville gerne kunne bruge haven"] }
    ],
    "note": "Efter modalverbet \"kunne\" skal hovedverbet stå i infinitiv (\"bruge\"), ikke i nutid (\"bruger\")."
  }
];
module.exports = EDIT_TEXT;
