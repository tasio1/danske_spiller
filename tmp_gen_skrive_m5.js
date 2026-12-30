// Generator for Skrivekontrollen Mode 5 (Henvisningskontrollen / reference), target 140 items.
// Schema (MC, consistent with sentence_boundary's options/correct style; mode-5 schema not
// fixed by improvement/specs.md so this run defines it):
// { id, level, mode: "reference", issue_type, context, original, options:[3], correct, note }
'use strict';

const items = [];

// ---------------------------------------------------------------------------
// Block A: den/det/de agreement across a sentence boundary (25 items)
// Pattern: sentence 1 introduces ONE noun; sentence 2 uses the WRONG-gendered
// pronoun to refer back to it. "original" is the flawed sentence 2 as written;
// correct option fixes the pronoun. Distractor = plural "de" (also wrong).
// ---------------------------------------------------------------------------
const DD = [
  ["Peter solgte sin gamle bil i går.", "Det stod i carporten i tre år.", "Den", "bil"],
  ["Maria arvede et hus af sin bedstemor.", "Den ligger ude på landet.", "Det", "hus"],
  ["Søren fandt sin gamle cykel på loftet.", "Det havde ikke været brugt i årevis.", "Den", "cykel"],
  ["Anna indrettede et nyt værelse til sin datter.", "Den lå ved siden af køkkenet.", "Det", "værelse"],
  ["Lars mistede sin telefon på stationen.", "Det blev aldrig fundet.", "Den", "telefon"],
  ["Mette købte et skab til entréen.", "Den skulle samles selv.", "Det", "skab"],
  ["Thomas lånte en bog på biblioteket.", "Det skulle afleveres om to uger.", "Den", "bog"],
  ["Sofie byggede et bord af gammelt træ.", "Den stod nu i haven.", "Det", "bord"],
  ["Nikolaj abonnerede på en avis for et år siden.", "Det kom hver morgen.", "Den", "avis"],
  ["Ida fandt et gammelt kort i en skuffe.", "Den viste hele byen.", "Det", "kort"],
  ["Jonas pakkede en stor kuffert til rejsen.", "Det vejede alt for meget.", "Den", "kuffert"],
  ["Camilla fornyede sit pas inden ferien.", "Den var udløbet sidste måned.", "Det", "pas"],
  ["Frederik tændte en lampe på kontoret.", "Det blev stående hele natten.", "Den", "lampe"],
  ["Laura vaskede et tæppe fra stuen.", "Den tørrede på altanen.", "Det", "tæppe"],
  ["Emil flyttede en seng ind på værelset.", "Det fyldte hele rummet.", "Den", "seng"],
  ["Clara knuste et glas i køkkenet.", "Den lå i skår på gulvet.", "Det", "glas"],
  ["Peter opdaterede en computer på arbejdet.", "Det blev hurtigere bagefter.", "Den", "computer"],
  ["Maria abonnerede på et blad om have.", "Den udkom hver måned.", "Det", "blad"],
  ["Søren hængte en jakke i entréen.", "Det tilhørte hans bror.", "Den", "jakke"],
  ["Anna åbnede et vindue i soveværelset.", "Den var gået i stykker.", "Det", "vindue"],
  ["Lars skænkede en kop kaffe til sin gæst.", "Det stod stadig på bordet.", "Den", "kop"],
  ["Mette tog et billede af solnedgangen.", "Den hang nu på væggen.", "Det", "billede"],
  ["Thomas pakkede en taske til skolen.", "Det blev glemt i bussen.", "Den", "taske"],
  ["Sofie hængte et spejl op i gangen.", "Den faldt ned om natten.", "Det", "spejl"],
  ["Nikolaj mistede en nøgle til lejligheden.", "Det dukkede aldrig op igen.", "Den", "nøgle"],
];
DD.forEach((row, i) => {
  const [context, wrongOriginal, rightPronoun, noun] = row;
  const wrongPronoun = rightPronoun === "Den" ? "Det" : "Den";
  const correctSentence = wrongOriginal.replace(/^(Den|Det)\b/, rightPronoun);
  items.push({
    id: `ref-dd-${String(i + 1).padStart(2, "0")}`,
    level: i % 5 === 0 ? "B2" : "B1",
    mode: "reference",
    issue_type: "den_det_de",
    context,
    original: wrongOriginal,
    options: [correctSentence, wrongOriginal, wrongOriginal.replace(/^(Den|Det)\b/, "De")],
    correct: correctSentence,
    note: `"${noun}" er et ${rightPronoun === "Den" ? "en-ord" : "et-ord"}, derfor skal det henvisende pronomen være "${rightPronoun.toLowerCase()}", ikke "${wrongPronoun.toLowerCase()}" eller "de".`,
  });
});

// ---------------------------------------------------------------------------
// Block B: sin/hans/hendes/deres across a sentence boundary (25 items)
// Rule: "sin/sit/sine" can only refer to the subject of its own clause. It
// cannot reach back across a sentence boundary to a previous subject -- there
// "hans/hendes/deres" is required instead.
// ---------------------------------------------------------------------------
const SHH = [
  ["Peter cyklede hjem fra arbejde i går.", "cykel", "havde et fladt dæk.", "Hans", "m"],
  ["Maria handlede ind i det nye supermarked.", "indkøbsvogn", "var næsten fuld.", "Hendes", "f"],
  ["Lars og Anne flyttede til en ny lejlighed i weekenden.", "kasser", "stod stadig upakkede.", "Deres", "p", "sine"],
  ["Søren ringede til chefen tidligt om morgenen.", "besked", "blev aldrig besvaret.", "Hans", "m"],
  ["Camilla skyndte sig ud ad døren om morgenen.", "telefon", "ringede hele vejen til stationen.", "Hendes", "f"],
  ["Jonas rejste alene til København i sidste uge.", "taske", "blev væk i lufthavnen.", "Hans", "m"],
  ["Ida parkerede foran butikken et øjeblik.", "bil", "blev slæbt væk kort efter.", "Hendes", "f"],
  ["Thomas og Sofie tog på ferie i sidste måned.", "nøgler", "lå glemt på køkkenbordet.", "Deres", "p", "sine"],
  ["Frederik arbejdede hjemmefra hele ugen.", "computer", "gik ned om onsdagen.", "Hans", "m"],
  ["Laura flyttede ind i en ny lejlighed i januar.", "regning", "kom en måned for sent.", "Hendes", "f"],
  ["Emil startede i et nyt job i mandags.", "uniform", "passede slet ikke.", "Hans", "m"],
  ["Clara blev forfremmet sidste efterår.", "kontor", "lå nu på tredje sal.", "Hendes", "f", null, "et"],
  ["Nikolaj gik forbi biblioteket hver dag.", "bog", "blev afleveret for sent.", "Hans", "m"],
  ["Mette rejste til Italien i sommerferien.", "pas", "var næsten udløbet.", "Hendes", "f", null, "et"],
  ["Lars filmede hele koncerten fra scenekanten.", "kamera", "løb tør for batteri.", "Hans", "m", null, "et"],
  ["Anna cyklede til arbejde hver dag om sommeren.", "cykelhjelm", "var revnet for neden.", "Hendes", "f"],
  ["Peter og Maria gik en tur i regnvejr.", "paraply", "vendte om i blæsten.", "Deres", "p"],
  ["Søren arbejdede en ekstra vagt i weekenden.", "vagtplan", "blev ændret i sidste øjeblik.", "Hans", "m"],
  ["Sofie søgte drømmejobbet i sidste uge.", "ansøgning", "blev aldrig besvaret.", "Hendes", "f"],
  ["Thomas tjekkede ind i lufthavnen i god tid.", "kuffert", "blev væk undervejs.", "Hans", "m"],
  ["Ida og Jonas skulle til koncert om aftenen.", "billet", "lå glemt derhjemme.", "Deres", "p"],
  ["Camilla ankom til festen lidt sent.", "jakke", "blev væk i garderoben.", "Hendes", "f"],
  ["Frederik betalte altid kontant i butikken.", "lommebog", "var tom efter ferien.", "Hans", "m"],
  ["Laura afleverede alle papirerne til tiden.", "mappe", "manglede en vigtig underskrift.", "Hendes", "f"],
  ["Emil skrev om natten for at nå deadline.", "rapport", "blev afleveret en dag for sent.", "Hans", "m"],
];
SHH.forEach((row, i) => {
  const [context, noun, predicate, rightPossessive, gender, pluralForm, nounGender] = row;
  const sinForm = pluralForm || (nounGender === "et" ? "Sit" : "Sin");
  const wrongOriginal = `${sinForm} ${noun} ${predicate}`;
  const correctSentence = `${rightPossessive} ${noun} ${predicate}`;
  const distractorGender = gender === "m" ? "Hendes" : gender === "f" ? "Hans" : "Hans";
  const distractorSentence = `${distractorGender} ${noun} ${predicate}`;
  let ownerPhrase;
  if (gender === "p") ownerPhrase = "de to personer, der blev nævnt i den foregående sætning,";
  else ownerPhrase = `personen, der blev nævnt i den foregående sætning,`;
  items.push({
    id: `ref-shh-${String(i + 1).padStart(2, "0")}`,
    level: i % 2 === 0 ? "B1" : "B2",
    mode: "reference",
    issue_type: "sin_hans_hendes",
    context,
    original: wrongOriginal,
    options: [correctSentence, wrongOriginal, distractorSentence],
    correct: correctSentence,
    note: `"${sinForm.toLowerCase()}" kan kun referere til subjektet i sin egen sætning; da ejeren er ${ownerPhrase} skal det hedde "${rightPossessive.toLowerCase()}".`,
  });
});

// ---------------------------------------------------------------------------
// Block C: demonstrative agreement across a sentence boundary (15 items)
// denne (en-ord) / dette (et-ord) / disse (flertal), wrongly used.
// ---------------------------------------------------------------------------
const DEM = [
  ["Virksomheden lancerede en ny app i sidste uge.", "app", "blev downloadet tusindvis af gange.", "Denne", "en"],
  ["Chefen sendte et vigtigt dokument i morges.", "dokument", "skal underskrives i dag.", "Dette", "et"],
  ["Afdelingen udarbejdede en lang rapport i sidste kvartal.", "rapport", "blev rost af direktøren.", "Denne", "en"],
  ["Revisoren gennemgik et regnskab fra sidste år.", "regnskab", "viste et lille overskud.", "Dette", "et"],
  ["Teamet fandt en kreativ løsning på problemet.", "løsning", "sparede virksomheden mange penge.", "Denne", "en"],
  ["Udvalget behandlede et forslag om nye åbningstider.", "forslag", "blev vedtaget enstemmigt.", "Dette", "et"],
  ["Forskerne gennemførte en undersøgelse blandt eleverne.", "undersøgelse", "tog over et år.", "Denne", "en"],
  ["Journalisten lavede et interview med borgmesteren.", "interview", "blev bragt i avisen.", "Dette", "et"],
  ["De to firmaer indgik en aftale om samarbejde.", "aftale", "varede i fem år.", "Denne", "en"],
  ["Skolen startede et nyt projekt om bæredygtighed.", "projekt", "involverede alle klasser.", "Dette", "et"],
  ["Kommunen indførte en ny ordning for børnefamilier.", "ordning", "trådte i kraft i januar.", "Denne", "en"],
  ["Butikken havde et godt tilbud på vintertøj.", "tilbud", "gjaldt kun i en uge.", "Dette", "et"],
  ["Bestyrelsen tog en vigtig beslutning på mødet.", "beslutning", "overraskede flere medarbejdere.", "Denne", "en"],
  ["Sekretæren skrev et referat fra mødet.", "referat", "blev sendt til alle deltagere.", "Dette", "et"],
  ["Ledelsen indførte nye regler for hjemmearbejde.", "regler", "gjaldt fra 1. marts.", "Disse", "p"],
];
DEM.forEach((row, i) => {
  const [context, noun, predicate, rightDem, kind] = row;
  const wrongDem = kind === "en" ? "Dette" : kind === "et" ? "Denne" : "Dette";
  const wrongOriginal = `${wrongDem} ${noun} ${predicate}`;
  const correctSentence = `${rightDem} ${noun} ${predicate}`;
  const thirdOption =
    kind === "p"
      ? `Denne ${noun} ${predicate}`
      : `Disse ${noun} ${predicate}`;
  let ruleNote;
  if (kind === "en") ruleNote = `"${noun}" er et en-ord, derfor hedder det "denne ${noun}", ikke "dette ${noun}".`;
  else if (kind === "et") ruleNote = `"${noun}" er et et-ord, derfor hedder det "dette ${noun}", ikke "denne ${noun}".`;
  else ruleNote = `"${noun}" står i flertal, derfor skal det hedde "disse ${noun}", ikke "dette ${noun}".`;
  items.push({
    id: `ref-dem-${String(i + 1).padStart(2, "0")}`,
    level: "B2",
    mode: "reference",
    issue_type: "demonstrative",
    context,
    original: wrongOriginal,
    options: [correctSentence, wrongOriginal, thirdOption],
    correct: correctSentence,
    note: ruleNote,
  });
});

// ---------------------------------------------------------------------------
// Block D: repeated_noun -- two same-gender referents, nearest-antecedent is
// grammatically resolvable but clarity in writing still requires repeating
// the name/noun instead of relying on the reader to track proximity.
// ---------------------------------------------------------------------------
const REP = [
  ["Peter mødte Lars på gaden, og de talte sammen i lang tid. Bagefter sagde Lars farvel.", "Lars", "skyndte sig videre til næste møde.", "m"],
  ["Maria ringede til Anna for at fortælle, at mødet var aflyst.", "Anna", "glemte at sige det videre til resten af teamet.", "f"],
  ["Søren bad Thomas om hjælp til flytningen.", "Thomas", "bar de tunge kasser ned ad trapperne alene.", "m"],
  ["Camilla inviterede Sofie med til koncerten.", "Sofie", "havde glemt billetterne derhjemme.", "f"],
  ["Jonas spurgte Frederik, om han havde kontanter med.", "Frederik", "endte med at betale for begge billetter.", "m"],
  ["Ida bad Laura om at tjekke sin mail.", "Laura", "opdagede en vigtig besked fra chefen.", "f"],
  ["Emil fortalte Nikolaj om sin nye bil.", "Nikolaj", "ville gerne prøvekøre den med det samme.", "m"],
  ["Clara viste Mette sit nye maleri.", "Mette", "syntes, farverne var for mørke.", "f"],
  ["Mads lånte Anders sin bærbare computer.", "Anders", "brugte den hele weekenden til et skoleprojekt.", "m"],
  ["Emma skrev til Freja om turen til Spanien.", "Freja", "havde allerede booket flybilletter.", "f"],
  ["Simon anbefalede Oliver en god bog.", "Oliver", "læste den på kun to dage.", "m"],
  ["Julie hjalp Caroline med at flytte møblerne.", "Caroline", "kom til at vælte en lampe.", "f"],
  ["Christian spurgte Magnus om vej til stationen.", "Magnus", "endte med at gå forkert alligevel.", "m"],
  ["Sara ringede til Amalie for at høre nyt.", "Amalie", "havde lige fået et nyt job.", "f"],
  ["Kasper mindede Rasmus om mødet klokken ti.", "Rasmus", "nåede alligevel ikke at komme til tiden.", "m"],
  ["Louise præsenterede Christina for de nye kollegaer.", "Christina", "følte sig meget nervøs den første dag.", "f"],
  ["Victor viste Sebastian den nye kode på projektet.", "Sebastian", "fandt hurtigt en fejl i den.", "m"],
  ["Anne gav Katrine nøglerne til lejligheden.", "Katrine", "glemte straks, hvor nøglerne lå.", "f"],
  ["Daniel bad Mikkel tjekke bilens dæktryk.", "Mikkel", "opdagede, at et dæk var fladt.", "m"],
  ["Signe delte sin frokost med Nanna.", "Nanna", "var meget sulten efter løbeturen.", "f"],
  ["Jacob introducerede Benjamin til sin chef.", "Benjamin", "gjorde et godt førstehåndsindtryk.", "m"],
  ["Line bad Maja om at holde øje med kufferten.", "Maja", "gik lige en tur på toilettet.", "f"],
  ["Tobias sendte Alexander en vigtig mail i aftes.", "Alexander", "havde endnu ikke svaret på den.", "m"],
  ["Pernille lånte Trine en paraply, da det begyndte at regne.", "Trine", "nåede alligevel at blive våd.", "f"],
  ["Martin viste Jesper vejen til mødelokalet.", "Jesper", "kom fem minutter for sent.", "m"],
];
REP.forEach((row, i) => {
  const [context, name, predicate, gender] = row;
  const pronoun = gender === "m" ? "Han" : "Hun";
  const wrongGenderPronoun = gender === "m" ? "Hun" : "Han";
  const correctSentence = `${name} ${predicate}`;
  const pronounSentence = `${pronoun} ${predicate}`;
  const distractorSentence = `${wrongGenderPronoun} ${predicate}`;
  items.push({
    id: `ref-rep-${String(i + 1).padStart(2, "0")}`,
    level: i % 2 === 0 ? "B2" : "C1",
    mode: "reference",
    issue_type: "repeated_noun",
    context,
    original: pronounSentence,
    options: [correctSentence, pronounSentence, distractorSentence],
    correct: correctSentence,
    note: `"${pronoun.toLowerCase()}" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet "${name}" gentages i stedet for pronomenet.`,
  });
});

// ---------------------------------------------------------------------------
// Block E: ambiguous -- identify whether a pronoun's reference is clear or
// genuinely ambiguous (50 items: 10 grammar-disambiguated, 10 semantic-
// disambiguated, 30 genuinely ambiguous).
// ---------------------------------------------------------------------------

// E1: mixed-gender pair -> pronoun gender alone resolves it (10 items)
const E1 = [
  ["Peter og Maria gik en tur sammen.", "Hun foreslog, at de skulle tage til stranden.", "Hun", "Maria", "Peter", "kvinde", "mand"],
  ["Søren og Ida arbejdede på projektet hele aftenen.", "Han var udmattet bagefter.", "Han", "Søren", "Ida", "mand", "kvinde"],
  ["Thomas og Camilla delte en pizza til frokost.", "Hun betalte for det hele.", "Hun", "Camilla", "Thomas", "kvinde", "mand"],
  ["Frederik og Laura så en film sammen om aftenen.", "Han faldt i søvn efter ti minutter.", "Han", "Frederik", "Laura", "mand", "kvinde"],
  ["Jonas og Clara rejste til Berlin i weekenden.", "Hun havde glemt sit pas derhjemme.", "Hun", "Clara", "Jonas", "kvinde", "mand"],
  ["Mikkel og Signe mødtes til kaffe i byen.", "Han kom tyve minutter for sent.", "Han", "Mikkel", "Signe", "mand", "kvinde"],
  ["Rasmus og Nanna planlagde en fest sammen.", "Hun inviterede alle naboerne.", "Hun", "Nanna", "Rasmus", "kvinde", "mand"],
  ["Sebastian og Katrine trænede i samme fitnesscenter.", "Han løb altid ti kilometer om morgenen.", "Han", "Sebastian", "Katrine", "mand", "kvinde"],
  ["Daniel og Maja arbejdede begge som lærere.", "Hun underviste i matematik og fysik.", "Hun", "Maja", "Daniel", "kvinde", "mand"],
  ["Benjamin og Trine boede i samme opgang.", "Han passede altid naboens kat.", "Han", "Benjamin", "Trine", "mand", "kvinde"],
];
E1.forEach((row, i) => {
  const [context, original, pronoun, rightName, wrongName, rightGenderWord, wrongGenderWord] = row;
  items.push({
    id: `ref-amb-g-${String(i + 1).padStart(2, "0")}`,
    level: "B2",
    mode: "reference",
    issue_type: "ambiguous",
    context,
    original,
    options: [`"${pronoun}" refererer til ${rightName}.`, `"${pronoun}" refererer til ${wrongName}.`, "Sætningen er tvetydig."],
    correct: `"${pronoun}" refererer til ${rightName}.`,
    note: `"${pronoun.toLowerCase()}" kan kun pege på ${rightName}, fordi ${wrongName} er en ${wrongGenderWord}; der er derfor ikke tvivl om henvisningen.`,
  });
});

// E2: same-gender pair, but semantic plausibility of the reason/result clause
// picks out one referent (10 items)
const E2 = [
  ["Hunden jagtede katten.", "Den var meget sulten.", "Den", "hunden", "katten", "det er den jagende hunds sult, der giver mening som grund til jagten"],
  ["Hold A besejrede hold B i finalen.", "Det spillede bedre forsvar hele kampen.", "Det", "hold A", "hold B", "det er vinderholdets gode forsvar, der forklarer sejren"],
  ["Bilen ramte cyklen i krydset.", "Den kørte for hurtigt gennem krydset.", "Den", "bilen", "cyklen", "det er bilens høje fart, der forklarer sammenstødet"],
  ["Virksomhed X overtog virksomhed Y sidste år.", "Den havde økonomiske problemer.", "Den", "virksomhed Y", "virksomhed X", "det er det opkøbte firmas problemer, der forklarer overtagelsen"],
  ["Hesten overhalede ponyen på den sidste bane.", "Den var meget hurtigere.", "Den", "hesten", "ponyen", "det er den overhalende hests fart, der forklarer overhalingen"],
  ["Kaninen var meget hurtigere end skildpadden fra start.", "Den vandt alligevel løbet.", "Den", "skildpadden", "kaninen", "\"alligevel\" (på trods af at være langsommere) peger mod, at det er den langsommere skildpadde, der vandt"],
  ["Vinden blæste grenen ned på bilen.", "Den blev ridset.", "Den", "bilen", "grenen", "en bil kan blive ridset af en gren, men en gren bliver ikke ridset ved at falde"],
  ["Sælgeren overbeviste kunden om det nye produkt.", "Han havde gode argumenter.", "Han", "sælgeren", "kunden", "det er sælgerens argumenter, der forklarer, hvorfor kunden blev overbevist"],
  ["Chefen fyrede medarbejderen efter flere advarsler.", "Han havde begået flere fejl.", "Han", "medarbejderen", "chefen", "det er medarbejderens fejl, der forklarer fyringen"],
  ["Løven angreb bøflen på savannen.", "Den slap alligevel levende fra det.", "Den", "bøflen", "løven", "det er byttedyrets overlevelse, sætningen fremhæver"],
];
E2.forEach((row, i) => {
  const [context, original, pronoun, rightReferent, wrongReferent, reasoning] = row;
  items.push({
    id: `ref-amb-s-${String(i + 1).padStart(2, "0")}`,
    level: "C1",
    mode: "reference",
    issue_type: "ambiguous",
    context,
    original,
    options: [`"${pronoun}" refererer til ${rightReferent}.`, `"${pronoun}" refererer til ${wrongReferent}.`, "Sætningen er tvetydig."],
    correct: `"${pronoun}" refererer til ${rightReferent}.`,
    note: `Grammatisk kan "${pronoun.toLowerCase()}" pege på begge, men ${reasoning}, så henvisningen er i praksis klar.`,
  });
});

// E3: genuinely ambiguous -- same gender/number, no disambiguating clue (30 items)
const E3 = [
  ["Peter og Lars kom til festen sammen.", "Han var i godt humør hele aftenen.", "Han", "Peter", "Lars"],
  ["Maria og Sofie sad ved siden af hinanden til mødet.", "Hun tog mange noter.", "Hun", "Maria", "Sofie"],
  ["Jonas og Emil diskuterede længe om aftenen.", "Han fik til sidst ret.", "Han", "Jonas", "Emil"],
  ["Camilla og Clara stod i kø i lang tid.", "Hun blev til sidst utålmodig.", "Hun", "Camilla", "Clara"],
  ["Thomas og Frederik trænede sammen hver uge.", "Han var tydeligvis i bedre form.", "Han", "Thomas", "Frederik"],
  ["Ida og Laura rejste til Italien sammen.", "Hun tog hundredvis af billeder.", "Hun", "Ida", "Laura"],
  ["Mikkel og Rasmus boede sammen på kollegiet.", "Han lavede altid aftensmad.", "Han", "Mikkel", "Rasmus"],
  ["Signe og Nanna arbejdede på samme kontor.", "Hun fik en forfremmelse i sidste måned.", "Hun", "Signe", "Nanna"],
  ["Sebastian og Daniel spillede skak hver fredag.", "Han vandt næsten altid.", "Han", "Sebastian", "Daniel"],
  ["Katrine og Maja tog til koncerten sammen.", "Hun glemte billetterne derhjemme.", "Hun", "Katrine", "Maja"],
  ["Benjamin og Victor delte lejlighed i to år.", "Han betalte altid huslejen for sent.", "Han", "Benjamin", "Victor"],
  ["Trine og Julie mødtes til en kop kaffe.", "Hun havde lige fået dårligt nyt.", "Hun", "Trine", "Julie"],
  ["Magnus og Christian arbejdede på samme byggeplads.", "Han kom til skade i sidste uge.", "Han", "Magnus", "Christian"],
  ["Caroline og Amalie passede hinandens børn på skift.", "Hun var syg hele ugen.", "Hun", "Caroline", "Amalie"],
  ["Anders og Mads cyklede til arbejde hver dag.", "Han punkterede tit på vejen.", "Han", "Anders", "Mads"],
];
E3.forEach((row, i) => {
  const [context, original, pronoun, nameA, nameB] = row;
  items.push({
    id: `ref-amb-p-${String(i + 1).padStart(2, "0")}`,
    level: "C1",
    mode: "reference",
    issue_type: "ambiguous",
    context,
    original,
    options: [`"${pronoun}" refererer til ${nameA}.`, `"${pronoun}" refererer til ${nameB}.`, "Sætningen er tvetydig."],
    correct: "Sætningen er tvetydig.",
    note: `Både ${nameA} og ${nameB} passer grammatisk med "${pronoun.toLowerCase()}", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig.`,
  });
});

const E3B = [
  ["Vasen stod på bordet ved siden af lampen.", "Den væltede, da bordet blev flyttet.", "Den", "vasen", "lampen"],
  ["Flasken lå tæt på koppen på bakken.", "Den gik i stykker, da bakken faldt.", "Den", "flasken", "koppen"],
  ["Cyklen stod lænet op ad bilen hele natten.", "Den blev stjålet.", "Den", "cyklen", "bilen"],
  ["Bogen lå oven på avisen på bordet.", "Den blev gennemblødt af regnen.", "Den", "bogen", "avisen"],
  ["Stolen stod klods op ad reolen i stuen.", "Den væltede under flytningen.", "Den", "stolen", "reolen"],
  ["Kjolen hang ved siden af jakken i skabet.", "Den blev mølædt.", "Den", "kjolen", "jakken"],
  ["Computeren stod oven på printeren på skrivebordet.", "Den blev overophedet.", "Den", "computeren", "printeren"],
  ["Tasken lå under paraplyen i entréen.", "Den var drivvåd.", "Den", "tasken", "paraplyen"],
  ["Lampen stod ved siden af telefonen på natbordet.", "Den gik i stykker.", "Den", "lampen", "telefonen"],
  ["Skjorten lå oven på trøjen i kufferten.", "Den var krøllet, da han pakkede ud.", "Den", "skjorten", "trøjen"],
  ["Kufferten stod ved siden af tasken i lufthavnen.", "Den blev væk undervejs.", "Den", "kufferten", "tasken"],
  ["Guitaren lå ved siden af violinen i øvelokalet.", "Den manglede en streng.", "Den", "guitaren", "violinen"],
  ["Skålen stod oven på gryden på komfuret.", "Den var alt for varm at røre ved.", "Den", "skålen", "gryden"],
  ["Plakaten hang ved siden af tegningen på væggen.", "Den var falmet af sollys.", "Den", "plakaten", "tegningen"],
  ["Cd'en lå oven på pladen i reolen.", "Den var ridset.", "Den", "cd'en", "pladen"],
];
E3B.forEach((row, i) => {
  const [context, original, pronoun, nounA, nounB] = row;
  items.push({
    id: `ref-amb-o-${String(i + 1).padStart(2, "0")}`,
    level: "C1",
    mode: "reference",
    issue_type: "ambiguous",
    context,
    original,
    options: [`"${pronoun}" refererer til ${nounA}.`, `"${pronoun}" refererer til ${nounB}.`, "Sætningen er tvetydig."],
    correct: "Sætningen er tvetydig.",
    note: `Begge ting er en-ord og passer grammatisk med "${pronoun.toLowerCase()}"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig.`,
  });
});

// ---------------------------------------------------------------------------
require("fs").writeFileSync(
  require("path").join(__dirname, "tmp_reference_items.json"),
  JSON.stringify(items, null, 2)
);
console.log("total items:", items.length);
const counts = {};
items.forEach((it) => (counts[it.issue_type] = (counts[it.issue_type] || 0) + 1));
console.log(counts);
