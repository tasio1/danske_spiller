module.exports = [
  {
    id: "skole-b1-02",
    level: "B1",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære lærer. Jeg skriver, fordi min søn har glemt sin regnebog derhjemme to gange i denne uge. Han lover, at han kommer ikke i skole uden den i morgen. Jeg har også bedt ham om at pakke tasken om aftenen, så han altid have den klar. Tak for jeres tålmodighed.",
    issues: [
      { type: "word_order", target: "at han kommer ikke i skole uden den i morgen", accepted_replacements: ["at han ikke kommer i skole uden den i morgen"] },
      { type: "agreement", target: "så han altid have den klar", accepted_replacements: ["så han altid har den klar"] }
    ],
    note: "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og ledsætningen kræver en finit nutidsform (\"har\"), ikke navneform."
  },
  {
    id: "skole-b1-03",
    level: "B1",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære skolebibliotek. Min søn kan ikke finde sin bog, som han lånte for to uger siden, og han tror, den ligger stadig i skolen. Han sagde, at han lægge den i sin taske i fredags, men den er der ikke mere. Vi har også to andre bog derhjemme, som snart skal afleveres.",
    issues: [
      { type: "agreement", target: "at han lægge den i sin taske i fredags", accepted_replacements: ["at han lagde den i sin taske i fredags"] },
      { type: "quantifier", target: "Vi har også to andre bog derhjemme", accepted_replacements: ["Vi har også to andre bøger derhjemme"] }
    ],
    note: "Et bestemt tidspunkt (\"i fredags\") kræver datid (\"lagde\"), og talordet \"to\" kræver et flertalsnavneord (\"bøger\")."
  },
  {
    id: "skole-b1-04",
    level: "B1",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære kontaktlærer. Jeg kan desværre ikke komme til forældresamtalen på torsdag, fordi jeg arbejde til sent den dag. Kan vi finde et andet tidspunkt i næste uge? Min mand kan måske komme i mit sted, hvis du synes, det er okay. Vi har mange spørgsmål om vores søns udvikling i denne semester.",
    issues: [
      { type: "agreement", target: "fordi jeg arbejde til sent den dag", accepted_replacements: ["fordi jeg arbejder til sent den dag"] },
      { type: "article", target: "i denne semester", accepted_replacements: ["i dette semester"] }
    ],
    note: "Ledsætningen kræver en finit nutidsform (\"arbejder\"), og \"semester\" er et et-ord, der kræver \"dette\", ikke \"denne\"."
  },
  {
    id: "skole-b1-05",
    level: "B1",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære skolesekretær. Jeg vil gerne bestille skolebilleder til min datter, men jeg kan ikke finde blanketten, fordi jeg har ikke set den, siden I sendte den. Min datter tror, hun smide den ud ved en fejl. Kan I sende en ny blanket, eller skal jeg bestille den online i stedet?",
    issues: [
      { type: "word_order", target: "fordi jeg har ikke set den, siden I sendte den", accepted_replacements: ["fordi jeg ikke har set den, siden I sendte den"] },
      { type: "agreement", target: "Min datter tror, hun smide den ud ved en fejl", accepted_replacements: ["Min datter tror, hun smed den ud ved en fejl"] }
    ],
    note: "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og en afsluttet handling i fortiden kræver datid (\"smed\"), ikke navneform."
  },
  {
    id: "skole-b2-02",
    level: "B2",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære klasselærer. Jeg skriver, fordi min søn for nylig har fortalt, at han tit bliver drillet af et par klassekammerater i frikvartererne. Han har ikke sagt noget før nu, fordi han er bange for, at det skulle blive værre. Jeg forstår godt, at I har mange elev at holde styr på i sådan en stor klasse, men jeg håber, I kan holde lidt ekstra øje med situationen de næste par uger. Kan du fortælle mig, om du bemærket noget, og om skolen har en fast procedure for den slags sager?",
    issues: [
      { type: "quantifier", target: "at I har mange elev at holde styr på", accepted_replacements: ["at I har mange elever at holde styr på"] },
      { type: "tense", target: "om du bemærket noget", accepted_replacements: ["om du har bemærket noget"] }
    ],
    note: "\"mange\" kræver et flertalsnavneord (\"elever\"), og førnutid kræver hjælpeverbet \"har\" (\"har bemærket\")."
  },
  {
    id: "skole-b2-03",
    level: "B2",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære SFO. Vores datter skal til lægen tirsdag eftermiddag, så hun bliver hentet klokken 14 i stedet for klokken 16 som normalt. Min mand henter hende denne gang, fordi jeg arbejder langt væk og kan ikke nå det i tide. Kan I venligst notere det i jeres system, så personalet har besked, når han kommer. Vi vil også gerne vide, om hun skal medbringe noget særlig udstyr til næste uges svømmetur, eller om skolen sørger for håndklæder.",
    issues: [
      { type: "word_order", target: "fordi jeg arbejder langt væk og kan ikke nå det i tide", accepted_replacements: ["fordi jeg arbejder langt væk og ikke kan nå det i tide"] },
      { type: "agreement", target: "om hun skal medbringe noget særlig udstyr", accepted_replacements: ["om hun skal medbringe noget særligt udstyr"] }
    ],
    note: "Ledsætningens \"ikke\" skal stå foran det finitte verbum i den anden sætningsdel, og tillægsordet skal bøjes i intetkøn (\"særligt\") foran et-ordet \"udstyr\"."
  },
  {
    id: "skole-b2-04",
    level: "B2",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Kære lærer. Jeg skriver angående den skriftlige prøve, som ligger i næste uge. Vores familie skal til en bisættelse i udlandet samme dag, og vi kan desværre ikke ændre rejseplanerne. Min datter er meget ked af at gå glip af prøven, fordi hun forberedt sig grundigt de sidste par uger. Hun har også øvet med en ven, som går i en anden klasser. Kunne hun eventuelt tage prøven en anden dag, eller findes der en anden løsning? Jeg håber, du kan hjælpe os hurtigt.",
    issues: [
      { type: "tense", target: "fordi hun forberedt sig grundigt de sidste par uger", accepted_replacements: ["fordi hun har forberedt sig grundigt de sidste par uger"] },
      { type: "agreement", target: "en ven, som går i en anden klasser", accepted_replacements: ["en ven, som går i en anden klasse"] }
    ],
    note: "Førnutid kræver hjælpeverbet \"har\" (\"har forberedt\"), og ental \"en\" kræver et ental navneord (\"klasse\"), ikke flertal."
  },
  {
    id: "skole-c1-02",
    level: "C1",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Til skolens ledelse. Jeg henvender mig, fordi jeg gennem det seneste halve år har oplevet, at kommunikationen omkring min søns specialundervisning har være mangelfuld. Vi blev i foråret lovet en handleplan inden sommerferien, men vi har endnu ikke modtaget noget skriftligt materiale. Mange gang har jeg forsøgt at kontakte den ansvarlige lærer, men beskeder bliver ikke besvaret, og telefonopkald går ofte til en telefonsvarer. Min søn har desuden fortalt, at han nogle gange glemmer tage sine hjælpemidler med hjem, fordi personalet ikke minder ham om det konsekvent. Jeg forstår, at ressourcerne er begrænsede, men jeg mener stadig, at en elev med særlige behov bør have en fast kontaktperson. Jeg beder derfor om et møde snarest muligt, hvor vi sammen kan lægge en klar og skriftlig plan for resten af skoleåret.",
    issues: [
      { type: "agreement", target: "kommunikationen omkring min søns specialundervisning har være mangelfuld", accepted_replacements: ["kommunikationen omkring min søns specialundervisning har været mangelfuld"] },
      { type: "quantifier", target: "Mange gang har jeg forsøgt at kontakte den ansvarlige lærer", accepted_replacements: ["Mange gange har jeg forsøgt at kontakte den ansvarlige lærer"] },
      { type: "infinitive_marker", target: "han nogle gange glemmer tage sine hjælpemidler med hjem", accepted_replacements: ["han nogle gange glemmer at tage sine hjælpemidler med hjem"] }
    ],
    note: "Kræver førnutidens tillægsform (\"været\") efter \"har\", \"mange\" kræver den uregelmæssige flertalsform \"gange\" (ikke \"gang\"), og \"glemmer\" kræver infinitivmærket \"at\" foran det følgende udsagnsord."
  },
  {
    id: "skole-c1-03",
    level: "C1",
    mode: "edit_text",
    context: "Mail til en skole",
    original: "Til skolens administration. Jeg skriver i forbindelse med min søns kommende skift til jeres skole, som finder sted, når vi flytter til kommunen ved starten af næste skoleår. Han går i 6. klasse på sin nuværende skole, hvor han klarer sig godt i dansk og matematik. Vi har brug for, at hans karakterer og eventuelle udtalelser fra lærerne videresendes i god tid, og vi håber, de kan sende det hurtigst muligt. Min søn er naturligvis lidt nervøs for at skifte skole midt i et skoleforløb, men han glæder sig til at møde nye klassekammerater og prøve nye fag, som hans nuværende skole ikke tilbyde. Vi vil gerne høre, om det er muligt at besøge skolen, inden vi flytte herhen permanent, så han kan møde sin kommende klasselærer før august.",
    issues: [
      { type: "reference", target: "vi håber, de kan sende det hurtigst muligt", accepted_replacements: ["vi håber, de kan sende dem hurtigst muligt"] },
      { type: "agreement", target: "som hans nuværende skole ikke tilbyde", accepted_replacements: ["som hans nuværende skole ikke tilbyder"] },
      { type: "agreement", target: "inden vi flytte herhen permanent", accepted_replacements: ["inden vi flytter herhen permanent"] }
    ],
    note: "\"det\" kan ikke henvise til et flertalsled (\"karakterer og udtalelser fra lærerne\"); det kræver \"dem\". Begge ledsætninger kræver desuden en finit nutidsform (\"tilbyder\", \"flytter\"), ikke navneform."
  },
  {
    id: "udlejer-b1-02",
    level: "B1",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Hej. Vaskemaskinen i kælderen er gået i stykker igen, og den larmer meget, når den kører. Jeg har prøvet at bruge den to gange i denne uge, men den stoppe midt i vasken begge gange. Vi har også bemærket en anden problem med tørretumbleren. Kan du sende en reparatør snart?",
    issues: [
      { type: "agreement", target: "men den stoppe midt i vasken begge gange", accepted_replacements: ["men den stopper midt i vasken begge gange"] },
      { type: "article", target: "Vi har også bemærket en anden problem med tørretumbleren", accepted_replacements: ["Vi har også bemærket et andet problem med tørretumbleren"] }
    ],
    note: "Ledsætningen kræver en finit nutidsform (\"stopper\"), og \"problem\" er et et-ord, der kræver \"et andet\", ikke \"en anden\"."
  },
  {
    id: "udlejer-b1-03",
    level: "B1",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Hej. Jeg vil gerne spørge, om jeg må male en væg i stuen, fordi farven er meget gammel og falmet. Jeg lover, at jeg male den tilbage til den oprindelige farve, hvis jeg flytter igen. Jeg vil også gerne sætte nogle hylde op i soveværelset. Må jeg det, eller skal jeg spørge først?",
    issues: [
      { type: "agreement", target: "Jeg lover, at jeg male den tilbage", accepted_replacements: ["Jeg lover, at jeg maler den tilbage"] },
      { type: "quantifier", target: "Jeg vil også gerne sætte nogle hylde op i soveværelset", accepted_replacements: ["Jeg vil også gerne sætte nogle hylder op i soveværelset"] }
    ],
    note: "Ledsætningen kræver en finit nutidsform (\"maler\"), og \"nogle\" kræver et flertalsnavneord (\"hylder\")."
  },
  {
    id: "udlejer-b1-04",
    level: "B1",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Hej. Jeg er flyttet ind i lejlighed 4 for en uge siden, og jeg har ikke fået at vide, hvilken parkeringsplads der er min. Min nabo sagde, at pladserne er ikke nummereret, men at der plejer at være en fast aftale. Der står desværre to bil på min plads lige nu. Kan du fortælle mig, hvor jeg skal parkere min bil?",
    issues: [
      { type: "word_order", target: "at pladserne er ikke nummereret", accepted_replacements: ["at pladserne ikke er nummereret"] },
      { type: "quantifier", target: "Der står desværre to bil på min plads lige nu", accepted_replacements: ["Der står desværre to biler på min plads lige nu"] }
    ],
    note: "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og talordet \"to\" kræver et flertalsnavneord (\"biler\")."
  },
  {
    id: "udlejer-b2-02",
    level: "B2",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Kære udlejer. Jeg skriver, fordi der er kommet en fugtplet på loftet i soveværelset, som bliver større for hver uge, der går. Jeg tror, det kommer fra taget, men jeg er ikke sikker, fordi jeg har ikke adgang til loftsrummet selv. Vi har også bemærket, at der trækker koldt fra vinduet i stuen, selvom det er lukket helt. Kan du sende en håndværker ud for at se på begge ting, gerne inden det bliver rigtig koldt? Vi vil sætte pris på et hurtigt svar.",
    issues: [
      { type: "reference", target: "Jeg tror, det kommer fra taget", accepted_replacements: ["Jeg tror, den kommer fra taget"] },
      { type: "word_order", target: "fordi jeg har ikke adgang til loftsrummet selv", accepted_replacements: ["fordi jeg ikke har adgang til loftsrummet selv"] }
    ],
    note: "\"fugtplet\" er et en-ord og skal henvises til med \"den\", ikke \"det\", og ledsætningens \"ikke\" skal stå foran det finitte verbum."
  },
  {
    id: "udlejer-b2-03",
    level: "B2",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Kære udlejer. Jeg skriver for at opsige min lejlighed med virkning fra udgangen af næste måned, som aftalt i kontrakten. Jeg vil gerne aftale en dato for det afsluttende syn, så vi kan gennemgå lejlighedens stand sammen. Jeg har boet her i næsten fire år, og jeg har også fået malet to værelse sidste år på egen regning. Er der særlig krav til rengøring, eller er det nok, at jeg gør rent selv inden fraflytning? Jeg hører gerne fra dig snarest, så vi kan planlægge det videre forløb.",
    issues: [
      { type: "quantifier", target: "jeg har også fået malet to værelse sidste år", accepted_replacements: ["jeg har også fået malet to værelser sidste år"] },
      { type: "agreement", target: "Er der særlig krav til rengøring", accepted_replacements: ["Er der særlige krav til rengøring"] }
    ],
    note: "Talordet \"to\" kræver et flertalsnavneord (\"værelser\"), og flertalsnavneordet \"krav\" kræver den bøjede flertalsform af tillægsordet (\"særlige\")."
  },
  {
    id: "udlejer-b2-04",
    level: "B2",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Kære udlejer. Jeg skriver angående haven bag huset, som flere beboere bruger til at grille og hygge om sommeren. For nylig har en af naboerne sat sine egne møbler derud og fortæller de andre, at området nu er hans private plads. Jeg mener ikke, at det er rimeligt, fordi haven altid har være fælles for alle i ejendommen. Jeg har prøvet at tale med ham selv, men han lytter ikke til mine argument. Kunne du måske sende en fælles besked til alle beboere om, hvordan haven skal bruges fremover?",
    issues: [
      { type: "agreement", target: "fordi haven altid har være fælles for alle i ejendommen", accepted_replacements: ["fordi haven altid har været fælles for alle i ejendommen"] },
      { type: "quantifier", target: "men han lytter ikke til mine argument", accepted_replacements: ["men han lytter ikke til mine argumenter"] }
    ],
    note: "Førnutid kræver tillægsformen \"været\" efter \"har\", og \"mine\" kræver et flertalsnavneord (\"argumenter\")."
  },
  {
    id: "udlejer-c1-02",
    level: "C1",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Kære udlejer. Jeg skriver i anledning af den varslede huslejestigning, som jeg modtog besked om den 2. i denne måned. Ifølge beskeden skyldes stigningen blandt andet renoveringen af facaden, og der er angiveligt blevet brugt mange million kroner på arbejdet. Jeg forstår godt, at renoveringer koster penge, men jeg synes ikke, at beboerne er blevet tilstrækkeligt informeret, fordi vi modtog ikke nogen skriftlig begrundelse før selve opkrævningen. Jeg vil derfor bede om en mere detaljeret opgørelse, så jeg kan vurdere, om stigningen er rimelig i forhold til lejelovens regler. Jeg har desuden bemærket, at flere af mine naboer har modtage samme brev med forskellige beløb, hvilket undrer mig noget. Hvis det ikke er muligt at fremlægge en klar begrundelse inden for fjorten dage, overvejer jeg at kontakte huslejenævnet for en vurdering af sagen.",
    issues: [
      { type: "quantifier", target: "der er angiveligt blevet brugt mange million kroner på arbejdet", accepted_replacements: ["der er angiveligt blevet brugt mange millioner kroner på arbejdet"] },
      { type: "word_order", target: "fordi vi modtog ikke nogen skriftlig begrundelse før selve opkrævningen", accepted_replacements: ["fordi vi ikke modtog nogen skriftlig begrundelse før selve opkrævningen"] },
      { type: "agreement", target: "flere af mine naboer har modtage samme brev med forskellige beløb", accepted_replacements: ["flere af mine naboer har modtaget samme brev med forskellige beløb"] }
    ],
    note: "\"mange\" kræver den uregelmæssige flertalsform \"millioner\", ledsætningens \"ikke\" skal stå foran det finitte verbum (\"ikke modtog\"), og førnutid kræver tillægsformen \"modtaget\" efter \"har\"."
  },
  {
    id: "udlejer-c1-03",
    level: "C1",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Kære udlejer. Jeg skriver for at høre, om det er muligt at fremleje min lejlighed i en periode på seks måneder, da jeg skal arbejde i udlandet i forbindelse med et projekt hos min arbejdsgiver. Jeg har allerede fundet en mulig fremlejer gennem en kollega, som har god erfaring med at bo alene og altid har betale sin husleje til tiden i sin nuværende bolig. Jeg har talt med flere ven om sagen, og de synes, det lyder som en god løsning. Jeg er naturligvis indstillet på, at den endelige beslutning ligger hos dig, og jeg vil gerne sende relevante papirer, hvis det ønskes. Det er vigtigt for mig, at overgangen foregår ordentligt, fordi jeg gerne vil vende tilbage til samme lejlighed, når projektet er afsluttet. Kunne vi aftale et møde i den kommende uge for at gennemgå detaljerne, og kunne du samtidig oplyse, om der er særlig papirarbejde, jeg skal udfylde på forhånd?",
    issues: [
      { type: "agreement", target: "altid har betale sin husleje til tiden", accepted_replacements: ["altid har betalt sin husleje til tiden"] },
      { type: "quantifier", target: "Jeg har talt med flere ven om sagen", accepted_replacements: ["Jeg har talt med flere venner om sagen"] },
      { type: "agreement", target: "om der er særlig papirarbejde, jeg skal udfylde på forhånd", accepted_replacements: ["om der er særligt papirarbejde, jeg skal udfylde på forhånd"] }
    ],
    note: "Førnutid kræver tillægsformen \"betalt\" efter \"har\", \"flere\" kræver et flertalsnavneord (\"venner\"), og et-ordet \"papirarbejde\" kræver tillægsordets intetkønsform (\"særligt\")."
  },
  {
    id: "udlejer-c1-04",
    level: "C1",
    mode: "edit_text",
    context: "Besked til en udlejer",
    original: "Kære udlejer. Jeg skriver, fordi jeg i sidste uge opdagede, at der havde være nogen inde i min lejlighed, mens jeg var på arbejde, uden at jeg var blevet informeret på forhånd. Ifølge lejekontrakten skal jeg varsles mindst 24 timer før et planlagt besøg, medmindre der er tale om en akut situation. Jeg forstår godt, at der nogle gange kan opstå situation, som kræver hurtig handling, men jeg vil alligevel bede om en forklaring på, hvem der har været inde, og hvorfor jeg ikke blev kontaktet. Jeg synes ikke, at det er i orden, fordi jeg kunne ikke forberede mig på besøget. Jeg sætter stor pris på et godt forhold mellem os, men denne episode har gjort mig usikker på, om min ret til privatliv bliver respekteret. Jeg håber, vi kan finde en løsning, der sikrer, at lignende situationer varsles korrekt fremover.",
    issues: [
      { type: "agreement", target: "der havde være nogen inde i min lejlighed", accepted_replacements: ["der havde været nogen inde i min lejlighed"] },
      { type: "quantifier", target: "der nogle gange kan opstå situation, som kræver hurtig handling", accepted_replacements: ["der nogle gange kan opstå situationer, som kræver hurtig handling"] },
      { type: "word_order", target: "fordi jeg kunne ikke forberede mig på besøget", accepted_replacements: ["fordi jeg ikke kunne forberede mig på besøget"] }
    ],
    note: "Pluskvamperfektum kræver tillægsformen \"været\" efter \"havde\", \"situation\" skal stå i flertal (\"situationer\") i denne sammenhæng, og ledsætningens \"ikke\" skal stå foran det finitte verbum."
  }
];
