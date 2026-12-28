// Scratch generator for skrivekontrollen Mode 2 (comma) items.
// Hand-authored sentence pairs below (main clause + postposed subordinate
// clause); this script only derives the two comma-convention variants and
// the unpunctuated prompt mechanically, to avoid transcription mismatches.
// Scope: the optional comma before a POSTPOSED subordinate clause
// (at/fordi/hvis/når/mens/før/efter at/selvom) -- the one case where
// "startkomma" vs "intet startkomma" actually differ. Mandatory-comma
// categories (lists, direct speech, non-restrictive parentheticals,
// relative clauses) are intentionally left out of this batch -- those
// need separate, more careful verification before authoring at scale.
'use strict';
var fs = require('fs');

function noteFor(conj) {
  return 'Kommaet foran "' + conj + '"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma).';
}

var groups = [
  { conj: 'at', level: 'B1', rows: [
    ['Jeg tror', 'at vejret bliver bedre i morgen.'],
    ['Hun sagde', 'at hun kommer klokken ti.'],
    ['Vi ved', 'at toget er forsinket i dag.'],
    ['Han håber', 'at han består eksamenen.'],
    ['De mener', 'at prisen er for høj.'],
    ['Jeg synes', 'at filmen var kedelig.'],
    ['Chefen indrømmede', 'at han havde glemt mødet.'],
    ['Læreren forklarede', 'at opgaven var svær.'],
    ['Vi hørte', 'at butikken lukker tidligt i dag.'],
    ['Hun skrev', 'at hun snart kommer hjem.'],
    ['Jeg antager', 'at han allerede ved besked.'],
    ['De fortalte', 'at huset er til salg.'],
    ['Han lovede', 'at han ville ringe senere.'],
    ['Vi opdagede', 'at døren stod åben.'],
    ['Jeg frygter', 'at vi kommer for sent.']
  ]},
  { conj: 'fordi', level: 'B1', rows: [
    ['Jeg blev hjemme', 'fordi jeg var syg.'],
    ['Hun tog bussen', 'fordi hendes bil var i værksted.'],
    ['Vi aflyste turen', 'fordi vejret var dårligt.'],
    ['Han kom for sent', 'fordi toget var forsinket.'],
    ['De flyttede', 'fordi lejligheden var for lille.'],
    ['Jeg læste bogen igen', 'fordi jeg havde glemt handlingen.'],
    ['Hun græd', 'fordi filmen var trist.'],
    ['Vi tændte for varmen', 'fordi det var koldt ude.'],
    ['Han sagde op', 'fordi han ville prøve noget nyt.'],
    ['De ringede til politiet', 'fordi de havde set et indbrud.'],
    ['Jeg tog en paraply med', 'fordi det så ud til regn.'],
    ['Hun øvede hver dag', 'fordi hun ville blive bedre.'],
    ['Vi spiste tidligt', 'fordi vi skulle i biografen.'],
    ['Han sov længe', 'fordi han havde arbejdet sent.'],
    ['De sagde ja', 'fordi tilbuddet var godt.']
  ]},
  { conj: 'hvis', level: 'B1', rows: [
    ['Du må gerne låne bogen', 'hvis du passer på den.'],
    ['Vi tager til stranden', 'hvis solen skinner i morgen.'],
    ['Jeg hjælper gerne', 'hvis du har brug for det.'],
    ['Hun bliver glad', 'hvis du ringer til hende.'],
    ['Vi når toget', 'hvis vi skynder os.'],
    ['Han køber huset', 'hvis banken godkender lånet.'],
    ['I kan gå tidligt', 'hvis arbejdet er færdigt.'],
    ['Vi aflyser festen', 'hvis det regner hele dagen.'],
    ['Jeg skriver under', 'hvis betingelserne er rimelige.'],
    ['Hun tager jobbet', 'hvis lønnen er høj nok.'],
    ['Vi besøger jer', 'hvis vi har tid i weekenden.'],
    ['Han ringer tilbage', 'hvis han har et øjeblik.'],
    ['De flytter til byen', 'hvis de finder en god lejlighed.'],
    ['Jeg siger det til ham', 'hvis du vil have det.'],
    ['Vi fejrer det stort', 'hvis holdet vinder.']
  ]},
  { conj: 'når', level: 'B1', rows: [
    ['Jeg bliver glad', 'når solen skinner.'],
    ['Hun synger altid', 'når hun laver mad.'],
    ['Vi mødes som regel', 'når der er ferie.'],
    ['Han bliver nervøs', 'når han skal tale foran andre.'],
    ['De besøger os ofte', 'når de er i byen.'],
    ['Jeg drikker te', 'når det er koldt udenfor.'],
    ['Hun smiler bredt', 'når børnene griner.'],
    ['Vi tager cyklen', 'når vejret er godt.'],
    ['Han ringer altid', 'når han lander i lufthavnen.'],
    ['De spiller kort', 'når de keder sig.'],
    ['Jeg låser døren', 'når jeg forlader huset.'],
    ['Hun læser avisen', 'når hun drikker morgenkaffe.'],
    ['Vi hygger os', 'når familien samles.'],
    ['Han stresser', 'når deadline nærmer sig.'],
    ['De holder pause', 'når de har arbejdet længe.']
  ]},
  { conj: 'mens', level: 'B2', rows: [
    ['Hun lyttede til musik', 'mens hun lavede mad.'],
    ['Jeg læste bogen', 'mens toget kørte mod byen.'],
    ['Han ventede udenfor', 'mens hun handlede ind.'],
    ['De talte sammen', 'mens børnene legede i haven.'],
    ['Vi så fjernsyn', 'mens det regnede udenfor.'],
    ['Hun skrev noter', 'mens læreren forklarede opgaven.'],
    ['Han sov', 'mens flyet fløj over Atlanten.'],
    ['Jeg tjekkede mails', 'mens kaffen blev varmet op.'],
    ['De gik en tur', 'mens solen gik ned.'],
    ['Hun passede huset', 'mens familien var på ferie.'],
    ['Vi arbejdede koncentreret', 'mens musikken spillede i baggrunden.'],
    ['Han tog noter', 'mens mødet stod på.'],
    ['De ventede tålmodigt', 'mens lægen undersøgte patienten.'],
    ['Jeg ryddede op', 'mens gæsterne ankom.'],
    ['Peter kan lide fodbold', 'mens hans søster foretrækker svømning.']
  ]},
  { conj: 'før', level: 'B2', rows: [
    ['Hun ringede til mig', 'før hun gik hjemmefra.'],
    ['Vi spiste morgenmad', 'før vi tog til lufthavnen.'],
    ['Han læste kontrakten grundigt', 'før han skrev under.'],
    ['De ryddede bordet', 'før gæsterne ankom.'],
    ['Jeg tjekkede vejret', 'før vi planlagde turen.'],
    ['Hun øvede sin tale mange gange', 'før konferencen begyndte.'],
    ['Vi betalte regningen', 'før fristen udløb.'],
    ['Han sagde farvel til alle', 'før han rejste.'],
    ['De pakkede bilen', 'før solen stod op.'],
    ['Jeg slukkede lyset', 'før jeg gik i seng.'],
    ['Hun læste bogen færdig', 'før filmen kom i biografen.'],
    ['Vi mødtes kort', 'før mødet officielt startede.'],
    ['Han tjekkede ind', 'før flyet lettede.'],
    ['De aftalte prisen', 'før kontrakten blev underskrevet.'],
    ['Jeg vandede blomsterne', 'før jeg tog på arbejde.']
  ]},
  { conj: 'efter at', level: 'B2', rows: [
    ['Hun følte sig lettet', 'efter at eksamenen var overstået.'],
    ['Vi tog hjem', 'efter at festen var slut.'],
    ['Han begyndte at træne igen', 'efter at han var kommet sig.'],
    ['De solgte huset', 'efter at børnene var flyttet hjemmefra.'],
    ['Jeg ringede til dig', 'efter at jeg havde læst beskeden.'],
    ['Hun skiftede job', 'efter at firmaet havde fyret halvdelen af staben.'],
    ['Vi rejste videre', 'efter at vi havde set museet færdigt.'],
    ['Han smilede bredt', 'efter at han havde hørt nyheden.'],
    ['De flyttede sammen', 'efter at de havde kendt hinanden i to år.'],
    ['Jeg følte mig tryg', 'efter at lægen havde undersøgt mig.'],
    ['Hun begyndte at studere', 'efter at hun havde arbejdet nogle år.'],
    ['Vi fik ro', 'efter at naboerne var flyttet.'],
    ['Han vendte tilbage til arbejdet', 'efter at ferien var slut.'],
    ['De genåbnede butikken', 'efter at renoveringen var færdig.'],
    ['Jeg lærte dansk hurtigere', 'efter at jeg havde flyttet til Danmark.']
  ]},
  { conj: 'selvom', level: 'C1', rows: [
    ['Hun tog på arbejde', 'selvom hun var træt.'],
    ['Vi gik en tur', 'selvom det regnede.'],
    ['Han spiste ikke morgenmad', 'selvom han var sulten.'],
    ['De tog af sted', 'selvom bilen var næsten tom for benzin.'],
    ['Jeg kunne ikke sove', 'selvom jeg var meget træt.'],
    ['Hun grinte', 'selvom situationen egentlig var alvorlig.'],
    ['Vi fortsatte mødet', 'selvom halvdelen ikke var dukket op.'],
    ['Han vandt løbet', 'selvom han havde skadet benet.'],
    ['De blev boende i byen', 'selvom huslejen steg hvert år.'],
    ['Jeg kunne ikke lide filmen', 'selvom alle andre roste den.'],
    ['Hun bestod eksamenen', 'selvom hun ikke havde læst ret meget.'],
    ['Vi holdt festen udenfor', 'selvom det blæste kraftigt.'],
    ['Han sagde ja til jobbet', 'selvom lønnen var lav.'],
    ['De blev gift', 'selvom familien var imod det.'],
    ['Jeg stolede på ham', 'selvom han havde løjet før.']
  ]}
];

var entries = [];
groups.forEach(function (g) {
  g.rows.forEach(function (r, i) {
    var main = r[0];
    var clause = r[1]; // starts with conjunction, ends with '.'
    var clauseNoDot = clause.slice(0, -1);
    var id = 'komma-' + g.conj.replace(/\s+/g, '-') + '-' + String(i + 1).padStart(2, '0');
    var startComma = main + ', ' + clause;
    var noStartComma = main + ' ' + clause;
    var textWithoutCommas = main + ' ' + clauseNoDot;
    // sanity: exactly one comma in startComma, none in noStartComma
    var commaCountStart = (startComma.match(/,/g) || []).length;
    var commaCountNo = (noStartComma.match(/,/g) || []).length;
    if (commaCountStart !== 1 || commaCountNo !== 0) {
      throw new Error('comma-count sanity failed for ' + id);
    }
    entries.push({
      id: id,
      level: g.level,
      mode: 'comma',
      text_without_commas: textWithoutCommas,
      accepted: {
        start_comma: [startComma],
        no_start_comma: [noStartComma]
      },
      note: noteFor(g.conj)
    });
  });
});

console.log('total entries:', entries.length);
fs.writeFileSync('tmp_skrive_m2_out.json', JSON.stringify(entries, null, 2), 'utf8');
