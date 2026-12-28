// Scratch generator for skrivekontrollen comma-mode items (indtil/medmindre/som om/inden/saafremt/eftersom/skoent).
// Consumed by a direct splice into skrivekontrollen/data.js; delete after use.
const groups = [
  {
    conj: "indtil",
    idSlug: "indtil",
    items: [
      ["B1", "Vi ventede indtil bussen kom"],
      ["B1", "Hun blev siddende indtil filmen sluttede"],
      ["B1", "Børnene legede indtil det blev mørkt"],
      ["B1", "Jeg arbejdede indtil chefen sagde farvel"],
      ["B1", "De spillede kort indtil toget ankom"],
      ["B2", "Han ventede på apoteket indtil hans navn blev råbt op"],
      ["B1", "Vi blev i sommerhuset indtil efterårsferien sluttede"],
      ["B1", "Hun læste bogen indtil hun faldt i søvn"],
      ["B2", "Vi fortsatte mødet indtil alle spørgsmål var besvaret"],
      ["B2", "Han trænede hver dag indtil skaden heledes"],
      ["B2", "Vi gemte os indtil faren var drevet over"],
      ["B1", "Hun sparede op indtil hun havde nok til billetten"],
      ["B1", "De blev ved med at ringe indtil nogen svarede"],
      ["B2", "Jeg holdt vejret indtil bilen var kørt forbi"],
      ["B1", "Vi stod i kø indtil butikken åbnede"],
      ["B2", "Han blev på hospitalet indtil feberen forsvandt"],
      ["B2", "Vi diskuterede sagen indtil vi nåede til enighed"],
      ["B1", "Hun passede børnene indtil forældrene kom hjem"],
      ["C1", "De arbejdede på projektet indtil deadline var overskredet"]
    ]
  },
  {
    conj: "medmindre",
    idSlug: "medmindre",
    items: [
      ["B1", "Vi tager til stranden medmindre det regner"],
      ["B1", "Hun kommer til festen medmindre hun bliver syg"],
      ["B1", "Jeg spiser ude medmindre køleskabet er fyldt"],
      ["B1", "Vi aflyser turen medmindre vejret bliver bedre"],
      ["B2", "Han låner bilen medmindre hans bror skal bruge den"],
      ["B2", "Vi flytter mødet medmindre alle kan komme i dag"],
      ["B2", "Hun siger op medmindre arbejdsforholdene forbedres"],
      ["B1", "Jeg stoler på ham medmindre han lyver igen"],
      ["B2", "Vi bygger terrassen i år medmindre prisen stiger"],
      ["C1", "De flytter til udlandet medmindre jobbet falder på plads her"],
      ["B2", "Hun fortsætter uddannelsen medmindre hun finder et bedre tilbud"],
      ["B1", "Vi betaler regningen i dag medmindre banken har lukket"],
      ["B1", "Jeg ringer til dig i aften medmindre jeg glemmer det"],
      ["C1", "Virksomheden lukker afdelingen medmindre salget stiger igen"],
      ["B2", "Vi beholder lejligheden medmindre huslejen bliver for høj"],
      ["B2", "Han accepterer tilbuddet medmindre der kommer et bedre"],
      ["B1", "Vi rejser til Italien medmindre passet ikke er klar"],
      ["B1", "Skolen aflyser udflugten medmindre vejret retter sig"],
      ["C1", "Hun udskyder operationen medmindre smerterne bliver værre"]
    ]
  },
  {
    conj: "som om",
    idSlug: "som-om",
    items: [
      ["B1", "Han opførte sig som om han var chefen"],
      ["B1", "Hun talte som om hun vidste alt"],
      ["B2", "Vejret føltes som om sommeren var kommet"],
      ["B2", "Han så ud som om han havde set et spøgelse"],
      ["B1", "Hun smilede som om alt var i orden"],
      ["B2", "Drengen løb som om huset stod i flammer"],
      ["B2", "Hun svarede som om spørgsmålet var dumt"],
      ["B2", "Han spiste som om han ikke havde set mad i dagevis"],
      ["B1", "Hun klædte sig som om det var vinter"],
      ["B2", "Han reagerede som om nyheden ikke overraskede ham"],
      ["B2", "De fejrede sejren som om de havde vundet mesterskabet"],
      ["B1", "Hun nikkede som om hun forstod hver detalje"],
      ["B1", "Han kørte som om han havde evig tid"],
      ["B1", "Hunden gøede som om nogen stod uden for døren"],
      ["B2", "Hun grinede som om det var den sjoveste joke nogensinde"],
      ["B1", "Han arbejdede som om fristen var i morgen"],
      ["B1", "De dansede som om ingen så på"],
      ["B2", "Hun talte til ham som om han var et barn"]
    ]
  },
  {
    conj: "inden",
    idSlug: "inden",
    items: [
      ["B1", "Luk vinduet inden du går"],
      ["B1", "Ring til mig inden du kører hjemmefra"],
      ["B1", "Vi skal nå toget inden dørene lukker"],
      ["B1", "Hun ville male væggen inden gæsterne ankom"],
      ["B2", "Jeg skal aflevere rapporten inden fristen udløber"],
      ["B1", "Vask hænder inden I spiser"],
      ["B1", "Han tjekkede bilen inden de kørte af sted"],
      ["B1", "Vi bestilte bordet inden restauranten blev fuld"],
      ["B1", "Hun pakkede kufferten inden flyet lettede"],
      ["B1", "Læg telefonen væk inden mødet begynder"],
      ["B2", "Han ville tale med chefen inden han sagde op"],
      ["B2", "Vi skal betale regningen inden den forfalder"],
      ["B2", "Hun øvede sig på talen inden konferencen startede"],
      ["B1", "Sluk lyset inden du forlader lokalet"],
      ["B1", "Han ringede til banken inden den lukkede"],
      ["B1", "Vi tjekkede vejrudsigten inden vi tog af sted"],
      ["B2", "Hun afleverede nøglen inden hun flyttede ud"],
      ["B2", "Underskriv kontrakten inden tilbuddet udløber"]
    ]
  },
  {
    conj: "såfremt",
    idSlug: "saafremt",
    items: [
      ["B2", "Vi giver rabat såfremt I bestiller inden fredag"],
      ["C1", "Banken godkender lånet såfremt din indkomst er dokumenteret"],
      ["C1", "Vi forlænger kontrakten såfremt begge parter er enige"],
      ["B2", "Virksomheden refunderer billetten såfremt flyet bliver aflyst"],
      ["C1", "Vi udbetaler depositummet såfremt lejligheden afleveres i god stand"],
      ["C1", "Universitetet optager ansøgeren såfremt karaktergennemsnittet er højt nok"],
      ["C1", "Vi reparerer varen gratis såfremt fejlen skyldes produktionen"],
      ["C1", "Kommunen yder tilskud såfremt familien opfylder betingelserne"],
      ["C1", "Forsikringen dækker skaden såfremt den er anmeldt rettidigt"],
      ["B2", "Vi forlænger fristen såfremt I giver besked i dag"],
      ["B2", "Virksomheden ansætter ham såfremt referencerne er i orden"],
      ["B2", "Vi sender varen med det samme såfremt den er på lager"],
      ["C1", "Du kan annullere bookingen gratis såfremt det sker inden for 24 timer"],
      ["B2", "Vi accepterer tilbuddet såfremt prisen holder"],
      ["B2", "Han får stillingen såfremt han består den sidste samtale"],
      ["C1", "Vi støtter projektet økonomisk såfremt planerne bliver mere konkrete"],
      ["B2", "Du bevarer din plads på kurset såfremt du betaler inden i morgen"],
      ["C1", "Kommunen godkender byggeriet såfremt tegningerne overholder reglerne"]
    ]
  },
  {
    conj: "eftersom",
    idSlug: "eftersom",
    items: [
      ["B1", "Vi blev hjemme eftersom vejret var dårligt"],
      ["B1", "Hun tog en taxa eftersom bussen var aflyst"],
      ["B2", "Han fik jobbet eftersom han havde den rette erfaring"],
      ["B1", "Vi flyttede mødet eftersom direktøren var syg"],
      ["B1", "Skolen lukkede tidligt eftersom der var faldet meget sne"],
      ["B2", "Hun sagde nej eftersom tilbuddet var for dårligt"],
      ["B2", "Vi valgte det billigste hotel eftersom budgettet var stramt"],
      ["B1", "Han blev hjemme fra arbejde eftersom han havde feber"],
      ["B1", "Vi udskød ferien eftersom passet ikke var klar"],
      ["C1", "Hun sagde sin stilling op eftersom arbejdsmiljøet var dårligt"],
      ["B2", "Vi droppede planen eftersom ingen havde tid"],
      ["B1", "Han fik en bøde eftersom han kørte for stærkt"],
      ["C1", "Vi genåbnede sagen eftersom nye beviser var dukket op"],
      ["C1", "Hun blev forfremmet eftersom hun havde præsteret godt hele året"],
      ["B1", "Vi annullerede festen eftersom lokalet var optaget"],
      ["B1", "Han fik et nyt pas eftersom det gamle var udløbet"],
      ["B2", "Vi valgte en anden leverandør eftersom prisen var for høj"],
      ["B1", "Hun tog bussen eftersom toget var forsinket"],
      ["C1", "Vi genovervejede beslutningen eftersom situationen havde ændret sig"]
    ]
  },
  {
    conj: "skønt",
    idSlug: "skoent",
    items: [
      ["B2", "Han mødte op skønt han var syg"],
      ["B2", "Hun klarede eksamen skønt hun havde øvet lidt"],
      ["B1", "Vi tog af sted skønt vejret var dårligt"],
      ["B2", "Han smilede skønt han var skuffet"],
      ["B2", "Hun fortsatte løbet skønt benet gjorde ondt"],
      ["C1", "Virksomheden overlevede krisen skønt mange forudsagde konkurs"],
      ["C1", "Han forsvarede sin kollega skønt han selv var i tvivl"],
      ["C1", "Vi holdt fast i planen skønt alle rådede os fra det"],
      ["C1", "Hun tilgav ham skønt han havde svigtet hende før"],
      ["C1", "Projektet blev færdigt til tiden skønt budgettet var skåret ned"],
      ["B2", "Han rejste alene skønt familien var bekymret"],
      ["C1", "Vi investerede i firmaet skønt risikoen var høj"],
      ["B2", "Hun lærte sproget hurtigt skønt hun aldrig havde studeret det før"],
      ["B2", "Han vandt løbet skønt han startede sidst"],
      ["C1", "Vi beholdt huset skønt markedet faldt"],
      ["B2", "Hun accepterede undskyldningen skønt den kom sent"],
      ["C1", "Han fortsatte forhandlingerne skønt modparten var stædig"],
      ["B2", "Vi gennemførte turen skønt bussen var forsinket flere timer"],
      ["C1", "Hun stolede på planen skønt eksperterne var uenige"]
    ]
  }
];

const out = [];
for (const g of groups) {
  g.items.forEach(([level, sentence], i) => {
    const num = String(i + 1).padStart(2, "0");
    const id = `komma-${g.idSlug}-${num}`;
    const idx = sentence.indexOf(" " + g.conj + " ");
    if (idx === -1) throw new Error("conjunction not found: " + sentence);
    const withComma = sentence.slice(0, idx) + "," + sentence.slice(idx) + ".";
    const withoutComma = sentence + ".";
    out.push({
      id,
      level,
      mode: "comma",
      text_without_commas: sentence,
      accepted: {
        start_comma: [withComma],
        no_start_comma: [withoutComma]
      },
      note: `Kommaet foran "${g.conj}"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma).`
    });
  });
}

console.log("TOTAL", out.length);
const fs = require("fs");
fs.writeFileSync("tmp_comma_new.json", JSON.stringify(out, null, 2));
