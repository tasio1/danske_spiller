// skrivekontrollen/data.js
// Skrivekontrollen datasets. Schema and targets: improvement/specs.md § 8.6-8.7.
// find_error (Mode 1) target 300; other modes still pending authoring.
(function (global) {
  'use strict';

  var FIND_ERROR = [
  {
    "id": "fe-dobbelt-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Det store huset ligger ved stranden.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "huset",
        "accepted_replacements": [
          "hus"
        ]
      }
    ],
    "corrected": "Det store hus ligger ved stranden.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"huset\" til \"hus\"."
  },
  {
    "id": "fe-dobbelt-02",
    "level": "B1",
    "mode": "find_error",
    "original": "Den gamle bilen holder foran skolen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "bilen",
        "accepted_replacements": [
          "bil"
        ]
      }
    ],
    "corrected": "Den gamle bil holder foran skolen.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"bilen\" til \"bil\"."
  },
  {
    "id": "fe-dobbelt-03",
    "level": "B1",
    "mode": "find_error",
    "original": "De nye bøgerne står på hylden.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "bøgerne",
        "accepted_replacements": [
          "bøger"
        ]
      }
    ],
    "corrected": "De nye bøger står på hylden.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"bøgerne\" til \"bøger\"."
  },
  {
    "id": "fe-dobbelt-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Det lille vinduet var åbent hele natten.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "vinduet",
        "accepted_replacements": [
          "vindue"
        ]
      }
    ],
    "corrected": "Det lille vindue var åbent hele natten.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"vinduet\" til \"vindue\"."
  },
  {
    "id": "fe-dobbelt-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Den smukke byen ligger ved kysten.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "byen",
        "accepted_replacements": [
          "by"
        ]
      }
    ],
    "corrected": "Den smukke by ligger ved kysten.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"byen\" til \"by\"."
  },
  {
    "id": "fe-dobbelt-06",
    "level": "B1",
    "mode": "find_error",
    "original": "Det søde barnet legede i haven.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "barnet",
        "accepted_replacements": [
          "barn"
        ]
      }
    ],
    "corrected": "Det søde barn legede i haven.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"barnet\" til \"barn\"."
  },
  {
    "id": "fe-dobbelt-07",
    "level": "B1",
    "mode": "find_error",
    "original": "De røde blomsterne dufter dejligt.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "blomsterne",
        "accepted_replacements": [
          "blomster"
        ]
      }
    ],
    "corrected": "De røde blomster dufter dejligt.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"blomsterne\" til \"blomster\"."
  },
  {
    "id": "fe-dobbelt-08",
    "level": "B1",
    "mode": "find_error",
    "original": "De modne æblerne faldt fra træet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "æblerne",
        "accepted_replacements": [
          "æbler"
        ]
      }
    ],
    "corrected": "De modne æbler faldt fra træet.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"æblerne\" til \"æbler\"."
  },
  {
    "id": "fe-dobbelt-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Den nye skolen ligger langt væk.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "skolen",
        "accepted_replacements": [
          "skole"
        ]
      }
    ],
    "corrected": "Den nye skole ligger langt væk.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"skolen\" til \"skole\"."
  },
  {
    "id": "fe-dobbelt-10",
    "level": "B1",
    "mode": "find_error",
    "original": "Det store problemet skal løses i dag.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "problemet",
        "accepted_replacements": [
          "problem"
        ]
      }
    ],
    "corrected": "Det store problem skal løses i dag.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"problemet\" til \"problem\"."
  },
  {
    "id": "fe-dobbelt-11",
    "level": "B2",
    "mode": "find_error",
    "original": "Det lange brevet lå på bordet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "brevet",
        "accepted_replacements": [
          "brev"
        ]
      }
    ],
    "corrected": "Det lange brev lå på bordet.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"brevet\" til \"brev\"."
  },
  {
    "id": "fe-dobbelt-12",
    "level": "B2",
    "mode": "find_error",
    "original": "Den gamle haven er fuld af ukrudt.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "haven",
        "accepted_replacements": [
          "have"
        ]
      }
    ],
    "corrected": "Den gamle have er fuld af ukrudt.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"haven\" til \"have\"."
  },
  {
    "id": "fe-dobbelt-13",
    "level": "B2",
    "mode": "find_error",
    "original": "Den sorte katten sover på sofaen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "katten",
        "accepted_replacements": [
          "kat"
        ]
      }
    ],
    "corrected": "Den sorte kat sover på sofaen.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"katten\" til \"kat\"."
  },
  {
    "id": "fe-dobbelt-14",
    "level": "B2",
    "mode": "find_error",
    "original": "De store hundene løb i parken.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "hundene",
        "accepted_replacements": [
          "hunde"
        ]
      }
    ],
    "corrected": "De store hunde løb i parken.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"hundene\" til \"hunde\"."
  },
  {
    "id": "fe-adj-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Det er et stor hus.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "stor",
        "accepted_replacements": [
          "stort"
        ]
      }
    ],
    "corrected": "Det er et stort hus.",
    "note": "Foranstillet adjektiv foran et intetkønsord i ental ubestemt form skal have endelsen -t."
  },
  {
    "id": "fe-adj-02",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så et gammel slot på turen.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "gammel",
        "accepted_replacements": [
          "gammelt"
        ]
      }
    ],
    "corrected": "Vi så et gammelt slot på turen.",
    "note": "\"Slot\" er et intetkønsord, så adjektivet i ubestemt ental skal have endelsen -t."
  },
  {
    "id": "fe-adj-03",
    "level": "B1",
    "mode": "find_error",
    "original": "Det var en dyrt rejse.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "dyrt",
        "accepted_replacements": [
          "dyr"
        ]
      }
    ],
    "corrected": "Det var en dyr rejse.",
    "note": "\"Rejse\" er et fælleskønsord (en-ord), så adjektivet i ubestemt ental skal stå uden endelse."
  },
  {
    "id": "fe-adj-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun har en hurtigt bil.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "hurtigt",
        "accepted_replacements": [
          "hurtig"
        ]
      }
    ],
    "corrected": "Hun har en hurtig bil.",
    "note": "\"Bil\" er et fælleskønsord, så adjektivet skal stå i grundform uden -t."
  },
  {
    "id": "fe-adj-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi mangler mange god idéer.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "god",
        "accepted_replacements": [
          "gode"
        ]
      }
    ],
    "corrected": "Vi mangler mange gode idéer.",
    "note": "Adjektivet foran et navneord i flertal skal have endelsen -e."
  },
  {
    "id": "fe-adj-06",
    "level": "B1",
    "mode": "find_error",
    "original": "Der var mange glad børn til festen.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "glad",
        "accepted_replacements": [
          "glade"
        ]
      }
    ],
    "corrected": "Der var mange glade børn til festen.",
    "note": "Adjektivet foran et flertalsnavneord skal have endelsen -e."
  },
  {
    "id": "fe-adj-07",
    "level": "B2",
    "mode": "find_error",
    "original": "Han havde to lille børn.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "lille",
        "accepted_replacements": [
          "små"
        ]
      }
    ],
    "corrected": "Han havde to små børn.",
    "note": "\"Lille\" har en uregelmæssig flertalsform: i flertal hedder det \"små\", ikke \"lille\"."
  },
  {
    "id": "fe-adj-08",
    "level": "B2",
    "mode": "find_error",
    "original": "Kollegerne er meget dygtig.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "dygtig.",
        "accepted_replacements": [
          "dygtige."
        ]
      }
    ],
    "corrected": "Kollegerne er meget dygtige.",
    "note": "Adjektivet står i udsagnsled (prædikativt) til et flertalssubjekt og skal derfor have endelsen -e."
  },
  {
    "id": "fe-adj-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Bilerne var rød.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "rød.",
        "accepted_replacements": [
          "røde."
        ]
      }
    ],
    "corrected": "Bilerne var røde.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"bilerne\" og skal derfor have endelsen -e."
  },
  {
    "id": "fe-adj-10",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi købte et billigt bord og to billig stole.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "billig",
        "accepted_replacements": [
          "billige"
        ]
      }
    ],
    "corrected": "Vi købte et billigt bord og to billige stole.",
    "note": "Adjektivet foran et flertalsnavneord (\"stole\") skal have endelsen -e."
  },
  {
    "id": "fe-adj-11",
    "level": "B2",
    "mode": "find_error",
    "original": "Hendes nye kjole er smuk, men dyrt.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "dyrt.",
        "accepted_replacements": [
          "dyr."
        ]
      }
    ],
    "corrected": "Hendes nye kjole er smuk, men dyr.",
    "note": "\"Kjole\" er et fælleskønsord, så det prædikative adjektiv skal stå uden -t."
  },
  {
    "id": "fe-adj-12",
    "level": "B2",
    "mode": "find_error",
    "original": "Æblerne i haven er modent.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "modent.",
        "accepted_replacements": [
          "modne."
        ]
      }
    ],
    "corrected": "Æblerne i haven er modne.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"æblerne\" og skal derfor stå i flertalsform."
  },
  {
    "id": "fe-adj-13",
    "level": "B1",
    "mode": "find_error",
    "original": "Det var et spændende og lærerig foredrag.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "lærerig",
        "accepted_replacements": [
          "lærerigt"
        ]
      }
    ],
    "corrected": "Det var et spændende og lærerigt foredrag.",
    "note": "\"Foredrag\" er et intetkønsord, så adjektivet i ubestemt ental skal have endelsen -t."
  },
  {
    "id": "fe-adj-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Vores nabo har tre sød katte.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "sød",
        "accepted_replacements": [
          "søde"
        ]
      }
    ],
    "corrected": "Vores nabo har tre søde katte.",
    "note": "Adjektivet foran et flertalsnavneord skal have endelsen -e."
  },
  {
    "id": "fe-tense-01",
    "level": "B1",
    "mode": "find_error",
    "original": "I går spiser jeg morgenmad klokken syv.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "spiser",
        "accepted_replacements": [
          "spiste"
        ]
      }
    ],
    "corrected": "I går spiste jeg morgenmad klokken syv.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"spiser\" til \"spiste\"."
  },
  {
    "id": "fe-tense-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Da jeg var barn, bor jeg i Aarhus.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "bor",
        "accepted_replacements": [
          "boede"
        ]
      }
    ],
    "corrected": "Da jeg var barn, boede jeg i Aarhus.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"bor\" til \"boede\"."
  },
  {
    "id": "fe-tense-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun arbejdede på kontoret og laver kaffe til alle.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "laver",
        "accepted_replacements": [
          "lavede"
        ]
      }
    ],
    "corrected": "Hun arbejdede på kontoret og lavede kaffe til alle.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"laver\" til \"lavede\"."
  },
  {
    "id": "fe-tense-06",
    "level": "B1",
    "mode": "find_error",
    "original": "I morges stod jeg tidligt op og spiser en banan.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "spiser",
        "accepted_replacements": [
          "spiste"
        ]
      }
    ],
    "corrected": "I morges stod jeg tidligt op og spiste en banan.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"spiser\" til \"spiste\"."
  },
  {
    "id": "fe-tense-07",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi gik en tur, og bagefter spiller vi kort.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "spiller",
        "accepted_replacements": [
          "spillede"
        ]
      }
    ],
    "corrected": "Vi gik en tur, og bagefter spillede vi kort.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"spiller\" til \"spillede\"."
  },
  {
    "id": "fe-tense-09",
    "level": "B2",
    "mode": "find_error",
    "original": "Sidste sommer rejste vi til Italien og besøger mange museer.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "besøger",
        "accepted_replacements": [
          "besøgte"
        ]
      }
    ],
    "corrected": "Sidste sommer rejste vi til Italien og besøgte mange museer.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"besøger\" til \"besøgte\"."
  },
  {
    "id": "fe-tense-10",
    "level": "B2",
    "mode": "find_error",
    "original": "Min far arbejdede som lærer i tyve år, før han bliver pensioneret.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 10,
        "original": "bliver",
        "accepted_replacements": [
          "blev"
        ]
      }
    ],
    "corrected": "Min far arbejdede som lærer i tyve år, før han blev pensioneret.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"bliver\" til \"blev\"."
  },
  {
    "id": "fe-tense-11",
    "level": "B1",
    "mode": "find_error",
    "original": "Da bussen endelig kom, stiger alle passagerer på.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "stiger",
        "accepted_replacements": [
          "steg"
        ]
      }
    ],
    "corrected": "Da bussen endelig kom, steg alle passagerer på.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"stiger\" til \"steg\"."
  },
  {
    "id": "fe-tense-12",
    "level": "B2",
    "mode": "find_error",
    "original": "I 1990'erne flyttede mange danskere til byerne og finder nyt arbejde.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "finder",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "I 1990'erne flyttede mange danskere til byerne og fandt nyt arbejde.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"finder\" til \"fandt\"."
  },
  {
    "id": "fe-tense-13",
    "level": "B2",
    "mode": "find_error",
    "original": "Han studerede jura i fem år og arbejder derefter som advokat i ti år.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "arbejder",
        "accepted_replacements": [
          "arbejdede"
        ]
      }
    ],
    "corrected": "Han studerede jura i fem år og arbejdede derefter som advokat i ti år.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"arbejder\" til \"arbejdede\"."
  },
  {
    "id": "fe-tense-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi havde travlt hele ugen, så vi glemmer at ringe til dig.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "glemmer",
        "accepted_replacements": [
          "glemte"
        ]
      }
    ],
    "corrected": "Vi havde travlt hele ugen, så vi glemte at ringe til dig.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"glemmer\" til \"glemte\"."
  },
  {
    "id": "fe-tense-15",
    "level": "B2",
    "mode": "find_error",
    "original": "Efter krigen vendte mange soldater hjem og begynder et nyt liv.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "begynder",
        "accepted_replacements": [
          "begyndte"
        ]
      }
    ],
    "corrected": "Efter krigen vendte mange soldater hjem og begyndte et nyt liv.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"begynder\" til \"begyndte\"."
  },
  {
    "id": "fe-tense-02",
    "level": "B2",
    "mode": "find_error",
    "original": "Jeg har besøgt min bedstemor i sidste uge.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har besøgt",
        "accepted_replacements": [
          "besøgte"
        ]
      }
    ],
    "corrected": "Jeg besøgte min bedstemor i sidste uge.",
    "note": "Et bestemt tidspunkt i fortiden (\"i sidste uge\") kræver datid, ikke førnutid."
  },
  {
    "id": "fe-tense-03",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi har boet i Odense for to år siden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har boet",
        "accepted_replacements": [
          "boede"
        ]
      }
    ],
    "corrected": "Vi boede i Odense for to år siden.",
    "note": "Et bestemt tidspunkt i fortiden (\"for to år siden\") kræver datid, ikke førnutid."
  },
  {
    "id": "fe-tense-08",
    "level": "C1",
    "mode": "find_error",
    "original": "Han sagde, at han kommer for sent i går.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "kommer",
        "accepted_replacements": [
          "kom"
        ]
      }
    ],
    "corrected": "Han sagde, at han kom for sent i går.",
    "note": "I genfortalt tale om en afsluttet handling med et fortidsmarkør (\"i går\") skal verbet stå i datid."
  },
  {
    "id": "fe-wo-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg tror, at han kommer ikke i dag.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "kommer ikke",
        "accepted_replacements": [
          "ikke kommer"
        ]
      }
    ],
    "corrected": "Jeg tror, at han ikke kommer i dag.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kommer ikke\" til \"ikke kommer\"."
  },
  {
    "id": "fe-wo-02",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun sagde, at hun har aldrig set filmen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "har aldrig",
        "accepted_replacements": [
          "aldrig har"
        ]
      }
    ],
    "corrected": "Hun sagde, at hun aldrig har set filmen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"har aldrig\" til \"aldrig har\"."
  },
  {
    "id": "fe-wo-03",
    "level": "B2",
    "mode": "find_error",
    "original": "Fordi det regner altid om vinteren her, tager jeg altid en paraply med.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "regner altid",
        "accepted_replacements": [
          "altid regner"
        ]
      }
    ],
    "corrected": "Fordi det altid regner om vinteren her, tager jeg altid en paraply med.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"regner altid\" til \"altid regner\"."
  },
  {
    "id": "fe-wo-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Han spurgte, om jeg kunne ikke komme til festen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "kunne ikke",
        "accepted_replacements": [
          "ikke kunne"
        ]
      }
    ],
    "corrected": "Han spurgte, om jeg ikke kunne komme til festen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kunne ikke\" til \"ikke kunne\"."
  },
  {
    "id": "fe-wo-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg er ked af, at du kan ikke komme.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "kan ikke",
        "accepted_replacements": [
          "ikke kan"
        ]
      }
    ],
    "corrected": "Jeg er ked af, at du ikke kan komme.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kan ikke\" til \"ikke kan\"."
  },
  {
    "id": "fe-wo-06",
    "level": "B1",
    "mode": "find_error",
    "original": "Han ved godt, at hun vil ikke acceptere det.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "vil ikke",
        "accepted_replacements": [
          "ikke vil"
        ]
      }
    ],
    "corrected": "Han ved godt, at hun ikke vil acceptere det.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"vil ikke\" til \"ikke vil\"."
  },
  {
    "id": "fe-wo-07",
    "level": "B2",
    "mode": "find_error",
    "original": "Fordi vejret var altid dårligt den vinter, tog vi bussen i stedet for cyklen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "var altid",
        "accepted_replacements": [
          "altid var"
        ]
      }
    ],
    "corrected": "Fordi vejret altid var dårligt den vinter, tog vi bussen i stedet for cyklen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"var altid\" til \"altid var\"."
  },
  {
    "id": "fe-wo-08",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun fortalte, at børnene spiste aldrig grøntsager uden protest.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "spiste aldrig",
        "accepted_replacements": [
          "aldrig spiste"
        ]
      }
    ],
    "corrected": "Hun fortalte, at børnene aldrig spiste grøntsager uden protest.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"spiste aldrig\" til \"aldrig spiste\"."
  },
  {
    "id": "fe-wo-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Lærerne undrede sig over, at eleverne forstod ikke opgaven.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "forstod ikke",
        "accepted_replacements": [
          "ikke forstod"
        ]
      }
    ],
    "corrected": "Lærerne undrede sig over, at eleverne ikke forstod opgaven.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"forstod ikke\" til \"ikke forstod\"."
  },
  {
    "id": "fe-wo-10",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg er bange for, at vi kommer for sent, hvis bussen kører ikke nu.",
    "error_spans": [
      {
        "start_token": 11,
        "end_token": 12,
        "original": "kører ikke",
        "accepted_replacements": [
          "ikke kører"
        ]
      }
    ],
    "corrected": "Jeg er bange for, at vi kommer for sent, hvis bussen ikke kører nu.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kører ikke\" til \"ikke kører\"."
  },
  {
    "id": "fe-wo-11",
    "level": "B2",
    "mode": "find_error",
    "original": "Det er rart, at du vil gerne hjælpe mig med flytningen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "vil gerne",
        "accepted_replacements": [
          "gerne vil"
        ]
      }
    ],
    "corrected": "Det er rart, at du gerne vil hjælpe mig med flytningen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"vil gerne\" til \"gerne vil\"."
  },
  {
    "id": "fe-wo-12",
    "level": "B1",
    "mode": "find_error",
    "original": "Chefen bemærkede, at projektet gik ikke som planlagt.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "gik ikke",
        "accepted_replacements": [
          "ikke gik"
        ]
      }
    ],
    "corrected": "Chefen bemærkede, at projektet ikke gik som planlagt.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"gik ikke\" til \"ikke gik\"."
  },
  {
    "id": "fe-wo-13",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun indrømmede, at hun havde jo ret hele tiden.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "havde jo",
        "accepted_replacements": [
          "jo havde"
        ]
      }
    ],
    "corrected": "Hun indrømmede, at hun jo havde ret hele tiden.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"havde jo\" til \"jo havde\"."
  },
  {
    "id": "fe-wo-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi var overraskede over, at toget ankom ikke til tiden.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "ankom ikke",
        "accepted_replacements": [
          "ikke ankom"
        ]
      }
    ],
    "corrected": "Vi var overraskede over, at toget ikke ankom til tiden.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"ankom ikke\" til \"ikke ankom\"."
  },
  {
    "id": "fe-wo-15",
    "level": "B1",
    "mode": "find_error",
    "original": "Det undrer mig, at han svarede ikke på mine beskeder.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "svarede ikke",
        "accepted_replacements": [
          "ikke svarede"
        ]
      }
    ],
    "corrected": "Det undrer mig, at han ikke svarede på mine beskeder.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"svarede ikke\" til \"ikke svarede\"."
  },
  {
    "id": "fe-wo-16",
    "level": "B1",
    "mode": "find_error",
    "original": "Han forklarede, at kunderne kunne ikke lide den nye emballage.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "kunne ikke",
        "accepted_replacements": [
          "ikke kunne"
        ]
      }
    ],
    "corrected": "Han forklarede, at kunderne ikke kunne lide den nye emballage.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kunne ikke\" til \"ikke kunne\"."
  },
  {
    "id": "fe-inf-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg vil at rejse til Spanien næste år.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "vil at rejse",
        "accepted_replacements": [
          "vil rejse"
        ]
      }
    ],
    "corrected": "Jeg vil rejse til Spanien næste år.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"vil at rejse\" til \"vil rejse\"."
  },
  {
    "id": "fe-inf-02",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun glemte ringe til sin mor.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "glemte ringe",
        "accepted_replacements": [
          "glemte at ringe"
        ]
      }
    ],
    "corrected": "Hun glemte at ringe til sin mor.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"glemte ringe\" til \"glemte at ringe\"."
  },
  {
    "id": "fe-inf-03",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi skal at mødes klokken ti.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "skal at mødes",
        "accepted_replacements": [
          "skal mødes"
        ]
      }
    ],
    "corrected": "Vi skal mødes klokken ti.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"skal at mødes\" til \"skal mødes\"."
  },
  {
    "id": "fe-inf-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Han prøvede finde et nyt job i flere måneder.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "prøvede finde",
        "accepted_replacements": [
          "prøvede at finde"
        ]
      }
    ],
    "corrected": "Han prøvede at finde et nyt job i flere måneder.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"prøvede finde\" til \"prøvede at finde\"."
  },
  {
    "id": "fe-inf-05",
    "level": "B2",
    "mode": "find_error",
    "original": "De håber kunne besøge os til sommer.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "håber kunne",
        "accepted_replacements": [
          "håber at kunne"
        ]
      }
    ],
    "corrected": "De håber at kunne besøge os til sommer.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"håber kunne\" til \"håber at kunne\"."
  },
  {
    "id": "fe-inf-06",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg er nødt til gå nu.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 4,
        "original": "nødt til gå",
        "accepted_replacements": [
          "nødt til at gå"
        ]
      }
    ],
    "corrected": "Jeg er nødt til at gå nu.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"nødt til gå\" til \"nødt til at gå\"."
  },
  {
    "id": "fe-inf-07",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun har lyst til se den nye film.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 4,
        "original": "lyst til se",
        "accepted_replacements": [
          "lyst til at se"
        ]
      }
    ],
    "corrected": "Hun har lyst til at se den nye film.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"lyst til se\" til \"lyst til at se\"."
  },
  {
    "id": "fe-inf-08",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi kan at svømme i søen om sommeren.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "kan at svømme",
        "accepted_replacements": [
          "kan svømme"
        ]
      }
    ],
    "corrected": "Vi kan svømme i søen om sommeren.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"kan at svømme\" til \"kan svømme\"."
  },
  {
    "id": "fe-inf-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Han besluttede rejse alene.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "besluttede rejse",
        "accepted_replacements": [
          "besluttede at rejse"
        ]
      }
    ],
    "corrected": "Han besluttede at rejse alene.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"besluttede rejse\" til \"besluttede at rejse\"."
  },
  {
    "id": "fe-inf-10",
    "level": "B1",
    "mode": "find_error",
    "original": "Må jeg at låne din bog?",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "at låne",
        "accepted_replacements": [
          "låne"
        ]
      }
    ],
    "corrected": "Må jeg låne din bog?",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"at låne\" til \"låne\"."
  },
  {
    "id": "fe-inf-11",
    "level": "B2",
    "mode": "find_error",
    "original": "De plejer spise morgenmad sammen hver søndag.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "plejer spise",
        "accepted_replacements": [
          "plejer at spise"
        ]
      }
    ],
    "corrected": "De plejer at spise morgenmad sammen hver søndag.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"plejer spise\" til \"plejer at spise\"."
  },
  {
    "id": "fe-inf-12",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi bør at tjekke vejret, før vi tager afsted.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "bør at tjekke",
        "accepted_replacements": [
          "bør tjekke"
        ]
      }
    ],
    "corrected": "Vi bør tjekke vejret, før vi tager afsted.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"bør at tjekke\" til \"bør tjekke\"."
  },
  {
    "id": "fe-pass-01",
    "level": "B2",
    "mode": "find_error",
    "original": "Huset bygges i 1950.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "bygges",
        "accepted_replacements": [
          "blev bygget"
        ]
      }
    ],
    "corrected": "Huset blev bygget i 1950.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"bygges\" til \"blev bygget\"."
  },
  {
    "id": "fe-pass-02",
    "level": "B2",
    "mode": "find_error",
    "original": "Broen åbnes i 1935 efter fem års arbejde.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "åbnes",
        "accepted_replacements": [
          "blev åbnet"
        ]
      }
    ],
    "corrected": "Broen blev åbnet i 1935 efter fem års arbejde.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"åbnes\" til \"blev åbnet\"."
  },
  {
    "id": "fe-pass-03",
    "level": "B2",
    "mode": "find_error",
    "original": "Maleriet stjæles fra museet i 1972 og er aldrig fundet igen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "stjæles",
        "accepted_replacements": [
          "blev stjålet"
        ]
      }
    ],
    "corrected": "Maleriet blev stjålet fra museet i 1972 og er aldrig fundet igen.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"stjæles\" til \"blev stjålet\"."
  },
  {
    "id": "fe-pass-04",
    "level": "B2",
    "mode": "find_error",
    "original": "Skolen grundlægges i 1890 af en lokal købmand.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "grundlægges",
        "accepted_replacements": [
          "blev grundlagt"
        ]
      }
    ],
    "corrected": "Skolen blev grundlagt i 1890 af en lokal købmand.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"grundlægges\" til \"blev grundlagt\"."
  },
  {
    "id": "fe-pass-05",
    "level": "C1",
    "mode": "find_error",
    "original": "Loven vedtages i 2005 efter lang debat i Folketinget.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "vedtages",
        "accepted_replacements": [
          "blev vedtaget"
        ]
      }
    ],
    "corrected": "Loven blev vedtaget i 2005 efter lang debat i Folketinget.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"vedtages\" til \"blev vedtaget\"."
  },
  {
    "id": "fe-pass-06",
    "level": "B2",
    "mode": "find_error",
    "original": "Fabrikken lukkes i 1998, og mange mistede deres arbejde.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "lukkes",
        "accepted_replacements": [
          "blev lukket"
        ]
      }
    ],
    "corrected": "Fabrikken blev lukket i 1998, og mange mistede deres arbejde.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"lukkes\" til \"blev lukket\"."
  },
  {
    "id": "fe-pass-07",
    "level": "B2",
    "mode": "find_error",
    "original": "Bogen oversættes til dansk i 1963 for første gang.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "oversættes",
        "accepted_replacements": [
          "blev oversat"
        ]
      }
    ],
    "corrected": "Bogen blev oversat til dansk i 1963 for første gang.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"oversættes\" til \"blev oversat\"."
  },
  {
    "id": "fe-pass-08",
    "level": "B2",
    "mode": "find_error",
    "original": "Slottet renoveres i 1920'erne efter en brand.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "renoveres",
        "accepted_replacements": [
          "blev renoveret"
        ]
      }
    ],
    "corrected": "Slottet blev renoveret i 1920'erne efter en brand.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"renoveres\" til \"blev renoveret\"."
  },
  {
    "id": "fe-pass-09",
    "level": "C1",
    "mode": "find_error",
    "original": "Kirken indvies i 1888 i overværelse af kongen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "indvies",
        "accepted_replacements": [
          "blev indviet"
        ]
      }
    ],
    "corrected": "Kirken blev indviet i 1888 i overværelse af kongen.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"indvies\" til \"blev indviet\"."
  },
  {
    "id": "fe-pass-10",
    "level": "B2",
    "mode": "find_error",
    "original": "Virksomheden grundlægges i 1947 af to brødre.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "grundlægges",
        "accepted_replacements": [
          "blev grundlagt"
        ]
      }
    ],
    "corrected": "Virksomheden blev grundlagt i 1947 af to brødre.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"grundlægges\" til \"blev grundlagt\"."
  },
  {
    "id": "fe-pass-11",
    "level": "C1",
    "mode": "find_error",
    "original": "Jernbanen anlægges i 1870'erne gennem hele landet.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "anlægges",
        "accepted_replacements": [
          "blev anlagt"
        ]
      }
    ],
    "corrected": "Jernbanen blev anlagt i 1870'erne gennem hele landet.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"anlægges\" til \"blev anlagt\"."
  },
  {
    "id": "fe-pass-12",
    "level": "B2",
    "mode": "find_error",
    "original": "Statuen rejses i 1910 til minde om krigens ofre.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "rejses",
        "accepted_replacements": [
          "blev rejst"
        ]
      }
    ],
    "corrected": "Statuen blev rejst i 1910 til minde om krigens ofre.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"rejses\" til \"blev rejst\"."
  },
  {
    "id": "fe-quant-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Der var meget mennesker til koncerten i går.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget mennesker",
        "accepted_replacements": [
          "mange mennesker"
        ]
      }
    ],
    "corrected": "Der var mange mennesker til koncerten i går.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-02",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg har lidt venner her i byen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt venner",
        "accepted_replacements": [
          "få venner"
        ]
      }
    ],
    "corrected": "Jeg har få venner her i byen.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-03",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun drak meget kopper kaffe i morges.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget kopper",
        "accepted_replacements": [
          "mange kopper"
        ]
      }
    ],
    "corrected": "Hun drak mange kopper kaffe i morges.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi har kun lidt problemer med den nye maskine.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "lidt problemer",
        "accepted_replacements": [
          "få problemer"
        ]
      }
    ],
    "corrected": "Vi har kun få problemer med den nye maskine.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Der er meget biler på vejen i dag.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget biler",
        "accepted_replacements": [
          "mange biler"
        ]
      }
    ],
    "corrected": "Der er mange biler på vejen i dag.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-06",
    "level": "B1",
    "mode": "find_error",
    "original": "Han har lidt erfaringer inden for faget.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt erfaringer",
        "accepted_replacements": [
          "få erfaringer"
        ]
      }
    ],
    "corrected": "Han har få erfaringer inden for faget.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-07",
    "level": "B1",
    "mode": "find_error",
    "original": "Der blev solgt meget billetter til showet.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "meget billetter",
        "accepted_replacements": [
          "mange billetter"
        ]
      }
    ],
    "corrected": "Der blev solgt mange billetter til showet.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-08",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi mødte lidt mennesker, som kunne hjælpe os.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt mennesker,",
        "accepted_replacements": [
          "få mennesker,"
        ]
      }
    ],
    "corrected": "Vi mødte få mennesker, som kunne hjælpe os.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Byen har meget indbyggere sammenlignet med nabobyen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget indbyggere",
        "accepted_replacements": [
          "mange indbyggere"
        ]
      }
    ],
    "corrected": "Byen har mange indbyggere sammenlignet med nabobyen.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-10",
    "level": "B1",
    "mode": "find_error",
    "original": "Der er desværre lidt muligheder for at parkere her.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "lidt muligheder",
        "accepted_replacements": [
          "få muligheder"
        ]
      }
    ],
    "corrected": "Der er desværre få muligheder for at parkere her.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-11",
    "level": "B1",
    "mode": "find_error",
    "original": "Virksomheden ansatte meget medarbejdere sidste år.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget medarbejdere",
        "accepted_replacements": [
          "mange medarbejdere"
        ]
      }
    ],
    "corrected": "Virksomheden ansatte mange medarbejdere sidste år.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-12",
    "level": "B1",
    "mode": "find_error",
    "original": "Der kom lidt gæster til festen, end vi havde ventet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt gæster",
        "accepted_replacements": [
          "få gæster"
        ]
      }
    ],
    "corrected": "Der kom få gæster til festen, end vi havde ventet.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-pron-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Det er en hemmelighed mellem du og jeg.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 7,
        "original": "du og jeg.",
        "accepted_replacements": [
          "dig og mig."
        ]
      }
    ],
    "corrected": "Det er en hemmelighed mellem dig og mig.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"du og jeg\" til \"dig og mig\"."
  },
  {
    "id": "fe-pron-02",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun gav gaven til hun og jeg.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 6,
        "original": "hun og jeg.",
        "accepted_replacements": [
          "hende og mig."
        ]
      }
    ],
    "corrected": "Hun gav gaven til hende og mig.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"hun og jeg\" til \"hende og mig\"."
  },
  {
    "id": "fe-pron-03",
    "level": "B1",
    "mode": "find_error",
    "original": "Kan du komme med mig og han i morgen?",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 6,
        "original": "mig og han",
        "accepted_replacements": [
          "mig og ham"
        ]
      }
    ],
    "corrected": "Kan du komme med mig og ham i morgen?",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"mig og han\" til \"mig og ham\"."
  },
  {
    "id": "fe-pron-04",
    "level": "B2",
    "mode": "find_error",
    "original": "Dem og vi skal mødes på torsdag.",
    "error_spans": [
      {
        "start_token": 0,
        "end_token": 2,
        "original": "Dem og vi",
        "accepted_replacements": [
          "De og vi"
        ]
      }
    ],
    "corrected": "De og vi skal mødes på torsdag.",
    "note": "Pronomenet er en del af sætningens subjekt og skal derfor stå i grundform; derfor rettes \"Dem og vi\" til \"De og vi\"."
  },
  {
    "id": "fe-pron-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så frem til at rejse med de på ferien.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "med de",
        "accepted_replacements": [
          "med dem"
        ]
      }
    ],
    "corrected": "Vi så frem til at rejse med dem på ferien.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"med de\" til \"med dem\"."
  },
  {
    "id": "fe-pron-06",
    "level": "B1",
    "mode": "find_error",
    "original": "Lærerne roste han for sin indsats.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "roste han",
        "accepted_replacements": [
          "roste ham"
        ]
      }
    ],
    "corrected": "Lærerne roste ham for sin indsats.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"roste han\" til \"roste ham\"."
  },
  {
    "id": "fe-pron-07",
    "level": "B1",
    "mode": "find_error",
    "original": "Chefen bad hun om at blive lidt længere.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "bad hun",
        "accepted_replacements": [
          "bad hende"
        ]
      }
    ],
    "corrected": "Chefen bad hende om at blive lidt længere.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"bad hun\" til \"bad hende\"."
  },
  {
    "id": "fe-pron-08",
    "level": "B1",
    "mode": "find_error",
    "original": "Naboerne inviterede vi til deres fest i weekenden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "inviterede vi",
        "accepted_replacements": [
          "inviterede os"
        ]
      }
    ],
    "corrected": "Naboerne inviterede os til deres fest i weekenden.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"inviterede vi\" til \"inviterede os\"."
  },
  {
    "id": "fe-punct-01",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Jeg kommer snart\" sagde hun.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "snart\"",
        "accepted_replacements": [
          "snart,\""
        ]
      }
    ],
    "corrected": "\"Jeg kommer snart,\" sagde hun.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"snart\"\" til \"snart,\"\"."
  },
  {
    "id": "fe-punct-02",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Kom nu\" råbte han utålmodigt.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "nu\"",
        "accepted_replacements": [
          "nu,\""
        ]
      }
    ],
    "corrected": "\"Kom nu,\" råbte han utålmodigt.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"nu\"\" til \"nu,\"\"."
  },
  {
    "id": "fe-punct-03",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Vi skal mødes i morgen\" skrev hun i beskeden.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "morgen\"",
        "accepted_replacements": [
          "morgen,\""
        ]
      }
    ],
    "corrected": "\"Vi skal mødes i morgen,\" skrev hun i beskeden.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"morgen\"\" til \"morgen,\"\"."
  },
  {
    "id": "fe-punct-04",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Det er ikke sandt\" protesterede drengen.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "sandt\"",
        "accepted_replacements": [
          "sandt,\""
        ]
      }
    ],
    "corrected": "\"Det er ikke sandt,\" protesterede drengen.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"sandt\"\" til \"sandt,\"\"."
  },
  {
    "id": "fe-punct-05",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Jeg elsker denne by\" sagde turisten begejstret.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "by\"",
        "accepted_replacements": [
          "by,\""
        ]
      }
    ],
    "corrected": "\"Jeg elsker denne by,\" sagde turisten begejstret.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"by\"\" til \"by,\"\"."
  },
  {
    "id": "fe-punct-06",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Vent lidt\" bad hun stille.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "lidt\"",
        "accepted_replacements": [
          "lidt,\""
        ]
      }
    ],
    "corrected": "\"Vent lidt,\" bad hun stille.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"lidt\"\" til \"lidt,\"\"."
  },
  {
    "id": "fe-dobbelt-15",
    "level": "B1",
    "mode": "find_error",
    "original": "Den spændende bogen ligger på bordet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "bogen",
        "accepted_replacements": [
          "bog"
        ]
      }
    ],
    "corrected": "Den spændende bog ligger på bordet.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"bogen\" til \"bog\"."
  },
  {
    "id": "fe-dobbelt-16",
    "level": "B1",
    "mode": "find_error",
    "original": "Den gamle stolen stod i hjørnet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "stolen",
        "accepted_replacements": [
          "stol"
        ]
      }
    ],
    "corrected": "Den gamle stol stod i hjørnet.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"stolen\" til \"stol\"."
  },
  {
    "id": "fe-dobbelt-17",
    "level": "B2",
    "mode": "find_error",
    "original": "Den nye computeren virker ikke.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "computeren",
        "accepted_replacements": [
          "computer"
        ]
      }
    ],
    "corrected": "Den nye computer virker ikke.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"computeren\" til \"computer\"."
  },
  {
    "id": "fe-dobbelt-18",
    "level": "B2",
    "mode": "find_error",
    "original": "Den dyre telefonen gik i stykker.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "telefonen",
        "accepted_replacements": [
          "telefon"
        ]
      }
    ],
    "corrected": "Den dyre telefon gik i stykker.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"telefonen\" til \"telefon\"."
  },
  {
    "id": "fe-dobbelt-19",
    "level": "B2",
    "mode": "find_error",
    "original": "Den populære restauranten var fuld i aftes.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "restauranten",
        "accepted_replacements": [
          "restaurant"
        ]
      }
    ],
    "corrected": "Den populære restaurant var fuld i aftes.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"restauranten\" til \"restaurant\"."
  },
  {
    "id": "fe-dobbelt-20",
    "level": "B1",
    "mode": "find_error",
    "original": "Den lange vejen fører til byen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "vejen",
        "accepted_replacements": [
          "vej"
        ]
      }
    ],
    "corrected": "Den lange vej fører til byen.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"vejen\" til \"vej\"."
  },
  {
    "id": "fe-dobbelt-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Den store parken ligger midt i byen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "parken",
        "accepted_replacements": [
          "park"
        ]
      }
    ],
    "corrected": "Den store park ligger midt i byen.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"parken\" til \"park\"."
  },
  {
    "id": "fe-dobbelt-22",
    "level": "B2",
    "mode": "find_error",
    "original": "Den dybe søen fryser til om vinteren.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "søen",
        "accepted_replacements": [
          "sø"
        ]
      }
    ],
    "corrected": "Den dybe sø fryser til om vinteren.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"søen\" til \"sø\"."
  },
  {
    "id": "fe-dobbelt-23",
    "level": "B2",
    "mode": "find_error",
    "original": "Den tætte skoven strækker sig langt mod nord.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "skoven",
        "accepted_replacements": [
          "skov"
        ]
      }
    ],
    "corrected": "Den tætte skov strækker sig langt mod nord.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"skoven\" til \"skov\"."
  },
  {
    "id": "fe-dobbelt-24",
    "level": "B1",
    "mode": "find_error",
    "original": "Den lille lejligheden ligger på tredje sal.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "lejligheden",
        "accepted_replacements": [
          "lejlighed"
        ]
      }
    ],
    "corrected": "Den lille lejlighed ligger på tredje sal.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"lejligheden\" til \"lejlighed\"."
  },
  {
    "id": "fe-dobbelt-25",
    "level": "B2",
    "mode": "find_error",
    "original": "Den hyggelige caféen serverer god kaffe.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "caféen",
        "accepted_replacements": [
          "café"
        ]
      }
    ],
    "corrected": "Den hyggelige café serverer god kaffe.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"caféen\" til \"café\"."
  },
  {
    "id": "fe-dobbelt-26",
    "level": "B1",
    "mode": "find_error",
    "original": "Den gamle kirken ligger midt i landsbyen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "kirken",
        "accepted_replacements": [
          "kirke"
        ]
      }
    ],
    "corrected": "Den gamle kirke ligger midt i landsbyen.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"kirken\" til \"kirke\"."
  },
  {
    "id": "fe-dobbelt-27",
    "level": "B2",
    "mode": "find_error",
    "original": "Den smalle broen går over floden.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "broen",
        "accepted_replacements": [
          "bro"
        ]
      }
    ],
    "corrected": "Den smalle bro går over floden.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"broen\" til \"bro\"."
  },
  {
    "id": "fe-dobbelt-28",
    "level": "B1",
    "mode": "find_error",
    "original": "Den travle gaden er fuld af butikker.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "gaden",
        "accepted_replacements": [
          "gade"
        ]
      }
    ],
    "corrected": "Den travle gade er fuld af butikker.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"gaden\" til \"gade\"."
  },
  {
    "id": "fe-dobbelt-29",
    "level": "B2",
    "mode": "find_error",
    "original": "Den lille butikken sælger kun økologiske varer.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "butikken",
        "accepted_replacements": [
          "butik"
        ]
      }
    ],
    "corrected": "Den lille butik sælger kun økologiske varer.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"butikken\" til \"butik\"."
  },
  {
    "id": "fe-dobbelt-30",
    "level": "B2",
    "mode": "find_error",
    "original": "De glade børnene legede i gården.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "børnene",
        "accepted_replacements": [
          "børn"
        ]
      }
    ],
    "corrected": "De glade børn legede i gården.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"børnene\" til \"børn\"."
  },
  {
    "id": "fe-dobbelt-31",
    "level": "B1",
    "mode": "find_error",
    "original": "Den kolde vinteren varede længe i år.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "vinteren",
        "accepted_replacements": [
          "vinter"
        ]
      }
    ],
    "corrected": "Den kolde vinter varede længe i år.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"vinteren\" til \"vinter\"."
  },
  {
    "id": "fe-dobbelt-32",
    "level": "B1",
    "mode": "find_error",
    "original": "Den varme sommeren gjorde alle glade.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "sommeren",
        "accepted_replacements": [
          "sommer"
        ]
      }
    ],
    "corrected": "Den varme sommer gjorde alle glade.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"sommeren\" til \"sommer\"."
  },
  {
    "id": "fe-dobbelt-33",
    "level": "B2",
    "mode": "find_error",
    "original": "Den lange turen tog hele dagen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "turen",
        "accepted_replacements": [
          "tur"
        ]
      }
    ],
    "corrected": "Den lange tur tog hele dagen.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"turen\" til \"tur\"."
  },
  {
    "id": "fe-dobbelt-34",
    "level": "B2",
    "mode": "find_error",
    "original": "Det store rummet var fyldt med bøger.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "rummet",
        "accepted_replacements": [
          "rum"
        ]
      }
    ],
    "corrected": "Det store rum var fyldt med bøger.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"rummet\" til \"rum\"."
  },
  {
    "id": "fe-dobbelt-35",
    "level": "C1",
    "mode": "find_error",
    "original": "Den dybe tristheden varede i flere uger.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "tristheden",
        "accepted_replacements": [
          "tristhed"
        ]
      }
    ],
    "corrected": "Den dybe tristhed varede i flere uger.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"tristheden\" til \"tristhed\"."
  },
  {
    "id": "fe-dobbelt-36",
    "level": "B2",
    "mode": "find_error",
    "original": "De høje bjergene rejste sig i horisonten.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "bjergene",
        "accepted_replacements": [
          "bjerge"
        ]
      }
    ],
    "corrected": "De høje bjerge rejste sig i horisonten.",
    "note": "Når der står et foranstillet \"den/det/de\" plus adjektiv, skal navneordet stå i ubestemt form; derfor rettes \"bjergene\" til \"bjerge\"."
  },
  {
    "id": "fe-adj-15",
    "level": "B1",
    "mode": "find_error",
    "original": "Hendes hus er stor.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "stor.",
        "accepted_replacements": [
          "stort."
        ]
      }
    ],
    "corrected": "Hendes hus er stort.",
    "note": "\"Hus\" er et intetkønsord, og adjektivet står prædikativt, så det skal have endelsen -t."
  },
  {
    "id": "fe-adj-16",
    "level": "B1",
    "mode": "find_error",
    "original": "Denne sol er varmt i dag.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "varmt",
        "accepted_replacements": [
          "varm"
        ]
      }
    ],
    "corrected": "Denne sol er varm i dag.",
    "note": "\"Sol\" er et fælleskønsord (en-ord), så det prædikative adjektiv skal stå uden -t."
  },
  {
    "id": "fe-adj-17",
    "level": "B2",
    "mode": "find_error",
    "original": "Vores nye lejlighed er lys og rummelig, men lidt dyrt.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "dyrt.",
        "accepted_replacements": [
          "dyr."
        ]
      }
    ],
    "corrected": "Vores nye lejlighed er lys og rummelig, men lidt dyr.",
    "note": "\"Lejlighed\" er et fælleskønsord, så det sidste prædikative adjektiv skal stå uden -t."
  },
  {
    "id": "fe-adj-18",
    "level": "B1",
    "mode": "find_error",
    "original": "Mødet var langt og kedelig.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "kedelig.",
        "accepted_replacements": [
          "kedeligt."
        ]
      }
    ],
    "corrected": "Mødet var langt og kedeligt.",
    "note": "\"Møde\" er et intetkønsord, så det prædikative adjektiv skal have endelsen -t."
  },
  {
    "id": "fe-adj-19",
    "level": "B1",
    "mode": "find_error",
    "original": "Bordene i køkkenet er gammel.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "gammel.",
        "accepted_replacements": [
          "gamle."
        ]
      }
    ],
    "corrected": "Bordene i køkkenet er gamle.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"bordene\" og skal derfor have endelsen -e."
  },
  {
    "id": "fe-adj-20",
    "level": "B1",
    "mode": "find_error",
    "original": "Pigerne var meget glad for gaven.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "glad",
        "accepted_replacements": [
          "glade"
        ]
      }
    ],
    "corrected": "Pigerne var meget glade for gaven.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"pigerne\" og skal derfor have endelsen -e."
  },
  {
    "id": "fe-adj-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi har et dejlig hus ved stranden.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "dejlig",
        "accepted_replacements": [
          "dejligt"
        ]
      }
    ],
    "corrected": "Vi har et dejligt hus ved stranden.",
    "note": "\"Hus\" er et intetkønsord, så adjektivet foran det i ubestemt ental skal have endelsen -t."
  },
  {
    "id": "fe-adj-22",
    "level": "B1",
    "mode": "find_error",
    "original": "De boede i et gammel hus på landet.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "gammel",
        "accepted_replacements": [
          "gammelt"
        ]
      }
    ],
    "corrected": "De boede i et gammelt hus på landet.",
    "note": "\"Hus\" er et intetkønsord, så adjektivet i ubestemt ental skal have endelsen -t."
  },
  {
    "id": "fe-adj-23",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun fortalte en spændende men langt historie.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "langt",
        "accepted_replacements": [
          "lang"
        ]
      }
    ],
    "corrected": "Hun fortalte en spændende men lang historie.",
    "note": "\"Historie\" er et fælleskønsord, så adjektivet foran det skal stå uden -t."
  },
  {
    "id": "fe-adj-24",
    "level": "C1",
    "mode": "find_error",
    "original": "Det var et kort men intens møde.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "intens",
        "accepted_replacements": [
          "intenst"
        ]
      }
    ],
    "corrected": "Det var et kort men intenst møde.",
    "note": "\"Møde\" er et intetkønsord, så det andet adjektiv skal også have endelsen -t."
  },
  {
    "id": "fe-adj-25",
    "level": "B1",
    "mode": "find_error",
    "original": "Han har to god venner i København.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "god",
        "accepted_replacements": [
          "gode"
        ]
      }
    ],
    "corrected": "Han har to gode venner i København.",
    "note": "Adjektivet foran et flertalsnavneord (\"venner\") skal have endelsen -e."
  },
  {
    "id": "fe-adj-26",
    "level": "B2",
    "mode": "find_error",
    "original": "Der stod tre lille huse i rækken.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "lille",
        "accepted_replacements": [
          "små"
        ]
      }
    ],
    "corrected": "Der stod tre små huse i rækken.",
    "note": "\"Lille\" har en uregelmæssig flertalsform: i flertal hedder det \"små\", ikke \"lille\"."
  },
  {
    "id": "fe-adj-27",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun har mange dygtig kolleger.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "dygtig",
        "accepted_replacements": [
          "dygtige"
        ]
      }
    ],
    "corrected": "Hun har mange dygtige kolleger.",
    "note": "Adjektivet foran et flertalsnavneord skal have endelsen -e."
  },
  {
    "id": "fe-adj-28",
    "level": "B2",
    "mode": "find_error",
    "original": "Det nye tog er meget hurtigt og komfortabel.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "komfortabel.",
        "accepted_replacements": [
          "komfortabelt."
        ]
      }
    ],
    "corrected": "Det nye tog er meget hurtigt og komfortabelt.",
    "note": "\"Tog\" er et intetkønsord, så det andet prædikative adjektiv skal også have endelsen -t."
  },
  {
    "id": "fe-adj-29",
    "level": "B1",
    "mode": "find_error",
    "original": "Æblet smagte friskt og sød.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "sød.",
        "accepted_replacements": [
          "sødt."
        ]
      }
    ],
    "corrected": "Æblet smagte friskt og sødt.",
    "note": "\"Æble\" er et intetkønsord, så det andet prædikative adjektiv skal også have endelsen -t."
  },
  {
    "id": "fe-adj-30",
    "level": "B2",
    "mode": "find_error",
    "original": "Byens gamle bygninger er smuk om aftenen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "smuk",
        "accepted_replacements": [
          "smukke"
        ]
      }
    ],
    "corrected": "Byens gamle bygninger er smukke om aftenen.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"bygninger\" og skal derfor have endelsen -e."
  },
  {
    "id": "fe-adj-31",
    "level": "B1",
    "mode": "find_error",
    "original": "Deres nye bil er rød og meget hurtigt.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "hurtigt.",
        "accepted_replacements": [
          "hurtig."
        ]
      }
    ],
    "corrected": "Deres nye bil er rød og meget hurtig.",
    "note": "\"Bil\" er et fælleskønsord, så det prædikative adjektiv skal stå uden -t."
  },
  {
    "id": "fe-adj-32",
    "level": "B1",
    "mode": "find_error",
    "original": "Vinduet i stuen er stor, men lyst.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "stor,",
        "accepted_replacements": [
          "stort,"
        ]
      }
    ],
    "corrected": "Vinduet i stuen er stort, men lyst.",
    "note": "\"Vindue\" er et intetkønsord, så det prædikative adjektiv skal have endelsen -t."
  },
  {
    "id": "fe-adj-33",
    "level": "B1",
    "mode": "find_error",
    "original": "Jakken var varmt, men lidt tung.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "varmt,",
        "accepted_replacements": [
          "varm,"
        ]
      }
    ],
    "corrected": "Jakken var varm, men lidt tung.",
    "note": "\"Jakke\" er et fælleskønsord, så det prædikative adjektiv skal stå uden -t."
  },
  {
    "id": "fe-adj-34",
    "level": "B2",
    "mode": "find_error",
    "original": "Brevet var kort, men meget personlig.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "personlig.",
        "accepted_replacements": [
          "personligt."
        ]
      }
    ],
    "corrected": "Brevet var kort, men meget personligt.",
    "note": "\"Brev\" er et intetkønsord, så det prædikative adjektiv skal have endelsen -t."
  },
  {
    "id": "fe-adj-35",
    "level": "B2",
    "mode": "find_error",
    "original": "Hendes forældre er gammel, men stadig aktive.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "gammel,",
        "accepted_replacements": [
          "gamle,"
        ]
      }
    ],
    "corrected": "Hendes forældre er gamle, men stadig aktive.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"forældre\" og skal derfor have endelsen -e."
  },
  {
    "id": "fe-adj-36",
    "level": "B1",
    "mode": "find_error",
    "original": "Møblerne i stuen er ny og meget flotte.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "ny",
        "accepted_replacements": [
          "nye"
        ]
      }
    ],
    "corrected": "Møblerne i stuen er nye og meget flotte.",
    "note": "Adjektivet står prædikativt til flertalssubjektet \"møblerne\" og skal derfor have endelsen -e."
  },
  {
    "id": "fe-tense-16",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi kørte til stranden, og bagefter bader vi i havet.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "bader",
        "accepted_replacements": [
          "badede"
        ]
      }
    ],
    "corrected": "Vi kørte til stranden, og bagefter badede vi i havet.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"bader\" til \"badede\"."
  },
  {
    "id": "fe-tense-17",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun lavede middag, mens børnene leger i haven.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "leger",
        "accepted_replacements": [
          "legede"
        ]
      }
    ],
    "corrected": "Hun lavede middag, mens børnene legede i haven.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"leger\" til \"legede\"."
  },
  {
    "id": "fe-tense-18",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg læste bogen færdig og lægger den tilbage på hylden.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "lægger",
        "accepted_replacements": [
          "lagde"
        ]
      }
    ],
    "corrected": "Jeg læste bogen færdig og lagde den tilbage på hylden.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"lægger\" til \"lagde\"."
  },
  {
    "id": "fe-tense-19",
    "level": "B2",
    "mode": "find_error",
    "original": "De cyklede gennem skoven og ser mange dyr undervejs.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "ser",
        "accepted_replacements": [
          "så"
        ]
      }
    ],
    "corrected": "De cyklede gennem skoven og så mange dyr undervejs.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"ser\" til \"så\"."
  },
  {
    "id": "fe-tense-20",
    "level": "B1",
    "mode": "find_error",
    "original": "Han skrev brevet og sender det samme dag.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "sender",
        "accepted_replacements": [
          "sendte"
        ]
      }
    ],
    "corrected": "Han skrev brevet og sendte det samme dag.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"sender\" til \"sendte\"."
  },
  {
    "id": "fe-tense-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi pakkede taskerne og tager af sted tidligt om morgenen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "tager",
        "accepted_replacements": [
          "tog"
        ]
      }
    ],
    "corrected": "Vi pakkede taskerne og tog af sted tidligt om morgenen.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"tager\" til \"tog\"."
  },
  {
    "id": "fe-tense-22",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun ringede til mig og fortæller om turen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "fortæller",
        "accepted_replacements": [
          "fortalte"
        ]
      }
    ],
    "corrected": "Hun ringede til mig og fortalte om turen.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"fortæller\" til \"fortalte\"."
  },
  {
    "id": "fe-tense-23",
    "level": "B1",
    "mode": "find_error",
    "original": "Drengene spillede fodbold, til det bliver mørkt.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "bliver",
        "accepted_replacements": [
          "blev"
        ]
      }
    ],
    "corrected": "Drengene spillede fodbold, til det blev mørkt.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"bliver\" til \"blev\"."
  },
  {
    "id": "fe-tense-24",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg vågnede sent og skynder mig på arbejde.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "skynder",
        "accepted_replacements": [
          "skyndte"
        ]
      }
    ],
    "corrected": "Jeg vågnede sent og skyndte mig på arbejde.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"skynder\" til \"skyndte\"."
  },
  {
    "id": "fe-tense-25",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun malede stuen hvid og hænger nye gardiner op.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "hænger",
        "accepted_replacements": [
          "hængte"
        ]
      }
    ],
    "corrected": "Hun malede stuen hvid og hængte nye gardiner op.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"hænger\" til \"hængte\"."
  },
  {
    "id": "fe-tense-26",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi gik i biografen og køber popcorn til filmen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "køber",
        "accepted_replacements": [
          "købte"
        ]
      }
    ],
    "corrected": "Vi gik i biografen og købte popcorn til filmen.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"køber\" til \"købte\"."
  },
  {
    "id": "fe-tense-27",
    "level": "B1",
    "mode": "find_error",
    "original": "Han reparerede cyklen og cykler videre mod skolen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 4,
        "original": "cykler",
        "accepted_replacements": [
          "cyklede"
        ]
      }
    ],
    "corrected": "Han reparerede cyklen og cyklede videre mod skolen.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"cykler\" til \"cyklede\"."
  },
  {
    "id": "fe-tense-28",
    "level": "B2",
    "mode": "find_error",
    "original": "De flyttede til Odense og finder hurtigt nye venner.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "finder",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "De flyttede til Odense og fandt hurtigt nye venner.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"finder\" til \"fandt\"."
  },
  {
    "id": "fe-tense-29",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg bagte boller, og de dufter skønt i hele huset.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "dufter",
        "accepted_replacements": [
          "duftede"
        ]
      }
    ],
    "corrected": "Jeg bagte boller, og de duftede skønt i hele huset.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"dufter\" til \"duftede\"."
  },
  {
    "id": "fe-tense-30",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun lånte min bog og læser den på en weekend.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "læser",
        "accepted_replacements": [
          "læste"
        ]
      }
    ],
    "corrected": "Hun lånte min bog og læste den på en weekend.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"læser\" til \"læste\"."
  },
  {
    "id": "fe-tense-31",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi mødtes ved stationen og går sammen til koncerten.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "går",
        "accepted_replacements": [
          "gik"
        ]
      }
    ],
    "corrected": "Vi mødtes ved stationen og gik sammen til koncerten.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"går\" til \"gik\"."
  },
  {
    "id": "fe-tense-32",
    "level": "B1",
    "mode": "find_error",
    "original": "Han tabte sine nøgler og leder efter dem i timevis.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "leder",
        "accepted_replacements": [
          "ledte"
        ]
      }
    ],
    "corrected": "Han tabte sine nøgler og ledte efter dem i timevis.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"leder\" til \"ledte\"."
  },
  {
    "id": "fe-tense-33",
    "level": "B2",
    "mode": "find_error",
    "original": "De byggede et sommerhus og maler det grønt om foråret.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "maler",
        "accepted_replacements": [
          "malede"
        ]
      }
    ],
    "corrected": "De byggede et sommerhus og malede det grønt om foråret.",
    "note": "Sætningen har et bestemt tidspunkt i fortiden, så verbet skal stå i datid; derfor rettes \"maler\" til \"malede\"."
  },
  {
    "id": "fe-tense-34",
    "level": "B2",
    "mode": "find_error",
    "original": "Jeg har set den film i sidste måned.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har set",
        "accepted_replacements": [
          "så"
        ]
      }
    ],
    "corrected": "Jeg så den film i sidste måned.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har set\" til \"så\"."
  },
  {
    "id": "fe-tense-35",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun har flyttet til Aarhus for tre år siden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har flyttet",
        "accepted_replacements": [
          "flyttede"
        ]
      }
    ],
    "corrected": "Hun flyttede til Aarhus for tre år siden.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har flyttet\" til \"flyttede\"."
  },
  {
    "id": "fe-tense-36",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi har spist på den restaurant i lørdags.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har spist",
        "accepted_replacements": [
          "spiste"
        ]
      }
    ],
    "corrected": "Vi spiste på den restaurant i lørdags.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har spist\" til \"spiste\"."
  },
  {
    "id": "fe-tense-37",
    "level": "B2",
    "mode": "find_error",
    "original": "Han har mødt sin kone for ti år siden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har mødt",
        "accepted_replacements": [
          "mødte"
        ]
      }
    ],
    "corrected": "Han mødte sin kone for ti år siden.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har mødt\" til \"mødte\"."
  },
  {
    "id": "fe-tense-38",
    "level": "B2",
    "mode": "find_error",
    "original": "De har solgt huset i januar sidste år.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har solgt",
        "accepted_replacements": [
          "solgte"
        ]
      }
    ],
    "corrected": "De solgte huset i januar sidste år.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har solgt\" til \"solgte\"."
  },
  {
    "id": "fe-tense-39",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg har afleveret opgaven i mandags.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har afleveret",
        "accepted_replacements": [
          "afleverede"
        ]
      }
    ],
    "corrected": "Jeg afleverede opgaven i mandags.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har afleveret\" til \"afleverede\"."
  },
  {
    "id": "fe-tense-40",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun har fundet jobbet for to måneder siden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "har fundet",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "Hun fandt jobbet for to måneder siden.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har fundet\" til \"fandt\"."
  },
  {
    "id": "fe-wo-17",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun spurgte, hvorfor jeg kommer ikke til festen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "kommer ikke",
        "accepted_replacements": [
          "ikke kommer"
        ]
      }
    ],
    "corrected": "Hun spurgte, hvorfor jeg ikke kommer til festen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kommer ikke\" til \"ikke kommer\"."
  },
  {
    "id": "fe-wo-18",
    "level": "B2",
    "mode": "find_error",
    "original": "Da hun var ung, rejste hun meget, fordi hendes forældre boede altid i udlandet.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 11,
        "original": "boede altid",
        "accepted_replacements": [
          "altid boede"
        ]
      }
    ],
    "corrected": "Da hun var ung, rejste hun meget, fordi hendes forældre altid boede i udlandet.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"boede altid\" til \"altid boede\"."
  },
  {
    "id": "fe-wo-19",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi undrede os over, at han spiste ikke morgenmad.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "spiste ikke",
        "accepted_replacements": [
          "ikke spiste"
        ]
      }
    ],
    "corrected": "Vi undrede os over, at han ikke spiste morgenmad.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"spiste ikke\" til \"ikke spiste\"."
  },
  {
    "id": "fe-wo-20",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun ved, at jeg arbejder gerne hjemmefra.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "arbejder gerne",
        "accepted_replacements": [
          "gerne arbejder"
        ]
      }
    ],
    "corrected": "Hun ved, at jeg gerne arbejder hjemmefra.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"arbejder gerne\" til \"gerne arbejder\"."
  },
  {
    "id": "fe-wo-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Han sagde, at han havde ikke tid til mødet.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "havde ikke",
        "accepted_replacements": [
          "ikke havde"
        ]
      }
    ],
    "corrected": "Han sagde, at han ikke havde tid til mødet.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"havde ikke\" til \"ikke havde\"."
  },
  {
    "id": "fe-wo-22",
    "level": "B2",
    "mode": "find_error",
    "original": "Jeg tror, at de har aldrig boet i udlandet.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "har aldrig",
        "accepted_replacements": [
          "aldrig har"
        ]
      }
    ],
    "corrected": "Jeg tror, at de aldrig har boet i udlandet.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"har aldrig\" til \"aldrig har\"."
  },
  {
    "id": "fe-wo-23",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun spurgte, om jeg vil gerne hjælpe hende i weekenden.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "vil gerne",
        "accepted_replacements": [
          "gerne vil"
        ]
      }
    ],
    "corrected": "Hun spurgte, om jeg gerne vil hjælpe hende i weekenden.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"vil gerne\" til \"gerne vil\"."
  },
  {
    "id": "fe-wo-24",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi ved godt, at hun kan ikke lide kulde.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "kan ikke",
        "accepted_replacements": [
          "ikke kan"
        ]
      }
    ],
    "corrected": "Vi ved godt, at hun ikke kan lide kulde.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kan ikke\" til \"ikke kan\"."
  },
  {
    "id": "fe-wo-25",
    "level": "B2",
    "mode": "find_error",
    "original": "Fordi bussen kører altid for sent om morgenen, tager jeg cyklen i stedet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "kører altid",
        "accepted_replacements": [
          "altid kører"
        ]
      }
    ],
    "corrected": "Fordi bussen altid kører for sent om morgenen, tager jeg cyklen i stedet.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kører altid\" til \"altid kører\"."
  },
  {
    "id": "fe-wo-26",
    "level": "B2",
    "mode": "find_error",
    "original": "Jeg er glad for, at du har jo ret i det.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "har jo",
        "accepted_replacements": [
          "jo har"
        ]
      }
    ],
    "corrected": "Jeg er glad for, at du jo har ret i det.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"har jo\" til \"jo har\"."
  },
  {
    "id": "fe-wo-27",
    "level": "B1",
    "mode": "find_error",
    "original": "Han undrede sig over, at hunden gøede ikke ad fremmede.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "gøede ikke",
        "accepted_replacements": [
          "ikke gøede"
        ]
      }
    ],
    "corrected": "Han undrede sig over, at hunden ikke gøede ad fremmede.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"gøede ikke\" til \"ikke gøede\"."
  },
  {
    "id": "fe-wo-28",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun fortalte, at hendes chef er altid sur om mandagen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "er altid",
        "accepted_replacements": [
          "altid er"
        ]
      }
    ],
    "corrected": "Hun fortalte, at hendes chef altid er sur om mandagen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"er altid\" til \"altid er\"."
  },
  {
    "id": "fe-wo-29",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi tror, at hun kommer nok for sent.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "kommer nok",
        "accepted_replacements": [
          "nok kommer"
        ]
      }
    ],
    "corrected": "Vi tror, at hun nok kommer for sent.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kommer nok\" til \"nok kommer\"."
  },
  {
    "id": "fe-wo-30",
    "level": "B1",
    "mode": "find_error",
    "original": "Han spurgte, hvorfor jeg ringede ikke i går.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "ringede ikke",
        "accepted_replacements": [
          "ikke ringede"
        ]
      }
    ],
    "corrected": "Han spurgte, hvorfor jeg ikke ringede i går.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"ringede ikke\" til \"ikke ringede\"."
  },
  {
    "id": "fe-wo-31",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg er bange for, at vi når ikke toget.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "når ikke",
        "accepted_replacements": [
          "ikke når"
        ]
      }
    ],
    "corrected": "Jeg er bange for, at vi ikke når toget.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"når ikke\" til \"ikke når\"."
  },
  {
    "id": "fe-wo-32",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun sagde, at børnene legede ikke udenfor i regnvejr.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "legede ikke",
        "accepted_replacements": [
          "ikke legede"
        ]
      }
    ],
    "corrected": "Hun sagde, at børnene ikke legede udenfor i regnvejr.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"legede ikke\" til \"ikke legede\"."
  },
  {
    "id": "fe-wo-33",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi opdagede, at nøglen lå ikke, hvor vi havde lagt den.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "lå ikke,",
        "accepted_replacements": [
          "ikke lå,"
        ]
      }
    ],
    "corrected": "Vi opdagede, at nøglen ikke lå, hvor vi havde lagt den.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"lå ikke,\" til \"ikke lå,\"."
  },
  {
    "id": "fe-wo-34",
    "level": "B2",
    "mode": "find_error",
    "original": "Han lovede, at han kommer altid til tiden fra nu af.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "kommer altid",
        "accepted_replacements": [
          "altid kommer"
        ]
      }
    ],
    "corrected": "Han lovede, at han altid kommer til tiden fra nu af.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"kommer altid\" til \"altid kommer\"."
  },
  {
    "id": "fe-wo-35",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg er overrasket over, at hun svarede ikke på invitationen.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "svarede ikke",
        "accepted_replacements": [
          "ikke svarede"
        ]
      }
    ],
    "corrected": "Jeg er overrasket over, at hun ikke svarede på invitationen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"svarede ikke\" til \"ikke svarede\"."
  },
  {
    "id": "fe-wo-36",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi tvivler på, at planen virker nok i praksis.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "virker nok",
        "accepted_replacements": [
          "nok virker"
        ]
      }
    ],
    "corrected": "Vi tvivler på, at planen nok virker i praksis.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"virker nok\" til \"nok virker\"."
  },
  {
    "id": "fe-wo-37",
    "level": "B2",
    "mode": "find_error",
    "original": "Han forklarede, at maskinen larmer altid om morgenen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "larmer altid",
        "accepted_replacements": [
          "altid larmer"
        ]
      }
    ],
    "corrected": "Han forklarede, at maskinen altid larmer om morgenen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"larmer altid\" til \"altid larmer\"."
  },
  {
    "id": "fe-wo-38",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun indrømmede, at hun havde ikke læst kontrakten ordentligt.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "havde ikke",
        "accepted_replacements": [
          "ikke havde"
        ]
      }
    ],
    "corrected": "Hun indrømmede, at hun ikke havde læst kontrakten ordentligt.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"havde ikke\" til \"ikke havde\"."
  },
  {
    "id": "fe-wo-39",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så, at butikken holdt ikke åbent om søndagen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "holdt ikke",
        "accepted_replacements": [
          "ikke holdt"
        ]
      }
    ],
    "corrected": "Vi så, at butikken ikke holdt åbent om søndagen.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"holdt ikke\" til \"ikke holdt\"."
  },
  {
    "id": "fe-wo-40",
    "level": "B2",
    "mode": "find_error",
    "original": "Han bemærkede, at prisen steg jo igen i denne måned.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "steg jo",
        "accepted_replacements": [
          "jo steg"
        ]
      }
    ],
    "corrected": "Han bemærkede, at prisen jo steg igen i denne måned.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"steg jo\" til \"jo steg\"."
  },
  {
    "id": "fe-wo-41",
    "level": "B2",
    "mode": "find_error",
    "original": "Jeg tror, at de bor stadig i samme lejlighed.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "bor stadig",
        "accepted_replacements": [
          "stadig bor"
        ]
      }
    ],
    "corrected": "Jeg tror, at de stadig bor i samme lejlighed.",
    "note": "I en ledsætning skal sætningsadverbialet stå foran det finitte verbum; derfor rettes \"bor stadig\" til \"stadig bor\"."
  },
  {
    "id": "fe-inf-13",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun lovede komme til festen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "lovede komme",
        "accepted_replacements": [
          "lovede at komme"
        ]
      }
    ],
    "corrected": "Hun lovede at komme til festen.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"lovede komme\" til \"lovede at komme\"."
  },
  {
    "id": "fe-inf-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi ønskede rejse til Japan en dag.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "ønskede rejse",
        "accepted_replacements": [
          "ønskede at rejse"
        ]
      }
    ],
    "corrected": "Vi ønskede at rejse til Japan en dag.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"ønskede rejse\" til \"ønskede at rejse\"."
  },
  {
    "id": "fe-inf-15",
    "level": "B1",
    "mode": "find_error",
    "original": "Han elsker læse gamle romaner.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "elsker læse",
        "accepted_replacements": [
          "elsker at læse"
        ]
      }
    ],
    "corrected": "Han elsker at læse gamle romaner.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"elsker læse\" til \"elsker at læse\"."
  },
  {
    "id": "fe-inf-16",
    "level": "B2",
    "mode": "find_error",
    "original": "De foretrækker bo på landet frem for i byen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "foretrækker bo",
        "accepted_replacements": [
          "foretrækker at bo"
        ]
      }
    ],
    "corrected": "De foretrækker at bo på landet frem for i byen.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"foretrækker bo\" til \"foretrækker at bo\"."
  },
  {
    "id": "fe-inf-17",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg er bange for glemme mødet i morgen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 4,
        "original": "bange for glemme",
        "accepted_replacements": [
          "bange for at glemme"
        ]
      }
    ],
    "corrected": "Jeg er bange for at glemme mødet i morgen.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"bange for glemme\" til \"bange for at glemme\"."
  },
  {
    "id": "fe-inf-18",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun besluttede sig for skifte job til næste år.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "for skifte",
        "accepted_replacements": [
          "for at skifte"
        ]
      }
    ],
    "corrected": "Hun besluttede sig for at skifte job til næste år.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"for skifte\" til \"for at skifte\"."
  },
  {
    "id": "fe-inf-19",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi fortsatte med arbejde, selvom det blev sent.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "fortsatte med arbejde,",
        "accepted_replacements": [
          "fortsatte med at arbejde,"
        ]
      }
    ],
    "corrected": "Vi fortsatte med at arbejde, selvom det blev sent.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"fortsatte med arbejde,\" til \"fortsatte med at arbejde,\"."
  },
  {
    "id": "fe-inf-20",
    "level": "B1",
    "mode": "find_error",
    "original": "Han lærte spille klaver som barn.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "lærte spille",
        "accepted_replacements": [
          "lærte at spille"
        ]
      }
    ],
    "corrected": "Han lærte at spille klaver som barn.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"lærte spille\" til \"lærte at spille\"."
  },
  {
    "id": "fe-inf-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun begyndte male billeder i sin fritid.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "begyndte male",
        "accepted_replacements": [
          "begyndte at male"
        ]
      }
    ],
    "corrected": "Hun begyndte at male billeder i sin fritid.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"begyndte male\" til \"begyndte at male\"."
  },
  {
    "id": "fe-inf-22",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi har tid til se museet i morgen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 4,
        "original": "tid til se",
        "accepted_replacements": [
          "tid til at se"
        ]
      }
    ],
    "corrected": "Vi har tid til at se museet i morgen.",
    "note": "Efter dette udtryk kræves infinitivmærket \"at\" foran det følgende udsagnsord; derfor rettes \"tid til se\" til \"tid til at se\"."
  },
  {
    "id": "fe-inf-23",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi tør at prøve den nye ret.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "tør at prøve",
        "accepted_replacements": [
          "tør prøve"
        ]
      }
    ],
    "corrected": "Vi tør prøve den nye ret.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"tør at prøve\" til \"tør prøve\"."
  },
  {
    "id": "fe-inf-24",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun lod mig at låne sin cykel.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 4,
        "original": "lod mig at låne",
        "accepted_replacements": [
          "lod mig låne"
        ]
      }
    ],
    "corrected": "Hun lod mig låne sin cykel.",
    "note": "\"Lade\" styrer en bar infinitiv (objekt + infinitiv uden \"at\"); derfor rettes \"lod mig at låne\" til \"lod mig låne\"."
  },
  {
    "id": "fe-inf-25",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg skal at hente børnene klokken tre.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "skal at hente",
        "accepted_replacements": [
          "skal hente"
        ]
      }
    ],
    "corrected": "Jeg skal hente børnene klokken tre.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"skal at hente\" til \"skal hente\"."
  },
  {
    "id": "fe-inf-26",
    "level": "B1",
    "mode": "find_error",
    "original": "De vil at flytte til udlandet næste år.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "vil at flytte",
        "accepted_replacements": [
          "vil flytte"
        ]
      }
    ],
    "corrected": "De vil flytte til udlandet næste år.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"vil at flytte\" til \"vil flytte\"."
  },
  {
    "id": "fe-inf-27",
    "level": "B1",
    "mode": "find_error",
    "original": "Han må at gå nu, ellers kommer han for sent.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "må at gå",
        "accepted_replacements": [
          "må gå"
        ]
      }
    ],
    "corrected": "Han må gå nu, ellers kommer han for sent.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"må at gå\" til \"må gå\"."
  },
  {
    "id": "fe-inf-28",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi bør at lytte mere til hinanden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "bør at lytte",
        "accepted_replacements": [
          "bør lytte"
        ]
      }
    ],
    "corrected": "Vi bør lytte mere til hinanden.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"bør at lytte\" til \"bør lytte\"."
  },
  {
    "id": "fe-inf-29",
    "level": "B1",
    "mode": "find_error",
    "original": "Kan du at hjælpe mig med kufferten?",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "du at hjælpe",
        "accepted_replacements": [
          "du hjælpe"
        ]
      }
    ],
    "corrected": "Kan du hjælpe mig med kufferten?",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"du at hjælpe\" til \"du hjælpe\"."
  },
  {
    "id": "fe-inf-30",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun kan at tale tre sprog flydende.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "kan at tale",
        "accepted_replacements": [
          "kan tale"
        ]
      }
    ],
    "corrected": "Hun kan tale tre sprog flydende.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"kan at tale\" til \"kan tale\"."
  },
  {
    "id": "fe-inf-31",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi skal at mødes igen på fredag.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "skal at mødes",
        "accepted_replacements": [
          "skal mødes"
        ]
      }
    ],
    "corrected": "Vi skal mødes igen på fredag.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"skal at mødes\" til \"skal mødes\"."
  },
  {
    "id": "fe-inf-32",
    "level": "B1",
    "mode": "find_error",
    "original": "De vil at se den nye udstilling i weekenden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 3,
        "original": "vil at se",
        "accepted_replacements": [
          "vil se"
        ]
      }
    ],
    "corrected": "De vil se den nye udstilling i weekenden.",
    "note": "Efter et modalverbum (kan/skal/vil/må/bør) bruges bar infinitiv uden \"at\"; derfor rettes \"vil at se\" til \"vil se\"."
  },
  {
    "id": "fe-pass-13",
    "level": "C1",
    "mode": "find_error",
    "original": "Universitetet åbnes i 1479 som et af de ældste i Norden.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "åbnes",
        "accepted_replacements": [
          "blev åbnet"
        ]
      }
    ],
    "corrected": "Universitetet blev åbnet i 1479 som et af de ældste i Norden.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"åbnes\" til \"blev åbnet\"."
  },
  {
    "id": "fe-pass-14",
    "level": "B2",
    "mode": "find_error",
    "original": "Hospitalet opføres i 1910 uden for byens centrum.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "opføres",
        "accepted_replacements": [
          "blev opført"
        ]
      }
    ],
    "corrected": "Hospitalet blev opført i 1910 uden for byens centrum.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"opføres\" til \"blev opført\"."
  },
  {
    "id": "fe-pass-15",
    "level": "B2",
    "mode": "find_error",
    "original": "Avisen grundlægges i 1872 af en gruppe journalister.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "grundlægges",
        "accepted_replacements": [
          "blev grundlagt"
        ]
      }
    ],
    "corrected": "Avisen blev grundlagt i 1872 af en gruppe journalister.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"grundlægges\" til \"blev grundlagt\"."
  },
  {
    "id": "fe-pass-16",
    "level": "B2",
    "mode": "find_error",
    "original": "Teatret indvies i 1874 med en stor forestilling.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "indvies",
        "accepted_replacements": [
          "blev indviet"
        ]
      }
    ],
    "corrected": "Teatret blev indviet i 1874 med en stor forestilling.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"indvies\" til \"blev indviet\"."
  },
  {
    "id": "fe-pass-17",
    "level": "B2",
    "mode": "find_error",
    "original": "Monumentet afsløres i 1965 til ære for de faldne.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "afsløres",
        "accepted_replacements": [
          "blev afsløret"
        ]
      }
    ],
    "corrected": "Monumentet blev afsløret i 1965 til ære for de faldne.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"afsløres\" til \"blev afsløret\"."
  },
  {
    "id": "fe-pass-18",
    "level": "C1",
    "mode": "find_error",
    "original": "Søndagsskolen etableres i 1901 af den lokale menighed.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "etableres",
        "accepted_replacements": [
          "blev etableret"
        ]
      }
    ],
    "corrected": "Søndagsskolen blev etableret i 1901 af den lokale menighed.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"etableres\" til \"blev etableret\"."
  },
  {
    "id": "fe-pass-19",
    "level": "B2",
    "mode": "find_error",
    "original": "Kanalen graves i 1850'erne for at forbedre handlen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "graves",
        "accepted_replacements": [
          "blev gravet"
        ]
      }
    ],
    "corrected": "Kanalen blev gravet i 1850'erne for at forbedre handlen.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"graves\" til \"blev gravet\"."
  },
  {
    "id": "fe-pass-20",
    "level": "B2",
    "mode": "find_error",
    "original": "Dæmningen opføres i 1932 for at forhindre oversvømmelser.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "opføres",
        "accepted_replacements": [
          "blev opført"
        ]
      }
    ],
    "corrected": "Dæmningen blev opført i 1932 for at forhindre oversvømmelser.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"opføres\" til \"blev opført\"."
  },
  {
    "id": "fe-pass-21",
    "level": "B2",
    "mode": "find_error",
    "original": "Fabrikken udvides i 1955 med en ny produktionshal.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "udvides",
        "accepted_replacements": [
          "blev udvidet"
        ]
      }
    ],
    "corrected": "Fabrikken blev udvidet i 1955 med en ny produktionshal.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"udvides\" til \"blev udvidet\"."
  },
  {
    "id": "fe-pass-22",
    "level": "C1",
    "mode": "find_error",
    "original": "Byrådet nedlægges i 1970 i forbindelse med kommunesammenlægningen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "nedlægges",
        "accepted_replacements": [
          "blev nedlagt"
        ]
      }
    ],
    "corrected": "Byrådet blev nedlagt i 1970 i forbindelse med kommunesammenlægningen.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"nedlægges\" til \"blev nedlagt\"."
  },
  {
    "id": "fe-pass-23",
    "level": "B2",
    "mode": "find_error",
    "original": "Skibet søsættes i 1912 fra det lokale værft.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "søsættes",
        "accepted_replacements": [
          "blev søsat"
        ]
      }
    ],
    "corrected": "Skibet blev søsat i 1912 fra det lokale værft.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"søsættes\" til \"blev søsat\"."
  },
  {
    "id": "fe-pass-24",
    "level": "B2",
    "mode": "find_error",
    "original": "Parken anlægges i 1925 på en tidligere mark.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "anlægges",
        "accepted_replacements": [
          "blev anlagt"
        ]
      }
    ],
    "corrected": "Parken blev anlagt i 1925 på en tidligere mark.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"anlægges\" til \"blev anlagt\"."
  },
  {
    "id": "fe-pass-25",
    "level": "B2",
    "mode": "find_error",
    "original": "Biblioteket udbygges i 1980 med en ny læsesal.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "udbygges",
        "accepted_replacements": [
          "blev udbygget"
        ]
      }
    ],
    "corrected": "Biblioteket blev udbygget i 1980 med en ny læsesal.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"udbygges\" til \"blev udbygget\"."
  },
  {
    "id": "fe-pass-26",
    "level": "C1",
    "mode": "find_error",
    "original": "Kongen krones i 1047 efter en lang arvestrid.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "krones",
        "accepted_replacements": [
          "blev kronet"
        ]
      }
    ],
    "corrected": "Kongen blev kronet i 1047 efter en lang arvestrid.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"krones\" til \"blev kronet\"."
  },
  {
    "id": "fe-pass-27",
    "level": "B2",
    "mode": "find_error",
    "original": "Møllen genopbygges i 1923 efter en brand.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 1,
        "original": "genopbygges",
        "accepted_replacements": [
          "blev genopbygget"
        ]
      }
    ],
    "corrected": "Møllen blev genopbygget i 1923 efter en brand.",
    "note": "Et bestemt, afsluttet tidspunkt i fortiden (et årstal) kræver datidsform; derfor rettes \"genopbygges\" til \"blev genopbygget\"."
  },
  {
    "id": "fe-quant-13",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så meget fugle ved søen i morges.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget fugle",
        "accepted_replacements": [
          "mange fugle"
        ]
      }
    ],
    "corrected": "Vi så mange fugle ved søen i morges.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Der er lidt stole tilbage i salen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt stole",
        "accepted_replacements": [
          "få stole"
        ]
      }
    ],
    "corrected": "Der er få stole tilbage i salen.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-15",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun har meget bøger stående på hylden.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget bøger",
        "accepted_replacements": [
          "mange bøger"
        ]
      }
    ],
    "corrected": "Hun har mange bøger stående på hylden.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-16",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi mødte lidt turister på vandreturen i går.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt turister",
        "accepted_replacements": [
          "få turister"
        ]
      }
    ],
    "corrected": "Vi mødte få turister på vandreturen i går.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-17",
    "level": "B1",
    "mode": "find_error",
    "original": "Byen har meget parker, som folk nyder om sommeren.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget parker,",
        "accepted_replacements": [
          "mange parker,"
        ]
      }
    ],
    "corrected": "Byen har mange parker, som folk nyder om sommeren.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-18",
    "level": "B1",
    "mode": "find_error",
    "original": "Der kom meget klager efter koncerten.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget klager",
        "accepted_replacements": [
          "mange klager"
        ]
      }
    ],
    "corrected": "Der kom mange klager efter koncerten.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-19",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi har desværre lidt pladser tilbage på holdet.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "lidt pladser",
        "accepted_replacements": [
          "få pladser"
        ]
      }
    ],
    "corrected": "Vi har desværre få pladser tilbage på holdet.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-20",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun kender meget mennesker i denne by.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget mennesker",
        "accepted_replacements": [
          "mange mennesker"
        ]
      }
    ],
    "corrected": "Hun kender mange mennesker i denne by.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Der er lidt elever, der vælger det her fag.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt elever,",
        "accepted_replacements": [
          "få elever,"
        ]
      }
    ],
    "corrected": "Der er få elever, der vælger det her fag.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-22",
    "level": "B1",
    "mode": "find_error",
    "original": "Virksomheden fik meget ordrer i december.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget ordrer",
        "accepted_replacements": [
          "mange ordrer"
        ]
      }
    ],
    "corrected": "Virksomheden fik mange ordrer i december.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-23",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi havde lidt oplysninger om sagen dengang.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt oplysninger",
        "accepted_replacements": [
          "få oplysninger"
        ]
      }
    ],
    "corrected": "Vi havde få oplysninger om sagen dengang.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-24",
    "level": "B1",
    "mode": "find_error",
    "original": "Der blev stillet meget spørgsmål efter foredraget.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "meget spørgsmål",
        "accepted_replacements": [
          "mange spørgsmål"
        ]
      }
    ],
    "corrected": "Der blev stillet mange spørgsmål efter foredraget.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-25",
    "level": "B1",
    "mode": "find_error",
    "original": "Byen tiltrækker meget turister hvert år.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget turister",
        "accepted_replacements": [
          "mange turister"
        ]
      }
    ],
    "corrected": "Byen tiltrækker mange turister hvert år.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-26",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi har kun lidt beviser i denne sag.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "lidt beviser",
        "accepted_replacements": [
          "få beviser"
        ]
      }
    ],
    "corrected": "Vi har kun få beviser i denne sag.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-27",
    "level": "B1",
    "mode": "find_error",
    "original": "Der sidder meget studerende i kantinen nu.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget studerende",
        "accepted_replacements": [
          "mange studerende"
        ]
      }
    ],
    "corrected": "Der sidder mange studerende i kantinen nu.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-28",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun modtog lidt svar på sin ansøgning.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt svar",
        "accepted_replacements": [
          "få svar"
        ]
      }
    ],
    "corrected": "Hun modtog få svar på sin ansøgning.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-29",
    "level": "B1",
    "mode": "find_error",
    "original": "Der opstod meget problemer under byggeriet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget problemer",
        "accepted_replacements": [
          "mange problemer"
        ]
      }
    ],
    "corrected": "Der opstod mange problemer under byggeriet.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-30",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi inviterede meget gæster til receptionen.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget gæster",
        "accepted_replacements": [
          "mange gæster"
        ]
      }
    ],
    "corrected": "Vi inviterede mange gæster til receptionen.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-quant-31",
    "level": "B1",
    "mode": "find_error",
    "original": "Der er lidt muligheder for job i den branche lige nu.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "lidt muligheder",
        "accepted_replacements": [
          "få muligheder"
        ]
      }
    ],
    "corrected": "Der er få muligheder for job i den branche lige nu.",
    "note": "\"lidt\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"få\"."
  },
  {
    "id": "fe-quant-32",
    "level": "B1",
    "mode": "find_error",
    "original": "Skolen har meget elever i år.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "meget elever",
        "accepted_replacements": [
          "mange elever"
        ]
      }
    ],
    "corrected": "Skolen har mange elever i år.",
    "note": "\"meget\" bruges om uoptællelige størrelser, men navneordet her er optælleligt i flertal, så det skal være \"mange\"."
  },
  {
    "id": "fe-pron-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Direktøren roste du og jeg for projektet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 4,
        "original": "du og jeg",
        "accepted_replacements": [
          "dig og mig"
        ]
      }
    ],
    "corrected": "Direktøren roste dig og mig for projektet.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"du og jeg\" til \"dig og mig\"."
  },
  {
    "id": "fe-pron-10",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun gav billetterne til han og mig.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "til han",
        "accepted_replacements": [
          "til ham"
        ]
      }
    ],
    "corrected": "Hun gav billetterne til ham og mig.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til han\" til \"til ham\"."
  },
  {
    "id": "fe-pron-11",
    "level": "B1",
    "mode": "find_error",
    "original": "De inviterede du og hende til brylluppet.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 4,
        "original": "du og hende",
        "accepted_replacements": [
          "dig og hende"
        ]
      }
    ],
    "corrected": "De inviterede dig og hende til brylluppet.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"du og hende\" til \"dig og hende\"."
  },
  {
    "id": "fe-pron-12",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så frem til at møde de til festen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "møde de",
        "accepted_replacements": [
          "møde dem"
        ]
      }
    ],
    "corrected": "Vi så frem til at møde dem til festen.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"møde de\" til \"møde dem\"."
  },
  {
    "id": "fe-pron-13",
    "level": "B1",
    "mode": "find_error",
    "original": "Lærerne gav opgaven til jeg og min ven.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "til jeg",
        "accepted_replacements": [
          "til mig"
        ]
      }
    ],
    "corrected": "Lærerne gav opgaven til mig og min ven.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til jeg\" til \"til mig\"."
  },
  {
    "id": "fe-pron-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Han stolede på du mere end på nogen anden.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "på du",
        "accepted_replacements": [
          "på dig"
        ]
      }
    ],
    "corrected": "Han stolede på dig mere end på nogen anden.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"på du\" til \"på dig\"."
  },
  {
    "id": "fe-pron-15",
    "level": "B1",
    "mode": "find_error",
    "original": "Naboerne vinkede til vi, da vi kørte forbi.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "til vi,",
        "accepted_replacements": [
          "til os,"
        ]
      }
    ],
    "corrected": "Naboerne vinkede til os, da vi kørte forbi.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til vi\" til \"til os\"."
  },
  {
    "id": "fe-pron-16",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg skrev et brev til han i sidste uge.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "til han",
        "accepted_replacements": [
          "til ham"
        ]
      }
    ],
    "corrected": "Jeg skrev et brev til ham i sidste uge.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til han\" til \"til ham\"."
  },
  {
    "id": "fe-pron-17",
    "level": "B1",
    "mode": "find_error",
    "original": "Chefen takkede de for det gode arbejde.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "takkede de",
        "accepted_replacements": [
          "takkede dem"
        ]
      }
    ],
    "corrected": "Chefen takkede dem for det gode arbejde.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"takkede de\" til \"takkede dem\"."
  },
  {
    "id": "fe-pron-18",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi ventede på hun i mere end en time.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 3,
        "original": "på hun",
        "accepted_replacements": [
          "på hende"
        ]
      }
    ],
    "corrected": "Vi ventede på hende i mere end en time.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"på hun\" til \"på hende\"."
  },
  {
    "id": "fe-pron-19",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun lagde mærke til han med det samme.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "til han",
        "accepted_replacements": [
          "til ham"
        ]
      }
    ],
    "corrected": "Hun lagde mærke til ham med det samme.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til han\" til \"til ham\"."
  },
  {
    "id": "fe-pron-20",
    "level": "B2",
    "mode": "find_error",
    "original": "Dem skal rejse til Spanien i næste uge.",
    "error_spans": [
      {
        "start_token": 0,
        "end_token": 1,
        "original": "Dem skal",
        "accepted_replacements": [
          "De skal"
        ]
      }
    ],
    "corrected": "De skal rejse til Spanien i næste uge.",
    "note": "Pronomenet er en del af sætningens subjekt og skal derfor stå i grundform; derfor rettes \"Dem skal\" til \"De skal\"."
  },
  {
    "id": "fe-pron-21",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun og jeg mødte dem og han i parken.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "og han",
        "accepted_replacements": [
          "og ham"
        ]
      }
    ],
    "corrected": "Hun og jeg mødte dem og ham i parken.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"og han\" til \"og ham\"."
  },
  {
    "id": "fe-pron-22",
    "level": "B1",
    "mode": "find_error",
    "original": "De gav gaven til dig og de.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "og de.",
        "accepted_replacements": [
          "og dem."
        ]
      }
    ],
    "corrected": "De gav gaven til dig og dem.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"og de\" til \"og dem\"."
  },
  {
    "id": "fe-pron-23",
    "level": "B2",
    "mode": "find_error",
    "original": "Mig og han skal på ferie sammen i sommer.",
    "error_spans": [
      {
        "start_token": 0,
        "end_token": 2,
        "original": "Mig og han",
        "accepted_replacements": [
          "Jeg og han"
        ]
      }
    ],
    "corrected": "Jeg og han skal på ferie sammen i sommer.",
    "note": "Pronomenet er en del af sætningens subjekt og skal derfor stå i grundform; derfor rettes \"Mig og han\" til \"Jeg og han\"."
  },
  {
    "id": "fe-pron-24",
    "level": "B2",
    "mode": "find_error",
    "original": "Ham og jeg var de eneste, der kom til tiden.",
    "error_spans": [
      {
        "start_token": 0,
        "end_token": 2,
        "original": "Ham og jeg",
        "accepted_replacements": [
          "Han og jeg"
        ]
      }
    ],
    "corrected": "Han og jeg var de eneste, der kom til tiden.",
    "note": "Pronomenet er en del af sætningens subjekt og skal derfor stå i grundform; derfor rettes \"Ham og jeg\" til \"Han og jeg\"."
  },
  {
    "id": "fe-pron-25",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun sendte postkortet til jeg sidste sommer.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "til jeg",
        "accepted_replacements": [
          "til mig"
        ]
      }
    ],
    "corrected": "Hun sendte postkortet til mig sidste sommer.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til jeg\" til \"til mig\"."
  },
  {
    "id": "fe-pron-26",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så dem, men de så ikke vi.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "ikke vi.",
        "accepted_replacements": [
          "ikke os."
        ]
      }
    ],
    "corrected": "Vi så dem, men de så ikke os.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"ikke vi\" til \"ikke os\"."
  },
  {
    "id": "fe-pron-27",
    "level": "B1",
    "mode": "find_error",
    "original": "Læreren roste de for den gode opgave.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "roste de",
        "accepted_replacements": [
          "roste dem"
        ]
      }
    ],
    "corrected": "Læreren roste dem for den gode opgave.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"roste de\" til \"roste dem\"."
  },
  {
    "id": "fe-pron-28",
    "level": "B1",
    "mode": "find_error",
    "original": "Min bror og jeg mødte han i byen i går.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 5,
        "original": "mødte han",
        "accepted_replacements": [
          "mødte ham"
        ]
      }
    ],
    "corrected": "Min bror og jeg mødte ham i byen i går.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"mødte han\" til \"mødte ham\"."
  },
  {
    "id": "fe-pron-29",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun takkede han for hjælpen med flytningen.",
    "error_spans": [
      {
        "start_token": 1,
        "end_token": 2,
        "original": "takkede han",
        "accepted_replacements": [
          "takkede ham"
        ]
      }
    ],
    "corrected": "Hun takkede ham for hjælpen med flytningen.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"takkede han\" til \"takkede ham\"."
  },
  {
    "id": "fe-pron-30",
    "level": "B1",
    "mode": "find_error",
    "original": "De gav bogen til vi i gave.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "til vi",
        "accepted_replacements": [
          "til os"
        ]
      }
    ],
    "corrected": "De gav bogen til os i gave.",
    "note": "Efter et styrende forholdsord eller udsagnsord skal pronomenet stå i objektsform; derfor rettes \"til vi\" til \"til os\"."
  },
  {
    "id": "fe-punct-07",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Jeg er sulten\" sagde drengen højt.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "sulten\"",
        "accepted_replacements": [
          "sulten,\""
        ]
      }
    ],
    "corrected": "\"Jeg er sulten,\" sagde drengen højt.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"sulten\"\" til \"sulten,\"\"."
  },
  {
    "id": "fe-punct-08",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Pas på trappen\" advarede hun venligt.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "trappen\"",
        "accepted_replacements": [
          "trappen,\""
        ]
      }
    ],
    "corrected": "\"Pas på trappen,\" advarede hun venligt.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"trappen\"\" til \"trappen,\"\"."
  },
  {
    "id": "fe-punct-09",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Det regner igen\" sukkede han.",
    "error_spans": [
      {
        "start_token": 2,
        "end_token": 2,
        "original": "igen\"",
        "accepted_replacements": [
          "igen,\""
        ]
      }
    ],
    "corrected": "\"Det regner igen,\" sukkede han.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"igen\"\" til \"igen,\"\"."
  },
  {
    "id": "fe-punct-10",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Vi ses i morgen\" lovede veninderne hinanden.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "morgen\"",
        "accepted_replacements": [
          "morgen,\""
        ]
      }
    ],
    "corrected": "\"Vi ses i morgen,\" lovede veninderne hinanden.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"morgen\"\" til \"morgen,\"\"."
  },
  {
    "id": "fe-punct-11",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Her er meget smukt\" udbrød turisterne.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "smukt\"",
        "accepted_replacements": [
          "smukt,\""
        ]
      }
    ],
    "corrected": "\"Her er meget smukt,\" udbrød turisterne.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"smukt\"\" til \"smukt,\"\"."
  },
  {
    "id": "fe-punct-12",
    "level": "B2",
    "mode": "find_error",
    "original": "\"Tag din jakke på\" mindede moderen ham om.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 3,
        "original": "på\"",
        "accepted_replacements": [
          "på,\""
        ]
      }
    ],
    "corrected": "\"Tag din jakke på,\" mindede moderen ham om.",
    "note": "Når en direkte tale efterfølges af en omtaleled som \"sagde hun\", skal der stå komma før det afsluttende anførselstegn; derfor rettes \"på\"\" til \"på,\"\"."
  },
  {
    "id": "fe-punct-list-01",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi købte mælk, brød, og ost.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "brød, og",
        "accepted_replacements": [
          "brød og"
        ]
      }
    ],
    "corrected": "Vi købte mælk, brød og ost.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-02",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun pakkede en kjole, et par sko, og en hat.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "sko, og",
        "accepted_replacements": [
          "sko og"
        ]
      }
    ],
    "corrected": "Hun pakkede en kjole, et par sko og en hat.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-03",
    "level": "B2",
    "mode": "find_error",
    "original": "De besøgte Paris, Rom, og Berlin på deres rejse.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "Rom, og",
        "accepted_replacements": [
          "Rom og"
        ]
      }
    ],
    "corrected": "De besøgte Paris, Rom og Berlin på deres rejse.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-04",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg skal bruge papir, en blyant, og en lineal.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "blyant, og",
        "accepted_replacements": [
          "blyant og"
        ]
      }
    ],
    "corrected": "Jeg skal bruge papir, en blyant og en lineal.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-05",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi så løver, elefanter, og giraffer i zoologisk have.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "elefanter, og",
        "accepted_replacements": [
          "elefanter og"
        ]
      }
    ],
    "corrected": "Vi så løver, elefanter og giraffer i zoologisk have.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-06",
    "level": "B2",
    "mode": "find_error",
    "original": "Hun inviterede sin søster, sin bror, og sine forældre.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "bror, og",
        "accepted_replacements": [
          "bror og"
        ]
      }
    ],
    "corrected": "Hun inviterede sin søster, sin bror og sine forældre.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-07",
    "level": "B1",
    "mode": "find_error",
    "original": "Vi spiste suppe, fisk, og dessert til middag.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "fisk, og",
        "accepted_replacements": [
          "fisk og"
        ]
      }
    ],
    "corrected": "Vi spiste suppe, fisk og dessert til middag.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-08",
    "level": "B2",
    "mode": "find_error",
    "original": "De malede væggene hvide, lofterne grå, og dørene sorte.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "grå, og",
        "accepted_replacements": [
          "grå og"
        ]
      }
    ],
    "corrected": "De malede væggene hvide, lofterne grå og dørene sorte.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-09",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg tog mit pas, mine penge, og min telefon med.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 6,
        "original": "penge, og",
        "accepted_replacements": [
          "penge og"
        ]
      }
    ],
    "corrected": "Jeg tog mit pas, mine penge og min telefon med.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-10",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun samlede æbler, pærer, og blommer i haven.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "pærer, og",
        "accepted_replacements": [
          "pærer og"
        ]
      }
    ],
    "corrected": "Hun samlede æbler, pærer og blommer i haven.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-11",
    "level": "B2",
    "mode": "find_error",
    "original": "Vi mødte lærere, elever, og forældre til arrangementet.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "elever, og",
        "accepted_replacements": [
          "elever og"
        ]
      }
    ],
    "corrected": "Vi mødte lærere, elever og forældre til arrangementet.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-12",
    "level": "B1",
    "mode": "find_error",
    "original": "De solgte borde, stole, og lamper på loppemarkedet.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "stole, og",
        "accepted_replacements": [
          "stole og"
        ]
      }
    ],
    "corrected": "De solgte borde, stole og lamper på loppemarkedet.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-13",
    "level": "B1",
    "mode": "find_error",
    "original": "Jeg hørte fugle, bølger, og vinden i træerne.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "bølger, og",
        "accepted_replacements": [
          "bølger og"
        ]
      }
    ],
    "corrected": "Jeg hørte fugle, bølger og vinden i træerne.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  },
  {
    "id": "fe-punct-list-14",
    "level": "B1",
    "mode": "find_error",
    "original": "Hun bagte boller, kager, og en lagkage til festen.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 4,
        "original": "kager, og",
        "accepted_replacements": [
          "kager og"
        ]
      }
    ],
    "corrected": "Hun bagte boller, kager og en lagkage til festen.",
    "note": "I en simpel opremsning med \"og\" sætter man ikke komma foran \"og\"; kommaet fjernes derfor."
  }
];

  var COMMA = [
    {
      "id": "komma-at-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg tror at vejret bliver bedre i morgen",
      "accepted": {
        "start_comma": [
          "Jeg tror, at vejret bliver bedre i morgen."
        ],
        "no_start_comma": [
          "Jeg tror at vejret bliver bedre i morgen."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun sagde at hun kommer klokken ti",
      "accepted": {
        "start_comma": [
          "Hun sagde, at hun kommer klokken ti."
        ],
        "no_start_comma": [
          "Hun sagde at hun kommer klokken ti."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi ved at toget er forsinket i dag",
      "accepted": {
        "start_comma": [
          "Vi ved, at toget er forsinket i dag."
        ],
        "no_start_comma": [
          "Vi ved at toget er forsinket i dag."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han håber at han består eksamenen",
      "accepted": {
        "start_comma": [
          "Han håber, at han består eksamenen."
        ],
        "no_start_comma": [
          "Han håber at han består eksamenen."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De mener at prisen er for høj",
      "accepted": {
        "start_comma": [
          "De mener, at prisen er for høj."
        ],
        "no_start_comma": [
          "De mener at prisen er for høj."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-06",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg synes at filmen var kedelig",
      "accepted": {
        "start_comma": [
          "Jeg synes, at filmen var kedelig."
        ],
        "no_start_comma": [
          "Jeg synes at filmen var kedelig."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Chefen indrømmede at han havde glemt mødet",
      "accepted": {
        "start_comma": [
          "Chefen indrømmede, at han havde glemt mødet."
        ],
        "no_start_comma": [
          "Chefen indrømmede at han havde glemt mødet."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Læreren forklarede at opgaven var svær",
      "accepted": {
        "start_comma": [
          "Læreren forklarede, at opgaven var svær."
        ],
        "no_start_comma": [
          "Læreren forklarede at opgaven var svær."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi hørte at butikken lukker tidligt i dag",
      "accepted": {
        "start_comma": [
          "Vi hørte, at butikken lukker tidligt i dag."
        ],
        "no_start_comma": [
          "Vi hørte at butikken lukker tidligt i dag."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-10",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun skrev at hun snart kommer hjem",
      "accepted": {
        "start_comma": [
          "Hun skrev, at hun snart kommer hjem."
        ],
        "no_start_comma": [
          "Hun skrev at hun snart kommer hjem."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-11",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg antager at han allerede ved besked",
      "accepted": {
        "start_comma": [
          "Jeg antager, at han allerede ved besked."
        ],
        "no_start_comma": [
          "Jeg antager at han allerede ved besked."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De fortalte at huset er til salg",
      "accepted": {
        "start_comma": [
          "De fortalte, at huset er til salg."
        ],
        "no_start_comma": [
          "De fortalte at huset er til salg."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han lovede at han ville ringe senere",
      "accepted": {
        "start_comma": [
          "Han lovede, at han ville ringe senere."
        ],
        "no_start_comma": [
          "Han lovede at han ville ringe senere."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-14",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi opdagede at døren stod åben",
      "accepted": {
        "start_comma": [
          "Vi opdagede, at døren stod åben."
        ],
        "no_start_comma": [
          "Vi opdagede at døren stod åben."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-at-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg frygter at vi kommer for sent",
      "accepted": {
        "start_comma": [
          "Jeg frygter, at vi kommer for sent."
        ],
        "no_start_comma": [
          "Jeg frygter at vi kommer for sent."
        ]
      },
      "note": "Kommaet foran \"at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg blev hjemme fordi jeg var syg",
      "accepted": {
        "start_comma": [
          "Jeg blev hjemme, fordi jeg var syg."
        ],
        "no_start_comma": [
          "Jeg blev hjemme fordi jeg var syg."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun tog bussen fordi hendes bil var i værksted",
      "accepted": {
        "start_comma": [
          "Hun tog bussen, fordi hendes bil var i værksted."
        ],
        "no_start_comma": [
          "Hun tog bussen fordi hendes bil var i værksted."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi aflyste turen fordi vejret var dårligt",
      "accepted": {
        "start_comma": [
          "Vi aflyste turen, fordi vejret var dårligt."
        ],
        "no_start_comma": [
          "Vi aflyste turen fordi vejret var dårligt."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han kom for sent fordi toget var forsinket",
      "accepted": {
        "start_comma": [
          "Han kom for sent, fordi toget var forsinket."
        ],
        "no_start_comma": [
          "Han kom for sent fordi toget var forsinket."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De flyttede fordi lejligheden var for lille",
      "accepted": {
        "start_comma": [
          "De flyttede, fordi lejligheden var for lille."
        ],
        "no_start_comma": [
          "De flyttede fordi lejligheden var for lille."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-06",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg læste bogen igen fordi jeg havde glemt handlingen",
      "accepted": {
        "start_comma": [
          "Jeg læste bogen igen, fordi jeg havde glemt handlingen."
        ],
        "no_start_comma": [
          "Jeg læste bogen igen fordi jeg havde glemt handlingen."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun græd fordi filmen var trist",
      "accepted": {
        "start_comma": [
          "Hun græd, fordi filmen var trist."
        ],
        "no_start_comma": [
          "Hun græd fordi filmen var trist."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi tændte for varmen fordi det var koldt ude",
      "accepted": {
        "start_comma": [
          "Vi tændte for varmen, fordi det var koldt ude."
        ],
        "no_start_comma": [
          "Vi tændte for varmen fordi det var koldt ude."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han sagde op fordi han ville prøve noget nyt",
      "accepted": {
        "start_comma": [
          "Han sagde op, fordi han ville prøve noget nyt."
        ],
        "no_start_comma": [
          "Han sagde op fordi han ville prøve noget nyt."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-10",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De ringede til politiet fordi de havde set et indbrud",
      "accepted": {
        "start_comma": [
          "De ringede til politiet, fordi de havde set et indbrud."
        ],
        "no_start_comma": [
          "De ringede til politiet fordi de havde set et indbrud."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-11",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg tog en paraply med fordi det så ud til regn",
      "accepted": {
        "start_comma": [
          "Jeg tog en paraply med, fordi det så ud til regn."
        ],
        "no_start_comma": [
          "Jeg tog en paraply med fordi det så ud til regn."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun øvede hver dag fordi hun ville blive bedre",
      "accepted": {
        "start_comma": [
          "Hun øvede hver dag, fordi hun ville blive bedre."
        ],
        "no_start_comma": [
          "Hun øvede hver dag fordi hun ville blive bedre."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi spiste tidligt fordi vi skulle i biografen",
      "accepted": {
        "start_comma": [
          "Vi spiste tidligt, fordi vi skulle i biografen."
        ],
        "no_start_comma": [
          "Vi spiste tidligt fordi vi skulle i biografen."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-14",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han sov længe fordi han havde arbejdet sent",
      "accepted": {
        "start_comma": [
          "Han sov længe, fordi han havde arbejdet sent."
        ],
        "no_start_comma": [
          "Han sov længe fordi han havde arbejdet sent."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-fordi-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De sagde ja fordi tilbuddet var godt",
      "accepted": {
        "start_comma": [
          "De sagde ja, fordi tilbuddet var godt."
        ],
        "no_start_comma": [
          "De sagde ja fordi tilbuddet var godt."
        ]
      },
      "note": "Kommaet foran \"fordi\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Du må gerne låne bogen hvis du passer på den",
      "accepted": {
        "start_comma": [
          "Du må gerne låne bogen, hvis du passer på den."
        ],
        "no_start_comma": [
          "Du må gerne låne bogen hvis du passer på den."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi tager til stranden hvis solen skinner i morgen",
      "accepted": {
        "start_comma": [
          "Vi tager til stranden, hvis solen skinner i morgen."
        ],
        "no_start_comma": [
          "Vi tager til stranden hvis solen skinner i morgen."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg hjælper gerne hvis du har brug for det",
      "accepted": {
        "start_comma": [
          "Jeg hjælper gerne, hvis du har brug for det."
        ],
        "no_start_comma": [
          "Jeg hjælper gerne hvis du har brug for det."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun bliver glad hvis du ringer til hende",
      "accepted": {
        "start_comma": [
          "Hun bliver glad, hvis du ringer til hende."
        ],
        "no_start_comma": [
          "Hun bliver glad hvis du ringer til hende."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi når toget hvis vi skynder os",
      "accepted": {
        "start_comma": [
          "Vi når toget, hvis vi skynder os."
        ],
        "no_start_comma": [
          "Vi når toget hvis vi skynder os."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-06",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han køber huset hvis banken godkender lånet",
      "accepted": {
        "start_comma": [
          "Han køber huset, hvis banken godkender lånet."
        ],
        "no_start_comma": [
          "Han køber huset hvis banken godkender lånet."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "I kan gå tidligt hvis arbejdet er færdigt",
      "accepted": {
        "start_comma": [
          "I kan gå tidligt, hvis arbejdet er færdigt."
        ],
        "no_start_comma": [
          "I kan gå tidligt hvis arbejdet er færdigt."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi aflyser festen hvis det regner hele dagen",
      "accepted": {
        "start_comma": [
          "Vi aflyser festen, hvis det regner hele dagen."
        ],
        "no_start_comma": [
          "Vi aflyser festen hvis det regner hele dagen."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg skriver under hvis betingelserne er rimelige",
      "accepted": {
        "start_comma": [
          "Jeg skriver under, hvis betingelserne er rimelige."
        ],
        "no_start_comma": [
          "Jeg skriver under hvis betingelserne er rimelige."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-10",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun tager jobbet hvis lønnen er høj nok",
      "accepted": {
        "start_comma": [
          "Hun tager jobbet, hvis lønnen er høj nok."
        ],
        "no_start_comma": [
          "Hun tager jobbet hvis lønnen er høj nok."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-11",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi besøger jer hvis vi har tid i weekenden",
      "accepted": {
        "start_comma": [
          "Vi besøger jer, hvis vi har tid i weekenden."
        ],
        "no_start_comma": [
          "Vi besøger jer hvis vi har tid i weekenden."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han ringer tilbage hvis han har et øjeblik",
      "accepted": {
        "start_comma": [
          "Han ringer tilbage, hvis han har et øjeblik."
        ],
        "no_start_comma": [
          "Han ringer tilbage hvis han har et øjeblik."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De flytter til byen hvis de finder en god lejlighed",
      "accepted": {
        "start_comma": [
          "De flytter til byen, hvis de finder en god lejlighed."
        ],
        "no_start_comma": [
          "De flytter til byen hvis de finder en god lejlighed."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-14",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg siger det til ham hvis du vil have det",
      "accepted": {
        "start_comma": [
          "Jeg siger det til ham, hvis du vil have det."
        ],
        "no_start_comma": [
          "Jeg siger det til ham hvis du vil have det."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-hvis-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi fejrer det stort hvis holdet vinder",
      "accepted": {
        "start_comma": [
          "Vi fejrer det stort, hvis holdet vinder."
        ],
        "no_start_comma": [
          "Vi fejrer det stort hvis holdet vinder."
        ]
      },
      "note": "Kommaet foran \"hvis\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg bliver glad når solen skinner",
      "accepted": {
        "start_comma": [
          "Jeg bliver glad, når solen skinner."
        ],
        "no_start_comma": [
          "Jeg bliver glad når solen skinner."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun synger altid når hun laver mad",
      "accepted": {
        "start_comma": [
          "Hun synger altid, når hun laver mad."
        ],
        "no_start_comma": [
          "Hun synger altid når hun laver mad."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi mødes som regel når der er ferie",
      "accepted": {
        "start_comma": [
          "Vi mødes som regel, når der er ferie."
        ],
        "no_start_comma": [
          "Vi mødes som regel når der er ferie."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han bliver nervøs når han skal tale foran andre",
      "accepted": {
        "start_comma": [
          "Han bliver nervøs, når han skal tale foran andre."
        ],
        "no_start_comma": [
          "Han bliver nervøs når han skal tale foran andre."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De besøger os ofte når de er i byen",
      "accepted": {
        "start_comma": [
          "De besøger os ofte, når de er i byen."
        ],
        "no_start_comma": [
          "De besøger os ofte når de er i byen."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-06",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg drikker te når det er koldt udenfor",
      "accepted": {
        "start_comma": [
          "Jeg drikker te, når det er koldt udenfor."
        ],
        "no_start_comma": [
          "Jeg drikker te når det er koldt udenfor."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun smiler bredt når børnene griner",
      "accepted": {
        "start_comma": [
          "Hun smiler bredt, når børnene griner."
        ],
        "no_start_comma": [
          "Hun smiler bredt når børnene griner."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi tager cyklen når vejret er godt",
      "accepted": {
        "start_comma": [
          "Vi tager cyklen, når vejret er godt."
        ],
        "no_start_comma": [
          "Vi tager cyklen når vejret er godt."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han ringer altid når han lander i lufthavnen",
      "accepted": {
        "start_comma": [
          "Han ringer altid, når han lander i lufthavnen."
        ],
        "no_start_comma": [
          "Han ringer altid når han lander i lufthavnen."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-10",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De spiller kort når de keder sig",
      "accepted": {
        "start_comma": [
          "De spiller kort, når de keder sig."
        ],
        "no_start_comma": [
          "De spiller kort når de keder sig."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-11",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg låser døren når jeg forlader huset",
      "accepted": {
        "start_comma": [
          "Jeg låser døren, når jeg forlader huset."
        ],
        "no_start_comma": [
          "Jeg låser døren når jeg forlader huset."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun læser avisen når hun drikker morgenkaffe",
      "accepted": {
        "start_comma": [
          "Hun læser avisen, når hun drikker morgenkaffe."
        ],
        "no_start_comma": [
          "Hun læser avisen når hun drikker morgenkaffe."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi hygger os når familien samles",
      "accepted": {
        "start_comma": [
          "Vi hygger os, når familien samles."
        ],
        "no_start_comma": [
          "Vi hygger os når familien samles."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-14",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han stresser når deadline nærmer sig",
      "accepted": {
        "start_comma": [
          "Han stresser, når deadline nærmer sig."
        ],
        "no_start_comma": [
          "Han stresser når deadline nærmer sig."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-når-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De holder pause når de har arbejdet længe",
      "accepted": {
        "start_comma": [
          "De holder pause, når de har arbejdet længe."
        ],
        "no_start_comma": [
          "De holder pause når de har arbejdet længe."
        ]
      },
      "note": "Kommaet foran \"når\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-01",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun lyttede til musik mens hun lavede mad",
      "accepted": {
        "start_comma": [
          "Hun lyttede til musik, mens hun lavede mad."
        ],
        "no_start_comma": [
          "Hun lyttede til musik mens hun lavede mad."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-02",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg læste bogen mens toget kørte mod byen",
      "accepted": {
        "start_comma": [
          "Jeg læste bogen, mens toget kørte mod byen."
        ],
        "no_start_comma": [
          "Jeg læste bogen mens toget kørte mod byen."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-03",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han ventede udenfor mens hun handlede ind",
      "accepted": {
        "start_comma": [
          "Han ventede udenfor, mens hun handlede ind."
        ],
        "no_start_comma": [
          "Han ventede udenfor mens hun handlede ind."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De talte sammen mens børnene legede i haven",
      "accepted": {
        "start_comma": [
          "De talte sammen, mens børnene legede i haven."
        ],
        "no_start_comma": [
          "De talte sammen mens børnene legede i haven."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi så fjernsyn mens det regnede udenfor",
      "accepted": {
        "start_comma": [
          "Vi så fjernsyn, mens det regnede udenfor."
        ],
        "no_start_comma": [
          "Vi så fjernsyn mens det regnede udenfor."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun skrev noter mens læreren forklarede opgaven",
      "accepted": {
        "start_comma": [
          "Hun skrev noter, mens læreren forklarede opgaven."
        ],
        "no_start_comma": [
          "Hun skrev noter mens læreren forklarede opgaven."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han sov mens flyet fløj over Atlanten",
      "accepted": {
        "start_comma": [
          "Han sov, mens flyet fløj over Atlanten."
        ],
        "no_start_comma": [
          "Han sov mens flyet fløj over Atlanten."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-08",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg tjekkede mails mens kaffen blev varmet op",
      "accepted": {
        "start_comma": [
          "Jeg tjekkede mails, mens kaffen blev varmet op."
        ],
        "no_start_comma": [
          "Jeg tjekkede mails mens kaffen blev varmet op."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-09",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De gik en tur mens solen gik ned",
      "accepted": {
        "start_comma": [
          "De gik en tur, mens solen gik ned."
        ],
        "no_start_comma": [
          "De gik en tur mens solen gik ned."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-10",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun passede huset mens familien var på ferie",
      "accepted": {
        "start_comma": [
          "Hun passede huset, mens familien var på ferie."
        ],
        "no_start_comma": [
          "Hun passede huset mens familien var på ferie."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi arbejdede koncentreret mens musikken spillede i baggrunden",
      "accepted": {
        "start_comma": [
          "Vi arbejdede koncentreret, mens musikken spillede i baggrunden."
        ],
        "no_start_comma": [
          "Vi arbejdede koncentreret mens musikken spillede i baggrunden."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-12",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han tog noter mens mødet stod på",
      "accepted": {
        "start_comma": [
          "Han tog noter, mens mødet stod på."
        ],
        "no_start_comma": [
          "Han tog noter mens mødet stod på."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-13",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De ventede tålmodigt mens lægen undersøgte patienten",
      "accepted": {
        "start_comma": [
          "De ventede tålmodigt, mens lægen undersøgte patienten."
        ],
        "no_start_comma": [
          "De ventede tålmodigt mens lægen undersøgte patienten."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg ryddede op mens gæsterne ankom",
      "accepted": {
        "start_comma": [
          "Jeg ryddede op, mens gæsterne ankom."
        ],
        "no_start_comma": [
          "Jeg ryddede op mens gæsterne ankom."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-mens-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Peter kan lide fodbold mens hans søster foretrækker svømning",
      "accepted": {
        "start_comma": [
          "Peter kan lide fodbold, mens hans søster foretrækker svømning."
        ],
        "no_start_comma": [
          "Peter kan lide fodbold mens hans søster foretrækker svømning."
        ]
      },
      "note": "Kommaet foran \"mens\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-01",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun ringede til mig før hun gik hjemmefra",
      "accepted": {
        "start_comma": [
          "Hun ringede til mig, før hun gik hjemmefra."
        ],
        "no_start_comma": [
          "Hun ringede til mig før hun gik hjemmefra."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-02",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi spiste morgenmad før vi tog til lufthavnen",
      "accepted": {
        "start_comma": [
          "Vi spiste morgenmad, før vi tog til lufthavnen."
        ],
        "no_start_comma": [
          "Vi spiste morgenmad før vi tog til lufthavnen."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-03",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han læste kontrakten grundigt før han skrev under",
      "accepted": {
        "start_comma": [
          "Han læste kontrakten grundigt, før han skrev under."
        ],
        "no_start_comma": [
          "Han læste kontrakten grundigt før han skrev under."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De ryddede bordet før gæsterne ankom",
      "accepted": {
        "start_comma": [
          "De ryddede bordet, før gæsterne ankom."
        ],
        "no_start_comma": [
          "De ryddede bordet før gæsterne ankom."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg tjekkede vejret før vi planlagde turen",
      "accepted": {
        "start_comma": [
          "Jeg tjekkede vejret, før vi planlagde turen."
        ],
        "no_start_comma": [
          "Jeg tjekkede vejret før vi planlagde turen."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun øvede sin tale mange gange før konferencen begyndte",
      "accepted": {
        "start_comma": [
          "Hun øvede sin tale mange gange, før konferencen begyndte."
        ],
        "no_start_comma": [
          "Hun øvede sin tale mange gange før konferencen begyndte."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi betalte regningen før fristen udløb",
      "accepted": {
        "start_comma": [
          "Vi betalte regningen, før fristen udløb."
        ],
        "no_start_comma": [
          "Vi betalte regningen før fristen udløb."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-08",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han sagde farvel til alle før han rejste",
      "accepted": {
        "start_comma": [
          "Han sagde farvel til alle, før han rejste."
        ],
        "no_start_comma": [
          "Han sagde farvel til alle før han rejste."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-09",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De pakkede bilen før solen stod op",
      "accepted": {
        "start_comma": [
          "De pakkede bilen, før solen stod op."
        ],
        "no_start_comma": [
          "De pakkede bilen før solen stod op."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-10",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg slukkede lyset før jeg gik i seng",
      "accepted": {
        "start_comma": [
          "Jeg slukkede lyset, før jeg gik i seng."
        ],
        "no_start_comma": [
          "Jeg slukkede lyset før jeg gik i seng."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun læste bogen færdig før filmen kom i biografen",
      "accepted": {
        "start_comma": [
          "Hun læste bogen færdig, før filmen kom i biografen."
        ],
        "no_start_comma": [
          "Hun læste bogen færdig før filmen kom i biografen."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-12",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi mødtes kort før mødet officielt startede",
      "accepted": {
        "start_comma": [
          "Vi mødtes kort, før mødet officielt startede."
        ],
        "no_start_comma": [
          "Vi mødtes kort før mødet officielt startede."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-13",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han tjekkede ind før flyet lettede",
      "accepted": {
        "start_comma": [
          "Han tjekkede ind, før flyet lettede."
        ],
        "no_start_comma": [
          "Han tjekkede ind før flyet lettede."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De aftalte prisen før kontrakten blev underskrevet",
      "accepted": {
        "start_comma": [
          "De aftalte prisen, før kontrakten blev underskrevet."
        ],
        "no_start_comma": [
          "De aftalte prisen før kontrakten blev underskrevet."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-før-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg vandede blomsterne før jeg tog på arbejde",
      "accepted": {
        "start_comma": [
          "Jeg vandede blomsterne, før jeg tog på arbejde."
        ],
        "no_start_comma": [
          "Jeg vandede blomsterne før jeg tog på arbejde."
        ]
      },
      "note": "Kommaet foran \"før\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-01",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun følte sig lettet efter at eksamenen var overstået",
      "accepted": {
        "start_comma": [
          "Hun følte sig lettet, efter at eksamenen var overstået."
        ],
        "no_start_comma": [
          "Hun følte sig lettet efter at eksamenen var overstået."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-02",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi tog hjem efter at festen var slut",
      "accepted": {
        "start_comma": [
          "Vi tog hjem, efter at festen var slut."
        ],
        "no_start_comma": [
          "Vi tog hjem efter at festen var slut."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-03",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han begyndte at træne igen efter at han var kommet sig",
      "accepted": {
        "start_comma": [
          "Han begyndte at træne igen, efter at han var kommet sig."
        ],
        "no_start_comma": [
          "Han begyndte at træne igen efter at han var kommet sig."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De solgte huset efter at børnene var flyttet hjemmefra",
      "accepted": {
        "start_comma": [
          "De solgte huset, efter at børnene var flyttet hjemmefra."
        ],
        "no_start_comma": [
          "De solgte huset efter at børnene var flyttet hjemmefra."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg ringede til dig efter at jeg havde læst beskeden",
      "accepted": {
        "start_comma": [
          "Jeg ringede til dig, efter at jeg havde læst beskeden."
        ],
        "no_start_comma": [
          "Jeg ringede til dig efter at jeg havde læst beskeden."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun skiftede job efter at firmaet havde fyret halvdelen af staben",
      "accepted": {
        "start_comma": [
          "Hun skiftede job, efter at firmaet havde fyret halvdelen af staben."
        ],
        "no_start_comma": [
          "Hun skiftede job efter at firmaet havde fyret halvdelen af staben."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi rejste videre efter at vi havde set museet færdigt",
      "accepted": {
        "start_comma": [
          "Vi rejste videre, efter at vi havde set museet færdigt."
        ],
        "no_start_comma": [
          "Vi rejste videre efter at vi havde set museet færdigt."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-08",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han smilede bredt efter at han havde hørt nyheden",
      "accepted": {
        "start_comma": [
          "Han smilede bredt, efter at han havde hørt nyheden."
        ],
        "no_start_comma": [
          "Han smilede bredt efter at han havde hørt nyheden."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-09",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De flyttede sammen efter at de havde kendt hinanden i to år",
      "accepted": {
        "start_comma": [
          "De flyttede sammen, efter at de havde kendt hinanden i to år."
        ],
        "no_start_comma": [
          "De flyttede sammen efter at de havde kendt hinanden i to år."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-10",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg følte mig tryg efter at lægen havde undersøgt mig",
      "accepted": {
        "start_comma": [
          "Jeg følte mig tryg, efter at lægen havde undersøgt mig."
        ],
        "no_start_comma": [
          "Jeg følte mig tryg efter at lægen havde undersøgt mig."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun begyndte at studere efter at hun havde arbejdet nogle år",
      "accepted": {
        "start_comma": [
          "Hun begyndte at studere, efter at hun havde arbejdet nogle år."
        ],
        "no_start_comma": [
          "Hun begyndte at studere efter at hun havde arbejdet nogle år."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-12",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi fik ro efter at naboerne var flyttet",
      "accepted": {
        "start_comma": [
          "Vi fik ro, efter at naboerne var flyttet."
        ],
        "no_start_comma": [
          "Vi fik ro efter at naboerne var flyttet."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-13",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han vendte tilbage til arbejdet efter at ferien var slut",
      "accepted": {
        "start_comma": [
          "Han vendte tilbage til arbejdet, efter at ferien var slut."
        ],
        "no_start_comma": [
          "Han vendte tilbage til arbejdet efter at ferien var slut."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De genåbnede butikken efter at renoveringen var færdig",
      "accepted": {
        "start_comma": [
          "De genåbnede butikken, efter at renoveringen var færdig."
        ],
        "no_start_comma": [
          "De genåbnede butikken efter at renoveringen var færdig."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-efter-at-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg lærte dansk hurtigere efter at jeg havde flyttet til Danmark",
      "accepted": {
        "start_comma": [
          "Jeg lærte dansk hurtigere, efter at jeg havde flyttet til Danmark."
        ],
        "no_start_comma": [
          "Jeg lærte dansk hurtigere efter at jeg havde flyttet til Danmark."
        ]
      },
      "note": "Kommaet foran \"efter at\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-01",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun tog på arbejde selvom hun var træt",
      "accepted": {
        "start_comma": [
          "Hun tog på arbejde, selvom hun var træt."
        ],
        "no_start_comma": [
          "Hun tog på arbejde selvom hun var træt."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-02",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi gik en tur selvom det regnede",
      "accepted": {
        "start_comma": [
          "Vi gik en tur, selvom det regnede."
        ],
        "no_start_comma": [
          "Vi gik en tur selvom det regnede."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-03",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han spiste ikke morgenmad selvom han var sulten",
      "accepted": {
        "start_comma": [
          "Han spiste ikke morgenmad, selvom han var sulten."
        ],
        "no_start_comma": [
          "Han spiste ikke morgenmad selvom han var sulten."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-04",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De tog af sted selvom bilen var næsten tom for benzin",
      "accepted": {
        "start_comma": [
          "De tog af sted, selvom bilen var næsten tom for benzin."
        ],
        "no_start_comma": [
          "De tog af sted selvom bilen var næsten tom for benzin."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-05",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Jeg kunne ikke sove selvom jeg var meget træt",
      "accepted": {
        "start_comma": [
          "Jeg kunne ikke sove, selvom jeg var meget træt."
        ],
        "no_start_comma": [
          "Jeg kunne ikke sove selvom jeg var meget træt."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-06",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun grinte selvom situationen egentlig var alvorlig",
      "accepted": {
        "start_comma": [
          "Hun grinte, selvom situationen egentlig var alvorlig."
        ],
        "no_start_comma": [
          "Hun grinte selvom situationen egentlig var alvorlig."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-07",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi fortsatte mødet selvom halvdelen ikke var dukket op",
      "accepted": {
        "start_comma": [
          "Vi fortsatte mødet, selvom halvdelen ikke var dukket op."
        ],
        "no_start_comma": [
          "Vi fortsatte mødet selvom halvdelen ikke var dukket op."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-08",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han vandt løbet selvom han havde skadet benet",
      "accepted": {
        "start_comma": [
          "Han vandt løbet, selvom han havde skadet benet."
        ],
        "no_start_comma": [
          "Han vandt løbet selvom han havde skadet benet."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-09",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De blev boende i byen selvom huslejen steg hvert år",
      "accepted": {
        "start_comma": [
          "De blev boende i byen, selvom huslejen steg hvert år."
        ],
        "no_start_comma": [
          "De blev boende i byen selvom huslejen steg hvert år."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-10",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Jeg kunne ikke lide filmen selvom alle andre roste den",
      "accepted": {
        "start_comma": [
          "Jeg kunne ikke lide filmen, selvom alle andre roste den."
        ],
        "no_start_comma": [
          "Jeg kunne ikke lide filmen selvom alle andre roste den."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-11",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun bestod eksamenen selvom hun ikke havde læst ret meget",
      "accepted": {
        "start_comma": [
          "Hun bestod eksamenen, selvom hun ikke havde læst ret meget."
        ],
        "no_start_comma": [
          "Hun bestod eksamenen selvom hun ikke havde læst ret meget."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-12",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi holdt festen udenfor selvom det blæste kraftigt",
      "accepted": {
        "start_comma": [
          "Vi holdt festen udenfor, selvom det blæste kraftigt."
        ],
        "no_start_comma": [
          "Vi holdt festen udenfor selvom det blæste kraftigt."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-13",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han sagde ja til jobbet selvom lønnen var lav",
      "accepted": {
        "start_comma": [
          "Han sagde ja til jobbet, selvom lønnen var lav."
        ],
        "no_start_comma": [
          "Han sagde ja til jobbet selvom lønnen var lav."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-14",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De blev gift selvom familien var imod det",
      "accepted": {
        "start_comma": [
          "De blev gift, selvom familien var imod det."
        ],
        "no_start_comma": [
          "De blev gift selvom familien var imod det."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-selvom-15",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Jeg stolede på ham selvom han havde løjet før",
      "accepted": {
        "start_comma": [
          "Jeg stolede på ham, selvom han havde løjet før."
        ],
        "no_start_comma": [
          "Jeg stolede på ham selvom han havde løjet før."
        ]
      },
      "note": "Kommaet foran \"selvom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi ventede indtil bussen kom",
      "accepted": {
        "start_comma": [
          "Vi ventede, indtil bussen kom."
        ],
        "no_start_comma": [
          "Vi ventede indtil bussen kom."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun blev siddende indtil filmen sluttede",
      "accepted": {
        "start_comma": [
          "Hun blev siddende, indtil filmen sluttede."
        ],
        "no_start_comma": [
          "Hun blev siddende indtil filmen sluttede."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Børnene legede indtil det blev mørkt",
      "accepted": {
        "start_comma": [
          "Børnene legede, indtil det blev mørkt."
        ],
        "no_start_comma": [
          "Børnene legede indtil det blev mørkt."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg arbejdede indtil chefen sagde farvel",
      "accepted": {
        "start_comma": [
          "Jeg arbejdede, indtil chefen sagde farvel."
        ],
        "no_start_comma": [
          "Jeg arbejdede indtil chefen sagde farvel."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De spillede kort indtil toget ankom",
      "accepted": {
        "start_comma": [
          "De spillede kort, indtil toget ankom."
        ],
        "no_start_comma": [
          "De spillede kort indtil toget ankom."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han ventede på apoteket indtil hans navn blev råbt op",
      "accepted": {
        "start_comma": [
          "Han ventede på apoteket, indtil hans navn blev råbt op."
        ],
        "no_start_comma": [
          "Han ventede på apoteket indtil hans navn blev råbt op."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi blev i sommerhuset indtil efterårsferien sluttede",
      "accepted": {
        "start_comma": [
          "Vi blev i sommerhuset, indtil efterårsferien sluttede."
        ],
        "no_start_comma": [
          "Vi blev i sommerhuset indtil efterårsferien sluttede."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun læste bogen indtil hun faldt i søvn",
      "accepted": {
        "start_comma": [
          "Hun læste bogen, indtil hun faldt i søvn."
        ],
        "no_start_comma": [
          "Hun læste bogen indtil hun faldt i søvn."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-09",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi fortsatte mødet indtil alle spørgsmål var besvaret",
      "accepted": {
        "start_comma": [
          "Vi fortsatte mødet, indtil alle spørgsmål var besvaret."
        ],
        "no_start_comma": [
          "Vi fortsatte mødet indtil alle spørgsmål var besvaret."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-10",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han trænede hver dag indtil skaden heledes",
      "accepted": {
        "start_comma": [
          "Han trænede hver dag, indtil skaden heledes."
        ],
        "no_start_comma": [
          "Han trænede hver dag indtil skaden heledes."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi gemte os indtil faren var drevet over",
      "accepted": {
        "start_comma": [
          "Vi gemte os, indtil faren var drevet over."
        ],
        "no_start_comma": [
          "Vi gemte os indtil faren var drevet over."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun sparede op indtil hun havde nok til billetten",
      "accepted": {
        "start_comma": [
          "Hun sparede op, indtil hun havde nok til billetten."
        ],
        "no_start_comma": [
          "Hun sparede op indtil hun havde nok til billetten."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De blev ved med at ringe indtil nogen svarede",
      "accepted": {
        "start_comma": [
          "De blev ved med at ringe, indtil nogen svarede."
        ],
        "no_start_comma": [
          "De blev ved med at ringe indtil nogen svarede."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg holdt vejret indtil bilen var kørt forbi",
      "accepted": {
        "start_comma": [
          "Jeg holdt vejret, indtil bilen var kørt forbi."
        ],
        "no_start_comma": [
          "Jeg holdt vejret indtil bilen var kørt forbi."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi stod i kø indtil butikken åbnede",
      "accepted": {
        "start_comma": [
          "Vi stod i kø, indtil butikken åbnede."
        ],
        "no_start_comma": [
          "Vi stod i kø indtil butikken åbnede."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-16",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han blev på hospitalet indtil feberen forsvandt",
      "accepted": {
        "start_comma": [
          "Han blev på hospitalet, indtil feberen forsvandt."
        ],
        "no_start_comma": [
          "Han blev på hospitalet indtil feberen forsvandt."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-17",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi diskuterede sagen indtil vi nåede til enighed",
      "accepted": {
        "start_comma": [
          "Vi diskuterede sagen, indtil vi nåede til enighed."
        ],
        "no_start_comma": [
          "Vi diskuterede sagen indtil vi nåede til enighed."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-18",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun passede børnene indtil forældrene kom hjem",
      "accepted": {
        "start_comma": [
          "Hun passede børnene, indtil forældrene kom hjem."
        ],
        "no_start_comma": [
          "Hun passede børnene indtil forældrene kom hjem."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-indtil-19",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De arbejdede på projektet indtil deadline var overskredet",
      "accepted": {
        "start_comma": [
          "De arbejdede på projektet, indtil deadline var overskredet."
        ],
        "no_start_comma": [
          "De arbejdede på projektet indtil deadline var overskredet."
        ]
      },
      "note": "Kommaet foran \"indtil\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi tager til stranden medmindre det regner",
      "accepted": {
        "start_comma": [
          "Vi tager til stranden, medmindre det regner."
        ],
        "no_start_comma": [
          "Vi tager til stranden medmindre det regner."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun kommer til festen medmindre hun bliver syg",
      "accepted": {
        "start_comma": [
          "Hun kommer til festen, medmindre hun bliver syg."
        ],
        "no_start_comma": [
          "Hun kommer til festen medmindre hun bliver syg."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg spiser ude medmindre køleskabet er fyldt",
      "accepted": {
        "start_comma": [
          "Jeg spiser ude, medmindre køleskabet er fyldt."
        ],
        "no_start_comma": [
          "Jeg spiser ude medmindre køleskabet er fyldt."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi aflyser turen medmindre vejret bliver bedre",
      "accepted": {
        "start_comma": [
          "Vi aflyser turen, medmindre vejret bliver bedre."
        ],
        "no_start_comma": [
          "Vi aflyser turen medmindre vejret bliver bedre."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han låner bilen medmindre hans bror skal bruge den",
      "accepted": {
        "start_comma": [
          "Han låner bilen, medmindre hans bror skal bruge den."
        ],
        "no_start_comma": [
          "Han låner bilen medmindre hans bror skal bruge den."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi flytter mødet medmindre alle kan komme i dag",
      "accepted": {
        "start_comma": [
          "Vi flytter mødet, medmindre alle kan komme i dag."
        ],
        "no_start_comma": [
          "Vi flytter mødet medmindre alle kan komme i dag."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun siger op medmindre arbejdsforholdene forbedres",
      "accepted": {
        "start_comma": [
          "Hun siger op, medmindre arbejdsforholdene forbedres."
        ],
        "no_start_comma": [
          "Hun siger op medmindre arbejdsforholdene forbedres."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg stoler på ham medmindre han lyver igen",
      "accepted": {
        "start_comma": [
          "Jeg stoler på ham, medmindre han lyver igen."
        ],
        "no_start_comma": [
          "Jeg stoler på ham medmindre han lyver igen."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-09",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi bygger terrassen i år medmindre prisen stiger",
      "accepted": {
        "start_comma": [
          "Vi bygger terrassen i år, medmindre prisen stiger."
        ],
        "no_start_comma": [
          "Vi bygger terrassen i år medmindre prisen stiger."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-10",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De flytter til udlandet medmindre jobbet falder på plads her",
      "accepted": {
        "start_comma": [
          "De flytter til udlandet, medmindre jobbet falder på plads her."
        ],
        "no_start_comma": [
          "De flytter til udlandet medmindre jobbet falder på plads her."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun fortsætter uddannelsen medmindre hun finder et bedre tilbud",
      "accepted": {
        "start_comma": [
          "Hun fortsætter uddannelsen, medmindre hun finder et bedre tilbud."
        ],
        "no_start_comma": [
          "Hun fortsætter uddannelsen medmindre hun finder et bedre tilbud."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi betaler regningen i dag medmindre banken har lukket",
      "accepted": {
        "start_comma": [
          "Vi betaler regningen i dag, medmindre banken har lukket."
        ],
        "no_start_comma": [
          "Vi betaler regningen i dag medmindre banken har lukket."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg ringer til dig i aften medmindre jeg glemmer det",
      "accepted": {
        "start_comma": [
          "Jeg ringer til dig i aften, medmindre jeg glemmer det."
        ],
        "no_start_comma": [
          "Jeg ringer til dig i aften medmindre jeg glemmer det."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-14",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Virksomheden lukker afdelingen medmindre salget stiger igen",
      "accepted": {
        "start_comma": [
          "Virksomheden lukker afdelingen, medmindre salget stiger igen."
        ],
        "no_start_comma": [
          "Virksomheden lukker afdelingen medmindre salget stiger igen."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi beholder lejligheden medmindre huslejen bliver for høj",
      "accepted": {
        "start_comma": [
          "Vi beholder lejligheden, medmindre huslejen bliver for høj."
        ],
        "no_start_comma": [
          "Vi beholder lejligheden medmindre huslejen bliver for høj."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-16",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han accepterer tilbuddet medmindre der kommer et bedre",
      "accepted": {
        "start_comma": [
          "Han accepterer tilbuddet, medmindre der kommer et bedre."
        ],
        "no_start_comma": [
          "Han accepterer tilbuddet medmindre der kommer et bedre."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-17",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi rejser til Italien medmindre passet ikke er klar",
      "accepted": {
        "start_comma": [
          "Vi rejser til Italien, medmindre passet ikke er klar."
        ],
        "no_start_comma": [
          "Vi rejser til Italien medmindre passet ikke er klar."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-18",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Skolen aflyser udflugten medmindre vejret retter sig",
      "accepted": {
        "start_comma": [
          "Skolen aflyser udflugten, medmindre vejret retter sig."
        ],
        "no_start_comma": [
          "Skolen aflyser udflugten medmindre vejret retter sig."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-medmindre-19",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun udskyder operationen medmindre smerterne bliver værre",
      "accepted": {
        "start_comma": [
          "Hun udskyder operationen, medmindre smerterne bliver værre."
        ],
        "no_start_comma": [
          "Hun udskyder operationen medmindre smerterne bliver værre."
        ]
      },
      "note": "Kommaet foran \"medmindre\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han opførte sig som om han var chefen",
      "accepted": {
        "start_comma": [
          "Han opførte sig, som om han var chefen."
        ],
        "no_start_comma": [
          "Han opførte sig som om han var chefen."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun talte som om hun vidste alt",
      "accepted": {
        "start_comma": [
          "Hun talte, som om hun vidste alt."
        ],
        "no_start_comma": [
          "Hun talte som om hun vidste alt."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-03",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vejret føltes som om sommeren var kommet",
      "accepted": {
        "start_comma": [
          "Vejret føltes, som om sommeren var kommet."
        ],
        "no_start_comma": [
          "Vejret føltes som om sommeren var kommet."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han så ud som om han havde set et spøgelse",
      "accepted": {
        "start_comma": [
          "Han så ud, som om han havde set et spøgelse."
        ],
        "no_start_comma": [
          "Han så ud som om han havde set et spøgelse."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun smilede som om alt var i orden",
      "accepted": {
        "start_comma": [
          "Hun smilede, som om alt var i orden."
        ],
        "no_start_comma": [
          "Hun smilede som om alt var i orden."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Drengen løb som om huset stod i flammer",
      "accepted": {
        "start_comma": [
          "Drengen løb, som om huset stod i flammer."
        ],
        "no_start_comma": [
          "Drengen løb som om huset stod i flammer."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun svarede som om spørgsmålet var dumt",
      "accepted": {
        "start_comma": [
          "Hun svarede, som om spørgsmålet var dumt."
        ],
        "no_start_comma": [
          "Hun svarede som om spørgsmålet var dumt."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-08",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han spiste som om han ikke havde set mad i dagevis",
      "accepted": {
        "start_comma": [
          "Han spiste, som om han ikke havde set mad i dagevis."
        ],
        "no_start_comma": [
          "Han spiste som om han ikke havde set mad i dagevis."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun klædte sig som om det var vinter",
      "accepted": {
        "start_comma": [
          "Hun klædte sig, som om det var vinter."
        ],
        "no_start_comma": [
          "Hun klædte sig som om det var vinter."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-10",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han reagerede som om nyheden ikke overraskede ham",
      "accepted": {
        "start_comma": [
          "Han reagerede, som om nyheden ikke overraskede ham."
        ],
        "no_start_comma": [
          "Han reagerede som om nyheden ikke overraskede ham."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De fejrede sejren som om de havde vundet mesterskabet",
      "accepted": {
        "start_comma": [
          "De fejrede sejren, som om de havde vundet mesterskabet."
        ],
        "no_start_comma": [
          "De fejrede sejren som om de havde vundet mesterskabet."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun nikkede som om hun forstod hver detalje",
      "accepted": {
        "start_comma": [
          "Hun nikkede, som om hun forstod hver detalje."
        ],
        "no_start_comma": [
          "Hun nikkede som om hun forstod hver detalje."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-13",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han kørte som om han havde evig tid",
      "accepted": {
        "start_comma": [
          "Han kørte, som om han havde evig tid."
        ],
        "no_start_comma": [
          "Han kørte som om han havde evig tid."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-14",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hunden gøede som om nogen stod uden for døren",
      "accepted": {
        "start_comma": [
          "Hunden gøede, som om nogen stod uden for døren."
        ],
        "no_start_comma": [
          "Hunden gøede som om nogen stod uden for døren."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun grinede som om det var den sjoveste joke nogensinde",
      "accepted": {
        "start_comma": [
          "Hun grinede, som om det var den sjoveste joke nogensinde."
        ],
        "no_start_comma": [
          "Hun grinede som om det var den sjoveste joke nogensinde."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-16",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han arbejdede som om fristen var i morgen",
      "accepted": {
        "start_comma": [
          "Han arbejdede, som om fristen var i morgen."
        ],
        "no_start_comma": [
          "Han arbejdede som om fristen var i morgen."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-17",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De dansede som om ingen så på",
      "accepted": {
        "start_comma": [
          "De dansede, som om ingen så på."
        ],
        "no_start_comma": [
          "De dansede som om ingen så på."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-som-om-18",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun talte til ham som om han var et barn",
      "accepted": {
        "start_comma": [
          "Hun talte til ham, som om han var et barn."
        ],
        "no_start_comma": [
          "Hun talte til ham som om han var et barn."
        ]
      },
      "note": "Kommaet foran \"som om\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Luk vinduet inden du går",
      "accepted": {
        "start_comma": [
          "Luk vinduet, inden du går."
        ],
        "no_start_comma": [
          "Luk vinduet inden du går."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Ring til mig inden du kører hjemmefra",
      "accepted": {
        "start_comma": [
          "Ring til mig, inden du kører hjemmefra."
        ],
        "no_start_comma": [
          "Ring til mig inden du kører hjemmefra."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi skal nå toget inden dørene lukker",
      "accepted": {
        "start_comma": [
          "Vi skal nå toget, inden dørene lukker."
        ],
        "no_start_comma": [
          "Vi skal nå toget inden dørene lukker."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun ville male væggen inden gæsterne ankom",
      "accepted": {
        "start_comma": [
          "Hun ville male væggen, inden gæsterne ankom."
        ],
        "no_start_comma": [
          "Hun ville male væggen inden gæsterne ankom."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Jeg skal aflevere rapporten inden fristen udløber",
      "accepted": {
        "start_comma": [
          "Jeg skal aflevere rapporten, inden fristen udløber."
        ],
        "no_start_comma": [
          "Jeg skal aflevere rapporten inden fristen udløber."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-06",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vask hænder inden I spiser",
      "accepted": {
        "start_comma": [
          "Vask hænder, inden I spiser."
        ],
        "no_start_comma": [
          "Vask hænder inden I spiser."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han tjekkede bilen inden de kørte af sted",
      "accepted": {
        "start_comma": [
          "Han tjekkede bilen, inden de kørte af sted."
        ],
        "no_start_comma": [
          "Han tjekkede bilen inden de kørte af sted."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi bestilte bordet inden restauranten blev fuld",
      "accepted": {
        "start_comma": [
          "Vi bestilte bordet, inden restauranten blev fuld."
        ],
        "no_start_comma": [
          "Vi bestilte bordet inden restauranten blev fuld."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun pakkede kufferten inden flyet lettede",
      "accepted": {
        "start_comma": [
          "Hun pakkede kufferten, inden flyet lettede."
        ],
        "no_start_comma": [
          "Hun pakkede kufferten inden flyet lettede."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-10",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Læg telefonen væk inden mødet begynder",
      "accepted": {
        "start_comma": [
          "Læg telefonen væk, inden mødet begynder."
        ],
        "no_start_comma": [
          "Læg telefonen væk inden mødet begynder."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han ville tale med chefen inden han sagde op",
      "accepted": {
        "start_comma": [
          "Han ville tale med chefen, inden han sagde op."
        ],
        "no_start_comma": [
          "Han ville tale med chefen inden han sagde op."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-12",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi skal betale regningen inden den forfalder",
      "accepted": {
        "start_comma": [
          "Vi skal betale regningen, inden den forfalder."
        ],
        "no_start_comma": [
          "Vi skal betale regningen inden den forfalder."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-13",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun øvede sig på talen inden konferencen startede",
      "accepted": {
        "start_comma": [
          "Hun øvede sig på talen, inden konferencen startede."
        ],
        "no_start_comma": [
          "Hun øvede sig på talen inden konferencen startede."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-14",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Sluk lyset inden du forlader lokalet",
      "accepted": {
        "start_comma": [
          "Sluk lyset, inden du forlader lokalet."
        ],
        "no_start_comma": [
          "Sluk lyset inden du forlader lokalet."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han ringede til banken inden den lukkede",
      "accepted": {
        "start_comma": [
          "Han ringede til banken, inden den lukkede."
        ],
        "no_start_comma": [
          "Han ringede til banken inden den lukkede."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-16",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi tjekkede vejrudsigten inden vi tog af sted",
      "accepted": {
        "start_comma": [
          "Vi tjekkede vejrudsigten, inden vi tog af sted."
        ],
        "no_start_comma": [
          "Vi tjekkede vejrudsigten inden vi tog af sted."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-17",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun afleverede nøglen inden hun flyttede ud",
      "accepted": {
        "start_comma": [
          "Hun afleverede nøglen, inden hun flyttede ud."
        ],
        "no_start_comma": [
          "Hun afleverede nøglen inden hun flyttede ud."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-inden-18",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Underskriv kontrakten inden tilbuddet udløber",
      "accepted": {
        "start_comma": [
          "Underskriv kontrakten, inden tilbuddet udløber."
        ],
        "no_start_comma": [
          "Underskriv kontrakten inden tilbuddet udløber."
        ]
      },
      "note": "Kommaet foran \"inden\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-01",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi giver rabat såfremt I bestiller inden fredag",
      "accepted": {
        "start_comma": [
          "Vi giver rabat, såfremt I bestiller inden fredag."
        ],
        "no_start_comma": [
          "Vi giver rabat såfremt I bestiller inden fredag."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-02",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Banken godkender lånet såfremt din indkomst er dokumenteret",
      "accepted": {
        "start_comma": [
          "Banken godkender lånet, såfremt din indkomst er dokumenteret."
        ],
        "no_start_comma": [
          "Banken godkender lånet såfremt din indkomst er dokumenteret."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-03",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi forlænger kontrakten såfremt begge parter er enige",
      "accepted": {
        "start_comma": [
          "Vi forlænger kontrakten, såfremt begge parter er enige."
        ],
        "no_start_comma": [
          "Vi forlænger kontrakten såfremt begge parter er enige."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Virksomheden refunderer billetten såfremt flyet bliver aflyst",
      "accepted": {
        "start_comma": [
          "Virksomheden refunderer billetten, såfremt flyet bliver aflyst."
        ],
        "no_start_comma": [
          "Virksomheden refunderer billetten såfremt flyet bliver aflyst."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-05",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi udbetaler depositummet såfremt lejligheden afleveres i god stand",
      "accepted": {
        "start_comma": [
          "Vi udbetaler depositummet, såfremt lejligheden afleveres i god stand."
        ],
        "no_start_comma": [
          "Vi udbetaler depositummet såfremt lejligheden afleveres i god stand."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-06",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Universitetet optager ansøgeren såfremt karaktergennemsnittet er højt nok",
      "accepted": {
        "start_comma": [
          "Universitetet optager ansøgeren, såfremt karaktergennemsnittet er højt nok."
        ],
        "no_start_comma": [
          "Universitetet optager ansøgeren såfremt karaktergennemsnittet er højt nok."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-07",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi reparerer varen gratis såfremt fejlen skyldes produktionen",
      "accepted": {
        "start_comma": [
          "Vi reparerer varen gratis, såfremt fejlen skyldes produktionen."
        ],
        "no_start_comma": [
          "Vi reparerer varen gratis såfremt fejlen skyldes produktionen."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-08",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Kommunen yder tilskud såfremt familien opfylder betingelserne",
      "accepted": {
        "start_comma": [
          "Kommunen yder tilskud, såfremt familien opfylder betingelserne."
        ],
        "no_start_comma": [
          "Kommunen yder tilskud såfremt familien opfylder betingelserne."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-09",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Forsikringen dækker skaden såfremt den er anmeldt rettidigt",
      "accepted": {
        "start_comma": [
          "Forsikringen dækker skaden, såfremt den er anmeldt rettidigt."
        ],
        "no_start_comma": [
          "Forsikringen dækker skaden såfremt den er anmeldt rettidigt."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-10",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi forlænger fristen såfremt I giver besked i dag",
      "accepted": {
        "start_comma": [
          "Vi forlænger fristen, såfremt I giver besked i dag."
        ],
        "no_start_comma": [
          "Vi forlænger fristen såfremt I giver besked i dag."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Virksomheden ansætter ham såfremt referencerne er i orden",
      "accepted": {
        "start_comma": [
          "Virksomheden ansætter ham, såfremt referencerne er i orden."
        ],
        "no_start_comma": [
          "Virksomheden ansætter ham såfremt referencerne er i orden."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-12",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi sender varen med det samme såfremt den er på lager",
      "accepted": {
        "start_comma": [
          "Vi sender varen med det samme, såfremt den er på lager."
        ],
        "no_start_comma": [
          "Vi sender varen med det samme såfremt den er på lager."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-13",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Du kan annullere bookingen gratis såfremt det sker inden for 24 timer",
      "accepted": {
        "start_comma": [
          "Du kan annullere bookingen gratis, såfremt det sker inden for 24 timer."
        ],
        "no_start_comma": [
          "Du kan annullere bookingen gratis såfremt det sker inden for 24 timer."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi accepterer tilbuddet såfremt prisen holder",
      "accepted": {
        "start_comma": [
          "Vi accepterer tilbuddet, såfremt prisen holder."
        ],
        "no_start_comma": [
          "Vi accepterer tilbuddet såfremt prisen holder."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han får stillingen såfremt han består den sidste samtale",
      "accepted": {
        "start_comma": [
          "Han får stillingen, såfremt han består den sidste samtale."
        ],
        "no_start_comma": [
          "Han får stillingen såfremt han består den sidste samtale."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-16",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi støtter projektet økonomisk såfremt planerne bliver mere konkrete",
      "accepted": {
        "start_comma": [
          "Vi støtter projektet økonomisk, såfremt planerne bliver mere konkrete."
        ],
        "no_start_comma": [
          "Vi støtter projektet økonomisk såfremt planerne bliver mere konkrete."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-17",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Du bevarer din plads på kurset såfremt du betaler inden i morgen",
      "accepted": {
        "start_comma": [
          "Du bevarer din plads på kurset, såfremt du betaler inden i morgen."
        ],
        "no_start_comma": [
          "Du bevarer din plads på kurset såfremt du betaler inden i morgen."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-saafremt-18",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Kommunen godkender byggeriet såfremt tegningerne overholder reglerne",
      "accepted": {
        "start_comma": [
          "Kommunen godkender byggeriet, såfremt tegningerne overholder reglerne."
        ],
        "no_start_comma": [
          "Kommunen godkender byggeriet såfremt tegningerne overholder reglerne."
        ]
      },
      "note": "Kommaet foran \"såfremt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi blev hjemme eftersom vejret var dårligt",
      "accepted": {
        "start_comma": [
          "Vi blev hjemme, eftersom vejret var dårligt."
        ],
        "no_start_comma": [
          "Vi blev hjemme eftersom vejret var dårligt."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun tog en taxa eftersom bussen var aflyst",
      "accepted": {
        "start_comma": [
          "Hun tog en taxa, eftersom bussen var aflyst."
        ],
        "no_start_comma": [
          "Hun tog en taxa eftersom bussen var aflyst."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-03",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han fik jobbet eftersom han havde den rette erfaring",
      "accepted": {
        "start_comma": [
          "Han fik jobbet, eftersom han havde den rette erfaring."
        ],
        "no_start_comma": [
          "Han fik jobbet eftersom han havde den rette erfaring."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi flyttede mødet eftersom direktøren var syg",
      "accepted": {
        "start_comma": [
          "Vi flyttede mødet, eftersom direktøren var syg."
        ],
        "no_start_comma": [
          "Vi flyttede mødet eftersom direktøren var syg."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Skolen lukkede tidligt eftersom der var faldet meget sne",
      "accepted": {
        "start_comma": [
          "Skolen lukkede tidligt, eftersom der var faldet meget sne."
        ],
        "no_start_comma": [
          "Skolen lukkede tidligt eftersom der var faldet meget sne."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun sagde nej eftersom tilbuddet var for dårligt",
      "accepted": {
        "start_comma": [
          "Hun sagde nej, eftersom tilbuddet var for dårligt."
        ],
        "no_start_comma": [
          "Hun sagde nej eftersom tilbuddet var for dårligt."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi valgte det billigste hotel eftersom budgettet var stramt",
      "accepted": {
        "start_comma": [
          "Vi valgte det billigste hotel, eftersom budgettet var stramt."
        ],
        "no_start_comma": [
          "Vi valgte det billigste hotel eftersom budgettet var stramt."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han blev hjemme fra arbejde eftersom han havde feber",
      "accepted": {
        "start_comma": [
          "Han blev hjemme fra arbejde, eftersom han havde feber."
        ],
        "no_start_comma": [
          "Han blev hjemme fra arbejde eftersom han havde feber."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi udskød ferien eftersom passet ikke var klar",
      "accepted": {
        "start_comma": [
          "Vi udskød ferien, eftersom passet ikke var klar."
        ],
        "no_start_comma": [
          "Vi udskød ferien eftersom passet ikke var klar."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-10",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun sagde sin stilling op eftersom arbejdsmiljøet var dårligt",
      "accepted": {
        "start_comma": [
          "Hun sagde sin stilling op, eftersom arbejdsmiljøet var dårligt."
        ],
        "no_start_comma": [
          "Hun sagde sin stilling op eftersom arbejdsmiljøet var dårligt."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi droppede planen eftersom ingen havde tid",
      "accepted": {
        "start_comma": [
          "Vi droppede planen, eftersom ingen havde tid."
        ],
        "no_start_comma": [
          "Vi droppede planen eftersom ingen havde tid."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-12",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han fik en bøde eftersom han kørte for stærkt",
      "accepted": {
        "start_comma": [
          "Han fik en bøde, eftersom han kørte for stærkt."
        ],
        "no_start_comma": [
          "Han fik en bøde eftersom han kørte for stærkt."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-13",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi genåbnede sagen eftersom nye beviser var dukket op",
      "accepted": {
        "start_comma": [
          "Vi genåbnede sagen, eftersom nye beviser var dukket op."
        ],
        "no_start_comma": [
          "Vi genåbnede sagen eftersom nye beviser var dukket op."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-14",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun blev forfremmet eftersom hun havde præsteret godt hele året",
      "accepted": {
        "start_comma": [
          "Hun blev forfremmet, eftersom hun havde præsteret godt hele året."
        ],
        "no_start_comma": [
          "Hun blev forfremmet eftersom hun havde præsteret godt hele året."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-15",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi annullerede festen eftersom lokalet var optaget",
      "accepted": {
        "start_comma": [
          "Vi annullerede festen, eftersom lokalet var optaget."
        ],
        "no_start_comma": [
          "Vi annullerede festen eftersom lokalet var optaget."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-16",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han fik et nyt pas eftersom det gamle var udløbet",
      "accepted": {
        "start_comma": [
          "Han fik et nyt pas, eftersom det gamle var udløbet."
        ],
        "no_start_comma": [
          "Han fik et nyt pas eftersom det gamle var udløbet."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-17",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi valgte en anden leverandør eftersom prisen var for høj",
      "accepted": {
        "start_comma": [
          "Vi valgte en anden leverandør, eftersom prisen var for høj."
        ],
        "no_start_comma": [
          "Vi valgte en anden leverandør eftersom prisen var for høj."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-18",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun tog bussen eftersom toget var forsinket",
      "accepted": {
        "start_comma": [
          "Hun tog bussen, eftersom toget var forsinket."
        ],
        "no_start_comma": [
          "Hun tog bussen eftersom toget var forsinket."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-eftersom-19",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi genovervejede beslutningen eftersom situationen havde ændret sig",
      "accepted": {
        "start_comma": [
          "Vi genovervejede beslutningen, eftersom situationen havde ændret sig."
        ],
        "no_start_comma": [
          "Vi genovervejede beslutningen eftersom situationen havde ændret sig."
        ]
      },
      "note": "Kommaet foran \"eftersom\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-01",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han mødte op skønt han var syg",
      "accepted": {
        "start_comma": [
          "Han mødte op, skønt han var syg."
        ],
        "no_start_comma": [
          "Han mødte op skønt han var syg."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-02",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun klarede eksamen skønt hun havde øvet lidt",
      "accepted": {
        "start_comma": [
          "Hun klarede eksamen, skønt hun havde øvet lidt."
        ],
        "no_start_comma": [
          "Hun klarede eksamen skønt hun havde øvet lidt."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi tog af sted skønt vejret var dårligt",
      "accepted": {
        "start_comma": [
          "Vi tog af sted, skønt vejret var dårligt."
        ],
        "no_start_comma": [
          "Vi tog af sted skønt vejret var dårligt."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han smilede skønt han var skuffet",
      "accepted": {
        "start_comma": [
          "Han smilede, skønt han var skuffet."
        ],
        "no_start_comma": [
          "Han smilede skønt han var skuffet."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun fortsatte løbet skønt benet gjorde ondt",
      "accepted": {
        "start_comma": [
          "Hun fortsatte løbet, skønt benet gjorde ondt."
        ],
        "no_start_comma": [
          "Hun fortsatte løbet skønt benet gjorde ondt."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-06",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Virksomheden overlevede krisen skønt mange forudsagde konkurs",
      "accepted": {
        "start_comma": [
          "Virksomheden overlevede krisen, skønt mange forudsagde konkurs."
        ],
        "no_start_comma": [
          "Virksomheden overlevede krisen skønt mange forudsagde konkurs."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-07",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han forsvarede sin kollega skønt han selv var i tvivl",
      "accepted": {
        "start_comma": [
          "Han forsvarede sin kollega, skønt han selv var i tvivl."
        ],
        "no_start_comma": [
          "Han forsvarede sin kollega skønt han selv var i tvivl."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-08",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi holdt fast i planen skønt alle rådede os fra det",
      "accepted": {
        "start_comma": [
          "Vi holdt fast i planen, skønt alle rådede os fra det."
        ],
        "no_start_comma": [
          "Vi holdt fast i planen skønt alle rådede os fra det."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-09",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun tilgav ham skønt han havde svigtet hende før",
      "accepted": {
        "start_comma": [
          "Hun tilgav ham, skønt han havde svigtet hende før."
        ],
        "no_start_comma": [
          "Hun tilgav ham skønt han havde svigtet hende før."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-10",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Projektet blev færdigt til tiden skønt budgettet var skåret ned",
      "accepted": {
        "start_comma": [
          "Projektet blev færdigt til tiden, skønt budgettet var skåret ned."
        ],
        "no_start_comma": [
          "Projektet blev færdigt til tiden skønt budgettet var skåret ned."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han rejste alene skønt familien var bekymret",
      "accepted": {
        "start_comma": [
          "Han rejste alene, skønt familien var bekymret."
        ],
        "no_start_comma": [
          "Han rejste alene skønt familien var bekymret."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-12",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi investerede i firmaet skønt risikoen var høj",
      "accepted": {
        "start_comma": [
          "Vi investerede i firmaet, skønt risikoen var høj."
        ],
        "no_start_comma": [
          "Vi investerede i firmaet skønt risikoen var høj."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-13",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun lærte sproget hurtigt skønt hun aldrig havde studeret det før",
      "accepted": {
        "start_comma": [
          "Hun lærte sproget hurtigt, skønt hun aldrig havde studeret det før."
        ],
        "no_start_comma": [
          "Hun lærte sproget hurtigt skønt hun aldrig havde studeret det før."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han vandt løbet skønt han startede sidst",
      "accepted": {
        "start_comma": [
          "Han vandt løbet, skønt han startede sidst."
        ],
        "no_start_comma": [
          "Han vandt løbet skønt han startede sidst."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-15",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi beholdt huset skønt markedet faldt",
      "accepted": {
        "start_comma": [
          "Vi beholdt huset, skønt markedet faldt."
        ],
        "no_start_comma": [
          "Vi beholdt huset skønt markedet faldt."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-16",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun accepterede undskyldningen skønt den kom sent",
      "accepted": {
        "start_comma": [
          "Hun accepterede undskyldningen, skønt den kom sent."
        ],
        "no_start_comma": [
          "Hun accepterede undskyldningen skønt den kom sent."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-17",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han fortsatte forhandlingerne skønt modparten var stædig",
      "accepted": {
        "start_comma": [
          "Han fortsatte forhandlingerne, skønt modparten var stædig."
        ],
        "no_start_comma": [
          "Han fortsatte forhandlingerne skønt modparten var stædig."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-18",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi gennemførte turen skønt bussen var forsinket flere timer",
      "accepted": {
        "start_comma": [
          "Vi gennemførte turen, skønt bussen var forsinket flere timer."
        ],
        "no_start_comma": [
          "Vi gennemførte turen skønt bussen var forsinket flere timer."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-skoent-19",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun stolede på planen skønt eksperterne var uenige",
      "accepted": {
        "start_comma": [
          "Hun stolede på planen, skønt eksperterne var uenige."
        ],
        "no_start_comma": [
          "Hun stolede på planen skønt eksperterne var uenige."
        ]
      },
      "note": "Kommaet foran \"skønt\"-sætningen er valgfrit og følger den valgte kommapraksis (startkomma eller ingen startkomma)."
    },
    {
      "id": "komma-liste-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun pakkede en frakke en kjole og et par sko",
      "accepted": {
        "start_comma": [
          "Hun pakkede en frakke, en kjole og et par sko."
        ],
        "no_start_comma": [
          "Hun pakkede en frakke, en kjole og et par sko."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi så løver elefanter giraffer og zebraer i safariparken",
      "accepted": {
        "start_comma": [
          "Vi så løver, elefanter, giraffer og zebraer i safariparken."
        ],
        "no_start_comma": [
          "Vi så løver, elefanter, giraffer og zebraer i safariparken."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han talte tysk fransk spansk og lidt italiensk",
      "accepted": {
        "start_comma": [
          "Han talte tysk, fransk, spansk og lidt italiensk."
        ],
        "no_start_comma": [
          "Han talte tysk, fransk, spansk og lidt italiensk."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-04",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "De spiste suppe kylling og is til dessert",
      "accepted": {
        "start_comma": [
          "De spiste suppe, kylling og is til dessert."
        ],
        "no_start_comma": [
          "De spiste suppe, kylling og is til dessert."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-05",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Jeg skal handle ind vaske tøj og lave mad i aften",
      "accepted": {
        "start_comma": [
          "Jeg skal handle ind, vaske tøj og lave mad i aften."
        ],
        "no_start_comma": [
          "Jeg skal handle ind, vaske tøj og lave mad i aften."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-06",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun er klog flittig og meget hjælpsom",
      "accepted": {
        "start_comma": [
          "Hun er klog, flittig og meget hjælpsom."
        ],
        "no_start_comma": [
          "Hun er klog, flittig og meget hjælpsom."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-07",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Byen har et gammelt slot en smuk kirke og et travlt torv",
      "accepted": {
        "start_comma": [
          "Byen har et gammelt slot, en smuk kirke og et travlt torv."
        ],
        "no_start_comma": [
          "Byen har et gammelt slot, en smuk kirke og et travlt torv."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-08",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Vi besøgte Paris Rom Berlin og Wien i sommerferien",
      "accepted": {
        "start_comma": [
          "Vi besøgte Paris, Rom, Berlin og Wien i sommerferien."
        ],
        "no_start_comma": [
          "Vi besøgte Paris, Rom, Berlin og Wien i sommerferien."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-09",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Han samler frimærker mønter og gamle postkort",
      "accepted": {
        "start_comma": [
          "Han samler frimærker, mønter og gamle postkort."
        ],
        "no_start_comma": [
          "Han samler frimærker, mønter og gamle postkort."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-10",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hun kan lide at løbe svømme og cykle om morgenen",
      "accepted": {
        "start_comma": [
          "Hun kan lide at løbe, svømme og cykle om morgenen."
        ],
        "no_start_comma": [
          "Hun kan lide at løbe, svømme og cykle om morgenen."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-11",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Mødet handlede om budgettet personalet og de nye regler",
      "accepted": {
        "start_comma": [
          "Mødet handlede om budgettet, personalet og de nye regler."
        ],
        "no_start_comma": [
          "Mødet handlede om budgettet, personalet og de nye regler."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-12",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De unge lærte at læse at skrive og at regne",
      "accepted": {
        "start_comma": [
          "De unge lærte at læse, at skrive og at regne."
        ],
        "no_start_comma": [
          "De unge lærte at læse, at skrive og at regne."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-13",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vejret var koldt vådt og blæsende hele weekenden",
      "accepted": {
        "start_comma": [
          "Vejret var koldt, vådt og blæsende hele weekenden."
        ],
        "no_start_comma": [
          "Vejret var koldt, vådt og blæsende hele weekenden."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-14",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi inviterede naboerne familien og et par gamle venner",
      "accepted": {
        "start_comma": [
          "Vi inviterede naboerne, familien og et par gamle venner."
        ],
        "no_start_comma": [
          "Vi inviterede naboerne, familien og et par gamle venner."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-15",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun skrev en bog en artikel og flere digte sidste år",
      "accepted": {
        "start_comma": [
          "Hun skrev en bog, en artikel og flere digte sidste år."
        ],
        "no_start_comma": [
          "Hun skrev en bog, en artikel og flere digte sidste år."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-16",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han reparerede cyklen malede hegnet og ryddede garagen i weekenden",
      "accepted": {
        "start_comma": [
          "Han reparerede cyklen, malede hegnet og ryddede garagen i weekenden."
        ],
        "no_start_comma": [
          "Han reparerede cyklen, malede hegnet og ryddede garagen i weekenden."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-17",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Butikken sælger bøger blade og postkort",
      "accepted": {
        "start_comma": [
          "Butikken sælger bøger, blade og postkort."
        ],
        "no_start_comma": [
          "Butikken sælger bøger, blade og postkort."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-18",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De diskuterede planen budgettet og tidsplanen på mødet",
      "accepted": {
        "start_comma": [
          "De diskuterede planen, budgettet og tidsplanen på mødet."
        ],
        "no_start_comma": [
          "De diskuterede planen, budgettet og tidsplanen på mødet."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-19",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi pakkede telt sovepose og madrasser til turen",
      "accepted": {
        "start_comma": [
          "Vi pakkede telt, sovepose og madrasser til turen."
        ],
        "no_start_comma": [
          "Vi pakkede telt, sovepose og madrasser til turen."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-liste-20",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun elsker musik kunst og litteratur",
      "accepted": {
        "start_comma": [
          "Hun elsker musik, kunst og litteratur."
        ],
        "no_start_comma": [
          "Hun elsker musik, kunst og litteratur."
        ]
      },
      "note": "I en opremsning sættes komma mellem alle led undtagen foran det sidste led, når det er forbundet med \"og\"; dette gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-01",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi besøgte København Danmarks hovedstad",
      "accepted": {
        "start_comma": [
          "Vi besøgte København, Danmarks hovedstad."
        ],
        "no_start_comma": [
          "Vi besøgte København, Danmarks hovedstad."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-02",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han arbejder for Mærsk et af Danmarks største firmaer",
      "accepted": {
        "start_comma": [
          "Han arbejder for Mærsk, et af Danmarks største firmaer."
        ],
        "no_start_comma": [
          "Han arbejder for Mærsk, et af Danmarks største firmaer."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-03",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun læste om Marie Curie den første kvinde der vandt en Nobelpris",
      "accepted": {
        "start_comma": [
          "Hun læste om Marie Curie, den første kvinde der vandt en Nobelpris."
        ],
        "no_start_comma": [
          "Hun læste om Marie Curie, den første kvinde der vandt en Nobelpris."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-04",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "De rejste til Rom hovedstaden i Italien",
      "accepted": {
        "start_comma": [
          "De rejste til Rom, hovedstaden i Italien."
        ],
        "no_start_comma": [
          "De rejste til Rom, hovedstaden i Italien."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-05",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi mødte Anders vores nye nabo",
      "accepted": {
        "start_comma": [
          "Vi mødte Anders, vores nye nabo."
        ],
        "no_start_comma": [
          "Vi mødte Anders, vores nye nabo."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-06",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Han studerer ved Københavns Universitet Danmarks ældste universitet",
      "accepted": {
        "start_comma": [
          "Han studerer ved Københavns Universitet, Danmarks ældste universitet."
        ],
        "no_start_comma": [
          "Han studerer ved Københavns Universitet, Danmarks ældste universitet."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-07",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Hun arbejder sammen med Peter den dygtigste i afdelingen",
      "accepted": {
        "start_comma": [
          "Hun arbejder sammen med Peter, den dygtigste i afdelingen."
        ],
        "no_start_comma": [
          "Hun arbejder sammen med Peter, den dygtigste i afdelingen."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-08",
      "level": "B2",
      "mode": "comma",
      "text_without_commas": "Vi så Kronborg slottet fra Hamlet",
      "accepted": {
        "start_comma": [
          "Vi så Kronborg, slottet fra Hamlet."
        ],
        "no_start_comma": [
          "Vi så Kronborg, slottet fra Hamlet."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-09",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han elsker at læse om Einstein en af historiens største videnskabsmænd",
      "accepted": {
        "start_comma": [
          "Han elsker at læse om Einstein, en af historiens største videnskabsmænd."
        ],
        "no_start_comma": [
          "Han elsker at læse om Einstein, en af historiens største videnskabsmænd."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-10",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De besøgte Tivoli en af verdens ældste forlystelsesparker",
      "accepted": {
        "start_comma": [
          "De besøgte Tivoli, en af verdens ældste forlystelsesparker."
        ],
        "no_start_comma": [
          "De besøgte Tivoli, en af verdens ældste forlystelsesparker."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-11",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun giftede sig med Lars hendes barndomsven",
      "accepted": {
        "start_comma": [
          "Hun giftede sig med Lars, hendes barndomsven."
        ],
        "no_start_comma": [
          "Hun giftede sig med Lars, hendes barndomsven."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-12",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Vi spiste på Noma en af verdens mest berømte restauranter",
      "accepted": {
        "start_comma": [
          "Vi spiste på Noma, en af verdens mest berømte restauranter."
        ],
        "no_start_comma": [
          "Vi spiste på Noma, en af verdens mest berømte restauranter."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-13",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Han bor i Odense Danmarks tredjestørste by",
      "accepted": {
        "start_comma": [
          "Han bor i Odense, Danmarks tredjestørste by."
        ],
        "no_start_comma": [
          "Han bor i Odense, Danmarks tredjestørste by."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-14",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "Hun interviewede borgmesteren byens øverste politiker",
      "accepted": {
        "start_comma": [
          "Hun interviewede borgmesteren, byens øverste politiker."
        ],
        "no_start_comma": [
          "Hun interviewede borgmesteren, byens øverste politiker."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-apposition-15",
      "level": "C1",
      "mode": "comma",
      "text_without_commas": "De læste om vikingerne et folk der sejlede langt omkring",
      "accepted": {
        "start_comma": [
          "De læste om vikingerne, et folk der sejlede langt omkring."
        ],
        "no_start_comma": [
          "De læste om vikingerne, et folk der sejlede langt omkring."
        ]
      },
      "note": "En efterstillet forklarende tilføjelse (en apposition) adskilles altid med komma; det gælder uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-hvis-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hvis det regner i morgen bliver vi hjemme",
      "accepted": {
        "start_comma": [
          "Hvis det regner i morgen, bliver vi hjemme."
        ],
        "no_start_comma": [
          "Hvis det regner i morgen, bliver vi hjemme."
        ]
      },
      "note": "Når en ledsætning med \"hvis\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-hvis-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hvis du skynder dig når vi toget",
      "accepted": {
        "start_comma": [
          "Hvis du skynder dig, når vi toget."
        ],
        "no_start_comma": [
          "Hvis du skynder dig, når vi toget."
        ]
      },
      "note": "Når en ledsætning med \"hvis\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-hvis-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Hvis hun ringer så sig at jeg er optaget",
      "accepted": {
        "start_comma": [
          "Hvis hun ringer, så sig at jeg er optaget."
        ],
        "no_start_comma": [
          "Hvis hun ringer, så sig at jeg er optaget."
        ]
      },
      "note": "Når en ledsætning med \"hvis\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-når-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Når solen skinner tager vi til stranden",
      "accepted": {
        "start_comma": [
          "Når solen skinner, tager vi til stranden."
        ],
        "no_start_comma": [
          "Når solen skinner, tager vi til stranden."
        ]
      },
      "note": "Når en ledsætning med \"når\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-når-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Når han er færdig med arbejdet ringer han til mig",
      "accepted": {
        "start_comma": [
          "Når han er færdig med arbejdet, ringer han til mig."
        ],
        "no_start_comma": [
          "Når han er færdig med arbejdet, ringer han til mig."
        ]
      },
      "note": "Når en ledsætning med \"når\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-når-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Når børnene sover kan vi tale sammen",
      "accepted": {
        "start_comma": [
          "Når børnene sover, kan vi tale sammen."
        ],
        "no_start_comma": [
          "Når børnene sover, kan vi tale sammen."
        ]
      },
      "note": "Når en ledsætning med \"når\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-selvom-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Selvom det var koldt gik vi en tur",
      "accepted": {
        "start_comma": [
          "Selvom det var koldt, gik vi en tur."
        ],
        "no_start_comma": [
          "Selvom det var koldt, gik vi en tur."
        ]
      },
      "note": "Når en ledsætning med \"selvom\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-selvom-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Selvom hun var træt blev hun færdig med opgaven",
      "accepted": {
        "start_comma": [
          "Selvom hun var træt, blev hun færdig med opgaven."
        ],
        "no_start_comma": [
          "Selvom hun var træt, blev hun færdig med opgaven."
        ]
      },
      "note": "Når en ledsætning med \"selvom\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-selvom-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Selvom vi havde ventet længe gav vi ikke op",
      "accepted": {
        "start_comma": [
          "Selvom vi havde ventet længe, gav vi ikke op."
        ],
        "no_start_comma": [
          "Selvom vi havde ventet længe, gav vi ikke op."
        ]
      },
      "note": "Når en ledsætning med \"selvom\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-mens-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Mens hun læste lektier lavede han mad",
      "accepted": {
        "start_comma": [
          "Mens hun læste lektier, lavede han mad."
        ],
        "no_start_comma": [
          "Mens hun læste lektier, lavede han mad."
        ]
      },
      "note": "Når en ledsætning med \"mens\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-mens-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Mens toget holdt stille steg mange passagerer af",
      "accepted": {
        "start_comma": [
          "Mens toget holdt stille, steg mange passagerer af."
        ],
        "no_start_comma": [
          "Mens toget holdt stille, steg mange passagerer af."
        ]
      },
      "note": "Når en ledsætning med \"mens\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-mens-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Mens vi ventede på bussen snakkede vi om weekenden",
      "accepted": {
        "start_comma": [
          "Mens vi ventede på bussen, snakkede vi om weekenden."
        ],
        "no_start_comma": [
          "Mens vi ventede på bussen, snakkede vi om weekenden."
        ]
      },
      "note": "Når en ledsætning med \"mens\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-da-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Da jeg kom hjem var alle gået i seng",
      "accepted": {
        "start_comma": [
          "Da jeg kom hjem, var alle gået i seng."
        ],
        "no_start_comma": [
          "Da jeg kom hjem, var alle gået i seng."
        ]
      },
      "note": "Når en ledsætning med \"da\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-da-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Da regnen stoppede gik vi ud igen",
      "accepted": {
        "start_comma": [
          "Da regnen stoppede, gik vi ud igen."
        ],
        "no_start_comma": [
          "Da regnen stoppede, gik vi ud igen."
        ]
      },
      "note": "Når en ledsætning med \"da\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-da-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Da hun så ham genkendte hun ham straks",
      "accepted": {
        "start_comma": [
          "Da hun så ham, genkendte hun ham straks."
        ],
        "no_start_comma": [
          "Da hun så ham, genkendte hun ham straks."
        ]
      },
      "note": "Når en ledsætning med \"da\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-før-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Før du går skal du huske nøglerne",
      "accepted": {
        "start_comma": [
          "Før du går, skal du huske nøglerne."
        ],
        "no_start_comma": [
          "Før du går, skal du huske nøglerne."
        ]
      },
      "note": "Når en ledsætning med \"før\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-før-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Før mødet begyndte læste alle papirerne igennem",
      "accepted": {
        "start_comma": [
          "Før mødet begyndte, læste alle papirerne igennem."
        ],
        "no_start_comma": [
          "Før mødet begyndte, læste alle papirerne igennem."
        ]
      },
      "note": "Når en ledsætning med \"før\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-før-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Før hun rejste sagde hun farvel til alle",
      "accepted": {
        "start_comma": [
          "Før hun rejste, sagde hun farvel til alle."
        ],
        "no_start_comma": [
          "Før hun rejste, sagde hun farvel til alle."
        ]
      },
      "note": "Når en ledsætning med \"før\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-efter-at-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Efter at vi havde spist gik vi en tur",
      "accepted": {
        "start_comma": [
          "Efter at vi havde spist, gik vi en tur."
        ],
        "no_start_comma": [
          "Efter at vi havde spist, gik vi en tur."
        ]
      },
      "note": "Når en ledsætning med \"efter at\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-efter-at-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Efter at hun var blevet færdig ringede hun til sin mor",
      "accepted": {
        "start_comma": [
          "Efter at hun var blevet færdig, ringede hun til sin mor."
        ],
        "no_start_comma": [
          "Efter at hun var blevet færdig, ringede hun til sin mor."
        ]
      },
      "note": "Når en ledsætning med \"efter at\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-efter-at-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Efter at regnen var stoppet kom solen frem",
      "accepted": {
        "start_comma": [
          "Efter at regnen var stoppet, kom solen frem."
        ],
        "no_start_comma": [
          "Efter at regnen var stoppet, kom solen frem."
        ]
      },
      "note": "Når en ledsætning med \"efter at\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-eftersom-01",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Eftersom det var sent tog vi en taxa hjem",
      "accepted": {
        "start_comma": [
          "Eftersom det var sent, tog vi en taxa hjem."
        ],
        "no_start_comma": [
          "Eftersom det var sent, tog vi en taxa hjem."
        ]
      },
      "note": "Når en ledsætning med \"eftersom\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-eftersom-02",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Eftersom butikken var lukket måtte vi vente til i morgen",
      "accepted": {
        "start_comma": [
          "Eftersom butikken var lukket, måtte vi vente til i morgen."
        ],
        "no_start_comma": [
          "Eftersom butikken var lukket, måtte vi vente til i morgen."
        ]
      },
      "note": "Når en ledsætning med \"eftersom\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    },
    {
      "id": "komma-fremskudt-eftersom-03",
      "level": "B1",
      "mode": "comma",
      "text_without_commas": "Eftersom han ikke havde penge lånte han nogle af sin bror",
      "accepted": {
        "start_comma": [
          "Eftersom han ikke havde penge, lånte han nogle af sin bror."
        ],
        "no_start_comma": [
          "Eftersom han ikke havde penge, lånte han nogle af sin bror."
        ]
      },
      "note": "Når en ledsætning med \"eftersom\" står foran hovedsætningen, er kommaet efter ledsætningen altid obligatorisk, uanset kommapraksis."
    }
  ];


  var SENTENCE_BOUNDARY = [
    {
      "id": "sb-splice-01",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Jeg kom for sent, bussen var forsinket.",
      "options": [
        "Jeg kom for sent, fordi bussen var forsinket.",
        "Jeg kom for sent, bussen var forsinket.",
        "Jeg kom for sent, selvom bussen var forsinket."
      ],
      "correct": "Jeg kom for sent, fordi bussen var forsinket.",
      "note": "Komma splice rettes med en begrundende ledsætning (\"fordi\"); \"selvom\" ville betyde det modsatte (indrømmelse)."
    },
    {
      "id": "sb-splice-02",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun var træt, hun gik tidligt i seng.",
      "options": [
        "Hun var træt, så hun gik tidligt i seng.",
        "Hun var træt, hun gik tidligt i seng.",
        "Hun var træt, men hun gik tidligt i seng."
      ],
      "correct": "Hun var træt, så hun gik tidligt i seng.",
      "note": "\"så\" udtrykker konsekvens; \"men\" angiver forkert en modsætning, der ikke findes i sætningen."
    },
    {
      "id": "sb-splice-03",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Det regnede, vi blev hjemme.",
      "options": [
        "Det regnede, så vi blev hjemme.",
        "Det regnede, vi blev hjemme.",
        "Det regnede, før vi blev hjemme."
      ],
      "correct": "Det regnede, så vi blev hjemme.",
      "note": "\"så\" viser resultat; \"før\" skaber en tidslig betydning, der ikke giver mening her."
    },
    {
      "id": "sb-splice-04",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Han var syg, han blev hjemme fra arbejde.",
      "options": [
        "Han var syg, så han blev hjemme fra arbejde.",
        "Han var syg, han blev hjemme fra arbejde.",
        "Han var syg, mens han blev hjemme fra arbejde."
      ],
      "correct": "Han var syg, så han blev hjemme fra arbejde.",
      "note": "\"mens\" beskriver samtidighed, ikke årsag-virkning; det giver ikke mening her."
    },
    {
      "id": "sb-splice-05",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Vi skyndte os, toget kørte om to minutter.",
      "options": [
        "Vi skyndte os, fordi toget kørte om to minutter.",
        "Vi skyndte os, toget kørte om to minutter.",
        "Vi skyndte os, efter toget kørte om to minutter."
      ],
      "correct": "Vi skyndte os, fordi toget kørte om to minutter.",
      "note": "\"efter\" vender rækkefølgen om; grunden til at skynde sig var toget, ikke en senere handling."
    },
    {
      "id": "sb-splice-06",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun smilede, hun var glad for nyheden.",
      "options": [
        "Hun smilede, fordi hun var glad for nyheden.",
        "Hun smilede, hun var glad for nyheden.",
        "Hun smilede, selvom hun var glad for nyheden."
      ],
      "correct": "Hun smilede, fordi hun var glad for nyheden.",
      "note": "\"selvom\" indebærer en modsætning; her er der ingen modsætning mellem at smile og at være glad."
    },
    {
      "id": "sb-splice-07",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Det var mørkt, vi tændte lyset.",
      "options": [
        "Det var mørkt, så vi tændte lyset.",
        "Det var mørkt, vi tændte lyset.",
        "Det var mørkt, fordi vi tændte lyset."
      ],
      "correct": "Det var mørkt, så vi tændte lyset.",
      "note": "\"fordi\" vender årsag og virkning om; mørket er årsagen, ikke en følge af at tænde lys."
    },
    {
      "id": "sb-splice-08",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Bussen var forsinket, jeg kom for sent til mødet.",
      "options": [
        "Bussen var forsinket, så jeg kom for sent til mødet.",
        "Bussen var forsinket, jeg kom for sent til mødet.",
        "Bussen var forsinket, men jeg kom for sent til mødet."
      ],
      "correct": "Bussen var forsinket, så jeg kom for sent til mødet.",
      "note": "Der er ingen modsætning her, kun en konsekvens."
    },
    {
      "id": "sb-splice-09",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Han glemte paraplyen, han blev våd.",
      "options": [
        "Han glemte paraplyen, så han blev våd.",
        "Han glemte paraplyen, han blev våd.",
        "Han glemte paraplyen, før han blev våd."
      ],
      "correct": "Han glemte paraplyen, så han blev våd.",
      "note": "\"før\" antyder forkert rækkefølge; at glemme paraplyen er årsagen til at blive våd."
    },
    {
      "id": "sb-splice-10",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Vi havde ikke penge nok, vi tog ikke på ferie.",
      "options": [
        "Vi havde ikke penge nok, så vi tog ikke på ferie.",
        "Vi havde ikke penge nok, vi tog ikke på ferie.",
        "Vi havde ikke penge nok, selvom vi tog ikke på ferie."
      ],
      "correct": "Vi havde ikke penge nok, så vi tog ikke på ferie.",
      "note": "\"selvom\" ville betyde, at de tog på ferie alligevel, hvilket modsiger sætningen."
    },
    {
      "id": "sb-splice-11",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun øvede hver dag, hun blev bedre til klaver.",
      "options": [
        "Hun øvede hver dag, så hun blev bedre til klaver.",
        "Hun øvede hver dag, hun blev bedre til klaver.",
        "Hun øvede hver dag, fordi hun blev bedre til klaver."
      ],
      "correct": "Hun øvede hver dag, så hun blev bedre til klaver.",
      "note": "\"fordi\" vender årsag og virkning om; øvelsen er årsagen til forbedringen."
    },
    {
      "id": "sb-splice-12",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Vejret var godt, vi gik en lang tur.",
      "options": [
        "Vejret var godt, så vi gik en lang tur.",
        "Vejret var godt, vi gik en lang tur.",
        "Vejret var godt, mens vi gik en lang tur."
      ],
      "correct": "Vejret var godt, så vi gik en lang tur.",
      "note": "\"mens\" beskriver kun samtidighed og udtrykker ikke, at det gode vejr var grunden til turen."
    },
    {
      "id": "sb-splice-13",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Han havde glemt sin telefon, han kunne ikke ringe.",
      "options": [
        "Han havde glemt sin telefon, så han kunne ikke ringe.",
        "Han havde glemt sin telefon, han kunne ikke ringe.",
        "Han havde glemt sin telefon, men han kunne ikke ringe."
      ],
      "correct": "Han havde glemt sin telefon, så han kunne ikke ringe.",
      "note": "Der er ingen modsætning, kun en følge."
    },
    {
      "id": "sb-splice-14",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun var allergisk over for katte, hun kunne ikke besøge sin veninde.",
      "options": [
        "Hun var allergisk over for katte, så hun kunne ikke besøge sin veninde.",
        "Hun var allergisk over for katte, hun kunne ikke besøge sin veninde.",
        "Hun var allergisk over for katte, selvom hun kunne ikke besøge sin veninde."
      ],
      "correct": "Hun var allergisk over for katte, så hun kunne ikke besøge sin veninde.",
      "note": "\"selvom\" ville betyde, at hun alligevel besøgte veninden, hvilket er forkert."
    },
    {
      "id": "sb-splice-15",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Prisen steg, færre kunder købte produktet.",
      "options": [
        "Prisen steg, så færre kunder købte produktet.",
        "Prisen steg, færre kunder købte produktet.",
        "Prisen steg, før færre kunder købte produktet."
      ],
      "correct": "Prisen steg, så færre kunder købte produktet.",
      "note": "\"før\" vender rækkefølgen; prisstigningen er årsagen til det faldende salg."
    },
    {
      "id": "sb-splice-16",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Motoren brød sammen, vi måtte stoppe midt på motorvejen.",
      "options": [
        "Motoren brød sammen, så vi måtte stoppe midt på motorvejen.",
        "Motoren brød sammen, vi måtte stoppe midt på motorvejen.",
        "Motoren brød sammen, mens vi måtte stoppe midt på motorvejen."
      ],
      "correct": "Motoren brød sammen, så vi måtte stoppe midt på motorvejen.",
      "note": "\"mens\" angiver samtidighed og dækker ikke årsagssammenhængen."
    },
    {
      "id": "sb-splice-17",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun fik frynsegoder, hun var glad for sit nye job.",
      "options": [
        "Hun fik frynsegoder, så hun var glad for sit nye job.",
        "Hun fik frynsegoder, hun var glad for sit nye job.",
        "Hun fik frynsegoder, fordi hun var glad for sit nye job."
      ],
      "correct": "Hun fik frynsegoder, så hun var glad for sit nye job.",
      "note": "\"fordi\" vender årsag og virkning om."
    },
    {
      "id": "sb-splice-18",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Det var koldt udenfor, børnene legede inde hele dagen.",
      "options": [
        "Det var koldt udenfor, så børnene legede inde hele dagen.",
        "Det var koldt udenfor, børnene legede inde hele dagen.",
        "Det var koldt udenfor, selvom børnene legede inde hele dagen."
      ],
      "correct": "Det var koldt udenfor, så børnene legede inde hele dagen.",
      "note": "\"selvom\" giver en forkert modsætning; der er en klar årsagssammenhæng."
    },
    {
      "id": "sb-splice-19",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Han manglede erfaring, han fik ikke jobbet.",
      "options": [
        "Han manglede erfaring, så han fik ikke jobbet.",
        "Han manglede erfaring, han fik ikke jobbet.",
        "Han manglede erfaring, men han fik ikke jobbet."
      ],
      "correct": "Han manglede erfaring, så han fik ikke jobbet.",
      "note": "Ingen modsætning, kun en følge."
    },
    {
      "id": "sb-splice-20",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Toget var forsinket en time, mange passagerer missede deres forbindelse.",
      "options": [
        "Toget var forsinket en time, så mange passagerer missede deres forbindelse.",
        "Toget var forsinket en time, mange passagerer missede deres forbindelse.",
        "Toget var forsinket en time, før mange passagerer missede deres forbindelse."
      ],
      "correct": "Toget var forsinket en time, så mange passagerer missede deres forbindelse.",
      "note": "\"før\" vender rækkefølgen om; forsinkelsen er årsagen."
    },
    {
      "id": "sb-splice-21",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun læste bogen to gange, hun forstod den stadig ikke.",
      "options": [
        "Hun læste bogen to gange, men hun forstod den stadig ikke.",
        "Hun læste bogen to gange, hun forstod den stadig ikke.",
        "Hun læste bogen to gange, så hun forstod den stadig ikke."
      ],
      "correct": "Hun læste bogen to gange, men hun forstod den stadig ikke.",
      "note": "Her er der en modsætning (hun læste den, men forstod den alligevel ikke), ikke en logisk følge."
    },
    {
      "id": "sb-splice-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Han var træt af at vente, han gik hjem uden at sige farvel.",
      "options": [
        "Han var træt af at vente, så han gik hjem uden at sige farvel.",
        "Han var træt af at vente, han gik hjem uden at sige farvel.",
        "Han var træt af at vente, selvom han gik hjem uden at sige farvel."
      ],
      "correct": "Han var træt af at vente, så han gik hjem uden at sige farvel.",
      "note": "\"selvom\" giver en forkert modsætning; det er en direkte følge."
    },
    {
      "id": "sb-splice-23",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Firmaet tabte penge i tre år, de måtte fyre halvdelen af de ansatte.",
      "options": [
        "Firmaet tabte penge i tre år, så de måtte fyre halvdelen af de ansatte.",
        "Firmaet tabte penge i tre år, de måtte fyre halvdelen af de ansatte.",
        "Firmaet tabte penge i tre år, mens de måtte fyre halvdelen af de ansatte."
      ],
      "correct": "Firmaet tabte penge i tre år, så de måtte fyre halvdelen af de ansatte.",
      "note": "\"mens\" angiver samtidighed, ikke den årsagssammenhæng, sætningen beskriver."
    },
    {
      "id": "sb-splice-24",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "comma_splice",
      "original": "Hun sagde undskyld, han blev ikke vred længere.",
      "options": [
        "Hun sagde undskyld, så han blev ikke vred længere.",
        "Hun sagde undskyld, han blev ikke vred længere.",
        "Hun sagde undskyld, fordi han blev ikke vred længere."
      ],
      "correct": "Hun sagde undskyld, så han blev ikke vred længere.",
      "note": "\"fordi\" vender årsag og virkning om."
    },
    {
      "id": "sb-runon-01",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Jeg stod op klokken seks jeg lavede morgenmad til hele familien.",
      "options": [
        "Jeg stod op klokken seks. Jeg lavede morgenmad til hele familien.",
        "Jeg stod op klokken seks jeg lavede morgenmad til hele familien.",
        "Jeg stod op klokken seks jeg lavede. Morgenmad til hele familien."
      ],
      "correct": "Jeg stod op klokken seks. Jeg lavede morgenmad til hele familien.",
      "note": "En løbende sætning deles mellem to selvstændige helsætninger, ikke midt i et led."
    },
    {
      "id": "sb-runon-02",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Hun arbejdede hele natten hun var udmattet om morgenen.",
      "options": [
        "Hun arbejdede hele natten. Hun var udmattet om morgenen.",
        "Hun arbejdede hele natten hun var udmattet om morgenen.",
        "Hun arbejdede hele natten hun. Var udmattet om morgenen."
      ],
      "correct": "Hun arbejdede hele natten. Hun var udmattet om morgenen.",
      "note": "Punktummet skal stå mellem to hele sætninger, ikke mellem subjekt og verbum."
    },
    {
      "id": "sb-runon-03",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Vi gik en tur i skoven vi så tre rådyr.",
      "options": [
        "Vi gik en tur i skoven. Vi så tre rådyr.",
        "Vi gik en tur i skoven vi så tre rådyr.",
        "Vi gik en tur i. Skoven vi så tre rådyr."
      ],
      "correct": "Vi gik en tur i skoven. Vi så tre rådyr.",
      "note": "Sætningsgrænsen skal ligge, hvor den første helsætning slutter."
    },
    {
      "id": "sb-runon-04",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Han ringede til sin mor hun var ikke hjemme.",
      "options": [
        "Han ringede til sin mor. Hun var ikke hjemme.",
        "Han ringede til sin mor hun var ikke hjemme.",
        "Han ringede til sin. Mor hun var ikke hjemme."
      ],
      "correct": "Han ringede til sin mor. Hun var ikke hjemme.",
      "note": "Man kan ikke dele en sætning midt i et navneord og dets bestemmelse."
    },
    {
      "id": "sb-runon-05",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Butikken lukkede klokken fem vi nåede lige at handle ind.",
      "options": [
        "Butikken lukkede klokken fem. Vi nåede lige at handle ind.",
        "Butikken lukkede klokken fem vi nåede lige at handle ind.",
        "Butikken lukkede klokken. Fem vi nåede lige at handle ind."
      ],
      "correct": "Butikken lukkede klokken fem. Vi nåede lige at handle ind.",
      "note": "Tidsangivelsen hører til den første sætning og skal ikke adskilles fra verbet."
    },
    {
      "id": "sb-runon-06",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Det begyndte at regne vi løb hjem så hurtigt vi kunne.",
      "options": [
        "Det begyndte at regne. Vi løb hjem så hurtigt vi kunne.",
        "Det begyndte at regne vi løb hjem så hurtigt vi kunne.",
        "Det begyndte at. Regne vi løb hjem så hurtigt vi kunne."
      ],
      "correct": "Det begyndte at regne. Vi løb hjem så hurtigt vi kunne.",
      "note": "Det finitte verbum og dets styrelse hører sammen og må ikke adskilles af et punktum."
    },
    {
      "id": "sb-runon-07",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Hun studerede medicin i fem år hun blev endelig læge.",
      "options": [
        "Hun studerede medicin i fem år. Hun blev endelig læge.",
        "Hun studerede medicin i fem år hun blev endelig læge.",
        "Hun studerede medicin i fem. År hun blev endelig læge."
      ],
      "correct": "Hun studerede medicin i fem år. Hun blev endelig læge.",
      "note": "Et talord og dets efterfølgende navneord hører sammen."
    },
    {
      "id": "sb-runon-08",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Drengen tabte sin bold den rullede ud på vejen.",
      "options": [
        "Drengen tabte sin bold. Den rullede ud på vejen.",
        "Drengen tabte sin bold den rullede ud på vejen.",
        "Drengen tabte sin. Bold den rullede ud på vejen."
      ],
      "correct": "Drengen tabte sin bold. Den rullede ud på vejen.",
      "note": "Subjekt og objekt hører til samme helsætning."
    },
    {
      "id": "sb-runon-09",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Vi ventede i en time toget kom aldrig.",
      "options": [
        "Vi ventede i en time. Toget kom aldrig.",
        "Vi ventede i en time toget kom aldrig.",
        "Vi ventede i en. Time toget kom aldrig."
      ],
      "correct": "Vi ventede i en time. Toget kom aldrig.",
      "note": "Tidsudtrykket \"en time\" må ikke splittes."
    },
    {
      "id": "sb-runon-10",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Hun lavede kaffe til alle gæsterne drak den med glæde.",
      "options": [
        "Hun lavede kaffe til alle. Gæsterne drak den med glæde.",
        "Hun lavede kaffe til alle gæsterne drak den med glæde.",
        "Hun lavede kaffe til. Alle gæsterne drak den med glæde."
      ],
      "correct": "Hun lavede kaffe til alle. Gæsterne drak den med glæde.",
      "note": "Sætningsgrænsen skal falde efter en hel helsætning, ikke midt i en præpositionsforbindelse."
    },
    {
      "id": "sb-runon-11",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Han skrev et langt brev han sendte det aldrig.",
      "options": [
        "Han skrev et langt brev. Han sendte det aldrig.",
        "Han skrev et langt brev han sendte det aldrig.",
        "Han skrev et langt. Brev han sendte det aldrig."
      ],
      "correct": "Han skrev et langt brev. Han sendte det aldrig.",
      "note": "Adjektiv og navneord hører sammen og må ikke skilles af et punktum."
    },
    {
      "id": "sb-runon-12",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Familien flyttede til Aarhus børnene startede i ny skole.",
      "options": [
        "Familien flyttede til Aarhus. Børnene startede i ny skole.",
        "Familien flyttede til Aarhus børnene startede i ny skole.",
        "Familien flyttede til. Aarhus børnene startede i ny skole."
      ],
      "correct": "Familien flyttede til Aarhus. Børnene startede i ny skole.",
      "note": "Stedsangivelsen hører til den første sætning."
    },
    {
      "id": "sb-runon-13",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Hun mistede sit job hun søgte straks nyt arbejde.",
      "options": [
        "Hun mistede sit job. Hun søgte straks nyt arbejde.",
        "Hun mistede sit job hun søgte straks nyt arbejde.",
        "Hun mistede sit. Job hun søgte straks nyt arbejde."
      ],
      "correct": "Hun mistede sit job. Hun søgte straks nyt arbejde.",
      "note": "Possessivt pronomen og det tilhørende navneord hører sammen."
    },
    {
      "id": "sb-runon-14",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Vejret blev dårligt vi aflyste grillfesten.",
      "options": [
        "Vejret blev dårligt. Vi aflyste grillfesten.",
        "Vejret blev dårligt vi aflyste grillfesten.",
        "Vejret blev. Dårligt vi aflyste grillfesten."
      ],
      "correct": "Vejret blev dårligt. Vi aflyste grillfesten.",
      "note": "Finit verbum og dets prædikativ hører sammen."
    },
    {
      "id": "sb-runon-15",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Han øvede sig hver dag han vandt til sidst konkurrencen.",
      "options": [
        "Han øvede sig hver dag. Han vandt til sidst konkurrencen.",
        "Han øvede sig hver dag han vandt til sidst konkurrencen.",
        "Han øvede sig hver. Dag han vandt til sidst konkurrencen."
      ],
      "correct": "Han øvede sig hver dag. Han vandt til sidst konkurrencen.",
      "note": "Adjektivet \"hver\" hører sammen med det efterfølgende navneord."
    },
    {
      "id": "sb-runon-16",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Hunden gøede hele natten naboerne klagede til sidst.",
      "options": [
        "Hunden gøede hele natten. Naboerne klagede til sidst.",
        "Hunden gøede hele natten naboerne klagede til sidst.",
        "Hunden gøede hele. Natten naboerne klagede til sidst."
      ],
      "correct": "Hunden gøede hele natten. Naboerne klagede til sidst.",
      "note": "Adjektiv og navneord i tidsudtrykket hører sammen."
    },
    {
      "id": "sb-runon-17",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Vi mistede forbindelsen midtvejs i samtalen hun ringede aldrig tilbage.",
      "options": [
        "Vi mistede forbindelsen midtvejs i samtalen. Hun ringede aldrig tilbage.",
        "Vi mistede forbindelsen midtvejs i samtalen hun ringede aldrig tilbage.",
        "Vi mistede forbindelsen midtvejs i. Samtalen hun ringede aldrig tilbage."
      ],
      "correct": "Vi mistede forbindelsen midtvejs i samtalen. Hun ringede aldrig tilbage.",
      "note": "Præpositionsleddet hører sammen med sit styrelsesord."
    },
    {
      "id": "sb-runon-18",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Han glemte sin kode han måtte nulstille sin adgangskonto.",
      "options": [
        "Han glemte sin kode. Han måtte nulstille sin adgangskonto.",
        "Han glemte sin kode han måtte nulstille sin adgangskonto.",
        "Han glemte sin. Kode han måtte nulstille sin adgangskonto."
      ],
      "correct": "Han glemte sin kode. Han måtte nulstille sin adgangskonto.",
      "note": "Possessivt pronomen og navneord hører sammen."
    },
    {
      "id": "sb-runon-19",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Prisen på benzin steg markant mange valgte at cykle til arbejde i stedet.",
      "options": [
        "Prisen på benzin steg markant. Mange valgte at cykle til arbejde i stedet.",
        "Prisen på benzin steg markant mange valgte at cykle til arbejde i stedet.",
        "Prisen på benzin steg. Markant mange valgte at cykle til arbejde i stedet."
      ],
      "correct": "Prisen på benzin steg markant. Mange valgte at cykle til arbejde i stedet.",
      "note": "Adverbiet \"markant\" hører til den første helsætning og kan ikke flyttes til den næste."
    },
    {
      "id": "sb-runon-20",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Byrådet vedtog den nye plan borgerne protesterede alligevel.",
      "options": [
        "Byrådet vedtog den nye plan. Borgerne protesterede alligevel.",
        "Byrådet vedtog den nye plan borgerne protesterede alligevel.",
        "Byrådet vedtog den nye. Plan borgerne protesterede alligevel."
      ],
      "correct": "Byrådet vedtog den nye plan. Borgerne protesterede alligevel.",
      "note": "Adjektiv og navneord hører sammen."
    },
    {
      "id": "sb-runon-21",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Hun pakkede kufferten aftenen før hun nåede flyet med et kvarter tilbage.",
      "options": [
        "Hun pakkede kufferten aftenen før. Hun nåede flyet med et kvarter tilbage.",
        "Hun pakkede kufferten aftenen før hun nåede flyet med et kvarter tilbage.",
        "Hun pakkede kufferten aftenen. Før hun nåede flyet med et kvarter tilbage."
      ],
      "correct": "Hun pakkede kufferten aftenen før. Hun nåede flyet med et kvarter tilbage.",
      "note": "Tidsadverbiet \"før\" hører til den første sætning her og må ikke rykkes over i den næste."
    },
    {
      "id": "sb-runon-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Computeren gik ned midt i præsentationen han måtte starte forfra.",
      "options": [
        "Computeren gik ned midt i præsentationen. Han måtte starte forfra.",
        "Computeren gik ned midt i præsentationen han måtte starte forfra.",
        "Computeren gik ned midt i. Præsentationen han måtte starte forfra."
      ],
      "correct": "Computeren gik ned midt i præsentationen. Han måtte starte forfra.",
      "note": "Præpositionsleddet hører sammen med sit styrelsesord."
    },
    {
      "id": "sb-runon-23",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "run_on",
      "original": "Vi stod i kø i tre kvarter billetterne var udsolgt da vi nåede frem.",
      "options": [
        "Vi stod i kø i tre kvarter. Billetterne var udsolgt, da vi nåede frem.",
        "Vi stod i kø i tre kvarter billetterne var udsolgt da vi nåede frem.",
        "Vi stod i kø i tre. Kvarter billetterne var udsolgt da vi nåede frem."
      ],
      "correct": "Vi stod i kø i tre kvarter. Billetterne var udsolgt, da vi nåede frem.",
      "note": "Talordet og det tilhørende navneord hører sammen."
    },
    {
      "id": "sb-frag-01",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun elsker at rejse. Og opleve nye kulturer.",
      "options": [
        "Hun elsker at rejse og opleve nye kulturer.",
        "Hun elsker at rejse. Og opleve nye kulturer.",
        "Hun elsker at rejse, og opleve nye kulturer."
      ],
      "correct": "Hun elsker at rejse og opleve nye kulturer.",
      "note": "Der sættes ikke komma foran \"og\", når det forbinder to udsagnsled, der deler samme subjekt og \"at\"; sætningen er ikke to selvstændige helsætninger."
    },
    {
      "id": "sb-frag-02",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Han håber at bestå eksamen. Og komme videre på studiet.",
      "options": [
        "Han håber at bestå eksamen og komme videre på studiet.",
        "Han håber at bestå eksamen. Og komme videre på studiet.",
        "Han håber at bestå eksamen, og komme videre på studiet."
      ],
      "correct": "Han håber at bestå eksamen og komme videre på studiet.",
      "note": "Fragmentet er del af samme \"at\"-konstruktion og skal ikke stå som egen sætning eller med komma foran \"og\"."
    },
    {
      "id": "sb-frag-03",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Vi planlægger at male stuen. Og skifte gulvet i weekenden.",
      "options": [
        "Vi planlægger at male stuen og skifte gulvet i weekenden.",
        "Vi planlægger at male stuen. Og skifte gulvet i weekenden.",
        "Vi planlægger at male stuen, og skifte gulvet i weekenden."
      ],
      "correct": "Vi planlægger at male stuen og skifte gulvet i weekenden.",
      "note": "To udsagnsled under samme \"at\" hører til én helsætning uden komma foran \"og\"."
    },
    {
      "id": "sb-frag-04",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "De håber at tage på ferie. Og besøge familien i Spanien.",
      "options": [
        "De håber at tage på ferie og besøge familien i Spanien.",
        "De håber at tage på ferie. Og besøge familien i Spanien.",
        "De håber at tage på ferie, og besøge familien i Spanien."
      ],
      "correct": "De håber at tage på ferie og besøge familien i Spanien.",
      "note": "Fragmentet hører sammen med hovedsætningen og skal ikke adskilles af punktum eller komma."
    },
    {
      "id": "sb-frag-05",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun drømmer om at lære fransk. Og bo i udlandet et år.",
      "options": [
        "Hun drømmer om at lære fransk og bo i udlandet et år.",
        "Hun drømmer om at lære fransk. Og bo i udlandet et år.",
        "Hun drømmer om at lære fransk, og bo i udlandet et år."
      ],
      "correct": "Hun drømmer om at lære fransk og bo i udlandet et år.",
      "note": "De to udsagnsled deler samme \"om at\"-konstruktion og må ikke splittes."
    },
    {
      "id": "sb-frag-06",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "De besluttede at spare op. Og købe en lejlighed næste år.",
      "options": [
        "De besluttede at spare op og købe en lejlighed næste år.",
        "De besluttede at spare op. Og købe en lejlighed næste år.",
        "De besluttede at spare op, og købe en lejlighed næste år."
      ],
      "correct": "De besluttede at spare op og købe en lejlighed næste år.",
      "note": "Udsagnsleddene hører sammen under samme \"at\" og skal ikke adskilles."
    },
    {
      "id": "sb-frag-07",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun nyder at lave mad. Og bage brød i weekenden.",
      "options": [
        "Hun nyder at lave mad og bage brød i weekenden.",
        "Hun nyder at lave mad. Og bage brød i weekenden.",
        "Hun nyder at lave mad, og bage brød i weekenden."
      ],
      "correct": "Hun nyder at lave mad og bage brød i weekenden.",
      "note": "To sideordnede udsagnsled under samme \"at\" udgør én helsætning."
    },
    {
      "id": "sb-frag-08",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Han trænede for at vinde konkurrencen. Og gøre sin familie stolt.",
      "options": [
        "Han trænede for at vinde konkurrencen og gøre sin familie stolt.",
        "Han trænede for at vinde konkurrencen. Og gøre sin familie stolt.",
        "Han trænede for at vinde konkurrencen, og gøre sin familie stolt."
      ],
      "correct": "Han trænede for at vinde konkurrencen og gøre sin familie stolt.",
      "note": "Fragmentet hører til \"for at\"-konstruktionen og skal ikke stå alene."
    },
    {
      "id": "sb-frag-09",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun håber at skrive en bog. Og udgive den selv.",
      "options": [
        "Hun håber at skrive en bog og udgive den selv.",
        "Hun håber at skrive en bog. Og udgive den selv.",
        "Hun håber at skrive en bog, og udgive den selv."
      ],
      "correct": "Hun håber at skrive en bog og udgive den selv.",
      "note": "De to udsagnsled hører sammen under samme \"at\"."
    },
    {
      "id": "sb-frag-10",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "De overvejer at flytte til udlandet. Og finde nyt arbejde der.",
      "options": [
        "De overvejer at flytte til udlandet og finde nyt arbejde der.",
        "De overvejer at flytte til udlandet. Og finde nyt arbejde der.",
        "De overvejer at flytte til udlandet, og finde nyt arbejde der."
      ],
      "correct": "De overvejer at flytte til udlandet og finde nyt arbejde der.",
      "note": "Fragmentet er ikke en selvstændig helsætning, men del af samme konstruktion."
    },
    {
      "id": "sb-frag-11",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Han ønsker at sælge huset. Og rejse jorden rundt.",
      "options": [
        "Han ønsker at sælge huset og rejse jorden rundt.",
        "Han ønsker at sælge huset. Og rejse jorden rundt.",
        "Han ønsker at sælge huset, og rejse jorden rundt."
      ],
      "correct": "Han ønsker at sælge huset og rejse jorden rundt.",
      "note": "To udsagnsled under samme \"at\" skal skrives som én helsætning."
    },
    {
      "id": "sb-frag-12",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun planlægger at åbne egen butik. Og sælge hjemmelavede smykker.",
      "options": [
        "Hun planlægger at åbne egen butik og sælge hjemmelavede smykker.",
        "Hun planlægger at åbne egen butik. Og sælge hjemmelavede smykker.",
        "Hun planlægger at åbne egen butik, og sælge hjemmelavede smykker."
      ],
      "correct": "Hun planlægger at åbne egen butik og sælge hjemmelavede smykker.",
      "note": "Fragmentet hører til \"at\"-konstruktionen og må ikke splittes fra den."
    },
    {
      "id": "sb-frag-13",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Han håber at blive færdig med uddannelsen. Og søge job i udlandet.",
      "options": [
        "Han håber at blive færdig med uddannelsen og søge job i udlandet.",
        "Han håber at blive færdig med uddannelsen. Og søge job i udlandet.",
        "Han håber at blive færdig med uddannelsen, og søge job i udlandet."
      ],
      "correct": "Han håber at blive færdig med uddannelsen og søge job i udlandet.",
      "note": "De to udsagnsled hører sammen under samme \"at\"."
    },
    {
      "id": "sb-frag-14",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun skal til at tage kørekort. Og købe sin første bil.",
      "options": [
        "Hun skal til at tage kørekort og købe sin første bil.",
        "Hun skal til at tage kørekort. Og købe sin første bil.",
        "Hun skal til at tage kørekort, og købe sin første bil."
      ],
      "correct": "Hun skal til at tage kørekort og købe sin første bil.",
      "note": "Fragmentet er del af samme konstruktion og skal ikke stå som egen sætning."
    },
    {
      "id": "sb-frag-15",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "De besluttede at lære at svømme. Og deltage i en triatlon.",
      "options": [
        "De besluttede at lære at svømme og deltage i en triatlon.",
        "De besluttede at lære at svømme. Og deltage i en triatlon.",
        "De besluttede at lære at svømme, og deltage i en triatlon."
      ],
      "correct": "De besluttede at lære at svømme og deltage i en triatlon.",
      "note": "To sideordnede udsagnsled under samme \"at\" udgør én helsætning."
    },
    {
      "id": "sb-frag-16",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Han valgte at starte egen virksomhed. Og ansætte flere medarbejdere.",
      "options": [
        "Han valgte at starte egen virksomhed og ansætte flere medarbejdere.",
        "Han valgte at starte egen virksomhed. Og ansætte flere medarbejdere.",
        "Han valgte at starte egen virksomhed, og ansætte flere medarbejdere."
      ],
      "correct": "Han valgte at starte egen virksomhed og ansætte flere medarbejdere.",
      "note": "Fragmentet hører til \"at\"-konstruktionen."
    },
    {
      "id": "sb-frag-17",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun besluttede at holde op med at ryge. Og spare penge i stedet.",
      "options": [
        "Hun besluttede at holde op med at ryge og spare penge i stedet.",
        "Hun besluttede at holde op med at ryge. Og spare penge i stedet.",
        "Hun besluttede at holde op med at ryge, og spare penge i stedet."
      ],
      "correct": "Hun besluttede at holde op med at ryge og spare penge i stedet.",
      "note": "De to udsagnsled hører sammen under samme \"at\"."
    },
    {
      "id": "sb-frag-18",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "De valgte at renovere køkkenet. Og invitere venner på middag bagefter.",
      "options": [
        "De valgte at renovere køkkenet og invitere venner på middag bagefter.",
        "De valgte at renovere køkkenet. Og invitere venner på middag bagefter.",
        "De valgte at renovere køkkenet, og invitere venner på middag bagefter."
      ],
      "correct": "De valgte at renovere køkkenet og invitere venner på middag bagefter.",
      "note": "Fragmentet er ikke en selvstændig helsætning."
    },
    {
      "id": "sb-frag-19",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun ønsker at besøge Japan. Og lære lidt japansk inden.",
      "options": [
        "Hun ønsker at besøge Japan og lære lidt japansk inden.",
        "Hun ønsker at besøge Japan. Og lære lidt japansk inden.",
        "Hun ønsker at besøge Japan, og lære lidt japansk inden."
      ],
      "correct": "Hun ønsker at besøge Japan og lære lidt japansk inden.",
      "note": "To udsagnsled under samme \"at\" skal skrives som én helsætning."
    },
    {
      "id": "sb-frag-20",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "De overvejede at adoptere en hund. Og gå lange ture hver dag.",
      "options": [
        "De overvejede at adoptere en hund og gå lange ture hver dag.",
        "De overvejede at adoptere en hund. Og gå lange ture hver dag.",
        "De overvejede at adoptere en hund, og gå lange ture hver dag."
      ],
      "correct": "De overvejede at adoptere en hund og gå lange ture hver dag.",
      "note": "Fragmentet hører til \"at\"-konstruktionen og skal ikke stå alene."
    },
    {
      "id": "sb-frag-21",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun besluttede at skifte karriere. Og blive lærer i stedet.",
      "options": [
        "Hun besluttede at skifte karriere og blive lærer i stedet.",
        "Hun besluttede at skifte karriere. Og blive lærer i stedet.",
        "Hun besluttede at skifte karriere, og blive lærer i stedet."
      ],
      "correct": "Hun besluttede at skifte karriere og blive lærer i stedet.",
      "note": "De to udsagnsled hører sammen under samme \"at\"."
    },
    {
      "id": "sb-frag-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Han valgte at vinde præmien og donere pengene. Til velgørenhed bagefter.",
      "options": [
        "Han valgte at vinde præmien og donere pengene til velgørenhed bagefter.",
        "Han valgte at vinde præmien og donere pengene. Til velgørenhed bagefter.",
        "Han valgte at vinde præmien og donere pengene, til velgørenhed bagefter."
      ],
      "correct": "Han valgte at vinde præmien og donere pengene til velgørenhed bagefter.",
      "note": "Det afsluttende præpositionsled hører til hovedsætningen og skal ikke stå som egen sætning."
    },
    {
      "id": "sb-frag-23",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "fragment",
      "original": "Hun håber at lære at spille guitar. Og optræde til festen i sommer.",
      "options": [
        "Hun håber at lære at spille guitar og optræde til festen i sommer.",
        "Hun håber at lære at spille guitar. Og optræde til festen i sommer.",
        "Hun håber at lære at spille guitar, og optræde til festen i sommer."
      ],
      "correct": "Hun håber at lære at spille guitar og optræde til festen i sommer.",
      "note": "To udsagnsled under samme \"at\" udgør én helsætning."
    },
    {
      "id": "sb-finite-01",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Hun til arbejde hver dag med bus.",
      "options": [
        "Hun tager til arbejde hver dag med bus.",
        "Hun til arbejde hver dag med bus.",
        "Hun har taget til arbejde hver dag med bus."
      ],
      "correct": "Hun tager til arbejde hver dag med bus.",
      "note": "En helsætning skal have et finit verbum i den rette tid; \"har taget\" passer ikke til en vanehandling i nutid."
    },
    {
      "id": "sb-finite-02",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Vi middag klokken syv hver aften.",
      "options": [
        "Vi spiser middag klokken syv hver aften.",
        "Vi middag klokken syv hver aften.",
        "Vi spist middag klokken syv hver aften."
      ],
      "correct": "Vi spiser middag klokken syv hver aften.",
      "note": "\"spist\" er et participium og kan ikke stå alene som finit verbum."
    },
    {
      "id": "sb-finite-03",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Han altid sent hjem fra arbejde.",
      "options": [
        "Han kommer altid sent hjem fra arbejde.",
        "Han altid sent hjem fra arbejde.",
        "Han altid sent komme hjem fra arbejde."
      ],
      "correct": "Han kommer altid sent hjem fra arbejde.",
      "note": "Infinitiv (\"komme\") kan ikke bruges som sætningens finitte verbum."
    },
    {
      "id": "sb-finite-04",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "De tre børn og en hund derhjemme.",
      "options": [
        "De har tre børn og en hund derhjemme.",
        "De tre børn og en hund derhjemme.",
        "De haft tre børn og en hund derhjemme."
      ],
      "correct": "De har tre børn og en hund derhjemme.",
      "note": "Participium kan ikke stå alene som finit verbum; sætningen mangler et egentligt finit udsagnsled."
    },
    {
      "id": "sb-finite-05",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Jeg meget glad for min nye lejlighed.",
      "options": [
        "Jeg er meget glad for min nye lejlighed.",
        "Jeg meget glad for min nye lejlighed.",
        "Jeg været meget glad for min nye lejlighed."
      ],
      "correct": "Jeg er meget glad for min nye lejlighed.",
      "note": "Participium \"været\" kan ikke erstatte det finitte verbum \"er\"."
    },
    {
      "id": "sb-finite-06",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Hun studerende på universitetet i København.",
      "options": [
        "Hun studerer på universitetet i København.",
        "Hun studerende på universitetet i København.",
        "Hun studere på universitetet i København."
      ],
      "correct": "Hun studerer på universitetet i København.",
      "note": "Formen \"studere\" er navneform, ikke finit nutidsform; det finitte verbum er \"studerer\"."
    },
    {
      "id": "sb-finite-07",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Vi glade for at se jer i morgen.",
      "options": [
        "Vi er glade for at se jer i morgen.",
        "Vi glade for at se jer i morgen.",
        "Vi var glade for at se jer i morgen."
      ],
      "correct": "Vi er glade for at se jer i morgen.",
      "note": "For en fremtidig begivenhed skal det finitte verbum stå i nutid (\"er\"), ikke datid."
    },
    {
      "id": "sb-finite-08",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "De deres lektier færdige inden middag.",
      "options": [
        "De gjorde deres lektier færdige inden middag.",
        "De deres lektier færdige inden middag.",
        "De gøre deres lektier færdige inden middag."
      ],
      "correct": "De gjorde deres lektier færdige inden middag.",
      "note": "\"gøre\" er navneform og kan ikke stå som sætningens finitte verbum."
    },
    {
      "id": "sb-finite-09",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Han ked af at høre om ulykken.",
      "options": [
        "Han er ked af at høre om ulykken.",
        "Han ked af at høre om ulykken.",
        "Han blive ked af at høre om ulykken."
      ],
      "correct": "Han er ked af at høre om ulykken.",
      "note": "\"blive\" i navneform kan ikke stå som finit verbum; her kræves \"er\" eller \"blev\"."
    },
    {
      "id": "sb-finite-10",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Jeg sikker på at hun kommer i morgen.",
      "options": [
        "Jeg er sikker på, at hun kommer i morgen.",
        "Jeg sikker på at hun kommer i morgen.",
        "Jeg vær sikker på, at hun kommer i morgen."
      ],
      "correct": "Jeg er sikker på, at hun kommer i morgen.",
      "note": "\"vær\" er en bydeform og passer ikke som finit verbum i en udsagnssætning."
    },
    {
      "id": "sb-finite-11",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Vi klar til at tage af sted nu.",
      "options": [
        "Vi er klar til at tage af sted nu.",
        "Vi klar til at tage af sted nu.",
        "Vi være klar til at tage af sted nu."
      ],
      "correct": "Vi er klar til at tage af sted nu.",
      "note": "Navneformen \"være\" kan ikke stå alene som sætningens finitte verbum."
    },
    {
      "id": "sb-finite-12",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Hun bange for edderkopper siden hun var barn.",
      "options": [
        "Hun har været bange for edderkopper, siden hun var barn.",
        "Hun bange for edderkopper siden hun var barn.",
        "Hun bange for edderkopper siden hun var barn haft."
      ],
      "correct": "Hun har været bange for edderkopper, siden hun var barn.",
      "note": "Sætningen mangler helt et finit verbum; en tilfældig eftersat form retter ikke problemet."
    },
    {
      "id": "sb-finite-13",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Han interesseret i gamle biler og motorcykler.",
      "options": [
        "Han er interesseret i gamle biler og motorcykler.",
        "Han interesseret i gamle biler og motorcykler.",
        "Han blev interesseret i gamle biler og motorcykler altid."
      ],
      "correct": "Han er interesseret i gamle biler og motorcykler.",
      "note": "\"altid\" passer ikke med datid \"blev\"; den rette løsning er nutid \"er\"."
    },
    {
      "id": "sb-finite-14",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "De stolte af deres søns eksamen.",
      "options": [
        "De er stolte af deres søns eksamen.",
        "De stolte af deres søns eksamen.",
        "De vare stolte af deres søns eksamen."
      ],
      "correct": "De er stolte af deres søns eksamen.",
      "note": "\"vare\" findes ikke som bøjningsform af \"være\"; den korrekte form er \"var\" eller her nutid \"er\"."
    },
    {
      "id": "sb-finite-15",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Jeg træt efter den lange rejse.",
      "options": [
        "Jeg er træt efter den lange rejse.",
        "Jeg træt efter den lange rejse.",
        "Jeg trætte efter den lange rejse."
      ],
      "correct": "Jeg er træt efter den lange rejse.",
      "note": "\"trætte\" er en bøjning af adjektivet, ikke et verbum; sætningen mangler det finitte verbum \"er\"."
    },
    {
      "id": "sb-finite-16",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Vi færdige med projektet til tiden.",
      "options": [
        "Vi blev færdige med projektet til tiden.",
        "Vi færdige med projektet til tiden.",
        "Vi færdiggøre projektet til tiden."
      ],
      "correct": "Vi blev færdige med projektet til tiden.",
      "note": "\"færdiggøre\" er navneform og kan ikke stå alene som finit verbum."
    },
    {
      "id": "sb-finite-17",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Hun nervøs før den store præsentation.",
      "options": [
        "Hun var nervøs før den store præsentation.",
        "Hun nervøs før den store præsentation.",
        "Hun nervøse før den store præsentation."
      ],
      "correct": "Hun var nervøs før den store præsentation.",
      "note": "\"nervøse\" er en bøjning af adjektivet, ikke et verbum; sætningen mangler \"var\" eller \"er\"."
    },
    {
      "id": "sb-finite-18",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "De enige om at sælge huset.",
      "options": [
        "De blev enige om at sælge huset.",
        "De enige om at sælge huset.",
        "De enes om at sælge huset selv."
      ],
      "correct": "De blev enige om at sælge huset.",
      "note": "\"enes\" er navneform/bydeform og dækker ikke en afsluttet handling her."
    },
    {
      "id": "sb-finite-19",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Jeg overbevist om at han har ret.",
      "options": [
        "Jeg er overbevist om, at han har ret.",
        "Jeg overbevist om at han har ret.",
        "Jeg overbevise om, at han har ret."
      ],
      "correct": "Jeg er overbevist om, at han har ret.",
      "note": "\"overbevise\" er navneform og kan ikke stå som finit verbum."
    },
    {
      "id": "sb-finite-20",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Han ansvarlig for hele projektet nu.",
      "options": [
        "Han er ansvarlig for hele projektet nu.",
        "Han ansvarlig for hele projektet nu.",
        "Han ansvarlige for hele projektet nu."
      ],
      "correct": "Han er ansvarlig for hele projektet nu.",
      "note": "\"ansvarlige\" er en bøjningsform af adjektivet, ikke et verbum."
    },
    {
      "id": "sb-finite-21",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Vi uenige om hvor vi skal holde ferie.",
      "options": [
        "Vi er uenige om, hvor vi skal holde ferie.",
        "Vi uenige om hvor vi skal holde ferie.",
        "Vi uenes om, hvor vi skal holde ferie."
      ],
      "correct": "Vi er uenige om, hvor vi skal holde ferie.",
      "note": "\"uenes\" findes ikke som en brugelig verbalform her; sætningen mangler \"er\"."
    },
    {
      "id": "sb-finite-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Hun forelsket i ham fra første øjeblik.",
      "options": [
        "Hun blev forelsket i ham fra første øjeblik.",
        "Hun forelsket i ham fra første øjeblik.",
        "Hun forelske i ham fra første øjeblik."
      ],
      "correct": "Hun blev forelsket i ham fra første øjeblik.",
      "note": "\"forelske\" er navneform og kan ikke stå alene som finit verbum."
    },
    {
      "id": "sb-finite-23",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "De spændte på resultatet af valget.",
      "options": [
        "De var spændte på resultatet af valget.",
        "De spændte på resultatet af valget.",
        "De spænde på resultatet af valget."
      ],
      "correct": "De var spændte på resultatet af valget.",
      "note": "\"spænde\" er navneform; sætningen mangler et finit verbum som \"var\" eller \"er\"."
    },
    {
      "id": "sb-finite-24",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "missing_finite_verb",
      "original": "Virksomheden overbevist om at strategien ville virke.",
      "options": [
        "Virksomheden var overbevist om, at strategien ville virke.",
        "Virksomheden overbevist om at strategien ville virke.",
        "Virksomheden overbevise om, at strategien ville virke."
      ],
      "correct": "Virksomheden var overbevist om, at strategien ville virke.",
      "note": "\"overbevise\" er navneform og kan ikke stå alene som finit verbum."
    },
    {
      "id": "sb-split-01",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Hun gik en tur i parken. Med sin hund om morgenen.",
      "options": [
        "Hun gik en tur i parken med sin hund om morgenen.",
        "Hun gik en tur i parken. Med sin hund om morgenen.",
        "Hun gik en tur i parken med sin. Hund om morgenen."
      ],
      "correct": "Hun gik en tur i parken med sin hund om morgenen.",
      "note": "Et præpositionsled hører til hovedsætningen og skal ikke stå som sin egen sætning."
    },
    {
      "id": "sb-split-02",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Vi så filmen. For anden gang i denne måned.",
      "options": [
        "Vi så filmen for anden gang i denne måned.",
        "Vi så filmen. For anden gang i denne måned.",
        "Vi så filmen for anden. Gang i denne måned."
      ],
      "correct": "Vi så filmen for anden gang i denne måned.",
      "note": "Tidsudtrykket hører til hovedsætningen."
    },
    {
      "id": "sb-split-03",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Han arbejdede over. Hver dag i den sidste uge.",
      "options": [
        "Han arbejdede over hver dag i den sidste uge.",
        "Han arbejdede over. Hver dag i den sidste uge.",
        "Han arbejdede over hver. Dag i den sidste uge."
      ],
      "correct": "Han arbejdede over hver dag i den sidste uge.",
      "note": "Adverbialet hører til hovedsætningen og skal ikke adskilles af et punktum."
    },
    {
      "id": "sb-split-04",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Hun savnede sin familie. Meget mere end hun havde ventet.",
      "options": [
        "Hun savnede sin familie meget mere end hun havde ventet.",
        "Hun savnede sin familie. Meget mere end hun havde ventet.",
        "Hun savnede sin familie meget. Mere end hun havde ventet."
      ],
      "correct": "Hun savnede sin familie meget mere end hun havde ventet.",
      "note": "Sammenligningsleddet hører sammen og skal ikke splittes."
    },
    {
      "id": "sb-split-05",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "De rejste til Italien. Sammen med deres to børn.",
      "options": [
        "De rejste til Italien sammen med deres to børn.",
        "De rejste til Italien. Sammen med deres to børn.",
        "De rejste til Italien sammen med. Deres to børn."
      ],
      "correct": "De rejste til Italien sammen med deres to børn.",
      "note": "Præpositionsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-06",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Vi spiste på den nye restaurant. I weekenden med hele familien.",
      "options": [
        "Vi spiste på den nye restaurant i weekenden med hele familien.",
        "Vi spiste på den nye restaurant. I weekenden med hele familien.",
        "Vi spiste på den nye restaurant i. Weekenden med hele familien."
      ],
      "correct": "Vi spiste på den nye restaurant i weekenden med hele familien.",
      "note": "Tidsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-07",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Han øvede klaver. Hver eneste dag efter skole.",
      "options": [
        "Han øvede klaver hver eneste dag efter skole.",
        "Han øvede klaver. Hver eneste dag efter skole.",
        "Han øvede klaver hver. Eneste dag efter skole."
      ],
      "correct": "Han øvede klaver hver eneste dag efter skole.",
      "note": "Adverbialet hører til hovedsætningen og må ikke splittes."
    },
    {
      "id": "sb-split-08",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Hun læste bogen færdig. Lige inden hun gik i seng.",
      "options": [
        "Hun læste bogen færdig lige inden hun gik i seng.",
        "Hun læste bogen færdig. Lige inden hun gik i seng.",
        "Hun læste bogen færdig lige. Inden hun gik i seng."
      ],
      "correct": "Hun læste bogen færdig lige inden hun gik i seng.",
      "note": "Tidsadverbialet hører til hovedsætningen og skal ikke deles midt i leddet."
    },
    {
      "id": "sb-split-09",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "De malede hele huset. I løbet af sommerferien.",
      "options": [
        "De malede hele huset i løbet af sommerferien.",
        "De malede hele huset. I løbet af sommerferien.",
        "De malede hele huset i løbet af. Sommerferien."
      ],
      "correct": "De malede hele huset i løbet af sommerferien.",
      "note": "Tidsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-10",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Jeg glemte min nøgle. Inde på kontoret i morges.",
      "options": [
        "Jeg glemte min nøgle inde på kontoret i morges.",
        "Jeg glemte min nøgle. Inde på kontoret i morges.",
        "Jeg glemte min nøgle inde på. Kontoret i morges."
      ],
      "correct": "Jeg glemte min nøgle inde på kontoret i morges.",
      "note": "Stedsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-11",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Hun ringede til sin søster. Lige efter hun kom hjem.",
      "options": [
        "Hun ringede til sin søster lige efter hun kom hjem.",
        "Hun ringede til sin søster. Lige efter hun kom hjem.",
        "Hun ringede til sin søster lige. Efter hun kom hjem."
      ],
      "correct": "Hun ringede til sin søster lige efter hun kom hjem.",
      "note": "Tidsleddet hører til hovedsætningen og må ikke splittes."
    },
    {
      "id": "sb-split-12",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Vi ventede på bussen. I over tyve minutter i kulden.",
      "options": [
        "Vi ventede på bussen i over tyve minutter i kulden.",
        "Vi ventede på bussen. I over tyve minutter i kulden.",
        "Vi ventede på bussen i over tyve. Minutter i kulden."
      ],
      "correct": "Vi ventede på bussen i over tyve minutter i kulden.",
      "note": "Tidsudtrykket hører sammen og må ikke deles."
    },
    {
      "id": "sb-split-13",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Han fortalte historien. For tredje gang samme aften.",
      "options": [
        "Han fortalte historien for tredje gang samme aften.",
        "Han fortalte historien. For tredje gang samme aften.",
        "Han fortalte historien for tredje. Gang samme aften."
      ],
      "correct": "Han fortalte historien for tredje gang samme aften.",
      "note": "Leddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-14",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "De flyttede møblerne. Op på det nye loftsværelse.",
      "options": [
        "De flyttede møblerne op på det nye loftsværelse.",
        "De flyttede møblerne. Op på det nye loftsværelse.",
        "De flyttede møblerne op på det nye. Loftsværelse."
      ],
      "correct": "De flyttede møblerne op på det nye loftsværelse.",
      "note": "Stedsleddet hører sammen og skal ikke splittes af et punktum."
    },
    {
      "id": "sb-split-15",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Hun skrev brevet færdigt. Sent om aftenen ved køkkenbordet.",
      "options": [
        "Hun skrev brevet færdigt sent om aftenen ved køkkenbordet.",
        "Hun skrev brevet færdigt. Sent om aftenen ved køkkenbordet.",
        "Hun skrev brevet færdigt sent om. Aftenen ved køkkenbordet."
      ],
      "correct": "Hun skrev brevet færdigt sent om aftenen ved køkkenbordet.",
      "note": "Tidsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-16",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Vi plantede nye roser. Langs hele havens sydvendte hæk.",
      "options": [
        "Vi plantede nye roser langs hele havens sydvendte hæk.",
        "Vi plantede nye roser. Langs hele havens sydvendte hæk.",
        "Vi plantede nye roser langs hele havens. Sydvendte hæk."
      ],
      "correct": "Vi plantede nye roser langs hele havens sydvendte hæk.",
      "note": "Stedsleddet hører sammen og skal ikke deles."
    },
    {
      "id": "sb-split-17",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Han trænede hårdt. Op til det store stævne i august.",
      "options": [
        "Han trænede hårdt op til det store stævne i august.",
        "Han trænede hårdt. Op til det store stævne i august.",
        "Han trænede hårdt op til det store. Stævne i august."
      ],
      "correct": "Han trænede hårdt op til det store stævne i august.",
      "note": "Leddet hører til hovedsætningen og skal ikke splittes midt i navneordsgruppen."
    },
    {
      "id": "sb-split-18",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "De holdt møde. Med hele afdelingen tidligt om morgenen.",
      "options": [
        "De holdt møde med hele afdelingen tidligt om morgenen.",
        "De holdt møde. Med hele afdelingen tidligt om morgenen.",
        "De holdt møde med hele afdelingen tidligt om. Morgenen."
      ],
      "correct": "De holdt møde med hele afdelingen tidligt om morgenen.",
      "note": "Tidsleddet hører sammen og skal ikke splittes."
    },
    {
      "id": "sb-split-19",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Hun hentede pakken. Nede i receptionen efter frokost.",
      "options": [
        "Hun hentede pakken nede i receptionen efter frokost.",
        "Hun hentede pakken. Nede i receptionen efter frokost.",
        "Hun hentede pakken nede i. Receptionen efter frokost."
      ],
      "correct": "Hun hentede pakken nede i receptionen efter frokost.",
      "note": "Stedsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-20",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Vi diskuterede planen. I detaljer hele eftermiddagen.",
      "options": [
        "Vi diskuterede planen i detaljer hele eftermiddagen.",
        "Vi diskuterede planen. I detaljer hele eftermiddagen.",
        "Vi diskuterede planen i. Detaljer hele eftermiddagen."
      ],
      "correct": "Vi diskuterede planen i detaljer hele eftermiddagen.",
      "note": "Leddet hører sammen og skal ikke splittes."
    },
    {
      "id": "sb-split-21",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "Han reparerede cyklen. Ude i garagen om søndagen.",
      "options": [
        "Han reparerede cyklen ude i garagen om søndagen.",
        "Han reparerede cyklen. Ude i garagen om søndagen.",
        "Han reparerede cyklen ude i. Garagen om søndagen."
      ],
      "correct": "Han reparerede cyklen ude i garagen om søndagen.",
      "note": "Stedsleddet hører til hovedsætningen."
    },
    {
      "id": "sb-split-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "accidental_sentence_splitting",
      "original": "De fejrede fødselsdagen. Med kage og gaver om eftermiddagen.",
      "options": [
        "De fejrede fødselsdagen med kage og gaver om eftermiddagen.",
        "De fejrede fødselsdagen. Med kage og gaver om eftermiddagen.",
        "De fejrede fødselsdagen med kage og. Gaver om eftermiddagen."
      ],
      "correct": "De fejrede fødselsdagen med kage og gaver om eftermiddagen.",
      "note": "Det opremsende led hører sammen og skal ikke splittes af et punktum."
    },
    {
      "id": "sb-chain-01",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi stod op tidligt og vi spiste morgenmad sammen og bagefter kørte vi til lufthavnen og vi nåede flyet i sidste øjeblik.",
      "options": [
        "Vi stod op tidligt og spiste morgenmad sammen. Bagefter kørte vi til lufthavnen, og vi nåede flyet i sidste øjeblik.",
        "Vi stod op tidligt og vi spiste morgenmad sammen og bagefter kørte vi til lufthavnen og vi nåede flyet i sidste øjeblik.",
        "Vi stod op tidligt og vi spiste morgenmad sammen og bagefter kørte vi til. Lufthavnen og vi nåede flyet i sidste øjeblik."
      ],
      "correct": "Vi stod op tidligt og spiste morgenmad sammen. Bagefter kørte vi til lufthavnen, og vi nåede flyet i sidste øjeblik.",
      "note": "En lang kæde af helsætninger forbundet med \"og\" bør deles i to sætninger ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-02",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Hun ryddede op i hele lejligheden og hun vaskede tøj og hun lavede mad til hele ugen og til sidst satte hun sig ned med en bog.",
      "options": [
        "Hun ryddede op i hele lejligheden, vaskede tøj og lavede mad til hele ugen. Til sidst satte hun sig ned med en bog.",
        "Hun ryddede op i hele lejligheden og hun vaskede tøj og hun lavede mad til hele ugen og til sidst satte hun sig ned med en bog.",
        "Hun ryddede op i hele lejligheden og hun vaskede tøj og hun lavede mad til hele. Ugen og til sidst satte hun sig ned med en bog."
      ],
      "correct": "Hun ryddede op i hele lejligheden, vaskede tøj og lavede mad til hele ugen. Til sidst satte hun sig ned med en bog.",
      "note": "En alt for lang kæde af sideordnede helsætninger bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-03",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi kørte til sommerhuset og vi pakkede ud og vi gik en tur på stranden og om aftenen tændte vi op i grillen.",
      "options": [
        "Vi kørte til sommerhuset, pakkede ud og gik en tur på stranden. Om aftenen tændte vi op i grillen.",
        "Vi kørte til sommerhuset og vi pakkede ud og vi gik en tur på stranden og om aftenen tændte vi op i grillen.",
        "Vi kørte til sommerhuset og vi pakkede ud og vi gik en tur på. Stranden og om aftenen tændte vi op i grillen."
      ],
      "correct": "Vi kørte til sommerhuset, pakkede ud og gik en tur på stranden. Om aftenen tændte vi op i grillen.",
      "note": "Den lange kæde bør deles i to sætninger ved en naturlig grænse, ikke midt i et navneord."
    },
    {
      "id": "sb-chain-04",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Han studerede hele weekenden og han skrev noter og han læste pensum igennem to gange og om mandagen bestod han eksamen med topkarakter.",
      "options": [
        "Han studerede hele weekenden, skrev noter og læste pensum igennem to gange. Om mandagen bestod han eksamen med topkarakter.",
        "Han studerede hele weekenden og han skrev noter og han læste pensum igennem to gange og om mandagen bestod han eksamen med topkarakter.",
        "Han studerede hele weekenden og han skrev noter og han læste pensum igennem to. Gange og om mandagen bestod han eksamen med topkarakter."
      ],
      "correct": "Han studerede hele weekenden, skrev noter og læste pensum igennem to gange. Om mandagen bestod han eksamen med topkarakter.",
      "note": "Kæden af handlinger bør deles op ved en naturlig grænse, ikke midt i et talord og dets navneord."
    },
    {
      "id": "sb-chain-05",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi besøgte bedsteforældrene og vi spiste frokost sammen og vi så gamle fotografier og om eftermiddagen kørte vi hjem igen.",
      "options": [
        "Vi besøgte bedsteforældrene, spiste frokost sammen og så gamle fotografier. Om eftermiddagen kørte vi hjem igen.",
        "Vi besøgte bedsteforældrene og vi spiste frokost sammen og vi så gamle fotografier og om eftermiddagen kørte vi hjem igen.",
        "Vi besøgte bedsteforældrene og vi spiste frokost sammen og vi så gamle. Fotografier og om eftermiddagen kørte vi hjem igen."
      ],
      "correct": "Vi besøgte bedsteforældrene, spiste frokost sammen og så gamle fotografier. Om eftermiddagen kørte vi hjem igen.",
      "note": "Den overlange kæde bør deles ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-06",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Hun skrev ansøgningen om natten og hun rettede den flere gange og hun sendte den endelig af sted og to uger senere fik hun jobbet.",
      "options": [
        "Hun skrev ansøgningen om natten og rettede den flere gange. Hun sendte den endelig af sted, og to uger senere fik hun jobbet.",
        "Hun skrev ansøgningen om natten og hun rettede den flere gange og hun sendte den endelig af sted og to uger senere fik hun jobbet.",
        "Hun skrev ansøgningen om natten og hun rettede den flere gange og hun sendte den endelig af. Sted og to uger senere fik hun jobbet."
      ],
      "correct": "Hun skrev ansøgningen om natten og rettede den flere gange. Hun sendte den endelig af sted, og to uger senere fik hun jobbet.",
      "note": "Kæden bør deles ved en naturlig grænse, ikke midt i et fast udtryk."
    },
    {
      "id": "sb-chain-07",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi malede stuen og vi skiftede gulvtæppet og vi flyttede alle møblerne tilbage og om søndagen inviterede vi venner på besøg.",
      "options": [
        "Vi malede stuen, skiftede gulvtæppet og flyttede alle møblerne tilbage. Om søndagen inviterede vi venner på besøg.",
        "Vi malede stuen og vi skiftede gulvtæppet og vi flyttede alle møblerne tilbage og om søndagen inviterede vi venner på besøg.",
        "Vi malede stuen og vi skiftede gulvtæppet og vi flyttede alle møblerne. Tilbage og om søndagen inviterede vi venner på besøg."
      ],
      "correct": "Vi malede stuen, skiftede gulvtæppet og flyttede alle møblerne tilbage. Om søndagen inviterede vi venner på besøg.",
      "note": "Den lange kæde bør deles op ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-08",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Han pakkede sin rygsæk og han tjekkede sit pas og han sagde farvel til familien og klokken seks kørte han til lufthavnen.",
      "options": [
        "Han pakkede sin rygsæk, tjekkede sit pas og sagde farvel til familien. Klokken seks kørte han til lufthavnen.",
        "Han pakkede sin rygsæk og han tjekkede sit pas og han sagde farvel til familien og klokken seks kørte han til lufthavnen.",
        "Han pakkede sin rygsæk og han tjekkede sit pas og han sagde farvel til. Familien og klokken seks kørte han til lufthavnen."
      ],
      "correct": "Han pakkede sin rygsæk, tjekkede sit pas og sagde farvel til familien. Klokken seks kørte han til lufthavnen.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-09",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi ryddede haven og vi klippede hækken og vi fejede stierne og til sidst satte vi os ud og nød solen.",
      "options": [
        "Vi ryddede haven, klippede hækken og fejede stierne. Til sidst satte vi os ud og nød solen.",
        "Vi ryddede haven og vi klippede hækken og vi fejede stierne og til sidst satte vi os ud og nød solen.",
        "Vi ryddede haven og vi klippede hækken og vi fejede. Stierne og til sidst satte vi os ud og nød solen."
      ],
      "correct": "Vi ryddede haven, klippede hækken og fejede stierne. Til sidst satte vi os ud og nød solen.",
      "note": "Den overlange kæde bør deles ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-10",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Hun trænede hver morgen og hun fulgte en striks kostplan og hun sov otte timer hver nat og efter tre måneder mærkede hun stor forskel.",
      "options": [
        "Hun trænede hver morgen, fulgte en striks kostplan og sov otte timer hver nat. Efter tre måneder mærkede hun stor forskel.",
        "Hun trænede hver morgen og hun fulgte en striks kostplan og hun sov otte timer hver nat og efter tre måneder mærkede hun stor forskel.",
        "Hun trænede hver morgen og hun fulgte en striks kostplan og hun sov otte. Timer hver nat og efter tre måneder mærkede hun stor forskel."
      ],
      "correct": "Hun trænede hver morgen, fulgte en striks kostplan og sov otte timer hver nat. Efter tre måneder mærkede hun stor forskel.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et talord og dets navneord."
    },
    {
      "id": "sb-chain-11",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi samlede hele familien og vi lavede mad sammen og vi spillede spil hele aftenen og klokken elleve gik alle trætte i seng.",
      "options": [
        "Vi samlede hele familien, lavede mad sammen og spillede spil hele aftenen. Klokken elleve gik alle trætte i seng.",
        "Vi samlede hele familien og vi lavede mad sammen og vi spillede spil hele aftenen og klokken elleve gik alle trætte i seng.",
        "Vi samlede hele familien og vi lavede mad sammen og vi spillede spil hele. Aftenen og klokken elleve gik alle trætte i seng."
      ],
      "correct": "Vi samlede hele familien, lavede mad sammen og spillede spil hele aftenen. Klokken elleve gik alle trætte i seng.",
      "note": "Den lange kæde bør deles op ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-12",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Han reparerede taget og han malede facaden og han ryddede op i garagen og til sidst solgte han huset med god fortjeneste.",
      "options": [
        "Han reparerede taget, malede facaden og ryddede op i garagen. Til sidst solgte han huset med god fortjeneste.",
        "Han reparerede taget og han malede facaden og han ryddede op i garagen og til sidst solgte han huset med god fortjeneste.",
        "Han reparerede taget og han malede facaden og han ryddede op i. Garagen og til sidst solgte han huset med god fortjeneste."
      ],
      "correct": "Han reparerede taget, malede facaden og ryddede op i garagen. Til sidst solgte han huset med god fortjeneste.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-13",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi kørte langs kysten og vi stoppede ved flere små byer og vi spiste frokost i solen og om aftenen nåede vi endelig frem til hotellet.",
      "options": [
        "Vi kørte langs kysten, stoppede ved flere små byer og spiste frokost i solen. Om aftenen nåede vi endelig frem til hotellet.",
        "Vi kørte langs kysten og vi stoppede ved flere små byer og vi spiste frokost i solen og om aftenen nåede vi endelig frem til hotellet.",
        "Vi kørte langs kysten og vi stoppede ved flere små byer og vi spiste frokost i. Solen og om aftenen nåede vi endelig frem til hotellet."
      ],
      "correct": "Vi kørte langs kysten, stoppede ved flere små byer og spiste frokost i solen. Om aftenen nåede vi endelig frem til hotellet.",
      "note": "Den overlange kæde bør deles ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-14",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Hun læste bogen færdig og hun skrev en anmeldelse og hun delte den på sin blog og mange læsere skrev tilbage med spørgsmål.",
      "options": [
        "Hun læste bogen færdig, skrev en anmeldelse og delte den på sin blog. Mange læsere skrev tilbage med spørgsmål.",
        "Hun læste bogen færdig og hun skrev en anmeldelse og hun delte den på sin blog og mange læsere skrev tilbage med spørgsmål.",
        "Hun læste bogen færdig og hun skrev en anmeldelse og hun delte den på sin. Blog og mange læsere skrev tilbage med spørgsmål."
      ],
      "correct": "Hun læste bogen færdig, skrev en anmeldelse og delte den på sin blog. Mange læsere skrev tilbage med spørgsmål.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-15",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi planlagde bryllupet i månedsvis og vi bookede lokale og vi inviterede over hundrede gæster og dagen blev smukkere end vi havde drømt om.",
      "options": [
        "Vi planlagde bryllupet i månedsvis, bookede lokale og inviterede over hundrede gæster. Dagen blev smukkere end vi havde drømt om.",
        "Vi planlagde bryllupet i månedsvis og vi bookede lokale og vi inviterede over hundrede gæster og dagen blev smukkere end vi havde drømt om.",
        "Vi planlagde bryllupet i månedsvis og vi bookede lokale og vi inviterede over hundrede. Gæster og dagen blev smukkere end vi havde drømt om."
      ],
      "correct": "Vi planlagde bryllupet i månedsvis, bookede lokale og inviterede over hundrede gæster. Dagen blev smukkere end vi havde drømt om.",
      "note": "Den lange kæde bør deles op ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-16",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Han startede sin egen virksomhed og han ansatte tre medarbejdere og han åbnede en butik i centrum og efter et år doblede han omsætningen.",
      "options": [
        "Han startede sin egen virksomhed, ansatte tre medarbejdere og åbnede en butik i centrum. Efter et år doblede han omsætningen.",
        "Han startede sin egen virksomhed og han ansatte tre medarbejdere og han åbnede en butik i centrum og efter et år doblede han omsætningen.",
        "Han startede sin egen virksomhed og han ansatte tre medarbejdere og han åbnede en butik i. Centrum og efter et år doblede han omsætningen."
      ],
      "correct": "Han startede sin egen virksomhed, ansatte tre medarbejdere og åbnede en butik i centrum. Efter et år doblede han omsætningen.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-17",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi vandrede op ad bjerget i fire timer og vi holdt flere pauser undervejs og vi nåede toppen lige inden solnedgang og udsigten var det hele værd.",
      "options": [
        "Vi vandrede op ad bjerget i fire timer og holdt flere pauser undervejs. Vi nåede toppen lige inden solnedgang, og udsigten var det hele værd.",
        "Vi vandrede op ad bjerget i fire timer og vi holdt flere pauser undervejs og vi nåede toppen lige inden solnedgang og udsigten var det hele værd.",
        "Vi vandrede op ad bjerget i fire timer og vi holdt flere pauser undervejs og vi nåede toppen lige inden sol. Nedgang og udsigten var det hele værd."
      ],
      "correct": "Vi vandrede op ad bjerget i fire timer og holdt flere pauser undervejs. Vi nåede toppen lige inden solnedgang, og udsigten var det hele værd.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et sammensat ord."
    },
    {
      "id": "sb-chain-18",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Hun øvede sin tale i flere uger og hun skrev kortene om igen og igen og hun stod foran spejlet hver aften og til sidst klarede hun sig flot.",
      "options": [
        "Hun øvede sin tale i flere uger og skrev kortene om igen og igen. Hun stod foran spejlet hver aften, og til sidst klarede hun sig flot.",
        "Hun øvede sin tale i flere uger og hun skrev kortene om igen og igen og hun stod foran spejlet hver aften og til sidst klarede hun sig flot.",
        "Hun øvede sin tale i flere uger og hun skrev kortene om igen og igen og hun stod foran. Spejlet hver aften og til sidst klarede hun sig flot."
      ],
      "correct": "Hun øvede sin tale i flere uger og skrev kortene om igen og igen. Hun stod foran spejlet hver aften, og til sidst klarede hun sig flot.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-19",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi ryddede hele kælderen og vi sorterede alle kasserne og vi kørte tre læs til genbrugspladsen og om aftenen var vi helt udmattede.",
      "options": [
        "Vi ryddede hele kælderen, sorterede alle kasserne og kørte tre læs til genbrugspladsen. Om aftenen var vi helt udmattede.",
        "Vi ryddede hele kælderen og vi sorterede alle kasserne og vi kørte tre læs til genbrugspladsen og om aftenen var vi helt udmattede.",
        "Vi ryddede hele kælderen og vi sorterede alle kasserne og vi kørte tre læs til. Genbrugspladsen og om aftenen var vi helt udmattede."
      ],
      "correct": "Vi ryddede hele kælderen, sorterede alle kasserne og kørte tre læs til genbrugspladsen. Om aftenen var vi helt udmattede.",
      "note": "Den overlange kæde bør deles ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-20",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Han lærte sig selv at kode om aftenen og han byggede flere små projekter og han lagde dem ud på nettet og til sidst fik han sit første job som programmør.",
      "options": [
        "Han lærte sig selv at kode om aftenen og byggede flere små projekter. Han lagde dem ud på nettet, og til sidst fik han sit første job som programmør.",
        "Han lærte sig selv at kode om aftenen og han byggede flere små projekter og han lagde dem ud på nettet og til sidst fik han sit første job som programmør.",
        "Han lærte sig selv at kode om aftenen og han byggede flere små projekter og han lagde dem ud på. Nettet og til sidst fik han sit første job som programmør."
      ],
      "correct": "Han lærte sig selv at kode om aftenen og byggede flere små projekter. Han lagde dem ud på nettet, og til sidst fik han sit første job som programmør.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et led."
    },
    {
      "id": "sb-chain-21",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Vi samlede ind til velgørenhed hele sommeren og vi holdt loppemarked hver lørdag og vi bagte kager til salg og til sidst nåede vi vores mål.",
      "options": [
        "Vi samlede ind til velgørenhed hele sommeren, holdt loppemarked hver lørdag og bagte kager til salg. Til sidst nåede vi vores mål.",
        "Vi samlede ind til velgørenhed hele sommeren og vi holdt loppemarked hver lørdag og vi bagte kager til salg og til sidst nåede vi vores mål.",
        "Vi samlede ind til velgørenhed hele sommeren og vi holdt loppemarked hver lørdag og vi bagte kager til. Salg og til sidst nåede vi vores mål."
      ],
      "correct": "Vi samlede ind til velgørenhed hele sommeren, holdt loppemarked hver lørdag og bagte kager til salg. Til sidst nåede vi vores mål.",
      "note": "Den lange kæde bør deles op ved en naturlig grænse mellem helsætninger."
    },
    {
      "id": "sb-chain-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "overlong_clause_chain",
      "original": "Hun flyttede til en ny by og hun fandt sig et nyt job og hun lærte nye venner at kende og efter et år følte hun sig endelig hjemme.",
      "options": [
        "Hun flyttede til en ny by, fandt sig et nyt job og lærte nye venner at kende. Efter et år følte hun sig endelig hjemme.",
        "Hun flyttede til en ny by og hun fandt sig et nyt job og hun lærte nye venner at kende og efter et år følte hun sig endelig hjemme.",
        "Hun flyttede til en ny by og hun fandt sig et nyt job og hun lærte nye venner at. Kende og efter et år følte hun sig endelig hjemme."
      ],
      "correct": "Hun flyttede til en ny by, fandt sig et nyt job og lærte nye venner at kende. Efter et år følte hun sig endelig hjemme.",
      "note": "Kæden bør deles op ved en naturlig grænse, ikke midt i et fast udtryk."
    },
    {
      "id": "sb-coord-01",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun var syg, og hun gik i seng tidligt.",
      "options": [
        "Hun gik i seng tidligt, fordi hun var syg.",
        "Hun var syg, og hun gik i seng tidligt.",
        "Hun gik i seng tidligt, selvom hun var syg."
      ],
      "correct": "Hun gik i seng tidligt, fordi hun var syg.",
      "note": "Sætningen udtrykker en årsag, der kræver en ledsætning med \"fordi\", ikke blot sideordning med \"og\"."
    },
    {
      "id": "sb-coord-02",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Det regnede meget, og vi blev hjemme hele dagen.",
      "options": [
        "Vi blev hjemme hele dagen, fordi det regnede meget.",
        "Det regnede meget, og vi blev hjemme hele dagen.",
        "Vi blev hjemme hele dagen, selvom det regnede meget."
      ],
      "correct": "Vi blev hjemme hele dagen, fordi det regnede meget.",
      "note": "Årsagssammenhængen kræver \"fordi\"; \"selvom\" ville betyde det modsatte."
    },
    {
      "id": "sb-coord-03",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Han var meget træt, og han tog på arbejde alligevel.",
      "options": [
        "Han tog på arbejde, selvom han var meget træt.",
        "Han var meget træt, og han tog på arbejde alligevel.",
        "Han tog på arbejde, fordi han var meget træt."
      ],
      "correct": "Han tog på arbejde, selvom han var meget træt.",
      "note": "Her er der en modsætning (trods trætheden tog han afsted), som kræver \"selvom\", ikke \"fordi\"."
    },
    {
      "id": "sb-coord-04",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun havde ikke tid, og hun hjalp sin ven alligevel.",
      "options": [
        "Hun hjalp sin ven, selvom hun ikke havde tid.",
        "Hun havde ikke tid, og hun hjalp sin ven alligevel.",
        "Hun hjalp sin ven, fordi hun ikke havde tid."
      ],
      "correct": "Hun hjalp sin ven, selvom hun ikke havde tid.",
      "note": "Modsætningen kræver \"selvom\"."
    },
    {
      "id": "sb-coord-05",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Vejret bliver godt i morgen, og vi tager til stranden.",
      "options": [
        "Hvis vejret bliver godt i morgen, tager vi til stranden.",
        "Vejret bliver godt i morgen, og vi tager til stranden.",
        "Selvom vejret bliver godt i morgen, tager vi til stranden."
      ],
      "correct": "Hvis vejret bliver godt i morgen, tager vi til stranden.",
      "note": "Sætningen udtrykker en betingelse og kræver \"hvis\", ikke en indrømmelse med \"selvom\"."
    },
    {
      "id": "sb-coord-06",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Du skynder dig, og du når toget.",
      "options": [
        "Hvis du skynder dig, når du toget.",
        "Du skynder dig, og du når toget.",
        "Fordi du skynder dig, når du toget."
      ],
      "correct": "Hvis du skynder dig, når du toget.",
      "note": "Sætningen er en betingelse (\"hvis\"), ikke en allerede opfyldt årsag (\"fordi\")."
    },
    {
      "id": "sb-coord-07",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Han studerede hårdt, og han bestod eksamen.",
      "options": [
        "Han bestod eksamen, fordi han studerede hårdt.",
        "Han studerede hårdt, og han bestod eksamen.",
        "Han bestod eksamen, selvom han studerede hårdt."
      ],
      "correct": "Han bestod eksamen, fordi han studerede hårdt.",
      "note": "Der er en klar årsagssammenhæng, der kræver \"fordi\"; \"selvom\" giver en forkert modsætning."
    },
    {
      "id": "sb-coord-08",
      "level": "B1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Prisen var høj, og de købte huset alligevel.",
      "options": [
        "De købte huset, selvom prisen var høj.",
        "Prisen var høj, og de købte huset alligevel.",
        "De købte huset, fordi prisen var høj."
      ],
      "correct": "De købte huset, selvom prisen var høj.",
      "note": "Her er det en indrømmelse (\"selvom\"), ikke en årsag."
    },
    {
      "id": "sb-coord-09",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun øvede meget, og hun blev bedre til tennis.",
      "options": [
        "Hun blev bedre til tennis, fordi hun øvede meget.",
        "Hun øvede meget, og hun blev bedre til tennis.",
        "Hun blev bedre til tennis, selvom hun øvede meget."
      ],
      "correct": "Hun blev bedre til tennis, fordi hun øvede meget.",
      "note": "Øvelsen er årsagen til forbedringen."
    },
    {
      "id": "sb-coord-10",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Det var meget koldt, og børnene legede udenfor alligevel.",
      "options": [
        "Børnene legede udenfor, selvom det var meget koldt.",
        "Det var meget koldt, og børnene legede udenfor alligevel.",
        "Børnene legede udenfor, fordi det var meget koldt."
      ],
      "correct": "Børnene legede udenfor, selvom det var meget koldt.",
      "note": "Modsætning kræver \"selvom\"."
    },
    {
      "id": "sb-coord-11",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Du ringer til mig, og jeg kommer med det samme.",
      "options": [
        "Hvis du ringer til mig, kommer jeg med det samme.",
        "Du ringer til mig, og jeg kommer med det samme.",
        "Selvom du ringer til mig, kommer jeg med det samme."
      ],
      "correct": "Hvis du ringer til mig, kommer jeg med det samme.",
      "note": "Sætningen udtrykker en betingelse, der passer bedst med \"hvis\"; \"selvom\" ville betyde, at opkaldet ikke gør nogen forskel."
    },
    {
      "id": "sb-coord-12",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun manglede penge, og hun lånte af sin bror.",
      "options": [
        "Hun lånte af sin bror, fordi hun manglede penge.",
        "Hun manglede penge, og hun lånte af sin bror.",
        "Hun lånte af sin bror, selvom hun manglede penge."
      ],
      "correct": "Hun lånte af sin bror, fordi hun manglede penge.",
      "note": "Pengemanglen er årsagen til lånet."
    },
    {
      "id": "sb-coord-13",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Toget var forsinket, og vi nåede mødet til tiden alligevel.",
      "options": [
        "Vi nåede mødet til tiden, selvom toget var forsinket.",
        "Toget var forsinket, og vi nåede mødet til tiden alligevel.",
        "Vi nåede mødet til tiden, fordi toget var forsinket."
      ],
      "correct": "Vi nåede mødet til tiden, selvom toget var forsinket.",
      "note": "Forsinkelsen burde have forhindret rettidig ankomst; derfor kræves \"selvom\"."
    },
    {
      "id": "sb-coord-14",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Du arbejder hårdt, og du får en forfremmelse.",
      "options": [
        "Hvis du arbejder hårdt, får du en forfremmelse.",
        "Du arbejder hårdt, og du får en forfremmelse.",
        "Fordi du arbejder hårdt, får du en forfremmelse."
      ],
      "correct": "Hvis du arbejder hårdt, får du en forfremmelse.",
      "note": "Sætningen udtrykker en fremtidig betingelse, ikke en allerede indtruffet årsag."
    },
    {
      "id": "sb-coord-15",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun var bange for flyvning, og hun rejste til Japan alene.",
      "options": [
        "Hun rejste til Japan alene, selvom hun var bange for flyvning.",
        "Hun var bange for flyvning, og hun rejste til Japan alene.",
        "Hun rejste til Japan alene, fordi hun var bange for flyvning."
      ],
      "correct": "Hun rejste til Japan alene, selvom hun var bange for flyvning.",
      "note": "Frygten burde have holdt hende hjemme; derfor kræves modsætningskonjunktionen \"selvom\"."
    },
    {
      "id": "sb-coord-16",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Han glemte sin nøgle, og han kom alligevel ind i huset.",
      "options": [
        "Han kom ind i huset, selvom han glemte sin nøgle.",
        "Han glemte sin nøgle, og han kom alligevel ind i huset.",
        "Han kom ind i huset, fordi han glemte sin nøgle."
      ],
      "correct": "Han kom ind i huset, selvom han glemte sin nøgle.",
      "note": "Det at glemme nøglen burde have forhindret ham i at komme ind; derfor \"selvom\"."
    },
    {
      "id": "sb-coord-17",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Butikken har udsalg, og priserne falder med halvdelen.",
      "options": [
        "Fordi butikken har udsalg, falder priserne med halvdelen.",
        "Butikken har udsalg, og priserne falder med halvdelen.",
        "Selvom butikken har udsalg, falder priserne med halvdelen."
      ],
      "correct": "Fordi butikken har udsalg, falder priserne med halvdelen.",
      "note": "Udsalget er årsagen til prisfaldet."
    },
    {
      "id": "sb-coord-18",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun sov dårligt, og hun var fuld af energi hele dagen.",
      "options": [
        "Hun var fuld af energi hele dagen, selvom hun sov dårligt.",
        "Hun sov dårligt, og hun var fuld af energi hele dagen.",
        "Hun var fuld af energi hele dagen, fordi hun sov dårligt."
      ],
      "correct": "Hun var fuld af energi hele dagen, selvom hun sov dårligt.",
      "note": "Dårlig søvn burde normalt give lavt energiniveau; derfor kræves \"selvom\"."
    },
    {
      "id": "sb-coord-19",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Vejret bliver dårligt i weekenden, og vi aflyser turen.",
      "options": [
        "Hvis vejret bliver dårligt i weekenden, aflyser vi turen.",
        "Vejret bliver dårligt i weekenden, og vi aflyser turen.",
        "Fordi vejret bliver dårligt i weekenden, aflyser vi turen."
      ],
      "correct": "Hvis vejret bliver dårligt i weekenden, aflyser vi turen.",
      "note": "Sætningen er en fremtidig betingelse, ikke en allerede kendt årsag."
    },
    {
      "id": "sb-coord-20",
      "level": "B2",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Han havde aldrig lavet mad før, og retten blev en succes.",
      "options": [
        "Retten blev en succes, selvom han aldrig havde lavet mad før.",
        "Han havde aldrig lavet mad før, og retten blev en succes.",
        "Retten blev en succes, fordi han aldrig havde lavet mad før."
      ],
      "correct": "Retten blev en succes, selvom han aldrig havde lavet mad før.",
      "note": "Manglende erfaring burde have gjort resultatet dårligere; derfor kræves \"selvom\"."
    },
    {
      "id": "sb-coord-21",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Du læser bogen igennem, og du forstår handlingen bedre.",
      "options": [
        "Hvis du læser bogen igennem, forstår du handlingen bedre.",
        "Du læser bogen igennem, og du forstår handlingen bedre.",
        "Selvom du læser bogen igennem, forstår du handlingen bedre."
      ],
      "correct": "Hvis du læser bogen igennem, forstår du handlingen bedre.",
      "note": "Sætningen udtrykker en betingelse for bedre forståelse, ikke en modsætning."
    },
    {
      "id": "sb-coord-22",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun fik dårlig kritik af sin chef, og hun blev forfremmet senere samme år.",
      "options": [
        "Hun blev forfremmet senere samme år, selvom hun fik dårlig kritik af sin chef.",
        "Hun fik dårlig kritik af sin chef, og hun blev forfremmet senere samme år.",
        "Hun blev forfremmet senere samme år, fordi hun fik dårlig kritik af sin chef."
      ],
      "correct": "Hun blev forfremmet senere samme år, selvom hun fik dårlig kritik af sin chef.",
      "note": "Dårlig kritik burde normalt ikke føre til forfremmelse; derfor kræves modsætningskonjunktionen \"selvom\"."
    },
    {
      "id": "sb-coord-23",
      "level": "C1",
      "mode": "sentence_boundary",
      "issue_type": "coordination_vs_subordination",
      "original": "Hun trænede ikke i flere måneder, og hun vandt stadig løbet.",
      "options": [
        "Hun vandt stadig løbet, selvom hun ikke havde trænet i flere måneder.",
        "Hun trænede ikke i flere måneder, og hun vandt stadig løbet.",
        "Hun vandt stadig løbet, fordi hun ikke havde trænet i flere måneder."
      ],
      "correct": "Hun vandt stadig løbet, selvom hun ikke havde trænet i flere måneder.",
      "note": "Manglende træning burde normalt forhindre en sejr; derfor kræves modsætningskonjunktionen \"selvom\"."
    }
  ];


  var TENSE_CONSISTENCY = [
  {
    "id": "hold-a01",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går gik jeg tidligt i seng og sover godt hele natten.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "sover",
        "accepted_replacements": [
          "sov"
        ]
      }
    ],
    "corrected": "I går gik jeg tidligt i seng og sov godt hele natten.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"sover\" også rettes til datid, \"sov\"."
  },
  {
    "id": "hold-a02",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I morges stod Mette tidligt op og laver morgenmad til hele familien.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "laver",
        "accepted_replacements": [
          "lavede"
        ]
      }
    ],
    "corrected": "I morges stod Mette tidligt op og lavede morgenmad til hele familien.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"laver\" også rettes til datid, \"lavede\"."
  },
  {
    "id": "hold-a03",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste weekend besøgte vi mine forældre og spiser frokost sammen med dem.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "spiser",
        "accepted_replacements": [
          "spiste"
        ]
      }
    ],
    "corrected": "Sidste weekend besøgte vi mine forældre og spiste frokost sammen med dem.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"spiser\" også rettes til datid, \"spiste\"."
  },
  {
    "id": "hold-a04",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går aftes ringede min bror og fortæller mig de gode nyheder.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "fortæller",
        "accepted_replacements": [
          "fortalte"
        ]
      }
    ],
    "corrected": "I går aftes ringede min bror og fortalte mig de gode nyheder.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"fortæller\" også rettes til datid, \"fortalte\"."
  },
  {
    "id": "hold-a05",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Forrige uge rejste Anders til Paris og bor der i fem dage.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "bor",
        "accepted_replacements": [
          "boede"
        ]
      }
    ],
    "corrected": "Forrige uge rejste Anders til Paris og boede der i fem dage.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"bor\" også rettes til datid, \"boede\"."
  },
  {
    "id": "hold-a06",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste måned skiftede Søren job og starter i en ny stilling i banken.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "starter",
        "accepted_replacements": [
          "startede"
        ]
      }
    ],
    "corrected": "Sidste måned skiftede Søren job og startede i en ny stilling i banken.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"starter\" også rettes til datid, \"startede\"."
  },
  {
    "id": "hold-a07",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags mødte jeg min gamle lærer og taler med hende i en time.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "taler",
        "accepted_replacements": [
          "talte"
        ]
      }
    ],
    "corrected": "I går eftermiddags mødte jeg min gamle lærer og talte med hende i en time.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"taler\" også rettes til datid, \"talte\"."
  },
  {
    "id": "hold-a08",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste sommer sejlede vi til Norge og ser mange smukke fjorde undervejs.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "ser",
        "accepted_replacements": [
          "så"
        ]
      }
    ],
    "corrected": "Sidste sommer sejlede vi til Norge og så mange smukke fjorde undervejs.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"ser\" også rettes til datid, \"så\"."
  },
  {
    "id": "hold-a09",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I torsdags lavede børnene lektier og øver sig på klaveret bagefter.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "øver",
        "accepted_replacements": [
          "øvede"
        ]
      }
    ],
    "corrected": "I torsdags lavede børnene lektier og øvede sig på klaveret bagefter.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"øver\" også rettes til datid, \"øvede\"."
  },
  {
    "id": "hold-a10",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For to uger siden malede vi stuen og rydder op bagefter.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "rydder",
        "accepted_replacements": [
          "ryddede"
        ]
      }
    ],
    "corrected": "For to uger siden malede vi stuen og ryddede op bagefter.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"rydder\" også rettes til datid, \"ryddede\"."
  },
  {
    "id": "hold-a11",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddag cyklede Ida hjem fra arbejde og handler ind på vejen.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "handler",
        "accepted_replacements": [
          "handlede"
        ]
      }
    ],
    "corrected": "I går eftermiddag cyklede Ida hjem fra arbejde og handlede ind på vejen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"handler\" også rettes til datid, \"handlede\"."
  },
  {
    "id": "hold-a12",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste fredag holdt vi fest for naboen og synger fødselsdagssang for ham.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "synger",
        "accepted_replacements": [
          "sang"
        ]
      }
    ],
    "corrected": "Sidste fredag holdt vi fest for naboen og sang fødselsdagssang for ham.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"synger\" også rettes til datid, \"sang\"."
  },
  {
    "id": "hold-a13",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går morges vågnede jeg tidligt og læser avisen i sengen.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "læser",
        "accepted_replacements": [
          "læste"
        ]
      }
    ],
    "corrected": "I går morges vågnede jeg tidligt og læste avisen i sengen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"læser\" også rettes til datid, \"læste\"."
  },
  {
    "id": "hold-a14",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For en måned siden flyttede familien til Odense og finder hurtigt nye venner.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "finder",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "For en måned siden flyttede familien til Odense og fandt hurtigt nye venner.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"finder\" også rettes til datid, \"fandt\"."
  },
  {
    "id": "hold-a15",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Forrige lørdag bagte min mor en kage og deler den med naboerne.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "deler",
        "accepted_replacements": [
          "delte"
        ]
      }
    ],
    "corrected": "Forrige lørdag bagte min mor en kage og delte den med naboerne.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"deler\" også rettes til datid, \"delte\"."
  },
  {
    "id": "hold-a16",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går nat sneede det kraftigt, og børnene bygger en snemand om morgenen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "bygger",
        "accepted_replacements": [
          "byggede"
        ]
      }
    ],
    "corrected": "I går nat sneede det kraftigt, og børnene byggede en snemand om morgenen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"bygger\" også rettes til datid, \"byggede\"."
  },
  {
    "id": "hold-a17",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste vinter rejste vi til Sverige og prøver at stå på ski hver dag.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "prøver",
        "accepted_replacements": [
          "prøvede"
        ]
      }
    ],
    "corrected": "Sidste vinter rejste vi til Sverige og prøvede at stå på ski hver dag.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"prøver\" også rettes til datid, \"prøvede\"."
  },
  {
    "id": "hold-a18",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I mandags mødte chefen op tidligt og holder et langt møde med hele teamet.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "holder",
        "accepted_replacements": [
          "holdt"
        ]
      }
    ],
    "corrected": "I mandags mødte chefen op tidligt og holdt et langt møde med hele teamet.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"holder\" også rettes til datid, \"holdt\"."
  },
  {
    "id": "hold-a19",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For tre år siden giftede de sig og flytter sammen i en lille lejlighed.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "flytter",
        "accepted_replacements": [
          "flyttede"
        ]
      }
    ],
    "corrected": "For tre år siden giftede de sig og flyttede sammen i en lille lejlighed.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"flytter\" også rettes til datid, \"flyttede\"."
  },
  {
    "id": "hold-a20",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går aftes så vi en god film og snakker om den bagefter.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "snakker",
        "accepted_replacements": [
          "snakkede"
        ]
      }
    ],
    "corrected": "I går aftes så vi en god film og snakkede om den bagefter.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"snakker\" også rettes til datid, \"snakkede\"."
  },
  {
    "id": "hold-a21",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste onsdag glemte jeg min paraply derhjemme og bliver helt gennemblødt.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "bliver",
        "accepted_replacements": [
          "blev"
        ]
      }
    ],
    "corrected": "Sidste onsdag glemte jeg min paraply derhjemme og blev helt gennemblødt.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"bliver\" også rettes til datid, \"blev\"."
  },
  {
    "id": "hold-a22",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går formiddags hjalp Peter sin far i haven og planter nye roser.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 10,
        "original": "planter",
        "accepted_replacements": [
          "plantede"
        ]
      }
    ],
    "corrected": "I går formiddags hjalp Peter sin far i haven og plantede nye roser.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"planter\" også rettes til datid, \"plantede\"."
  },
  {
    "id": "hold-a23",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For et år siden begyndte hun på universitetet og læser medicin på fuld tid.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "læser",
        "accepted_replacements": [
          "læste"
        ]
      }
    ],
    "corrected": "For et år siden begyndte hun på universitetet og læste medicin på fuld tid.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"læser\" også rettes til datid, \"læste\"."
  },
  {
    "id": "hold-a24",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags kom gæsterne, og vi serverer kaffe og kage for dem.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "serverer",
        "accepted_replacements": [
          "serverede"
        ]
      }
    ],
    "corrected": "I går eftermiddags kom gæsterne, og vi serverede kaffe og kage for dem.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"serverer\" også rettes til datid, \"serverede\"."
  },
  {
    "id": "hold-a25",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste efterår plantede vi et træ i haven, og det gror hurtigt det første år.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 10,
        "original": "gror",
        "accepted_replacements": [
          "groede"
        ]
      }
    ],
    "corrected": "Sidste efterår plantede vi et træ i haven, og det groede hurtigt det første år.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"gror\" også rettes til datid, \"groede\"."
  },
  {
    "id": "hold-a26",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I går eftermiddags tabte holdet kampen, og spillerne skændes bagefter i omklædningsrummet.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "skændes",
        "accepted_replacements": [
          "skændtes"
        ]
      }
    ],
    "corrected": "I går eftermiddags tabte holdet kampen, og spillerne skændtes bagefter i omklædningsrummet.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"skændes\" også rettes til datid, \"skændtes\"."
  },
  {
    "id": "hold-a27",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For nogle dage siden blæste det kraftigt, og træet vælter ned over vejen.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "vælter",
        "accepted_replacements": [
          "væltede"
        ]
      }
    ],
    "corrected": "For nogle dage siden blæste det kraftigt, og træet væltede ned over vejen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"vælter\" også rettes til datid, \"væltede\"."
  },
  {
    "id": "hold-a28",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags klippede frisøren mit hår og fortæller en masse historier undervejs.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "fortæller",
        "accepted_replacements": [
          "fortalte"
        ]
      }
    ],
    "corrected": "I går eftermiddags klippede frisøren mit hår og fortalte en masse historier undervejs.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"fortæller\" også rettes til datid, \"fortalte\"."
  },
  {
    "id": "hold-a29",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste nytår lovede jeg at spare penge og sparer faktisk hele januar måned.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "sparer",
        "accepted_replacements": [
          "sparede"
        ]
      }
    ],
    "corrected": "Sidste nytår lovede jeg at spare penge og sparede faktisk hele januar måned.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"sparer\" også rettes til datid, \"sparede\"."
  },
  {
    "id": "hold-a30",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går morges mødte jeg Anna i bussen, og vi snakker sammen hele vejen til arbejde.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 10,
        "original": "snakker",
        "accepted_replacements": [
          "snakkede"
        ]
      }
    ],
    "corrected": "I går morges mødte jeg Anna i bussen, og vi snakkede sammen hele vejen til arbejde.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"snakker\" også rettes til datid, \"snakkede\"."
  },
  {
    "id": "hold-a31",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For en time siden ringede telefonen, og jeg svarer med det samme.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "svarer",
        "accepted_replacements": [
          "svarede"
        ]
      }
    ],
    "corrected": "For en time siden ringede telefonen, og jeg svarede med det samme.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"svarer\" også rettes til datid, \"svarede\"."
  },
  {
    "id": "hold-a32",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags kørte vi til stranden og bader i havet, selvom det var koldt.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "bader",
        "accepted_replacements": [
          "badede"
        ]
      }
    ],
    "corrected": "I går eftermiddags kørte vi til stranden og badede i havet, selvom det var koldt.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"bader\" også rettes til datid, \"badede\"."
  },
  {
    "id": "hold-a33",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste søndag inviterede vi hele familien, og alle hygger sig til langt ud på aftenen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "hygger",
        "accepted_replacements": [
          "hyggede"
        ]
      }
    ],
    "corrected": "Sidste søndag inviterede vi hele familien, og alle hyggede sig til langt ud på aftenen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"hygger\" også rettes til datid, \"hyggede\"."
  },
  {
    "id": "hold-a34",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går aftes lavede jeg aftensmad og vasker op bagefter.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "vasker",
        "accepted_replacements": [
          "vaskede"
        ]
      }
    ],
    "corrected": "I går aftes lavede jeg aftensmad og vaskede op bagefter.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"vasker\" også rettes til datid, \"vaskede\"."
  },
  {
    "id": "hold-a35",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For en uge siden mistede Thomas sit job og søger straks nye stillinger.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "søger",
        "accepted_replacements": [
          "søgte"
        ]
      }
    ],
    "corrected": "For en uge siden mistede Thomas sit job og søgte straks nye stillinger.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"søger\" også rettes til datid, \"søgte\"."
  },
  {
    "id": "hold-a36",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags faldt der sne, og vi skovler indkørslen ren.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "skovler",
        "accepted_replacements": [
          "skovlede"
        ]
      }
    ],
    "corrected": "I går eftermiddags faldt der sne, og vi skovlede indkørslen ren.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"skovler\" også rettes til datid, \"skovlede\"."
  },
  {
    "id": "hold-a37",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste påske besøgte vi min mormor, og hun bager pandekager til os hver morgen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "bager",
        "accepted_replacements": [
          "bagede"
        ]
      }
    ],
    "corrected": "Sidste påske besøgte vi min mormor, og hun bagede pandekager til os hver morgen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"bager\" også rettes til datid, \"bagede\"."
  },
  {
    "id": "hold-a38",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går kom posten sent, og jeg henter pakken i receptionen bagefter.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "henter",
        "accepted_replacements": [
          "hentede"
        ]
      }
    ],
    "corrected": "I går kom posten sent, og jeg hentede pakken i receptionen bagefter.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"henter\" også rettes til datid, \"hentede\"."
  },
  {
    "id": "hold-a39",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For to dage siden kørte bilen i stykker, og vi ringer straks til et værksted.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 10,
        "original": "ringer",
        "accepted_replacements": [
          "ringede"
        ]
      }
    ],
    "corrected": "For to dage siden kørte bilen i stykker, og vi ringede straks til et værksted.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"ringer\" også rettes til datid, \"ringede\"."
  },
  {
    "id": "hold-a40",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags trænede jeg i fitnesscenteret og løber derefter en tur i parken.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "løber",
        "accepted_replacements": [
          "løb"
        ]
      }
    ],
    "corrected": "I går eftermiddags trænede jeg i fitnesscenteret og løb derefter en tur i parken.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"løber\" også rettes til datid, \"løb\"."
  },
  {
    "id": "hold-a41",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I torsdags cyklede jeg til arbejde i regnvejr og bliver helt gennemblødt undervejs.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "bliver",
        "accepted_replacements": [
          "blev"
        ]
      }
    ],
    "corrected": "I torsdags cyklede jeg til arbejde i regnvejr og blev helt gennemblødt undervejs.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"bliver\" også rettes til datid, \"blev\"."
  },
  {
    "id": "hold-a42",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste nat vågnede jeg af en lyd og tænder lyset for at se efter.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "tænder",
        "accepted_replacements": [
          "tændte"
        ]
      }
    ],
    "corrected": "Sidste nat vågnede jeg af en lyd og tændte lyset for at se efter.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"tænder\" også rettes til datid, \"tændte\"."
  },
  {
    "id": "hold-a43",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags afleverede jeg bilen til service og venter en time på værkstedet.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 9,
        "original": "venter",
        "accepted_replacements": [
          "ventede"
        ]
      }
    ],
    "corrected": "I går eftermiddags afleverede jeg bilen til service og ventede en time på værkstedet.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"venter\" også rettes til datid, \"ventede\"."
  },
  {
    "id": "hold-a44",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For en uge siden begyndte byggeriet, og håndværkerne arbejder hele weekenden for at blive færdige til tiden.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "arbejder",
        "accepted_replacements": [
          "arbejdede"
        ]
      }
    ],
    "corrected": "For en uge siden begyndte byggeriet, og håndværkerne arbejdede hele weekenden for at blive færdige til tiden.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"arbejder\" også rettes til datid, \"arbejdede\"."
  },
  {
    "id": "hold-a45",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I mandags tabte jeg mine nøgler og leder efter dem i flere timer.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "leder",
        "accepted_replacements": [
          "ledte"
        ]
      }
    ],
    "corrected": "I mandags tabte jeg mine nøgler og ledte efter dem i flere timer.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"leder\" også rettes til datid, \"ledte\"."
  },
  {
    "id": "hold-a46",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste torsdag kom pakken endelig, og jeg pakker den straks ud.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "pakker",
        "accepted_replacements": [
          "pakkede"
        ]
      }
    ],
    "corrected": "Sidste torsdag kom pakken endelig, og jeg pakkede den straks ud.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"pakker\" også rettes til datid, \"pakkede\"."
  },
  {
    "id": "hold-a47",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går aftes sad vi i haven og nyder den varme sommeraften.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "nyder",
        "accepted_replacements": [
          "nød"
        ]
      }
    ],
    "corrected": "I går aftes sad vi i haven og nød den varme sommeraften.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"nyder\" også rettes til datid, \"nød\"."
  },
  {
    "id": "hold-a48",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For to dage siden mødte jeg en gammel klassekammerat, og vi griner meget sammen om gamle dage.",
    "error_spans": [
      {
        "start_token": 11,
        "end_token": 11,
        "original": "griner",
        "accepted_replacements": [
          "grinede"
        ]
      }
    ],
    "corrected": "For to dage siden mødte jeg en gammel klassekammerat, og vi grinede meget sammen om gamle dage.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"griner\" også rettes til datid, \"grinede\"."
  },
  {
    "id": "hold-a49",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I søndags tog familien til skoven og samler svampe hele formiddagen.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "samler",
        "accepted_replacements": [
          "samlede"
        ]
      }
    ],
    "corrected": "I søndags tog familien til skoven og samlede svampe hele formiddagen.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"samler\" også rettes til datid, \"samlede\"."
  },
  {
    "id": "hold-a50",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste år besøgte jeg Japan, og jeg lærer lidt japansk undervejs.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "lærer",
        "accepted_replacements": [
          "lærte"
        ]
      }
    ],
    "corrected": "Sidste år besøgte jeg Japan, og jeg lærte lidt japansk undervejs.",
    "note": "Teksten er skrevet i datid på grund af det indledende tidsudtryk; derfor skal \"lærer\" også rettes til datid, \"lærte\"."
  },
  {
    "id": "hold-b01",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver morgen står jeg tidligt op og spiste havregryn til morgenmad.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "spiste",
        "accepted_replacements": [
          "spiser"
        ]
      }
    ],
    "corrected": "Hver morgen står jeg tidligt op og spiser havregryn til morgenmad.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"spiste\" rettes til nutid, \"spiser\", ikke datid."
  },
  {
    "id": "hold-b02",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om sommeren cykler vi til stranden og badede i havet hver dag.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "badede",
        "accepted_replacements": [
          "bader"
        ]
      }
    ],
    "corrected": "Om sommeren cykler vi til stranden og bader i havet hver dag.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"badede\" rettes til nutid, \"bader\", ikke datid."
  },
  {
    "id": "hold-b03",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Som regel laver min mor mad, og vi spiste sammen klokken seks.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "spiste",
        "accepted_replacements": [
          "spiser"
        ]
      }
    ],
    "corrected": "Som regel laver min mor mad, og vi spiser sammen klokken seks.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"spiste\" rettes til nutid, \"spiser\", ikke datid."
  },
  {
    "id": "hold-b04",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver fredag mødes vennerne og spillede kort til langt ud på aftenen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "spillede",
        "accepted_replacements": [
          "spiller"
        ]
      }
    ],
    "corrected": "Hver fredag mødes vennerne og spiller kort til langt ud på aftenen.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"spillede\" rettes til nutid, \"spiller\", ikke datid."
  },
  {
    "id": "hold-b05",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Normalt arbejder jeg hjemmefra og gik en tur i frokostpausen.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 5,
        "original": "gik",
        "accepted_replacements": [
          "går"
        ]
      }
    ],
    "corrected": "Normalt arbejder jeg hjemmefra og går en tur i frokostpausen.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"gik\" rettes til nutid, \"går\", ikke datid."
  },
  {
    "id": "hold-b06",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver søndag besøger børnene bedsteforældrene og hjalp dem i haven.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "hjalp",
        "accepted_replacements": [
          "hjælper"
        ]
      }
    ],
    "corrected": "Hver søndag besøger børnene bedsteforældrene og hjælper dem i haven.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"hjalp\" rettes til nutid, \"hjælper\", ikke datid."
  },
  {
    "id": "hold-b07",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om vinteren sner det ofte, og børnene byggede snemænd i haven.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "byggede",
        "accepted_replacements": [
          "bygger"
        ]
      }
    ],
    "corrected": "Om vinteren sner det ofte, og børnene bygger snemænd i haven.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"byggede\" rettes til nutid, \"bygger\", ikke datid."
  },
  {
    "id": "hold-b08",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For det meste cykler Søren til arbejde og parkerede cyklen i kælderen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "parkerede",
        "accepted_replacements": [
          "parkerer"
        ]
      }
    ],
    "corrected": "For det meste cykler Søren til arbejde og parkerer cyklen i kælderen.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"parkerede\" rettes til nutid, \"parkerer\", ikke datid."
  },
  {
    "id": "hold-b09",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver aften læser jeg en bog og slukkede lyset klokken elleve.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "slukkede",
        "accepted_replacements": [
          "slukker"
        ]
      }
    ],
    "corrected": "Hver aften læser jeg en bog og slukker lyset klokken elleve.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"slukkede\" rettes til nutid, \"slukker\", ikke datid."
  },
  {
    "id": "hold-b10",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Normalt holder vi ferie i juli og rejste til Spanien hvert år.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "rejste",
        "accepted_replacements": [
          "rejser"
        ]
      }
    ],
    "corrected": "Normalt holder vi ferie i juli og rejser til Spanien hvert år.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"rejste\" rettes til nutid, \"rejser\", ikke datid."
  },
  {
    "id": "hold-b11",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Hver morgen vækker chefen os med en kop kaffe og spurgte om weekenden.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 10,
        "original": "spurgte",
        "accepted_replacements": [
          "spørger"
        ]
      }
    ],
    "corrected": "Hver morgen vækker chefen os med en kop kaffe og spørger om weekenden.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"spurgte\" rettes til nutid, \"spørger\", ikke datid."
  },
  {
    "id": "hold-b12",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om efteråret falder bladene, og vi rev dem sammen hver lørdag.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "rev",
        "accepted_replacements": [
          "river"
        ]
      }
    ],
    "corrected": "Om efteråret falder bladene, og vi river dem sammen hver lørdag.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"rev\" rettes til nutid, \"river\", ikke datid."
  },
  {
    "id": "hold-b13",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver uge vasker jeg tøj om søndagen og hængte det til tørre på altanen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "hængte",
        "accepted_replacements": [
          "hænger"
        ]
      }
    ],
    "corrected": "Hver uge vasker jeg tøj om søndagen og hænger det til tørre på altanen.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"hængte\" rettes til nutid, \"hænger\", ikke datid."
  },
  {
    "id": "hold-b14",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om morgenen børster børnene tænder og tog tasken med i skole.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "tog",
        "accepted_replacements": [
          "tager"
        ]
      }
    ],
    "corrected": "Om morgenen børster børnene tænder og tager tasken med i skole.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"tog\" rettes til nutid, \"tager\", ikke datid."
  },
  {
    "id": "hold-b15",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Normalt mødes vi til frokost og snakkede om ugens nyheder.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "snakkede",
        "accepted_replacements": [
          "snakker"
        ]
      }
    ],
    "corrected": "Normalt mødes vi til frokost og snakker om ugens nyheder.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"snakkede\" rettes til nutid, \"snakker\", ikke datid."
  },
  {
    "id": "hold-b16",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver dag fodrer jeg kattene og fyldte vandskålen op.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "fyldte",
        "accepted_replacements": [
          "fylder"
        ]
      }
    ],
    "corrected": "Hver dag fodrer jeg kattene og fylder vandskålen op.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"fyldte\" rettes til nutid, \"fylder\", ikke datid."
  },
  {
    "id": "hold-b17",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om sommeren griller vi i haven og inviterede naboerne med.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "inviterede",
        "accepted_replacements": [
          "inviterer"
        ]
      }
    ],
    "corrected": "Om sommeren griller vi i haven og inviterer naboerne med.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"inviterede\" rettes til nutid, \"inviterer\", ikke datid."
  },
  {
    "id": "hold-b18",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For det meste kører jeg på arbejde og lyttede til radioen undervejs.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "lyttede",
        "accepted_replacements": [
          "lytter"
        ]
      }
    ],
    "corrected": "For det meste kører jeg på arbejde og lytter til radioen undervejs.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"lyttede\" rettes til nutid, \"lytter\", ikke datid."
  },
  {
    "id": "hold-b19",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver tirsdag træner holdet udendørs og løb ti omgange om banen.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "løb",
        "accepted_replacements": [
          "løber"
        ]
      }
    ],
    "corrected": "Hver tirsdag træner holdet udendørs og løber ti omgange om banen.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"løb\" rettes til nutid, \"løber\", ikke datid."
  },
  {
    "id": "hold-b20",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om morgenen laver jeg kaffe og læste nyhederne på telefonen.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "læste",
        "accepted_replacements": [
          "læser"
        ]
      }
    ],
    "corrected": "Om morgenen laver jeg kaffe og læser nyhederne på telefonen.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"læste\" rettes til nutid, \"læser\", ikke datid."
  },
  {
    "id": "hold-b21",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Normalt renser vi akvariet hver måned og skiftede vandet helt.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "skiftede",
        "accepted_replacements": [
          "skifter"
        ]
      }
    ],
    "corrected": "Normalt renser vi akvariet hver måned og skifter vandet helt.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"skiftede\" rettes til nutid, \"skifter\", ikke datid."
  },
  {
    "id": "hold-b22",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver vinter tager familien på skiferie og boede på det samme hotel.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 7,
        "original": "boede",
        "accepted_replacements": [
          "bor"
        ]
      }
    ],
    "corrected": "Hver vinter tager familien på skiferie og bor på det samme hotel.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"boede\" rettes til nutid, \"bor\", ikke datid."
  },
  {
    "id": "hold-b23",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Om eftermiddagen henter jeg børnene fra skole og lavede snack til dem.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "lavede",
        "accepted_replacements": [
          "laver"
        ]
      }
    ],
    "corrected": "Om eftermiddagen henter jeg børnene fra skole og laver snack til dem.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"lavede\" rettes til nutid, \"laver\", ikke datid."
  },
  {
    "id": "hold-b24",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For det meste arbejder Lise om natten og sov om dagen i stedet.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 8,
        "original": "sov",
        "accepted_replacements": [
          "sover"
        ]
      }
    ],
    "corrected": "For det meste arbejder Lise om natten og sover om dagen i stedet.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"sov\" rettes til nutid, \"sover\", ikke datid."
  },
  {
    "id": "hold-b25",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Hver måned betaler vi husleje og tjekkede kontoudtoget bagefter.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 6,
        "original": "tjekkede",
        "accepted_replacements": [
          "tjekker"
        ]
      }
    ],
    "corrected": "Hver måned betaler vi husleje og tjekker kontoudtoget bagefter.",
    "note": "Teksten beskriver en vane eller et fast mønster i nutid; derfor skal \"tjekkede\" rettes til nutid, \"tjekker\", ikke datid."
  },
  {
    "id": "hold-c01",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I går mødte jeg min gamle ven, og vi har snakket i flere timer.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har snakket",
        "accepted_replacements": [
          "snakkede"
        ]
      }
    ],
    "corrected": "I går mødte jeg min gamle ven, og vi snakkede i flere timer.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har snakket\" til \"snakkede\"."
  },
  {
    "id": "hold-c02",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste uge besøgte vi museet, og vi har set mange spændende udstillinger.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har set",
        "accepted_replacements": [
          "så"
        ]
      }
    ],
    "corrected": "Sidste uge besøgte vi museet, og vi så mange spændende udstillinger.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har set\" til \"så\"."
  },
  {
    "id": "hold-c03",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For to år siden flyttede familien til Odense, og de har fundet et dejligt hus med det samme.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 11,
        "original": "har fundet",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "For to år siden flyttede familien til Odense, og de fandt et dejligt hus med det samme.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har fundet\" til \"fandt\"."
  },
  {
    "id": "hold-c04",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I onsdags holdt vi møde, og chefen har præsenteret det nye projekt.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har præsenteret",
        "accepted_replacements": [
          "præsenterede"
        ]
      }
    ],
    "corrected": "I onsdags holdt vi møde, og chefen præsenterede det nye projekt.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har præsenteret\" til \"præsenterede\"."
  },
  {
    "id": "hold-c05",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste sommer rejste vi til Italien, og vi har besøgt Rom og Firenze.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 9,
        "original": "har besøgt",
        "accepted_replacements": [
          "besøgte"
        ]
      }
    ],
    "corrected": "Sidste sommer rejste vi til Italien, og vi besøgte Rom og Firenze.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har besøgt\" til \"besøgte\"."
  },
  {
    "id": "hold-c06",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For en måned siden startede Søren i det nye job, og han har mødt mange nye kolleger.",
    "error_spans": [
      {
        "start_token": 12,
        "end_token": 13,
        "original": "har mødt",
        "accepted_replacements": [
          "mødte"
        ]
      }
    ],
    "corrected": "For en måned siden startede Søren i det nye job, og han mødte mange nye kolleger.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har mødt\" til \"mødte\"."
  },
  {
    "id": "hold-c07",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "I går aftes lavede jeg mad til hele familien, og alle har spist med god appetit.",
    "error_spans": [
      {
        "start_token": 11,
        "end_token": 12,
        "original": "har spist",
        "accepted_replacements": [
          "spiste"
        ]
      }
    ],
    "corrected": "I går aftes lavede jeg mad til hele familien, og alle spiste med god appetit.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har spist\" til \"spiste\"."
  },
  {
    "id": "hold-c08",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste weekend malede vi hele stuen, og det har taget hele lørdagen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 9,
        "original": "har taget",
        "accepted_replacements": [
          "tog"
        ]
      }
    ],
    "corrected": "Sidste weekend malede vi hele stuen, og det tog hele lørdagen.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har taget\" til \"tog\"."
  },
  {
    "id": "hold-c09",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For tre dage siden mistede jeg min pung, og politiet har fundet den i parken.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 11,
        "original": "har fundet",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "For tre dage siden mistede jeg min pung, og politiet fandt den i parken.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har fundet\" til \"fandt\"."
  },
  {
    "id": "hold-c10",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I mandags begyndte kurset, og underviseren har forklaret reglerne grundigt.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 7,
        "original": "har forklaret",
        "accepted_replacements": [
          "forklarede"
        ]
      }
    ],
    "corrected": "I mandags begyndte kurset, og underviseren forklarede reglerne grundigt.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har forklaret\" til \"forklarede\"."
  },
  {
    "id": "hold-c11",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste år vandt holdet turneringen, og træneren har fejret det med hele holdet.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har fejret",
        "accepted_replacements": [
          "fejrede"
        ]
      }
    ],
    "corrected": "Sidste år vandt holdet turneringen, og træneren fejrede det med hele holdet.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har fejret\" til \"fejrede\"."
  },
  {
    "id": "hold-c12",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For en uge siden ankom gæsterne, og vi har vist dem hele byen.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 9,
        "original": "har vist",
        "accepted_replacements": [
          "viste"
        ]
      }
    ],
    "corrected": "For en uge siden ankom gæsterne, og vi viste dem hele byen.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har vist\" til \"viste\"."
  },
  {
    "id": "hold-c13",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I går eftermiddags faldt Peter på cyklen, og lægen har undersøgt hans arm.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har undersøgt",
        "accepted_replacements": [
          "undersøgte"
        ]
      }
    ],
    "corrected": "I går eftermiddags faldt Peter på cyklen, og lægen undersøgte hans arm.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har undersøgt\" til \"undersøgte\"."
  },
  {
    "id": "hold-c14",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste tirsdag afleverede jeg opgaven, og læreren har rettet den samme eftermiddag.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har rettet",
        "accepted_replacements": [
          "rettede"
        ]
      }
    ],
    "corrected": "Sidste tirsdag afleverede jeg opgaven, og læreren rettede den samme eftermiddag.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har rettet\" til \"rettede\"."
  },
  {
    "id": "hold-c15",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For to uger siden solgte vi vores gamle bil, og køberen har hentet den samme dag.",
    "error_spans": [
      {
        "start_token": 11,
        "end_token": 12,
        "original": "har hentet",
        "accepted_replacements": [
          "hentede"
        ]
      }
    ],
    "corrected": "For to uger siden solgte vi vores gamle bil, og køberen hentede den samme dag.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har hentet\" til \"hentede\"."
  },
  {
    "id": "hold-c16",
    "level": "C1",
    "mode": "tense_consistency",
    "original": "I går morges ringede alarmen klokken seks, og jeg har stået straks op.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har stået",
        "accepted_replacements": [
          "stod"
        ]
      }
    ],
    "corrected": "I går morges ringede alarmen klokken seks, og jeg stod straks op.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har stået\" til \"stod\"."
  },
  {
    "id": "hold-c17",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste fredag mødtes vi til frokost, og vi har talt om gamle minder.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 9,
        "original": "har talt",
        "accepted_replacements": [
          "talte"
        ]
      }
    ],
    "corrected": "Sidste fredag mødtes vi til frokost, og vi talte om gamle minder.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har talt\" til \"talte\"."
  },
  {
    "id": "hold-c18",
    "level": "C1",
    "mode": "tense_consistency",
    "original": "For fem år siden byggede de et sommerhus, og hele familien har nydt den første sommer der sammen.",
    "error_spans": [
      {
        "start_token": 11,
        "end_token": 12,
        "original": "har nydt",
        "accepted_replacements": [
          "nød"
        ]
      }
    ],
    "corrected": "For fem år siden byggede de et sommerhus, og hele familien nød den første sommer der sammen.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har nydt\" til \"nød\"."
  },
  {
    "id": "hold-c19",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I går aftes bagte min mor boller, og vi har smagt dem alle sammen.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har smagt",
        "accepted_replacements": [
          "smagte"
        ]
      }
    ],
    "corrected": "I går aftes bagte min mor boller, og vi smagte dem alle sammen.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har smagt\" til \"smagte\"."
  },
  {
    "id": "hold-c20",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste lørdag ryddede vi op i garagen, og vi har fundet mange gamle fotografier.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har fundet",
        "accepted_replacements": [
          "fandt"
        ]
      }
    ],
    "corrected": "Sidste lørdag ryddede vi op i garagen, og vi fandt mange gamle fotografier.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har fundet\" til \"fandt\"."
  },
  {
    "id": "hold-c21",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I tirsdags mødte jeg naboen, og vi har diskuteret havearbejdet i lang tid.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har diskuteret",
        "accepted_replacements": [
          "diskuterede"
        ]
      }
    ],
    "corrected": "I tirsdags mødte jeg naboen, og vi diskuterede havearbejdet i lang tid.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har diskuteret\" til \"diskuterede\"."
  },
  {
    "id": "hold-c22",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste uge testede vi den nye opskrift, og familien har elsket resultatet.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har elsket",
        "accepted_replacements": [
          "elskede"
        ]
      }
    ],
    "corrected": "Sidste uge testede vi den nye opskrift, og familien elskede resultatet.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har elsket\" til \"elskede\"."
  },
  {
    "id": "hold-c23",
    "level": "C1",
    "mode": "tense_consistency",
    "original": "For en måned siden begyndte jeg på et kursus, og underviseren har gennemgået det hele pensum den første dag.",
    "error_spans": [
      {
        "start_token": 11,
        "end_token": 12,
        "original": "har gennemgået",
        "accepted_replacements": [
          "gennemgik"
        ]
      }
    ],
    "corrected": "For en måned siden begyndte jeg på et kursus, og underviseren gennemgik det hele pensum den første dag.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har gennemgået\" til \"gennemgik\"."
  },
  {
    "id": "hold-c24",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I går formiddags ankom håndværkerne, og de har repareret taget inden frokost.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har repareret",
        "accepted_replacements": [
          "reparerede"
        ]
      }
    ],
    "corrected": "I går formiddags ankom håndværkerne, og de reparerede taget inden frokost.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har repareret\" til \"reparerede\"."
  },
  {
    "id": "hold-c25",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Sidste lørdag spillede vi brætspil, og børnene har vundet hver gang.",
    "error_spans": [
      {
        "start_token": 7,
        "end_token": 8,
        "original": "har vundet",
        "accepted_replacements": [
          "vandt"
        ]
      }
    ],
    "corrected": "Sidste lørdag spillede vi brætspil, og børnene vandt hver gang.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har vundet\" til \"vandt\"."
  },
  {
    "id": "hold-c26",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "For tre uger siden plantede vi grøntsager, og de har spiret allerede efter en uge.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har spiret",
        "accepted_replacements": [
          "spirede"
        ]
      }
    ],
    "corrected": "For tre uger siden plantede vi grøntsager, og de spirede allerede efter en uge.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har spiret\" til \"spirede\"."
  },
  {
    "id": "hold-c27",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "I onsdags mødte jeg lægen til kontrol, og hun har forklaret resultaterne tydeligt.",
    "error_spans": [
      {
        "start_token": 9,
        "end_token": 10,
        "original": "har forklaret",
        "accepted_replacements": [
          "forklarede"
        ]
      }
    ],
    "corrected": "I onsdags mødte jeg lægen til kontrol, og hun forklarede resultaterne tydeligt.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har forklaret\" til \"forklarede\"."
  },
  {
    "id": "hold-c28",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Sidste sommer deltog vi i en konkurrence, og vores hold har vundet førstepræmien.",
    "error_spans": [
      {
        "start_token": 10,
        "end_token": 11,
        "original": "har vundet",
        "accepted_replacements": [
          "vandt"
        ]
      }
    ],
    "corrected": "Sidste sommer deltog vi i en konkurrence, og vores hold vandt førstepræmien.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har vundet\" til \"vandt\"."
  },
  {
    "id": "hold-c29",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "For en time siden kom posten, og jeg har åbnet alle pakkerne med det samme.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 9,
        "original": "har åbnet",
        "accepted_replacements": [
          "åbnede"
        ]
      }
    ],
    "corrected": "For en time siden kom posten, og jeg åbnede alle pakkerne med det samme.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har åbnet\" til \"åbnede\"."
  },
  {
    "id": "hold-c30",
    "level": "C1",
    "mode": "tense_consistency",
    "original": "I går eftermiddags holdt vi generalforsamling, og formanden har præsenteret årsregnskabet.",
    "error_spans": [
      {
        "start_token": 8,
        "end_token": 9,
        "original": "har præsenteret",
        "accepted_replacements": [
          "præsenterede"
        ]
      }
    ],
    "corrected": "I går eftermiddags holdt vi generalforsamling, og formanden præsenterede årsregnskabet.",
    "note": "Et bestemt, afgrænset tidspunkt i fortiden kræver datid, ikke førnutid; derfor rettes \"har præsenteret\" til \"præsenterede\"."
  },
  {
    "id": "hold-d01",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da gæsterne ankom, dækkede vi allerede bordet.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 6,
        "original": "dækkede vi allerede bordet.",
        "accepted_replacements": [
          "havde vi allerede dækket bordet."
        ]
      }
    ],
    "corrected": "Da gæsterne ankom, havde vi allerede dækket bordet.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"dækkede\" til \"havde dækket\"."
  },
  {
    "id": "hold-d02",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da filmen begyndte, fandt vi allerede vores pladser.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 7,
        "original": "fandt vi allerede vores pladser.",
        "accepted_replacements": [
          "havde vi allerede fundet vores pladser."
        ]
      }
    ],
    "corrected": "Da filmen begyndte, havde vi allerede fundet vores pladser.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"fandt\" til \"havde fundet\"."
  },
  {
    "id": "hold-d03",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da læreren kom ind, afsluttede eleverne allerede opgaven.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 7,
        "original": "afsluttede eleverne allerede opgaven.",
        "accepted_replacements": [
          "havde eleverne allerede afsluttet opgaven."
        ]
      }
    ],
    "corrected": "Da læreren kom ind, havde eleverne allerede afsluttet opgaven.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"afsluttede\" til \"havde afsluttet\"."
  },
  {
    "id": "hold-d04",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da toget kørte fra perronen, satte vi os allerede ned.",
    "error_spans": [
      {
        "start_token": 5,
        "end_token": 9,
        "original": "satte vi os allerede ned.",
        "accepted_replacements": [
          "havde vi os allerede sat ned."
        ]
      }
    ],
    "corrected": "Da toget kørte fra perronen, havde vi os allerede sat ned.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"satte\" til \"havde sat\"."
  },
  {
    "id": "hold-d05",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Da jeg vågnede, lavede min mor allerede morgenmad.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 7,
        "original": "lavede min mor allerede morgenmad.",
        "accepted_replacements": [
          "havde min mor allerede lavet morgenmad."
        ]
      }
    ],
    "corrected": "Da jeg vågnede, havde min mor allerede lavet morgenmad.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"lavede\" til \"havde lavet\"."
  },
  {
    "id": "hold-d06",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da chefen ringede, sendte jeg allerede rapporten af sted.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 8,
        "original": "sendte jeg allerede rapporten af sted.",
        "accepted_replacements": [
          "havde jeg allerede sendt rapporten af sted."
        ]
      }
    ],
    "corrected": "Da chefen ringede, havde jeg allerede sendt rapporten af sted.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"sendte\" til \"havde sendt\"."
  },
  {
    "id": "hold-d07",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Da bussen ankom, købte vi allerede billetterne.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 6,
        "original": "købte vi allerede billetterne.",
        "accepted_replacements": [
          "havde vi allerede købt billetterne."
        ]
      }
    ],
    "corrected": "Da bussen ankom, havde vi allerede købt billetterne.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"købte\" til \"havde købt\"."
  },
  {
    "id": "hold-d08",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da regnen stoppede, pakkede børnene allerede legetøjet sammen.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 7,
        "original": "pakkede børnene allerede legetøjet sammen.",
        "accepted_replacements": [
          "havde børnene allerede pakket legetøjet sammen."
        ]
      }
    ],
    "corrected": "Da regnen stoppede, havde børnene allerede pakket legetøjet sammen.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"pakkede\" til \"havde pakket\"."
  },
  {
    "id": "hold-d09",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da festen sluttede, ryddede værterne allerede op i køkkenet.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 8,
        "original": "ryddede værterne allerede op i køkkenet.",
        "accepted_replacements": [
          "havde værterne allerede ryddet op i køkkenet."
        ]
      }
    ],
    "corrected": "Da festen sluttede, havde værterne allerede ryddet op i køkkenet.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"ryddede\" til \"havde ryddet\"."
  },
  {
    "id": "hold-d10",
    "level": "C1",
    "mode": "tense_consistency",
    "original": "Da solen stod op, forlod fiskerne allerede havnen.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 7,
        "original": "forlod fiskerne allerede havnen.",
        "accepted_replacements": [
          "havde fiskerne allerede forladt havnen."
        ]
      }
    ],
    "corrected": "Da solen stod op, havde fiskerne allerede forladt havnen.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"forlod\" til \"havde forladt\"."
  },
  {
    "id": "hold-d11",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da dommeren fløjtede af, scorede holdet allerede tre mål.",
    "error_spans": [
      {
        "start_token": 4,
        "end_token": 8,
        "original": "scorede holdet allerede tre mål.",
        "accepted_replacements": [
          "havde holdet allerede scoret tre mål."
        ]
      }
    ],
    "corrected": "Da dommeren fløjtede af, havde holdet allerede scoret tre mål.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"scorede\" til \"havde scoret\"."
  },
  {
    "id": "hold-d12",
    "level": "B2",
    "mode": "tense_consistency",
    "original": "Da lægen kom ind på stuen, undersøgte sygeplejersken allerede patienten.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 9,
        "original": "undersøgte sygeplejersken allerede patienten.",
        "accepted_replacements": [
          "havde sygeplejersken allerede undersøgt patienten."
        ]
      }
    ],
    "corrected": "Da lægen kom ind på stuen, havde sygeplejersken allerede undersøgt patienten.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"undersøgte\" til \"havde undersøgt\"."
  },
  {
    "id": "hold-d13",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Da jeg kom hjem fra arbejde, lavede min søn allerede sine lektier.",
    "error_spans": [
      {
        "start_token": 6,
        "end_token": 11,
        "original": "lavede min søn allerede sine lektier.",
        "accepted_replacements": [
          "havde min søn allerede lavet sine lektier."
        ]
      }
    ],
    "corrected": "Da jeg kom hjem fra arbejde, havde min søn allerede lavet sine lektier.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"lavede\" til \"havde lavet\"."
  },
  {
    "id": "hold-d14",
    "level": "C1",
    "mode": "tense_consistency",
    "original": "Da brandvæsnet ankom, slukkede naboerne allerede det meste af ilden.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 9,
        "original": "slukkede naboerne allerede det meste af ilden.",
        "accepted_replacements": [
          "havde naboerne allerede slukket det meste af ilden."
        ]
      }
    ],
    "corrected": "Da brandvæsnet ankom, havde naboerne allerede slukket det meste af ilden.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"slukkede\" til \"havde slukket\"."
  },
  {
    "id": "hold-d15",
    "level": "B1",
    "mode": "tense_consistency",
    "original": "Da flyet landede, hentede vi allerede bagagen.",
    "error_spans": [
      {
        "start_token": 3,
        "end_token": 6,
        "original": "hentede vi allerede bagagen.",
        "accepted_replacements": [
          "havde vi allerede hentet bagagen."
        ]
      }
    ],
    "corrected": "Da flyet landede, havde vi allerede hentet bagagen.",
    "note": "Handlingen var allerede sket, før den anden handling i sætningen indtraf, og skal derfor stå i førdatid; derfor rettes \"hentede\" til \"havde hentet\"."
  }
];


var REFERENCE = [
  {
    "id": "ref-dd-01",
    "level": "B2",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Peter solgte sin gamle bil i går.",
    "original": "Det stod i carporten i tre år.",
    "options": [
      "Den stod i carporten i tre år.",
      "Det stod i carporten i tre år.",
      "De stod i carporten i tre år."
    ],
    "correct": "Den stod i carporten i tre år.",
    "note": "\"bil\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-02",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Maria arvede et hus af sin bedstemor.",
    "original": "Den ligger ude på landet.",
    "options": [
      "Det ligger ude på landet.",
      "Den ligger ude på landet.",
      "De ligger ude på landet."
    ],
    "correct": "Det ligger ude på landet.",
    "note": "\"hus\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-03",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Søren fandt sin gamle cykel på loftet.",
    "original": "Det havde ikke været brugt i årevis.",
    "options": [
      "Den havde ikke været brugt i årevis.",
      "Det havde ikke været brugt i årevis.",
      "De havde ikke været brugt i årevis."
    ],
    "correct": "Den havde ikke været brugt i årevis.",
    "note": "\"cykel\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-04",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Anna indrettede et nyt værelse til sin datter.",
    "original": "Den lå ved siden af køkkenet.",
    "options": [
      "Det lå ved siden af køkkenet.",
      "Den lå ved siden af køkkenet.",
      "De lå ved siden af køkkenet."
    ],
    "correct": "Det lå ved siden af køkkenet.",
    "note": "\"værelse\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-05",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Lars mistede sin telefon på stationen.",
    "original": "Det blev aldrig fundet.",
    "options": [
      "Den blev aldrig fundet.",
      "Det blev aldrig fundet.",
      "De blev aldrig fundet."
    ],
    "correct": "Den blev aldrig fundet.",
    "note": "\"telefon\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-06",
    "level": "B2",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Mette købte et skab til entréen.",
    "original": "Den skulle samles selv.",
    "options": [
      "Det skulle samles selv.",
      "Den skulle samles selv.",
      "De skulle samles selv."
    ],
    "correct": "Det skulle samles selv.",
    "note": "\"skab\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-07",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Thomas lånte en bog på biblioteket.",
    "original": "Det skulle afleveres om to uger.",
    "options": [
      "Den skulle afleveres om to uger.",
      "Det skulle afleveres om to uger.",
      "De skulle afleveres om to uger."
    ],
    "correct": "Den skulle afleveres om to uger.",
    "note": "\"bog\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-08",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Sofie byggede et bord af gammelt træ.",
    "original": "Den stod nu i haven.",
    "options": [
      "Det stod nu i haven.",
      "Den stod nu i haven.",
      "De stod nu i haven."
    ],
    "correct": "Det stod nu i haven.",
    "note": "\"bord\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-09",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Nikolaj abonnerede på en avis for et år siden.",
    "original": "Det kom hver morgen.",
    "options": [
      "Den kom hver morgen.",
      "Det kom hver morgen.",
      "De kom hver morgen."
    ],
    "correct": "Den kom hver morgen.",
    "note": "\"avis\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-10",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Ida fandt et gammelt kort i en skuffe.",
    "original": "Den viste hele byen.",
    "options": [
      "Det viste hele byen.",
      "Den viste hele byen.",
      "De viste hele byen."
    ],
    "correct": "Det viste hele byen.",
    "note": "\"kort\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-11",
    "level": "B2",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Jonas pakkede en stor kuffert til rejsen.",
    "original": "Det vejede alt for meget.",
    "options": [
      "Den vejede alt for meget.",
      "Det vejede alt for meget.",
      "De vejede alt for meget."
    ],
    "correct": "Den vejede alt for meget.",
    "note": "\"kuffert\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-12",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Camilla fornyede sit pas inden ferien.",
    "original": "Den var udløbet sidste måned.",
    "options": [
      "Det var udløbet sidste måned.",
      "Den var udløbet sidste måned.",
      "De var udløbet sidste måned."
    ],
    "correct": "Det var udløbet sidste måned.",
    "note": "\"pas\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-13",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Frederik tændte en lampe på kontoret.",
    "original": "Det blev stående hele natten.",
    "options": [
      "Den blev stående hele natten.",
      "Det blev stående hele natten.",
      "De blev stående hele natten."
    ],
    "correct": "Den blev stående hele natten.",
    "note": "\"lampe\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-14",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Laura vaskede et tæppe fra stuen.",
    "original": "Den tørrede på altanen.",
    "options": [
      "Det tørrede på altanen.",
      "Den tørrede på altanen.",
      "De tørrede på altanen."
    ],
    "correct": "Det tørrede på altanen.",
    "note": "\"tæppe\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-15",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Emil flyttede en seng ind på værelset.",
    "original": "Det fyldte hele rummet.",
    "options": [
      "Den fyldte hele rummet.",
      "Det fyldte hele rummet.",
      "De fyldte hele rummet."
    ],
    "correct": "Den fyldte hele rummet.",
    "note": "\"seng\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-16",
    "level": "B2",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Clara knuste et glas i køkkenet.",
    "original": "Den lå i skår på gulvet.",
    "options": [
      "Det lå i skår på gulvet.",
      "Den lå i skår på gulvet.",
      "De lå i skår på gulvet."
    ],
    "correct": "Det lå i skår på gulvet.",
    "note": "\"glas\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-17",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Peter opdaterede en computer på arbejdet.",
    "original": "Det blev hurtigere bagefter.",
    "options": [
      "Den blev hurtigere bagefter.",
      "Det blev hurtigere bagefter.",
      "De blev hurtigere bagefter."
    ],
    "correct": "Den blev hurtigere bagefter.",
    "note": "\"computer\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-18",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Maria abonnerede på et blad om have.",
    "original": "Den udkom hver måned.",
    "options": [
      "Det udkom hver måned.",
      "Den udkom hver måned.",
      "De udkom hver måned."
    ],
    "correct": "Det udkom hver måned.",
    "note": "\"blad\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-19",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Søren hængte en jakke i entréen.",
    "original": "Det tilhørte hans bror.",
    "options": [
      "Den tilhørte hans bror.",
      "Det tilhørte hans bror.",
      "De tilhørte hans bror."
    ],
    "correct": "Den tilhørte hans bror.",
    "note": "\"jakke\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-20",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Anna åbnede et vindue i soveværelset.",
    "original": "Den var gået i stykker.",
    "options": [
      "Det var gået i stykker.",
      "Den var gået i stykker.",
      "De var gået i stykker."
    ],
    "correct": "Det var gået i stykker.",
    "note": "\"vindue\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-21",
    "level": "B2",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Lars skænkede en kop kaffe til sin gæst.",
    "original": "Det stod stadig på bordet.",
    "options": [
      "Den stod stadig på bordet.",
      "Det stod stadig på bordet.",
      "De stod stadig på bordet."
    ],
    "correct": "Den stod stadig på bordet.",
    "note": "\"kop\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-22",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Mette tog et billede af solnedgangen.",
    "original": "Den hang nu på væggen.",
    "options": [
      "Det hang nu på væggen.",
      "Den hang nu på væggen.",
      "De hang nu på væggen."
    ],
    "correct": "Det hang nu på væggen.",
    "note": "\"billede\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-23",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Thomas pakkede en taske til skolen.",
    "original": "Det blev glemt i bussen.",
    "options": [
      "Den blev glemt i bussen.",
      "Det blev glemt i bussen.",
      "De blev glemt i bussen."
    ],
    "correct": "Den blev glemt i bussen.",
    "note": "\"taske\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-dd-24",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Sofie hængte et spejl op i gangen.",
    "original": "Den faldt ned om natten.",
    "options": [
      "Det faldt ned om natten.",
      "Den faldt ned om natten.",
      "De faldt ned om natten."
    ],
    "correct": "Det faldt ned om natten.",
    "note": "\"spejl\" er et et-ord, derfor skal det henvisende pronomen være \"det\", ikke \"den\" eller \"de\"."
  },
  {
    "id": "ref-dd-25",
    "level": "B1",
    "mode": "reference",
    "issue_type": "den_det_de",
    "context": "Nikolaj mistede en nøgle til lejligheden.",
    "original": "Det dukkede aldrig op igen.",
    "options": [
      "Den dukkede aldrig op igen.",
      "Det dukkede aldrig op igen.",
      "De dukkede aldrig op igen."
    ],
    "correct": "Den dukkede aldrig op igen.",
    "note": "\"nøgle\" er et en-ord, derfor skal det henvisende pronomen være \"den\", ikke \"det\" eller \"de\"."
  },
  {
    "id": "ref-shh-01",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Peter cyklede hjem fra arbejde i går.",
    "original": "Sin cykel havde et fladt dæk.",
    "options": [
      "Hans cykel havde et fladt dæk.",
      "Sin cykel havde et fladt dæk.",
      "Hendes cykel havde et fladt dæk."
    ],
    "correct": "Hans cykel havde et fladt dæk.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-02",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Maria handlede ind i det nye supermarked.",
    "original": "Sin indkøbsvogn var næsten fuld.",
    "options": [
      "Hendes indkøbsvogn var næsten fuld.",
      "Sin indkøbsvogn var næsten fuld.",
      "Hans indkøbsvogn var næsten fuld."
    ],
    "correct": "Hendes indkøbsvogn var næsten fuld.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-03",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Lars og Anne flyttede til en ny lejlighed i weekenden.",
    "original": "sine kasser stod stadig upakkede.",
    "options": [
      "Deres kasser stod stadig upakkede.",
      "sine kasser stod stadig upakkede.",
      "Hans kasser stod stadig upakkede."
    ],
    "correct": "Deres kasser stod stadig upakkede.",
    "note": "\"sine\" kan kun referere til subjektet i sin egen sætning; da ejeren er de to personer, der blev nævnt i den foregående sætning, skal det hedde \"deres\"."
  },
  {
    "id": "ref-shh-04",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Søren ringede til chefen tidligt om morgenen.",
    "original": "Sin besked blev aldrig besvaret.",
    "options": [
      "Hans besked blev aldrig besvaret.",
      "Sin besked blev aldrig besvaret.",
      "Hendes besked blev aldrig besvaret."
    ],
    "correct": "Hans besked blev aldrig besvaret.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-05",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Camilla skyndte sig ud ad døren om morgenen.",
    "original": "Sin telefon ringede hele vejen til stationen.",
    "options": [
      "Hendes telefon ringede hele vejen til stationen.",
      "Sin telefon ringede hele vejen til stationen.",
      "Hans telefon ringede hele vejen til stationen."
    ],
    "correct": "Hendes telefon ringede hele vejen til stationen.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-06",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Jonas rejste alene til København i sidste uge.",
    "original": "Sin taske blev væk i lufthavnen.",
    "options": [
      "Hans taske blev væk i lufthavnen.",
      "Sin taske blev væk i lufthavnen.",
      "Hendes taske blev væk i lufthavnen."
    ],
    "correct": "Hans taske blev væk i lufthavnen.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-07",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Ida parkerede foran butikken et øjeblik.",
    "original": "Sin bil blev slæbt væk kort efter.",
    "options": [
      "Hendes bil blev slæbt væk kort efter.",
      "Sin bil blev slæbt væk kort efter.",
      "Hans bil blev slæbt væk kort efter."
    ],
    "correct": "Hendes bil blev slæbt væk kort efter.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-08",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Thomas og Sofie tog på ferie i sidste måned.",
    "original": "sine nøgler lå glemt på køkkenbordet.",
    "options": [
      "Deres nøgler lå glemt på køkkenbordet.",
      "sine nøgler lå glemt på køkkenbordet.",
      "Hans nøgler lå glemt på køkkenbordet."
    ],
    "correct": "Deres nøgler lå glemt på køkkenbordet.",
    "note": "\"sine\" kan kun referere til subjektet i sin egen sætning; da ejeren er de to personer, der blev nævnt i den foregående sætning, skal det hedde \"deres\"."
  },
  {
    "id": "ref-shh-09",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Frederik arbejdede hjemmefra hele ugen.",
    "original": "Sin computer gik ned om onsdagen.",
    "options": [
      "Hans computer gik ned om onsdagen.",
      "Sin computer gik ned om onsdagen.",
      "Hendes computer gik ned om onsdagen."
    ],
    "correct": "Hans computer gik ned om onsdagen.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-10",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Laura flyttede ind i en ny lejlighed i januar.",
    "original": "Sin regning kom en måned for sent.",
    "options": [
      "Hendes regning kom en måned for sent.",
      "Sin regning kom en måned for sent.",
      "Hans regning kom en måned for sent."
    ],
    "correct": "Hendes regning kom en måned for sent.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-11",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Emil startede i et nyt job i mandags.",
    "original": "Sin uniform passede slet ikke.",
    "options": [
      "Hans uniform passede slet ikke.",
      "Sin uniform passede slet ikke.",
      "Hendes uniform passede slet ikke."
    ],
    "correct": "Hans uniform passede slet ikke.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-12",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Clara blev forfremmet sidste efterår.",
    "original": "Sit kontor lå nu på tredje sal.",
    "options": [
      "Hendes kontor lå nu på tredje sal.",
      "Sit kontor lå nu på tredje sal.",
      "Hans kontor lå nu på tredje sal."
    ],
    "correct": "Hendes kontor lå nu på tredje sal.",
    "note": "\"sit\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-13",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Nikolaj gik forbi biblioteket hver dag.",
    "original": "Sin bog blev afleveret for sent.",
    "options": [
      "Hans bog blev afleveret for sent.",
      "Sin bog blev afleveret for sent.",
      "Hendes bog blev afleveret for sent."
    ],
    "correct": "Hans bog blev afleveret for sent.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-14",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Mette rejste til Italien i sommerferien.",
    "original": "Sit pas var næsten udløbet.",
    "options": [
      "Hendes pas var næsten udløbet.",
      "Sit pas var næsten udløbet.",
      "Hans pas var næsten udløbet."
    ],
    "correct": "Hendes pas var næsten udløbet.",
    "note": "\"sit\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-15",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Lars filmede hele koncerten fra scenekanten.",
    "original": "Sit kamera løb tør for batteri.",
    "options": [
      "Hans kamera løb tør for batteri.",
      "Sit kamera løb tør for batteri.",
      "Hendes kamera løb tør for batteri."
    ],
    "correct": "Hans kamera løb tør for batteri.",
    "note": "\"sit\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-16",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Anna cyklede til arbejde hver dag om sommeren.",
    "original": "Sin cykelhjelm var revnet for neden.",
    "options": [
      "Hendes cykelhjelm var revnet for neden.",
      "Sin cykelhjelm var revnet for neden.",
      "Hans cykelhjelm var revnet for neden."
    ],
    "correct": "Hendes cykelhjelm var revnet for neden.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-17",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Peter og Maria gik en tur i regnvejr.",
    "original": "Sin paraply vendte om i blæsten.",
    "options": [
      "Deres paraply vendte om i blæsten.",
      "Sin paraply vendte om i blæsten.",
      "Hans paraply vendte om i blæsten."
    ],
    "correct": "Deres paraply vendte om i blæsten.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er de to personer, der blev nævnt i den foregående sætning, skal det hedde \"deres\"."
  },
  {
    "id": "ref-shh-18",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Søren arbejdede en ekstra vagt i weekenden.",
    "original": "Sin vagtplan blev ændret i sidste øjeblik.",
    "options": [
      "Hans vagtplan blev ændret i sidste øjeblik.",
      "Sin vagtplan blev ændret i sidste øjeblik.",
      "Hendes vagtplan blev ændret i sidste øjeblik."
    ],
    "correct": "Hans vagtplan blev ændret i sidste øjeblik.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-19",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Sofie søgte drømmejobbet i sidste uge.",
    "original": "Sin ansøgning blev aldrig besvaret.",
    "options": [
      "Hendes ansøgning blev aldrig besvaret.",
      "Sin ansøgning blev aldrig besvaret.",
      "Hans ansøgning blev aldrig besvaret."
    ],
    "correct": "Hendes ansøgning blev aldrig besvaret.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-20",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Thomas tjekkede ind i lufthavnen i god tid.",
    "original": "Sin kuffert blev væk undervejs.",
    "options": [
      "Hans kuffert blev væk undervejs.",
      "Sin kuffert blev væk undervejs.",
      "Hendes kuffert blev væk undervejs."
    ],
    "correct": "Hans kuffert blev væk undervejs.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-21",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Ida og Jonas skulle til koncert om aftenen.",
    "original": "Sin billet lå glemt derhjemme.",
    "options": [
      "Deres billet lå glemt derhjemme.",
      "Sin billet lå glemt derhjemme.",
      "Hans billet lå glemt derhjemme."
    ],
    "correct": "Deres billet lå glemt derhjemme.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er de to personer, der blev nævnt i den foregående sætning, skal det hedde \"deres\"."
  },
  {
    "id": "ref-shh-22",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Camilla ankom til festen lidt sent.",
    "original": "Sin jakke blev væk i garderoben.",
    "options": [
      "Hendes jakke blev væk i garderoben.",
      "Sin jakke blev væk i garderoben.",
      "Hans jakke blev væk i garderoben."
    ],
    "correct": "Hendes jakke blev væk i garderoben.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-23",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Frederik betalte altid kontant i butikken.",
    "original": "Sin lommebog var tom efter ferien.",
    "options": [
      "Hans lommebog var tom efter ferien.",
      "Sin lommebog var tom efter ferien.",
      "Hendes lommebog var tom efter ferien."
    ],
    "correct": "Hans lommebog var tom efter ferien.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-shh-24",
    "level": "B2",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Laura afleverede alle papirerne til tiden.",
    "original": "Sin mappe manglede en vigtig underskrift.",
    "options": [
      "Hendes mappe manglede en vigtig underskrift.",
      "Sin mappe manglede en vigtig underskrift.",
      "Hans mappe manglede en vigtig underskrift."
    ],
    "correct": "Hendes mappe manglede en vigtig underskrift.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hendes\"."
  },
  {
    "id": "ref-shh-25",
    "level": "B1",
    "mode": "reference",
    "issue_type": "sin_hans_hendes",
    "context": "Emil skrev om natten for at nå deadline.",
    "original": "Sin rapport blev afleveret en dag for sent.",
    "options": [
      "Hans rapport blev afleveret en dag for sent.",
      "Sin rapport blev afleveret en dag for sent.",
      "Hendes rapport blev afleveret en dag for sent."
    ],
    "correct": "Hans rapport blev afleveret en dag for sent.",
    "note": "\"sin\" kan kun referere til subjektet i sin egen sætning; da ejeren er personen, der blev nævnt i den foregående sætning, skal det hedde \"hans\"."
  },
  {
    "id": "ref-dem-01",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Virksomheden lancerede en ny app i sidste uge.",
    "original": "Dette app blev downloadet tusindvis af gange.",
    "options": [
      "Denne app blev downloadet tusindvis af gange.",
      "Dette app blev downloadet tusindvis af gange.",
      "Disse app blev downloadet tusindvis af gange."
    ],
    "correct": "Denne app blev downloadet tusindvis af gange.",
    "note": "\"app\" er et en-ord, derfor hedder det \"denne app\", ikke \"dette app\"."
  },
  {
    "id": "ref-dem-02",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Chefen sendte et vigtigt dokument i morges.",
    "original": "Denne dokument skal underskrives i dag.",
    "options": [
      "Dette dokument skal underskrives i dag.",
      "Denne dokument skal underskrives i dag.",
      "Disse dokument skal underskrives i dag."
    ],
    "correct": "Dette dokument skal underskrives i dag.",
    "note": "\"dokument\" er et et-ord, derfor hedder det \"dette dokument\", ikke \"denne dokument\"."
  },
  {
    "id": "ref-dem-03",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Afdelingen udarbejdede en lang rapport i sidste kvartal.",
    "original": "Dette rapport blev rost af direktøren.",
    "options": [
      "Denne rapport blev rost af direktøren.",
      "Dette rapport blev rost af direktøren.",
      "Disse rapport blev rost af direktøren."
    ],
    "correct": "Denne rapport blev rost af direktøren.",
    "note": "\"rapport\" er et en-ord, derfor hedder det \"denne rapport\", ikke \"dette rapport\"."
  },
  {
    "id": "ref-dem-04",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Revisoren gennemgik et regnskab fra sidste år.",
    "original": "Denne regnskab viste et lille overskud.",
    "options": [
      "Dette regnskab viste et lille overskud.",
      "Denne regnskab viste et lille overskud.",
      "Disse regnskab viste et lille overskud."
    ],
    "correct": "Dette regnskab viste et lille overskud.",
    "note": "\"regnskab\" er et et-ord, derfor hedder det \"dette regnskab\", ikke \"denne regnskab\"."
  },
  {
    "id": "ref-dem-05",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Teamet fandt en kreativ løsning på problemet.",
    "original": "Dette løsning sparede virksomheden mange penge.",
    "options": [
      "Denne løsning sparede virksomheden mange penge.",
      "Dette løsning sparede virksomheden mange penge.",
      "Disse løsning sparede virksomheden mange penge."
    ],
    "correct": "Denne løsning sparede virksomheden mange penge.",
    "note": "\"løsning\" er et en-ord, derfor hedder det \"denne løsning\", ikke \"dette løsning\"."
  },
  {
    "id": "ref-dem-06",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Udvalget behandlede et forslag om nye åbningstider.",
    "original": "Denne forslag blev vedtaget enstemmigt.",
    "options": [
      "Dette forslag blev vedtaget enstemmigt.",
      "Denne forslag blev vedtaget enstemmigt.",
      "Disse forslag blev vedtaget enstemmigt."
    ],
    "correct": "Dette forslag blev vedtaget enstemmigt.",
    "note": "\"forslag\" er et et-ord, derfor hedder det \"dette forslag\", ikke \"denne forslag\"."
  },
  {
    "id": "ref-dem-07",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Forskerne gennemførte en undersøgelse blandt eleverne.",
    "original": "Dette undersøgelse tog over et år.",
    "options": [
      "Denne undersøgelse tog over et år.",
      "Dette undersøgelse tog over et år.",
      "Disse undersøgelse tog over et år."
    ],
    "correct": "Denne undersøgelse tog over et år.",
    "note": "\"undersøgelse\" er et en-ord, derfor hedder det \"denne undersøgelse\", ikke \"dette undersøgelse\"."
  },
  {
    "id": "ref-dem-08",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Journalisten lavede et interview med borgmesteren.",
    "original": "Denne interview blev bragt i avisen.",
    "options": [
      "Dette interview blev bragt i avisen.",
      "Denne interview blev bragt i avisen.",
      "Disse interview blev bragt i avisen."
    ],
    "correct": "Dette interview blev bragt i avisen.",
    "note": "\"interview\" er et et-ord, derfor hedder det \"dette interview\", ikke \"denne interview\"."
  },
  {
    "id": "ref-dem-09",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "De to firmaer indgik en aftale om samarbejde.",
    "original": "Dette aftale varede i fem år.",
    "options": [
      "Denne aftale varede i fem år.",
      "Dette aftale varede i fem år.",
      "Disse aftale varede i fem år."
    ],
    "correct": "Denne aftale varede i fem år.",
    "note": "\"aftale\" er et en-ord, derfor hedder det \"denne aftale\", ikke \"dette aftale\"."
  },
  {
    "id": "ref-dem-10",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Skolen startede et nyt projekt om bæredygtighed.",
    "original": "Denne projekt involverede alle klasser.",
    "options": [
      "Dette projekt involverede alle klasser.",
      "Denne projekt involverede alle klasser.",
      "Disse projekt involverede alle klasser."
    ],
    "correct": "Dette projekt involverede alle klasser.",
    "note": "\"projekt\" er et et-ord, derfor hedder det \"dette projekt\", ikke \"denne projekt\"."
  },
  {
    "id": "ref-dem-11",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Kommunen indførte en ny ordning for børnefamilier.",
    "original": "Dette ordning trådte i kraft i januar.",
    "options": [
      "Denne ordning trådte i kraft i januar.",
      "Dette ordning trådte i kraft i januar.",
      "Disse ordning trådte i kraft i januar."
    ],
    "correct": "Denne ordning trådte i kraft i januar.",
    "note": "\"ordning\" er et en-ord, derfor hedder det \"denne ordning\", ikke \"dette ordning\"."
  },
  {
    "id": "ref-dem-12",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Butikken havde et godt tilbud på vintertøj.",
    "original": "Denne tilbud gjaldt kun i en uge.",
    "options": [
      "Dette tilbud gjaldt kun i en uge.",
      "Denne tilbud gjaldt kun i en uge.",
      "Disse tilbud gjaldt kun i en uge."
    ],
    "correct": "Dette tilbud gjaldt kun i en uge.",
    "note": "\"tilbud\" er et et-ord, derfor hedder det \"dette tilbud\", ikke \"denne tilbud\"."
  },
  {
    "id": "ref-dem-13",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Bestyrelsen tog en vigtig beslutning på mødet.",
    "original": "Dette beslutning overraskede flere medarbejdere.",
    "options": [
      "Denne beslutning overraskede flere medarbejdere.",
      "Dette beslutning overraskede flere medarbejdere.",
      "Disse beslutning overraskede flere medarbejdere."
    ],
    "correct": "Denne beslutning overraskede flere medarbejdere.",
    "note": "\"beslutning\" er et en-ord, derfor hedder det \"denne beslutning\", ikke \"dette beslutning\"."
  },
  {
    "id": "ref-dem-14",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Sekretæren skrev et referat fra mødet.",
    "original": "Denne referat blev sendt til alle deltagere.",
    "options": [
      "Dette referat blev sendt til alle deltagere.",
      "Denne referat blev sendt til alle deltagere.",
      "Disse referat blev sendt til alle deltagere."
    ],
    "correct": "Dette referat blev sendt til alle deltagere.",
    "note": "\"referat\" er et et-ord, derfor hedder det \"dette referat\", ikke \"denne referat\"."
  },
  {
    "id": "ref-dem-15",
    "level": "B2",
    "mode": "reference",
    "issue_type": "demonstrative",
    "context": "Ledelsen indførte nye regler for hjemmearbejde.",
    "original": "Dette regler gjaldt fra 1. marts.",
    "options": [
      "Disse regler gjaldt fra 1. marts.",
      "Dette regler gjaldt fra 1. marts.",
      "Denne regler gjaldt fra 1. marts."
    ],
    "correct": "Disse regler gjaldt fra 1. marts.",
    "note": "\"regler\" står i flertal, derfor skal det hedde \"disse regler\", ikke \"dette regler\"."
  },
  {
    "id": "ref-rep-01",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Peter mødte Lars på gaden, og de talte sammen i lang tid. Bagefter sagde Lars farvel.",
    "original": "Han skyndte sig videre til næste møde.",
    "options": [
      "Lars skyndte sig videre til næste møde.",
      "Han skyndte sig videre til næste møde.",
      "Hun skyndte sig videre til næste møde."
    ],
    "correct": "Lars skyndte sig videre til næste møde.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Lars\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-02",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Maria ringede til Anna for at fortælle, at mødet var aflyst.",
    "original": "Hun glemte at sige det videre til resten af teamet.",
    "options": [
      "Anna glemte at sige det videre til resten af teamet.",
      "Hun glemte at sige det videre til resten af teamet.",
      "Han glemte at sige det videre til resten af teamet."
    ],
    "correct": "Anna glemte at sige det videre til resten af teamet.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Anna\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-03",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Søren bad Thomas om hjælp til flytningen.",
    "original": "Han bar de tunge kasser ned ad trapperne alene.",
    "options": [
      "Thomas bar de tunge kasser ned ad trapperne alene.",
      "Han bar de tunge kasser ned ad trapperne alene.",
      "Hun bar de tunge kasser ned ad trapperne alene."
    ],
    "correct": "Thomas bar de tunge kasser ned ad trapperne alene.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Thomas\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-04",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Camilla inviterede Sofie med til koncerten.",
    "original": "Hun havde glemt billetterne derhjemme.",
    "options": [
      "Sofie havde glemt billetterne derhjemme.",
      "Hun havde glemt billetterne derhjemme.",
      "Han havde glemt billetterne derhjemme."
    ],
    "correct": "Sofie havde glemt billetterne derhjemme.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Sofie\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-05",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Jonas spurgte Frederik, om han havde kontanter med.",
    "original": "Han endte med at betale for begge billetter.",
    "options": [
      "Frederik endte med at betale for begge billetter.",
      "Han endte med at betale for begge billetter.",
      "Hun endte med at betale for begge billetter."
    ],
    "correct": "Frederik endte med at betale for begge billetter.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Frederik\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-06",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Ida bad Laura om at tjekke sin mail.",
    "original": "Hun opdagede en vigtig besked fra chefen.",
    "options": [
      "Laura opdagede en vigtig besked fra chefen.",
      "Hun opdagede en vigtig besked fra chefen.",
      "Han opdagede en vigtig besked fra chefen."
    ],
    "correct": "Laura opdagede en vigtig besked fra chefen.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Laura\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-07",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Emil fortalte Nikolaj om sin nye bil.",
    "original": "Han ville gerne prøvekøre den med det samme.",
    "options": [
      "Nikolaj ville gerne prøvekøre den med det samme.",
      "Han ville gerne prøvekøre den med det samme.",
      "Hun ville gerne prøvekøre den med det samme."
    ],
    "correct": "Nikolaj ville gerne prøvekøre den med det samme.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Nikolaj\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-08",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Clara viste Mette sit nye maleri.",
    "original": "Hun syntes, farverne var for mørke.",
    "options": [
      "Mette syntes, farverne var for mørke.",
      "Hun syntes, farverne var for mørke.",
      "Han syntes, farverne var for mørke."
    ],
    "correct": "Mette syntes, farverne var for mørke.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Mette\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-09",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Mads lånte Anders sin bærbare computer.",
    "original": "Han brugte den hele weekenden til et skoleprojekt.",
    "options": [
      "Anders brugte den hele weekenden til et skoleprojekt.",
      "Han brugte den hele weekenden til et skoleprojekt.",
      "Hun brugte den hele weekenden til et skoleprojekt."
    ],
    "correct": "Anders brugte den hele weekenden til et skoleprojekt.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Anders\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-10",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Emma skrev til Freja om turen til Spanien.",
    "original": "Hun havde allerede booket flybilletter.",
    "options": [
      "Freja havde allerede booket flybilletter.",
      "Hun havde allerede booket flybilletter.",
      "Han havde allerede booket flybilletter."
    ],
    "correct": "Freja havde allerede booket flybilletter.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Freja\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-11",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Simon anbefalede Oliver en god bog.",
    "original": "Han læste den på kun to dage.",
    "options": [
      "Oliver læste den på kun to dage.",
      "Han læste den på kun to dage.",
      "Hun læste den på kun to dage."
    ],
    "correct": "Oliver læste den på kun to dage.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Oliver\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-12",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Julie hjalp Caroline med at flytte møblerne.",
    "original": "Hun kom til at vælte en lampe.",
    "options": [
      "Caroline kom til at vælte en lampe.",
      "Hun kom til at vælte en lampe.",
      "Han kom til at vælte en lampe."
    ],
    "correct": "Caroline kom til at vælte en lampe.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Caroline\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-13",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Christian spurgte Magnus om vej til stationen.",
    "original": "Han endte med at gå forkert alligevel.",
    "options": [
      "Magnus endte med at gå forkert alligevel.",
      "Han endte med at gå forkert alligevel.",
      "Hun endte med at gå forkert alligevel."
    ],
    "correct": "Magnus endte med at gå forkert alligevel.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Magnus\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-14",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Sara ringede til Amalie for at høre nyt.",
    "original": "Hun havde lige fået et nyt job.",
    "options": [
      "Amalie havde lige fået et nyt job.",
      "Hun havde lige fået et nyt job.",
      "Han havde lige fået et nyt job."
    ],
    "correct": "Amalie havde lige fået et nyt job.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Amalie\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-15",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Kasper mindede Rasmus om mødet klokken ti.",
    "original": "Han nåede alligevel ikke at komme til tiden.",
    "options": [
      "Rasmus nåede alligevel ikke at komme til tiden.",
      "Han nåede alligevel ikke at komme til tiden.",
      "Hun nåede alligevel ikke at komme til tiden."
    ],
    "correct": "Rasmus nåede alligevel ikke at komme til tiden.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Rasmus\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-16",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Louise præsenterede Christina for de nye kollegaer.",
    "original": "Hun følte sig meget nervøs den første dag.",
    "options": [
      "Christina følte sig meget nervøs den første dag.",
      "Hun følte sig meget nervøs den første dag.",
      "Han følte sig meget nervøs den første dag."
    ],
    "correct": "Christina følte sig meget nervøs den første dag.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Christina\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-17",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Victor viste Sebastian den nye kode på projektet.",
    "original": "Han fandt hurtigt en fejl i den.",
    "options": [
      "Sebastian fandt hurtigt en fejl i den.",
      "Han fandt hurtigt en fejl i den.",
      "Hun fandt hurtigt en fejl i den."
    ],
    "correct": "Sebastian fandt hurtigt en fejl i den.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Sebastian\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-18",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Anne gav Katrine nøglerne til lejligheden.",
    "original": "Hun glemte straks, hvor nøglerne lå.",
    "options": [
      "Katrine glemte straks, hvor nøglerne lå.",
      "Hun glemte straks, hvor nøglerne lå.",
      "Han glemte straks, hvor nøglerne lå."
    ],
    "correct": "Katrine glemte straks, hvor nøglerne lå.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Katrine\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-19",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Daniel bad Mikkel tjekke bilens dæktryk.",
    "original": "Han opdagede, at et dæk var fladt.",
    "options": [
      "Mikkel opdagede, at et dæk var fladt.",
      "Han opdagede, at et dæk var fladt.",
      "Hun opdagede, at et dæk var fladt."
    ],
    "correct": "Mikkel opdagede, at et dæk var fladt.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Mikkel\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-20",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Signe delte sin frokost med Nanna.",
    "original": "Hun var meget sulten efter løbeturen.",
    "options": [
      "Nanna var meget sulten efter løbeturen.",
      "Hun var meget sulten efter løbeturen.",
      "Han var meget sulten efter løbeturen."
    ],
    "correct": "Nanna var meget sulten efter løbeturen.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Nanna\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-21",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Jacob introducerede Benjamin til sin chef.",
    "original": "Han gjorde et godt førstehåndsindtryk.",
    "options": [
      "Benjamin gjorde et godt førstehåndsindtryk.",
      "Han gjorde et godt førstehåndsindtryk.",
      "Hun gjorde et godt førstehåndsindtryk."
    ],
    "correct": "Benjamin gjorde et godt førstehåndsindtryk.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Benjamin\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-22",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Line bad Maja om at holde øje med kufferten.",
    "original": "Hun gik lige en tur på toilettet.",
    "options": [
      "Maja gik lige en tur på toilettet.",
      "Hun gik lige en tur på toilettet.",
      "Han gik lige en tur på toilettet."
    ],
    "correct": "Maja gik lige en tur på toilettet.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Maja\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-23",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Tobias sendte Alexander en vigtig mail i aftes.",
    "original": "Han havde endnu ikke svaret på den.",
    "options": [
      "Alexander havde endnu ikke svaret på den.",
      "Han havde endnu ikke svaret på den.",
      "Hun havde endnu ikke svaret på den."
    ],
    "correct": "Alexander havde endnu ikke svaret på den.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Alexander\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-24",
    "level": "C1",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Pernille lånte Trine en paraply, da det begyndte at regne.",
    "original": "Hun nåede alligevel at blive våd.",
    "options": [
      "Trine nåede alligevel at blive våd.",
      "Hun nåede alligevel at blive våd.",
      "Han nåede alligevel at blive våd."
    ],
    "correct": "Trine nåede alligevel at blive våd.",
    "note": "\"hun\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Trine\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-rep-25",
    "level": "B2",
    "mode": "reference",
    "issue_type": "repeated_noun",
    "context": "Martin viste Jesper vejen til mødelokalet.",
    "original": "Han kom fem minutter for sent.",
    "options": [
      "Jesper kom fem minutter for sent.",
      "Han kom fem minutter for sent.",
      "Hun kom fem minutter for sent."
    ],
    "correct": "Jesper kom fem minutter for sent.",
    "note": "\"han\" kan grammatisk pege på begge personer i den foregående sætning; for at gøre henvisningen entydig i skrift bør navnet \"Jesper\" gentages i stedet for pronomenet."
  },
  {
    "id": "ref-amb-g-01",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Peter og Maria gik en tur sammen.",
    "original": "Hun foreslog, at de skulle tage til stranden.",
    "options": [
      "\"Hun\" refererer til Maria.",
      "\"Hun\" refererer til Peter.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Hun\" refererer til Maria.",
    "note": "\"hun\" kan kun pege på Maria, fordi Peter er en mand; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-02",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Søren og Ida arbejdede på projektet hele aftenen.",
    "original": "Han var udmattet bagefter.",
    "options": [
      "\"Han\" refererer til Søren.",
      "\"Han\" refererer til Ida.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til Søren.",
    "note": "\"han\" kan kun pege på Søren, fordi Ida er en kvinde; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-03",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Thomas og Camilla delte en pizza til frokost.",
    "original": "Hun betalte for det hele.",
    "options": [
      "\"Hun\" refererer til Camilla.",
      "\"Hun\" refererer til Thomas.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Hun\" refererer til Camilla.",
    "note": "\"hun\" kan kun pege på Camilla, fordi Thomas er en mand; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-04",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Frederik og Laura så en film sammen om aftenen.",
    "original": "Han faldt i søvn efter ti minutter.",
    "options": [
      "\"Han\" refererer til Frederik.",
      "\"Han\" refererer til Laura.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til Frederik.",
    "note": "\"han\" kan kun pege på Frederik, fordi Laura er en kvinde; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-05",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Jonas og Clara rejste til Berlin i weekenden.",
    "original": "Hun havde glemt sit pas derhjemme.",
    "options": [
      "\"Hun\" refererer til Clara.",
      "\"Hun\" refererer til Jonas.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Hun\" refererer til Clara.",
    "note": "\"hun\" kan kun pege på Clara, fordi Jonas er en mand; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-06",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Mikkel og Signe mødtes til kaffe i byen.",
    "original": "Han kom tyve minutter for sent.",
    "options": [
      "\"Han\" refererer til Mikkel.",
      "\"Han\" refererer til Signe.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til Mikkel.",
    "note": "\"han\" kan kun pege på Mikkel, fordi Signe er en kvinde; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-07",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Rasmus og Nanna planlagde en fest sammen.",
    "original": "Hun inviterede alle naboerne.",
    "options": [
      "\"Hun\" refererer til Nanna.",
      "\"Hun\" refererer til Rasmus.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Hun\" refererer til Nanna.",
    "note": "\"hun\" kan kun pege på Nanna, fordi Rasmus er en mand; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-08",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Sebastian og Katrine trænede i samme fitnesscenter.",
    "original": "Han løb altid ti kilometer om morgenen.",
    "options": [
      "\"Han\" refererer til Sebastian.",
      "\"Han\" refererer til Katrine.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til Sebastian.",
    "note": "\"han\" kan kun pege på Sebastian, fordi Katrine er en kvinde; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-09",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Daniel og Maja arbejdede begge som lærere.",
    "original": "Hun underviste i matematik og fysik.",
    "options": [
      "\"Hun\" refererer til Maja.",
      "\"Hun\" refererer til Daniel.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Hun\" refererer til Maja.",
    "note": "\"hun\" kan kun pege på Maja, fordi Daniel er en mand; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-g-10",
    "level": "B2",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Benjamin og Trine boede i samme opgang.",
    "original": "Han passede altid naboens kat.",
    "options": [
      "\"Han\" refererer til Benjamin.",
      "\"Han\" refererer til Trine.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til Benjamin.",
    "note": "\"han\" kan kun pege på Benjamin, fordi Trine er en kvinde; der er derfor ikke tvivl om henvisningen."
  },
  {
    "id": "ref-amb-s-01",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Hunden jagtede katten.",
    "original": "Den var meget sulten.",
    "options": [
      "\"Den\" refererer til hunden.",
      "\"Den\" refererer til katten.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til hunden.",
    "note": "Grammatisk kan \"den\" pege på begge, men det er den jagende hunds sult, der giver mening som grund til jagten, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-02",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Hold A besejrede hold B i finalen.",
    "original": "Det spillede bedre forsvar hele kampen.",
    "options": [
      "\"Det\" refererer til hold A.",
      "\"Det\" refererer til hold B.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Det\" refererer til hold A.",
    "note": "Grammatisk kan \"det\" pege på begge, men det er vinderholdets gode forsvar, der forklarer sejren, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-03",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Bilen ramte cyklen i krydset.",
    "original": "Den kørte for hurtigt gennem krydset.",
    "options": [
      "\"Den\" refererer til bilen.",
      "\"Den\" refererer til cyklen.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til bilen.",
    "note": "Grammatisk kan \"den\" pege på begge, men det er bilens høje fart, der forklarer sammenstødet, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-04",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Virksomhed X overtog virksomhed Y sidste år.",
    "original": "Den havde økonomiske problemer.",
    "options": [
      "\"Den\" refererer til virksomhed Y.",
      "\"Den\" refererer til virksomhed X.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til virksomhed Y.",
    "note": "Grammatisk kan \"den\" pege på begge, men det er det opkøbte firmas problemer, der forklarer overtagelsen, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-05",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Hesten overhalede ponyen på den sidste bane.",
    "original": "Den var meget hurtigere.",
    "options": [
      "\"Den\" refererer til hesten.",
      "\"Den\" refererer til ponyen.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til hesten.",
    "note": "Grammatisk kan \"den\" pege på begge, men det er den overhalende hests fart, der forklarer overhalingen, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-06",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Kaninen var meget hurtigere end skildpadden fra start.",
    "original": "Den vandt alligevel løbet.",
    "options": [
      "\"Den\" refererer til skildpadden.",
      "\"Den\" refererer til kaninen.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til skildpadden.",
    "note": "Grammatisk kan \"den\" pege på begge, men \"alligevel\" (på trods af at være langsommere) peger mod, at det er den langsommere skildpadde, der vandt, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-07",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Vinden blæste grenen ned på bilen.",
    "original": "Den blev ridset.",
    "options": [
      "\"Den\" refererer til bilen.",
      "\"Den\" refererer til grenen.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til bilen.",
    "note": "Grammatisk kan \"den\" pege på begge, men en bil kan blive ridset af en gren, men en gren bliver ikke ridset ved at falde, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-08",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Sælgeren overbeviste kunden om det nye produkt.",
    "original": "Han havde gode argumenter.",
    "options": [
      "\"Han\" refererer til sælgeren.",
      "\"Han\" refererer til kunden.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til sælgeren.",
    "note": "Grammatisk kan \"han\" pege på begge, men det er sælgerens argumenter, der forklarer, hvorfor kunden blev overbevist, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-09",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Chefen fyrede medarbejderen efter flere advarsler.",
    "original": "Han havde begået flere fejl.",
    "options": [
      "\"Han\" refererer til medarbejderen.",
      "\"Han\" refererer til chefen.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Han\" refererer til medarbejderen.",
    "note": "Grammatisk kan \"han\" pege på begge, men det er medarbejderens fejl, der forklarer fyringen, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-s-10",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Løven angreb bøflen på savannen.",
    "original": "Den slap alligevel levende fra det.",
    "options": [
      "\"Den\" refererer til bøflen.",
      "\"Den\" refererer til løven.",
      "Sætningen er tvetydig."
    ],
    "correct": "\"Den\" refererer til bøflen.",
    "note": "Grammatisk kan \"den\" pege på begge, men det er byttedyrets overlevelse, sætningen fremhæver, så henvisningen er i praksis klar."
  },
  {
    "id": "ref-amb-p-01",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Peter og Lars kom til festen sammen.",
    "original": "Han var i godt humør hele aftenen.",
    "options": [
      "\"Han\" refererer til Peter.",
      "\"Han\" refererer til Lars.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Peter og Lars passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-02",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Maria og Sofie sad ved siden af hinanden til mødet.",
    "original": "Hun tog mange noter.",
    "options": [
      "\"Hun\" refererer til Maria.",
      "\"Hun\" refererer til Sofie.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Maria og Sofie passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-03",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Jonas og Emil diskuterede længe om aftenen.",
    "original": "Han fik til sidst ret.",
    "options": [
      "\"Han\" refererer til Jonas.",
      "\"Han\" refererer til Emil.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Jonas og Emil passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-04",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Camilla og Clara stod i kø i lang tid.",
    "original": "Hun blev til sidst utålmodig.",
    "options": [
      "\"Hun\" refererer til Camilla.",
      "\"Hun\" refererer til Clara.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Camilla og Clara passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-05",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Thomas og Frederik trænede sammen hver uge.",
    "original": "Han var tydeligvis i bedre form.",
    "options": [
      "\"Han\" refererer til Thomas.",
      "\"Han\" refererer til Frederik.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Thomas og Frederik passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-06",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Ida og Laura rejste til Italien sammen.",
    "original": "Hun tog hundredvis af billeder.",
    "options": [
      "\"Hun\" refererer til Ida.",
      "\"Hun\" refererer til Laura.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Ida og Laura passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-07",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Mikkel og Rasmus boede sammen på kollegiet.",
    "original": "Han lavede altid aftensmad.",
    "options": [
      "\"Han\" refererer til Mikkel.",
      "\"Han\" refererer til Rasmus.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Mikkel og Rasmus passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-08",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Signe og Nanna arbejdede på samme kontor.",
    "original": "Hun fik en forfremmelse i sidste måned.",
    "options": [
      "\"Hun\" refererer til Signe.",
      "\"Hun\" refererer til Nanna.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Signe og Nanna passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-09",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Sebastian og Daniel spillede skak hver fredag.",
    "original": "Han vandt næsten altid.",
    "options": [
      "\"Han\" refererer til Sebastian.",
      "\"Han\" refererer til Daniel.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Sebastian og Daniel passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-10",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Katrine og Maja tog til koncerten sammen.",
    "original": "Hun glemte billetterne derhjemme.",
    "options": [
      "\"Hun\" refererer til Katrine.",
      "\"Hun\" refererer til Maja.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Katrine og Maja passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-11",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Benjamin og Victor delte lejlighed i to år.",
    "original": "Han betalte altid huslejen for sent.",
    "options": [
      "\"Han\" refererer til Benjamin.",
      "\"Han\" refererer til Victor.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Benjamin og Victor passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-12",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Trine og Julie mødtes til en kop kaffe.",
    "original": "Hun havde lige fået dårligt nyt.",
    "options": [
      "\"Hun\" refererer til Trine.",
      "\"Hun\" refererer til Julie.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Trine og Julie passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-13",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Magnus og Christian arbejdede på samme byggeplads.",
    "original": "Han kom til skade i sidste uge.",
    "options": [
      "\"Han\" refererer til Magnus.",
      "\"Han\" refererer til Christian.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Magnus og Christian passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-14",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Caroline og Amalie passede hinandens børn på skift.",
    "original": "Hun var syg hele ugen.",
    "options": [
      "\"Hun\" refererer til Caroline.",
      "\"Hun\" refererer til Amalie.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Caroline og Amalie passer grammatisk med \"hun\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-p-15",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Anders og Mads cyklede til arbejde hver dag.",
    "original": "Han punkterede tit på vejen.",
    "options": [
      "\"Han\" refererer til Anders.",
      "\"Han\" refererer til Mads.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Både Anders og Mads passer grammatisk med \"han\", og intet i sætningen peger mod den ene frem for den anden; henvisningen er derfor reelt tvetydig."
  },
  {
    "id": "ref-amb-o-01",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Vasen stod på bordet ved siden af lampen.",
    "original": "Den væltede, da bordet blev flyttet.",
    "options": [
      "\"Den\" refererer til vasen.",
      "\"Den\" refererer til lampen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-02",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Flasken lå tæt på koppen på bakken.",
    "original": "Den gik i stykker, da bakken faldt.",
    "options": [
      "\"Den\" refererer til flasken.",
      "\"Den\" refererer til koppen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-03",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Cyklen stod lænet op ad bilen hele natten.",
    "original": "Den blev stjålet.",
    "options": [
      "\"Den\" refererer til cyklen.",
      "\"Den\" refererer til bilen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-04",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Bogen lå oven på avisen på bordet.",
    "original": "Den blev gennemblødt af regnen.",
    "options": [
      "\"Den\" refererer til bogen.",
      "\"Den\" refererer til avisen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-05",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Stolen stod klods op ad reolen i stuen.",
    "original": "Den væltede under flytningen.",
    "options": [
      "\"Den\" refererer til stolen.",
      "\"Den\" refererer til reolen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-06",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Kjolen hang ved siden af jakken i skabet.",
    "original": "Den blev mølædt.",
    "options": [
      "\"Den\" refererer til kjolen.",
      "\"Den\" refererer til jakken.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-07",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Computeren stod oven på printeren på skrivebordet.",
    "original": "Den blev overophedet.",
    "options": [
      "\"Den\" refererer til computeren.",
      "\"Den\" refererer til printeren.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-08",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Tasken lå under paraplyen i entréen.",
    "original": "Den var drivvåd.",
    "options": [
      "\"Den\" refererer til tasken.",
      "\"Den\" refererer til paraplyen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-09",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Lampen stod ved siden af telefonen på natbordet.",
    "original": "Den gik i stykker.",
    "options": [
      "\"Den\" refererer til lampen.",
      "\"Den\" refererer til telefonen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-10",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Skjorten lå oven på trøjen i kufferten.",
    "original": "Den var krøllet, da han pakkede ud.",
    "options": [
      "\"Den\" refererer til skjorten.",
      "\"Den\" refererer til trøjen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-11",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Kufferten stod ved siden af tasken i lufthavnen.",
    "original": "Den blev væk undervejs.",
    "options": [
      "\"Den\" refererer til kufferten.",
      "\"Den\" refererer til tasken.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-12",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Guitaren lå ved siden af violinen i øvelokalet.",
    "original": "Den manglede en streng.",
    "options": [
      "\"Den\" refererer til guitaren.",
      "\"Den\" refererer til violinen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-13",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Skålen stod oven på gryden på komfuret.",
    "original": "Den var alt for varm at røre ved.",
    "options": [
      "\"Den\" refererer til skålen.",
      "\"Den\" refererer til gryden.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-14",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Plakaten hang ved siden af tegningen på væggen.",
    "original": "Den var falmet af sollys.",
    "options": [
      "\"Den\" refererer til plakaten.",
      "\"Den\" refererer til tegningen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  },
  {
    "id": "ref-amb-o-15",
    "level": "C1",
    "mode": "reference",
    "issue_type": "ambiguous",
    "context": "Cd'en lå oven på pladen i reolen.",
    "original": "Den var ridset.",
    "options": [
      "\"Den\" refererer til cd'en.",
      "\"Den\" refererer til pladen.",
      "Sætningen er tvetydig."
    ],
    "correct": "Sætningen er tvetydig.",
    "note": "Begge ting er en-ord og passer grammatisk med \"den\"; intet i sætningen afgør, hvilken af dem der menes, så henvisningen er reelt tvetydig."
  }
];

var REGISTER = [
  {
    "id": "reg-dude-01",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Brev til kommunen",
    "original": "Du skal indsende dokumentationen senest fredag.",
    "options": [
      "Du skal indsende dokumentationen senest fredag.",
      "De skal indsende dokumentationen senest fredag.",
      "Man skal indsende dokumentationen senest fredag."
    ],
    "correct": "De skal indsende dokumentationen senest fredag.",
    "note": "I et officielt brev til en kommune bruges den høflige tiltaleform \"De\", ikke \"du\".",
    "verify": true
  },
  {
    "id": "reg-dude-02",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "E-mail til en læge",
    "original": "Kan du ringe til mig, når du har tid?",
    "options": [
      "Kan du ringe til mig, når du har tid?",
      "Kan De ringe til mig, når De har tid?",
      "Kan man ringe til mig, når man har tid?"
    ],
    "correct": "Kan De ringe til mig, når De har tid?",
    "note": "Ved henvendelse til en læge i en formel sammenhæng bruges den høflige form \"De\", ikke \"du\".",
    "verify": true
  },
  {
    "id": "reg-dude-03",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "SMS til en ven",
    "original": "Kan De sende mig billetten i aften?",
    "options": [
      "Kan De sende mig billetten i aften?",
      "Kan du sende mig billetten i aften?",
      "Kan man sende mig billetten i aften?"
    ],
    "correct": "Kan du sende mig billetten i aften?",
    "note": "Mellem venner bruges den uformelle tiltaleform \"du\"; \"De\" virker malplaceret og distanceret."
  },
  {
    "id": "reg-dude-04",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Jobansøgning til en virksomhed",
    "original": "Jeg håber, du vil overveje min ansøgning.",
    "options": [
      "Jeg håber, du vil overveje min ansøgning.",
      "Jeg håber, De vil overveje min ansøgning.",
      "Jeg håber, man vil overveje min ansøgning."
    ],
    "correct": "Jeg håber, De vil overveje min ansøgning.",
    "note": "I en skriftlig jobansøgning til en ukendt modtager i en virksomhed bruges \"De\" som høflig tiltaleform."
  },
  {
    "id": "reg-dude-05",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Klage til et forsikringsselskab",
    "original": "Du har endnu ikke svaret på min klage.",
    "options": [
      "Du har endnu ikke svaret på min klage.",
      "De har endnu ikke svaret på min klage.",
      "Man har endnu ikke svaret på min klage."
    ],
    "correct": "De har endnu ikke svaret på min klage.",
    "note": "I en formel klage til et forsikringsselskab bruges \"De\", ikke \"du\"."
  },
  {
    "id": "reg-dude-06",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Brev fra banken til en kunde",
    "original": "Vi beder dig om at kontakte os snarest muligt.",
    "options": [
      "Vi beder dig om at kontakte os snarest muligt.",
      "Vi beder Dem om at kontakte os snarest muligt.",
      "Vi beder jer om at kontakte os snarest muligt."
    ],
    "correct": "Vi beder Dem om at kontakte os snarest muligt.",
    "note": "I et officielt brev fra en bank til en kunde bruges den høflige objektsform \"Dem\", ikke \"dig\".",
    "verify": true
  },
  {
    "id": "reg-dude-07",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Besked til en kollega man kender godt",
    "original": "Må jeg bede Dem om at sende mig rapporten?",
    "options": [
      "Må jeg bede Dem om at sende mig rapporten?",
      "Må jeg bede dig om at sende mig rapporten?",
      "Må jeg bede jer om at sende mig rapporten?"
    ],
    "correct": "Må jeg bede dig om at sende mig rapporten?",
    "note": "Mellem kolleger, der kender hinanden godt, bruges \"du\"-formen; \"Dem\" virker unaturligt formelt."
  },
  {
    "id": "reg-dude-08",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Indkaldelse fra retten",
    "original": "Du indkaldes hermed til at møde i retten den 3. marts.",
    "options": [
      "Du indkaldes hermed til at møde i retten den 3. marts.",
      "De indkaldes hermed til at møde i retten den 3. marts.",
      "Man indkaldes hermed til at møde i retten den 3. marts."
    ],
    "correct": "De indkaldes hermed til at møde i retten den 3. marts.",
    "note": "En retslig indkaldelse er en meget formel tekst, hvor \"De\" er den korrekte tiltaleform."
  },
  {
    "id": "reg-dude-09",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Mail til udlejeren",
    "original": "Jeg vil gerne spørge dig, om radiatoren kan blive repareret.",
    "options": [
      "Jeg vil gerne spørge dig, om radiatoren kan blive repareret.",
      "Jeg vil gerne spørge Dem, om radiatoren kan blive repareret.",
      "Jeg vil gerne spørge jer, om radiatoren kan blive repareret."
    ],
    "correct": "Jeg vil gerne spørge Dem, om radiatoren kan blive repareret.",
    "note": "I en formel henvendelse til en udlejer, man ikke kender personligt, bruges \"Dem\".",
    "verify": true
  },
  {
    "id": "reg-dude-10",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Chat med en nær ven",
    "original": "Deres nye lejlighed ser rigtig flot ud!",
    "options": [
      "Deres nye lejlighed ser rigtig flot ud!",
      "Din nye lejlighed ser rigtig flot ud!",
      "Jeres nye lejlighed ser rigtig flot ud!"
    ],
    "correct": "Din nye lejlighed ser rigtig flot ud!",
    "note": "I en uformel chat med en nær ven bruges \"din\", ikke den høflige form \"Deres\"."
  },
  {
    "id": "reg-dude-11",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Brev fra skattestyrelsen",
    "original": "Vi skal bede dig om at indsende de manglende bilag.",
    "options": [
      "Vi skal bede dig om at indsende de manglende bilag.",
      "Vi skal bede Dem om at indsende de manglende bilag.",
      "Vi skal bede jer om at indsende de manglende bilag."
    ],
    "correct": "Vi skal bede Dem om at indsende de manglende bilag.",
    "note": "I denne tekst bruges \"Dem\" konsekvent i myndighedsbrevet; moderne forvaltningsdansk bruger dog ofte \"du\" af hensyn til klart sprog, så valget kan afhænge af myndighedens egen sprogpolitik.",
    "verify": true
  },
  {
    "id": "reg-dude-12",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Besked til en studiekammerat",
    "original": "Har De fået læst kapitel tre til i morgen?",
    "options": [
      "Har De fået læst kapitel tre til i morgen?",
      "Har du fået læst kapitel tre til i morgen?",
      "Har I fået læst kapitel tre til i morgen?"
    ],
    "correct": "Har du fået læst kapitel tre til i morgen?",
    "note": "Blandt studiekammerater er \"du\" den naturlige tiltaleform; \"De\" lyder kunstigt formelt."
  },
  {
    "id": "reg-dude-13",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Formel invitation til en konference",
    "original": "Vi vil gerne invitere dig til vores årlige konference.",
    "options": [
      "Vi vil gerne invitere dig til vores årlige konference.",
      "Vi vil gerne invitere Dem til vores årlige konference.",
      "Vi vil gerne invitere jer til vores årlige konference."
    ],
    "correct": "Vi vil gerne invitere Dem til vores årlige konference.",
    "note": "En formel invitation til en enkelt, ikke navngivet gæst bruger \"Dem\", ikke \"dig\"."
  },
  {
    "id": "reg-dude-14",
    "level": "C1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Svar fra et ministerium på en henvendelse",
    "original": "Ministeriet takker dig for din henvendelse af 4. januar.",
    "options": [
      "Ministeriet takker dig for din henvendelse af 4. januar.",
      "Ministeriet takker Dem for Deres henvendelse af 4. januar.",
      "Ministeriet takker jer for jeres henvendelse af 4. januar."
    ],
    "correct": "Ministeriet takker Dem for Deres henvendelse af 4. januar.",
    "note": "I denne tekst holdes \"Dem\"/\"Deres\" konsekvent; nyere forvaltningsdansk bruger nogle gange \"du\" som en bevidst sprogpolitik, så svaret afhænger af den konkrete myndigheds konvention.",
    "verify": true
  },
  {
    "id": "reg-dude-15",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Mail til sin nevø",
    "original": "Jeg håber, De har det godt efter ferien.",
    "options": [
      "Jeg håber, De har det godt efter ferien.",
      "Jeg håber, du har det godt efter ferien.",
      "Jeg håber, I har det godt efter ferien."
    ],
    "correct": "Jeg håber, du har det godt efter ferien.",
    "note": "Til et familiemedlem bruges den uformelle form \"du\", ikke \"De\"."
  },
  {
    "id": "reg-dude-16",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Brev til en kunde fra et teleselskab",
    "original": "Vi kan se, at din regning endnu ikke er betalt.",
    "options": [
      "Vi kan se, at din regning endnu ikke er betalt.",
      "Vi kan se, at Deres regning endnu ikke er betalt.",
      "Vi kan se, at jeres regning endnu ikke er betalt."
    ],
    "correct": "Vi kan se, at Deres regning endnu ikke er betalt.",
    "note": "Mange virksomheder bruger i dag \"du\" selv i officielle breve til kunder, så om \"Deres\" reelt er den bedre løsning her afhænger af selskabets egen sprogpolitik.",
    "verify": true
  },
  {
    "id": "reg-dude-17",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Seddel til sin sambo",
    "original": "Kunne De venligst vaske op i aften?",
    "options": [
      "Kunne De venligst vaske op i aften?",
      "Kunne du venligst vaske op i aften?",
      "Kunne I venligst vaske op i aften?"
    ],
    "correct": "Kunne du venligst vaske op i aften?",
    "note": "En seddel til en sambo er uformel; \"De\" er malplaceret mellem folk, der bor sammen."
  },
  {
    "id": "reg-dude-18",
    "level": "B2",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Formel klage til en myndighed om støj",
    "original": "Jeg beder dig venligst om at undersøge sagen.",
    "options": [
      "Jeg beder dig venligst om at undersøge sagen.",
      "Jeg beder Dem venligst om at undersøge sagen.",
      "Jeg beder jer venligst om at undersøge sagen."
    ],
    "correct": "Jeg beder Dem venligst om at undersøge sagen.",
    "note": "En klage rettet til en enkelt sagsbehandler hos en myndighed bruger \"Dem\" i denne tekstkonvention.",
    "verify": true
  },
  {
    "id": "reg-dude-19",
    "level": "C1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Akademisk følgebrev til en vejleder",
    "original": "Jeg sender Dem hermed mit reviderede speciale til kommentering.",
    "options": [
      "Jeg sender Dem hermed mit reviderede speciale til kommentering.",
      "Jeg sender dig hermed mit reviderede speciale til kommentering.",
      "Jeg sender jer hermed mit reviderede speciale til kommentering."
    ],
    "correct": "Jeg sender dig hermed mit reviderede speciale til kommentering.",
    "note": "I nutidig dansk akademisk kultur tiltaler studerende ofte deres vejleder med \"du\", men konventionen varierer mellem uddannelsessteder.",
    "verify": true
  },
  {
    "id": "reg-dude-20",
    "level": "B1",
    "mode": "register",
    "issue_type": "du_de",
    "context": "Brev fra biblioteket om for sent afleverede bøger",
    "original": "Du bedes aflevere bøgerne hurtigst muligt.",
    "options": [
      "Du bedes aflevere bøgerne hurtigst muligt.",
      "De bedes aflevere bøgerne hurtigst muligt.",
      "Man bedes aflevere bøgerne hurtigst muligt."
    ],
    "correct": "De bedes aflevere bøgerne hurtigst muligt.",
    "note": "Denne tekst holder den traditionelle form \"De\"; mange biblioteker bruger i dag \"du\" i deres automatiske breve, så valget afhænger af institutionens egen sprogpolitik.",
    "verify": true
  },
  {
    "id": "reg-frag-01",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til chefen",
    "original": "Er på vej, ses om lidt.",
    "options": [
      "Er på vej, ses om lidt.",
      "Jeg er på vej og ses om lidt.",
      "Man er på vej og ses om lidt."
    ],
    "correct": "Jeg er på vej og ses om lidt.",
    "note": "I en formel mail udelades subjektet ikke, som man kan gøre i talesprog; her skal \"jeg\" med."
  },
  {
    "id": "reg-frag-02",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Besked til en kunde",
    "original": "Beklager forsinkelsen, sender varen i morgen.",
    "options": [
      "Beklager forsinkelsen, sender varen i morgen.",
      "Jeg beklager forsinkelsen og sender varen i morgen.",
      "Man beklager forsinkelsen og sender varen i morgen."
    ],
    "correct": "Jeg beklager forsinkelsen og sender varen i morgen.",
    "note": "Skriftlig kundekommunikation kræver et udtrykt subjekt; \"jeg\" kan ikke udelades som i talesprog."
  },
  {
    "id": "reg-frag-03",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Statusopdatering til afdelingen",
    "original": "Har afsluttet projektet og sendt rapporten.",
    "options": [
      "Har afsluttet projektet og sendt rapporten.",
      "Jeg har afsluttet projektet og sendt rapporten.",
      "Man har afsluttet projektet og sendt rapporten."
    ],
    "correct": "Jeg har afsluttet projektet og sendt rapporten.",
    "note": "En skriftlig statusopdatering skal have et udtrykt subjekt; det underforståede \"jeg\" skal skrives ud."
  },
  {
    "id": "reg-frag-04",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en professor",
    "original": "Har desværre ikke nået at læse artiklen endnu.",
    "options": [
      "Har desværre ikke nået at læse artiklen endnu.",
      "Jeg har desværre ikke nået at læse artiklen endnu.",
      "Man har desværre ikke nået at læse artiklen endnu."
    ],
    "correct": "Jeg har desværre ikke nået at læse artiklen endnu.",
    "note": "I en formel mail til en professor skal subjektet \"jeg\" stå, ikke udelades som i talesprog."
  },
  {
    "id": "reg-frag-05",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en leverandør",
    "original": "Mangler stadig tre paller, afventer snarlig levering.",
    "options": [
      "Mangler stadig tre paller, afventer snarlig levering.",
      "Vi mangler stadig tre paller og afventer snarlig levering.",
      "Man mangler stadig tre paller og afventer snarlig levering."
    ],
    "correct": "Vi mangler stadig tre paller og afventer snarlig levering.",
    "note": "En formel mail til en leverandør kræver et udtrykt subjekt (\"vi\"), ikke en talesprogsagtig forkortelse."
  },
  {
    "id": "reg-frag-06",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Besked til en arbejdsgruppe",
    "original": "Er færdig med min del, sender filen nu.",
    "options": [
      "Er færdig med min del, sender filen nu.",
      "Jeg er færdig med min del og sender filen nu.",
      "Man er færdig med min del og sender filen nu."
    ],
    "correct": "Jeg er færdig med min del og sender filen nu.",
    "note": "Subjektet \"jeg\" skal stå i en skriftlig besked til en arbejdsgruppe, selvom det ofte udelades mundtligt."
  },
  {
    "id": "reg-frag-07",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til HR",
    "original": "Ønsker at søge orlov fra den 1. april.",
    "options": [
      "Ønsker at søge orlov fra den 1. april.",
      "Jeg ønsker at søge orlov fra den 1. april.",
      "Man ønsker at søge orlov fra den 1. april."
    ],
    "correct": "Jeg ønsker at søge orlov fra den 1. april.",
    "note": "En formel mail til HR skal have et udtrykt subjekt; \"man\" gør sætningen upersonlig og upræcis her."
  },
  {
    "id": "reg-frag-08",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en klient",
    "original": "Kigger på sagen og vender tilbage i morgen.",
    "options": [
      "Kigger på sagen og vender tilbage i morgen.",
      "Jeg kigger på sagen og vender tilbage i morgen.",
      "Man kigger på sagen og vender tilbage i morgen."
    ],
    "correct": "Jeg kigger på sagen og vender tilbage i morgen.",
    "note": "I skriftlig kommunikation med en klient skal subjektet \"jeg\" stå, ikke udelades."
  },
  {
    "id": "reg-frag-09",
    "level": "C1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Officiel eventbeskrivelse fra en forening",
    "original": "Afholder generalforsamling den 14. maj klokken 17.",
    "options": [
      "Afholder generalforsamling den 14. maj klokken 17.",
      "Foreningen afholder generalforsamling den 14. maj klokken 17.",
      "Man afholder generalforsamling den 14. maj klokken 17."
    ],
    "correct": "Foreningen afholder generalforsamling den 14. maj klokken 17.",
    "note": "En officiel indkaldelse skal have et udtrykt subjekt, her \"foreningen\", ikke kun et underforstået \"vi\"."
  },
  {
    "id": "reg-frag-10",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en forretningspartner",
    "original": "Glæder mig til at høre fra jer snarest.",
    "options": [
      "Glæder mig til at høre fra jer snarest.",
      "Jeg glæder mig til at høre fra jer snarest.",
      "Man glæder sig til at høre fra jer snarest."
    ],
    "correct": "Jeg glæder mig til at høre fra jer snarest.",
    "note": "Subjektet \"jeg\" skal stå i en formel mail; den mundtlige udeladelse er upassende i skrift."
  },
  {
    "id": "reg-frag-11",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Brev til skolen",
    "original": "Beder om, at mit barn fritages fra svømning.",
    "options": [
      "Beder om, at mit barn fritages fra svømning.",
      "Jeg beder om, at mit barn fritages fra svømning.",
      "Man beder om, at mit barn fritages fra svømning."
    ],
    "correct": "Jeg beder om, at mit barn fritages fra svømning.",
    "note": "I et formelt brev til skolen skal subjektet \"jeg\" stå, ikke udelades som i talesprog."
  },
  {
    "id": "reg-frag-12",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en ny medarbejder",
    "original": "Glæder mig til samarbejdet og ses på mandag.",
    "options": [
      "Glæder mig til samarbejdet og ses på mandag.",
      "Jeg glæder mig til samarbejdet og ses på mandag.",
      "Man glæder sig til samarbejdet og ses på mandag."
    ],
    "correct": "Jeg glæder mig til samarbejdet og ses på mandag.",
    "note": "Subjektet \"jeg\" kan ikke udelades i en formel velkomstmail."
  },
  {
    "id": "reg-frag-13",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Besked til bestyrelsen",
    "original": "Stiller forslag om at flytte mødet til torsdag.",
    "options": [
      "Stiller forslag om at flytte mødet til torsdag.",
      "Jeg stiller forslag om at flytte mødet til torsdag.",
      "Man stiller forslag om at flytte mødet til torsdag."
    ],
    "correct": "Jeg stiller forslag om at flytte mødet til torsdag.",
    "note": "I en skriftlig besked til bestyrelsen skal subjektet \"jeg\" stå, ikke udelades."
  },
  {
    "id": "reg-frag-14",
    "level": "C1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Kommentar i en officiel formular",
    "original": "Ønsker ikke at modtage yderligere markedsføring.",
    "options": [
      "Ønsker ikke at modtage yderligere markedsføring.",
      "Jeg ønsker ikke at modtage yderligere markedsføring.",
      "Man ønsker ikke at modtage yderligere markedsføring."
    ],
    "correct": "Jeg ønsker ikke at modtage yderligere markedsføring.",
    "note": "I en officiel formular skal subjektet \"jeg\" stå udtrykt, ikke udelades som i talesprog."
  },
  {
    "id": "reg-frag-15",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Rapport om en hændelse",
    "original": "Observerede uregelmæssigheden klokken ni og noterede den straks.",
    "options": [
      "Observerede uregelmæssigheden klokken ni og noterede den straks.",
      "Jeg observerede uregelmæssigheden klokken ni og noterede den straks.",
      "Man observerede uregelmæssigheden klokken ni og noterede den straks."
    ],
    "correct": "Jeg observerede uregelmæssigheden klokken ni og noterede den straks.",
    "note": "En skriftlig hændelsesrapport kræver et udtrykt subjekt; \"jeg\" kan ikke udelades."
  },
  {
    "id": "reg-frag-16",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en redaktør",
    "original": "Sender hermed mit udkast til artiklen.",
    "options": [
      "Sender hermed mit udkast til artiklen.",
      "Jeg sender hermed mit udkast til artiklen.",
      "Man sender hermed mit udkast til artiklen."
    ],
    "correct": "Jeg sender hermed mit udkast til artiklen.",
    "note": "I aktiv form skal subjektet \"jeg\" stå udtrykt; det er kun i passive faste vendinger som \"hermed fremsendes\" at subjektet helt kan udelades."
  },
  {
    "id": "reg-frag-17",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til et forsikringsselskab",
    "original": "Vedhæfter billeder af skaden til sagen.",
    "options": [
      "Vedhæfter billeder af skaden til sagen.",
      "Jeg vedhæfter billeder af skaden til sagen.",
      "Man vedhæfter billeder af skaden til sagen."
    ],
    "correct": "Jeg vedhæfter billeder af skaden til sagen.",
    "note": "I en formel mail til et forsikringsselskab skal subjektet \"jeg\" stå, ikke udelades."
  },
  {
    "id": "reg-frag-18",
    "level": "B2",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Besked til et byggefirma",
    "original": "Undrer mig over, at arbejdet ikke er færdigt endnu.",
    "options": [
      "Undrer mig over, at arbejdet ikke er færdigt endnu.",
      "Jeg undrer mig over, at arbejdet ikke er færdigt endnu.",
      "Man undrer sig over, at arbejdet ikke er færdigt endnu."
    ],
    "correct": "Jeg undrer mig over, at arbejdet ikke er færdigt endnu.",
    "note": "Subjektet \"jeg\" skal stå udtrykt i en formel besked til et byggefirma."
  },
  {
    "id": "reg-frag-19",
    "level": "B1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Mail til en kollega i en anden afdeling",
    "original": "Mangler adgang til det delte drev og håber, du kan hjælpe.",
    "options": [
      "Mangler adgang til det delte drev og håber, du kan hjælpe.",
      "Jeg mangler adgang til det delte drev og håber, du kan hjælpe.",
      "Man mangler adgang til det delte drev og håber, du kan hjælpe."
    ],
    "correct": "Jeg mangler adgang til det delte drev og håber, du kan hjælpe.",
    "note": "Subjektet \"jeg\" skal stå udtrykt, selvom det ofte udelades i uformel talesprogsstil."
  },
  {
    "id": "reg-frag-20",
    "level": "C1",
    "mode": "register",
    "issue_type": "fragment",
    "context": "Ansøgning om forlængelse af opholdstilladelse",
    "original": "Anmoder hermed om forlængelse af min opholdstilladelse.",
    "options": [
      "Anmoder hermed om forlængelse af min opholdstilladelse.",
      "Jeg anmoder hermed om forlængelse af min opholdstilladelse.",
      "Man anmoder hermed om forlængelse af min opholdstilladelse."
    ],
    "correct": "Jeg anmoder hermed om forlængelse af min opholdstilladelse.",
    "note": "I en officiel ansøgning skal subjektet \"jeg\" stå udtrykt i aktiv form."
  },
  {
    "id": "reg-kort-01",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en kunde",
    "original": "Vi har desværre ik' varen på lager.",
    "options": [
      "Vi har desværre ik' varen på lager.",
      "Vi har desværre ikke varen på lager.",
      "Vi har desværre ik varen på lager."
    ],
    "correct": "Vi har desværre ikke varen på lager.",
    "note": "Den talesprogede sammentrækning \"ik'\" bruges ikke i skriftlig kundekommunikation; her skrives \"ikke\" fuldt ud."
  },
  {
    "id": "reg-kort-02",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Besked til en leverandør",
    "original": "Vi kan ik' levere før fredag.",
    "options": [
      "Vi kan ik' levere før fredag.",
      "Vi kan ikke levere før fredag.",
      "Vi kan ik levere før fredag."
    ],
    "correct": "Vi kan ikke levere før fredag.",
    "note": "Sammentrækningen \"ik'\" hører til talesprog og chat; i skriftlig kommunikation skrives \"ikke\" fuldt ud."
  },
  {
    "id": "reg-kort-03",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en samarbejdspartner",
    "original": "Kontrakten er ik' underskrevet endnu.",
    "options": [
      "Kontrakten er ik' underskrevet endnu.",
      "Kontrakten er ikke underskrevet endnu.",
      "Kontrakten er ik underskrevet endnu."
    ],
    "correct": "Kontrakten er ikke underskrevet endnu.",
    "note": "I en formel mail skrives \"ikke\" fuldt ud, ikke den uformelle sammentrækning \"ik'\"."
  },
  {
    "id": "reg-kort-04",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Svar til en kollega",
    "original": "Jeg har ik' tid til mødet i dag.",
    "options": [
      "Jeg har ik' tid til mødet i dag.",
      "Jeg har ikke tid til mødet i dag.",
      "Jeg har ik tid til mødet i dag."
    ],
    "correct": "Jeg har ikke tid til mødet i dag.",
    "note": "Den talesprogede form \"ik'\" erstattes af \"ikke\" i skriftlig kommunikation."
  },
  {
    "id": "reg-kort-05",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til HR",
    "original": "Jeg ka' desværre ikke møde op til samtalen.",
    "options": [
      "Jeg ka' desværre ikke møde op til samtalen.",
      "Jeg kan desværre ikke møde op til samtalen.",
      "Jeg ka desværre ikke møde op til samtalen."
    ],
    "correct": "Jeg kan desværre ikke møde op til samtalen.",
    "note": "Sammentrækningen \"ka'\" hører til talesprog og chat; i en formel mail skrives \"kan\" fuldt ud."
  },
  {
    "id": "reg-kort-06",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en kunde",
    "original": "Vi ka' tilbyde en ny leveringsdato.",
    "options": [
      "Vi ka' tilbyde en ny leveringsdato.",
      "Vi kan tilbyde en ny leveringsdato.",
      "Vi ka tilbyde en ny leveringsdato."
    ],
    "correct": "Vi kan tilbyde en ny leveringsdato.",
    "note": "I skriftlig kundekommunikation skrives \"kan\" fuldt ud, ikke den uformelle sammentrækning \"ka'\"."
  },
  {
    "id": "reg-kort-07",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Besked til en klient",
    "original": "Teamet ka' først starte opgaven i næste uge.",
    "options": [
      "Teamet ka' først starte opgaven i næste uge.",
      "Teamet kan først starte opgaven i næste uge.",
      "Teamet ka først starte opgaven i næste uge."
    ],
    "correct": "Teamet kan først starte opgaven i næste uge.",
    "note": "Den uformelle sammentrækning \"ka'\" hører ikke hjemme i skriftlig kommunikation med en klient."
  },
  {
    "id": "reg-kort-08",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en underviser",
    "original": "Jeg ka' ikke deltage i eksamen som planlagt.",
    "options": [
      "Jeg ka' ikke deltage i eksamen som planlagt.",
      "Jeg kan ikke deltage i eksamen som planlagt.",
      "Jeg ka ikke deltage i eksamen som planlagt."
    ],
    "correct": "Jeg kan ikke deltage i eksamen som planlagt.",
    "note": "I en formel mail til en underviser skrives \"kan\" fuldt ud."
  },
  {
    "id": "reg-kort-09",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en kunde",
    "original": "Vi ska' bruge flere oplysninger om din adresse.",
    "options": [
      "Vi ska' bruge flere oplysninger om din adresse.",
      "Vi skal bruge flere oplysninger om din adresse.",
      "Vi ska bruge flere oplysninger om din adresse."
    ],
    "correct": "Vi skal bruge flere oplysninger om din adresse.",
    "note": "Sammentrækningen \"ska'\" er uformel og hører ikke hjemme i skriftlig kommunikation; her skrives \"skal\"."
  },
  {
    "id": "reg-kort-10",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Besked til afdelingen",
    "original": "I ska' huske at aflevere timesedlerne.",
    "options": [
      "I ska' huske at aflevere timesedlerne.",
      "I skal huske at aflevere timesedlerne.",
      "I ska huske at aflevere timesedlerne."
    ],
    "correct": "I skal huske at aflevere timesedlerne.",
    "note": "I en skriftlig besked til afdelingen skrives \"skal\" fuldt ud, ikke \"ska'\"."
  },
  {
    "id": "reg-kort-11",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en myndighed",
    "original": "Vi ska' desværre aflyse mødet på grund af sygdom.",
    "options": [
      "Vi ska' desværre aflyse mødet på grund af sygdom.",
      "Vi skal desværre aflyse mødet på grund af sygdom.",
      "Vi ska desværre aflyse mødet på grund af sygdom."
    ],
    "correct": "Vi skal desværre aflyse mødet på grund af sygdom.",
    "note": "I en formel mail til en myndighed skrives \"skal\" fuldt ud."
  },
  {
    "id": "reg-kort-12",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en elev",
    "original": "Du ska' medbringe din bærbare til timen.",
    "options": [
      "Du ska' medbringe din bærbare til timen.",
      "Du skal medbringe din bærbare til timen.",
      "Du ska medbringe din bærbare til timen."
    ],
    "correct": "Du skal medbringe din bærbare til timen.",
    "note": "I skriftlig kommunikation skrives \"skal\" fuldt ud, ikke \"ska'\"."
  },
  {
    "id": "reg-kort-13",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Besked til kunden",
    "original": "Hva' koster reparationen cirka?",
    "options": [
      "Hva' koster reparationen cirka?",
      "Hvad koster reparationen cirka?",
      "Hva koster reparationen cirka?"
    ],
    "correct": "Hvad koster reparationen cirka?",
    "note": "Sammentrækningen \"hva'\" bruges i talesprog og chat, men ikke i skriftlig kommunikation med en kunde."
  },
  {
    "id": "reg-kort-14",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en leverandør",
    "original": "Hva' er status på vores ordre?",
    "options": [
      "Hva' er status på vores ordre?",
      "Hvad er status på vores ordre?",
      "Hva er status på vores ordre?"
    ],
    "correct": "Hvad er status på vores ordre?",
    "note": "I en formel mail skrives \"hvad\" fuldt ud, ikke \"hva'\"."
  },
  {
    "id": "reg-kort-15",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Skriftligt spørgsmål til en kollega",
    "original": "Hva' synes du om forslaget?",
    "options": [
      "Hva' synes du om forslaget?",
      "Hvad synes du om forslaget?",
      "Hva synes du om forslaget?"
    ],
    "correct": "Hvad synes du om forslaget?",
    "note": "Sammentrækningen \"hva'\" hører til talesprog, ikke til skriftlig kommunikation."
  },
  {
    "id": "reg-kort-16",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til bestyrelsen",
    "original": "Hva' bliver konsekvensen, hvis vi ikke godkender budgettet?",
    "options": [
      "Hva' bliver konsekvensen, hvis vi ikke godkender budgettet?",
      "Hvad bliver konsekvensen, hvis vi ikke godkender budgettet?",
      "Hva bliver konsekvensen, hvis vi ikke godkender budgettet?"
    ],
    "correct": "Hvad bliver konsekvensen, hvis vi ikke godkender budgettet?",
    "note": "I en formel mail til bestyrelsen skrives \"hvad\" fuldt ud."
  },
  {
    "id": "reg-kort-17",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en kunde",
    "original": "Varen er sgu forsinket, men den kommer snart.",
    "options": [
      "Varen er sgu forsinket, men den kommer snart.",
      "Varen er forsinket, men den kommer snart.",
      "Varen er jo forsinket, men den kommer snart."
    ],
    "correct": "Varen er forsinket, men den kommer snart.",
    "note": "Talesprogspartiklen \"sgu\" hører ikke hjemme i skriftlig kundekommunikation og udelades helt."
  },
  {
    "id": "reg-kort-18",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Besked til chefen",
    "original": "Mødet gik sgu rigtig godt i dag.",
    "options": [
      "Mødet gik sgu rigtig godt i dag.",
      "Mødet gik rigtig godt i dag.",
      "Mødet gik jo rigtig godt i dag."
    ],
    "correct": "Mødet gik rigtig godt i dag.",
    "note": "Talesprogspartiklen \"sgu\" udelades i skriftlig kommunikation med chefen."
  },
  {
    "id": "reg-kort-19",
    "level": "B1",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Mail til en samarbejdspartner",
    "original": "Det er sgu ærgerligt, at leverancen er forsinket.",
    "options": [
      "Det er sgu ærgerligt, at leverancen er forsinket.",
      "Det er ærgerligt, at leverancen er forsinket.",
      "Det er jo ærgerligt, at leverancen er forsinket."
    ],
    "correct": "Det er ærgerligt, at leverancen er forsinket.",
    "note": "Partiklen \"sgu\" er for uformel til skriftlig kommunikation med en samarbejdspartner og udelades."
  },
  {
    "id": "reg-kort-20",
    "level": "B2",
    "mode": "register",
    "issue_type": "contraction",
    "context": "Rapport til afdelingen",
    "original": "Vi har sgu ikke nået målet denne måned.",
    "options": [
      "Vi har sgu ikke nået målet denne måned.",
      "Vi har ikke nået målet denne måned.",
      "Vi har jo ikke nået målet denne måned."
    ],
    "correct": "Vi har ikke nået målet denne måned.",
    "note": "I en skriftlig rapport udelades den talesprogede partikel \"sgu\"."
  },
  {
    "id": "reg-man-01",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Personalehåndbog",
    "original": "Man skal aflevere nøglen til receptionen ved fratræden.",
    "options": [
      "Man skal aflevere nøglen til receptionen ved fratræden.",
      "Nøglen skal afleveres til receptionen ved fratræden.",
      "Nøglen man skal aflevere til receptionen ved fratræden."
    ],
    "correct": "Nøglen skal afleveres til receptionen ved fratræden.",
    "note": "I formelle regler og vejledninger foretrækkes passivform frem for konstruktioner med \"man\"."
  },
  {
    "id": "reg-man-02",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Husorden",
    "original": "Man må ikke ryge på altanerne.",
    "options": [
      "Man må ikke ryge på altanerne.",
      "Det er ikke tilladt at ryge på altanerne.",
      "Ryge man ikke må på altanerne."
    ],
    "correct": "Det er ikke tilladt at ryge på altanerne.",
    "note": "I en husorden foretrækkes en upersonlig formulering frem for \"man\"."
  },
  {
    "id": "reg-man-03",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Sikkerhedsinstruks",
    "original": "Man skal bære hjelm på byggepladsen.",
    "options": [
      "Man skal bære hjelm på byggepladsen.",
      "Der skal bæres hjelm på byggepladsen.",
      "Hjelm man skal bære på byggepladsen."
    ],
    "correct": "Der skal bæres hjelm på byggepladsen.",
    "note": "I en sikkerhedsinstruks bruges den upersonlige passivkonstruktion med \"der\" frem for \"man\"."
  },
  {
    "id": "reg-man-04",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Studieordning",
    "original": "Man skal aflevere opgaven senest den 1. juni.",
    "options": [
      "Man skal aflevere opgaven senest den 1. juni.",
      "Opgaven skal afleveres senest den 1. juni.",
      "Opgaven man skal aflevere senest den 1. juni."
    ],
    "correct": "Opgaven skal afleveres senest den 1. juni.",
    "note": "I en studieordning foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-05",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Regulativ for en forening",
    "original": "Man kan melde afbud senest 24 timer før arrangementet.",
    "options": [
      "Man kan melde afbud senest 24 timer før arrangementet.",
      "Afbud kan meldes senest 24 timer før arrangementet.",
      "Afbud man kan melde senest 24 timer før arrangementet."
    ],
    "correct": "Afbud kan meldes senest 24 timer før arrangementet.",
    "note": "I et regulativ foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-06",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Ansættelseskontrakt",
    "original": "Man skal give en måneds varsel ved opsigelse.",
    "options": [
      "Man skal give en måneds varsel ved opsigelse.",
      "Der skal gives en måneds varsel ved opsigelse.",
      "En måneds varsel man skal give ved opsigelse."
    ],
    "correct": "Der skal gives en måneds varsel ved opsigelse.",
    "note": "I en ansættelseskontrakt bruges den upersonlige passivkonstruktion med \"der\" frem for \"man\"."
  },
  {
    "id": "reg-man-07",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Vejledning til ansøgere",
    "original": "Man skal vedlægge dokumentation for uddannelse.",
    "options": [
      "Man skal vedlægge dokumentation for uddannelse.",
      "Dokumentation for uddannelse skal vedlægges.",
      "Dokumentation for uddannelse man skal vedlægge."
    ],
    "correct": "Dokumentation for uddannelse skal vedlægges.",
    "note": "I en formel vejledning foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-08",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Brugervejledning til en kommunal service",
    "original": "Man skal logge ind med NemID for at ansøge.",
    "options": [
      "Man skal logge ind med NemID for at ansøge.",
      "Der skal logges ind med NemID for at ansøge.",
      "NemID man skal logge ind med for at ansøge."
    ],
    "correct": "Der skal logges ind med NemID for at ansøge.",
    "note": "I en officiel brugervejledning bruges den upersonlige passivkonstruktion med \"der\" frem for \"man\"."
  },
  {
    "id": "reg-man-09",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Retningslinjer for kantinen",
    "original": "Man skal rydde sin plads efter frokost.",
    "options": [
      "Man skal rydde sin plads efter frokost.",
      "Pladsen skal ryddes efter frokost.",
      "Pladsen man skal rydde efter frokost."
    ],
    "correct": "Pladsen skal ryddes efter frokost.",
    "note": "I formelle retningslinjer foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-10",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Kontraktbetingelser",
    "original": "Man kan opsige abonnementet med en måneds varsel.",
    "options": [
      "Man kan opsige abonnementet med en måneds varsel.",
      "Abonnementet kan opsiges med en måneds varsel.",
      "Abonnementet man kan opsige med en måneds varsel."
    ],
    "correct": "Abonnementet kan opsiges med en måneds varsel.",
    "note": "I kontraktbetingelser foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-11",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Sikkerhedsregler for laboratoriet",
    "original": "Man skal bruge beskyttelsesbriller i laboratoriet.",
    "options": [
      "Man skal bruge beskyttelsesbriller i laboratoriet.",
      "Der skal bruges beskyttelsesbriller i laboratoriet.",
      "Beskyttelsesbriller man skal bruge i laboratoriet."
    ],
    "correct": "Der skal bruges beskyttelsesbriller i laboratoriet.",
    "note": "I formelle sikkerhedsregler bruges den upersonlige passivkonstruktion med \"der\" frem for \"man\"."
  },
  {
    "id": "reg-man-12",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Husorden for en andelsforening",
    "original": "Man må ikke holde kæledyr uden tilladelse fra bestyrelsen.",
    "options": [
      "Man må ikke holde kæledyr uden tilladelse fra bestyrelsen.",
      "Kæledyr må ikke holdes uden tilladelse fra bestyrelsen.",
      "Kæledyr man ikke må holde uden tilladelse fra bestyrelsen."
    ],
    "correct": "Kæledyr må ikke holdes uden tilladelse fra bestyrelsen.",
    "note": "I en husorden foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-13",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Eksamensreglement",
    "original": "Man skal møde senest ti minutter før eksamen starter.",
    "options": [
      "Man skal møde senest ti minutter før eksamen starter.",
      "Fremmøde skal ske senest ti minutter før eksamen starter.",
      "Ti minutter før eksamen starter man skal møde."
    ],
    "correct": "Fremmøde skal ske senest ti minutter før eksamen starter.",
    "note": "I et eksamensreglement omdannes \"man skal møde\" ofte til en formel nominalisering (\"fremmøde skal ske\"); dette er dog en stilistisk konvention, og en anden formulering kan også være acceptabel.",
    "verify": true
  },
  {
    "id": "reg-man-14",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Retningslinjer for hjemmearbejde",
    "original": "Man skal logge sine arbejdstimer hver dag.",
    "options": [
      "Man skal logge sine arbejdstimer hver dag.",
      "Arbejdstimerne skal logges hver dag.",
      "Arbejdstimerne man skal logge hver dag."
    ],
    "correct": "Arbejdstimerne skal logges hver dag.",
    "note": "I formelle retningslinjer foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-15",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Vedtægter for en klub",
    "original": "Man skal være medlem i mindst et år for at stille op til bestyrelsen.",
    "options": [
      "Man skal være medlem i mindst et år for at stille op til bestyrelsen.",
      "Det kræver mindst et års medlemskab at stille op til bestyrelsen.",
      "Mindst et års medlemskab man skal have for at stille op til bestyrelsen."
    ],
    "correct": "Det kræver mindst et års medlemskab at stille op til bestyrelsen.",
    "note": "I vedtægter omdannes \"man skal\"-konstruktioner ofte til en nominaliseret formulering; andre formuleringer af samme indhold kan også være acceptable.",
    "verify": true
  },
  {
    "id": "reg-man-16",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Brugervejledning til en app",
    "original": "Man skal acceptere vilkårene, før man kan oprette en profil.",
    "options": [
      "Man skal acceptere vilkårene, før man kan oprette en profil.",
      "Vilkårene skal accepteres, før en profil kan oprettes.",
      "Vilkårene man skal acceptere, før man kan oprette en profil."
    ],
    "correct": "Vilkårene skal accepteres, før en profil kan oprettes.",
    "note": "I en formel brugervejledning foretrækkes passivform frem for gentagne \"man\"-konstruktioner."
  },
  {
    "id": "reg-man-17",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Retningslinjer for et bibliotek",
    "original": "Man skal vise studiekort for at låne flere end fem bøger.",
    "options": [
      "Man skal vise studiekort for at låne flere end fem bøger.",
      "Studiekort skal vises for at låne flere end fem bøger.",
      "Studiekort man skal vise for at låne flere end fem bøger."
    ],
    "correct": "Studiekort skal vises for at låne flere end fem bøger.",
    "note": "I formelle retningslinjer foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-18",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Personalepolitik",
    "original": "Man skal melde sygdom senest klokken ni om morgenen.",
    "options": [
      "Man skal melde sygdom senest klokken ni om morgenen.",
      "Sygdom skal meldes senest klokken ni om morgenen.",
      "Klokken ni om morgenen man skal melde sygdom."
    ],
    "correct": "Sygdom skal meldes senest klokken ni om morgenen.",
    "note": "I en personalepolitik foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-19",
    "level": "B2",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Retningslinjer for et fitnesscenter",
    "original": "Man skal tørre maskinerne af efter brug.",
    "options": [
      "Man skal tørre maskinerne af efter brug.",
      "Maskinerne skal tørres af efter brug.",
      "Maskinerne man skal tørre af efter brug."
    ],
    "correct": "Maskinerne skal tørres af efter brug.",
    "note": "I formelle retningslinjer foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-man-20",
    "level": "C1",
    "mode": "register",
    "issue_type": "man_passive",
    "context": "Vejledning til eksamensklager",
    "original": "Man skal indsende klagen inden for to uger efter karakteren er givet.",
    "options": [
      "Man skal indsende klagen inden for to uger efter karakteren er givet.",
      "Klagen skal indsendes inden for to uger efter karakteren er givet.",
      "Klagen man skal indsende inden for to uger efter karakteren er givet."
    ],
    "correct": "Klagen skal indsendes inden for to uger efter karakteren er givet.",
    "note": "I en formel klagevejledning foretrækkes passivform frem for \"man\"."
  },
  {
    "id": "reg-modal-01",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kollega",
    "original": "Send filen til mig inden kl. 15.",
    "options": [
      "Send filen til mig inden kl. 15.",
      "Vil du sende filen til mig inden kl. 15?",
      "Send venligst filen til mig inden kl. 15."
    ],
    "correct": "Vil du sende filen til mig inden kl. 15?",
    "note": "En direkte bydeform virker barsk i en mail; en høflig modalkonstruktion med \"vil du\" er mere passende end blot at tilføje \"venligst\"."
  },
  {
    "id": "reg-modal-02",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kunde",
    "original": "Betal fakturaen senest på fredag.",
    "options": [
      "Betal fakturaen senest på fredag.",
      "Vil De venligst betale fakturaen senest på fredag?",
      "Betal venligst fakturaen senest på fredag."
    ],
    "correct": "Vil De venligst betale fakturaen senest på fredag?",
    "note": "Over for en kunde bruges en høflig modalkonstruktion (\"vil De\") frem for en direkte bydeform, selv med \"venligst\"."
  },
  {
    "id": "reg-modal-03",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Besked til en ven",
    "original": "Hent mine nøgler fra Peter.",
    "options": [
      "Hent mine nøgler fra Peter.",
      "Kan du hente mine nøgler fra Peter?",
      "Hent venligst mine nøgler fra Peter."
    ],
    "correct": "Kan du hente mine nøgler fra Peter?",
    "note": "En høflig spørgende modalkonstruktion (\"kan du\") lyder mere naturlig end en bydeform, selv blødgjort med \"venligst\"."
  },
  {
    "id": "reg-modal-04",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en leverandør",
    "original": "Send os et nyt tilbud med det samme.",
    "options": [
      "Send os et nyt tilbud med det samme.",
      "Ville I kunne sende os et nyt tilbud hurtigst muligt?",
      "Send venligst os et nyt tilbud med det samme."
    ],
    "correct": "Ville I kunne sende os et nyt tilbud hurtigst muligt?",
    "note": "Over for en ekstern leverandør bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-05",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Note til en nabo",
    "original": "Flyt din bil, den blokerer indkørslen.",
    "options": [
      "Flyt din bil, den blokerer indkørslen.",
      "Kunne du flytte din bil? Den blokerer indkørslen.",
      "Flyt venligst din bil, den blokerer indkørslen."
    ],
    "correct": "Kunne du flytte din bil? Den blokerer indkørslen.",
    "note": "En høflig spørgende modalkonstruktion (\"kunne du\") er mere passende end en direkte bydeform til en nabo."
  },
  {
    "id": "reg-modal-06",
    "level": "C1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Formel mail til en embedsmand",
    "original": "Svar på min henvendelse inden for ti dage.",
    "options": [
      "Svar på min henvendelse inden for ti dage.",
      "Jeg vil bede Dem om at svare på min henvendelse inden for ti dage.",
      "Svar venligst på min henvendelse inden for ti dage."
    ],
    "correct": "Jeg vil bede Dem om at svare på min henvendelse inden for ti dage.",
    "note": "Over for en embedsmand i en formel henvendelse bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-07",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kollega",
    "original": "Book mødelokalet til i morgen.",
    "options": [
      "Book mødelokalet til i morgen.",
      "Vil du booke mødelokalet til i morgen?",
      "Book venligst mødelokalet til i morgen."
    ],
    "correct": "Vil du booke mødelokalet til i morgen?",
    "note": "En høflig spørgende modalkonstruktion er mere passende i en mail end en direkte bydeform."
  },
  {
    "id": "reg-modal-08",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kunde",
    "original": "Ring til os, når varen er modtaget.",
    "options": [
      "Ring til os, når varen er modtaget.",
      "Vil du ringe til os, når varen er modtaget?",
      "Ring venligst til os, når varen er modtaget."
    ],
    "correct": "Vil du ringe til os, når varen er modtaget?",
    "note": "Over for en kunde bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-09",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Besked til et teammedlem",
    "original": "Ret fejlen i rapporten i dag.",
    "options": [
      "Ret fejlen i rapporten i dag.",
      "Kan du rette fejlen i rapporten i dag?",
      "Ret venligst fejlen i rapporten i dag."
    ],
    "correct": "Kan du rette fejlen i rapporten i dag?",
    "note": "En høflig spørgende modalkonstruktion virker mindre barsk end en direkte bydeform."
  },
  {
    "id": "reg-modal-10",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en myndighed",
    "original": "Bekræft modtagelsen af mine papirer.",
    "options": [
      "Bekræft modtagelsen af mine papirer.",
      "Ville De kunne bekræfte modtagelsen af mine papirer?",
      "Bekræft venligst modtagelsen af mine papirer."
    ],
    "correct": "Ville De kunne bekræfte modtagelsen af mine papirer?",
    "note": "Over for en myndighed bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-11",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en underleverandør",
    "original": "Lever varerne senest onsdag.",
    "options": [
      "Lever varerne senest onsdag.",
      "Kan I levere varerne senest onsdag?",
      "Lever venligst varerne senest onsdag."
    ],
    "correct": "Kan I levere varerne senest onsdag?",
    "note": "En høflig spørgende modalkonstruktion er mere passende end en direkte bydeform."
  },
  {
    "id": "reg-modal-12",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kollega i en anden afdeling",
    "original": "Giv mig adgang til systemet i dag.",
    "options": [
      "Giv mig adgang til systemet i dag.",
      "Kunne du give mig adgang til systemet i dag?",
      "Giv venligst mig adgang til systemet i dag."
    ],
    "correct": "Kunne du give mig adgang til systemet i dag?",
    "note": "En høflig modalkonstruktion er mere passende end en direkte bydeform, selv med \"venligst\"."
  },
  {
    "id": "reg-modal-13",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Besked til en studiekammerat",
    "original": "Print siderne til i morgen.",
    "options": [
      "Print siderne til i morgen.",
      "Kan du printe siderne til i morgen?",
      "Print venligst siderne til i morgen."
    ],
    "correct": "Kan du printe siderne til i morgen?",
    "note": "En høflig spørgende modalkonstruktion virker mere naturlig end en direkte bydeform."
  },
  {
    "id": "reg-modal-14",
    "level": "C1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en ekstern konsulent",
    "original": "Fremsend det endelige budget senest fredag.",
    "options": [
      "Fremsend det endelige budget senest fredag.",
      "Ville det være muligt at fremsende det endelige budget senest fredag?",
      "Fremsend venligst det endelige budget senest fredag."
    ],
    "correct": "Ville det være muligt at fremsende det endelige budget senest fredag?",
    "note": "Over for en ekstern konsulent bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-15",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kollega",
    "original": "Send mig dine kommentarer til oplægget.",
    "options": [
      "Send mig dine kommentarer til oplægget.",
      "Vil du sende mig dine kommentarer til oplægget?",
      "Send venligst mig dine kommentarer til oplægget."
    ],
    "correct": "Vil du sende mig dine kommentarer til oplægget?",
    "note": "En høflig spørgende modalkonstruktion er mere passende end en direkte bydeform."
  },
  {
    "id": "reg-modal-16",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kunde",
    "original": "Udfyld vedlagte skema og returner det.",
    "options": [
      "Udfyld vedlagte skema og returner det.",
      "Vil du udfylde vedlagte skema og returnere det?",
      "Udfyld venligst vedlagte skema og returner det."
    ],
    "correct": "Vil du udfylde vedlagte skema og returnere det?",
    "note": "Over for en kunde bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-17",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Besked til en kollega",
    "original": "Tjek, om mødet stadig er planlagt.",
    "options": [
      "Tjek, om mødet stadig er planlagt.",
      "Kan du tjekke, om mødet stadig er planlagt?",
      "Tjek venligst, om mødet stadig er planlagt."
    ],
    "correct": "Kan du tjekke, om mødet stadig er planlagt?",
    "note": "En høflig spørgende modalkonstruktion er mere passende end en direkte bydeform."
  },
  {
    "id": "reg-modal-18",
    "level": "C1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en samarbejdspartner i en anden virksomhed",
    "original": "Bekræft detaljerne i kontrakten inden udgangen af ugen.",
    "options": [
      "Bekræft detaljerne i kontrakten inden udgangen af ugen.",
      "Ville I kunne bekræfte detaljerne i kontrakten inden udgangen af ugen?",
      "Bekræft venligst detaljerne i kontrakten inden udgangen af ugen."
    ],
    "correct": "Ville I kunne bekræfte detaljerne i kontrakten inden udgangen af ugen?",
    "note": "Over for en ekstern samarbejdspartner bruges en høflig modalkonstruktion frem for en direkte bydeform."
  },
  {
    "id": "reg-modal-19",
    "level": "B2",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Mail til en kunde",
    "original": "Kontakt os, hvis der er spørgsmål.",
    "options": [
      "Kontakt os, hvis der er spørgsmål.",
      "Du er velkommen til at kontakte os, hvis der er spørgsmål.",
      "Kontakt venligst os, hvis der er spørgsmål."
    ],
    "correct": "Du er velkommen til at kontakte os, hvis der er spørgsmål.",
    "note": "En imødekommende modalkonstruktion (\"du er velkommen til\") virker mere naturlig end en direkte bydeform over for en kunde."
  },
  {
    "id": "reg-modal-20",
    "level": "B1",
    "mode": "register",
    "issue_type": "modal_politeness",
    "context": "Besked til en ven",
    "original": "Køb mælk på vej hjem.",
    "options": [
      "Køb mælk på vej hjem.",
      "Kan du købe mælk på vej hjem?",
      "Køb venligst mælk på vej hjem."
    ],
    "correct": "Kan du købe mælk på vej hjem?",
    "note": "En høflig spørgende modalkonstruktion virker mere naturlig end en direkte bydeform."
  },
  {
    "id": "reg-kons-01",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Vi skriver til Dem angående Deres ansøgning.\"",
    "original": "Du bedes svare senest fredag.",
    "options": [
      "Du bedes svare senest fredag.",
      "De bedes svare senest fredag.",
      "Man bedes svare senest fredag."
    ],
    "correct": "De bedes svare senest fredag.",
    "note": "Teksten har allerede etableret \"De\" som tiltaleform; det er inkonsekvent at skifte til \"du\" midt i samme brev."
  },
  {
    "id": "reg-kons-02",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Tak for din besked, du hører snart fra os.\"",
    "original": "Vi beder Dem om at bekræfte Deres adresse.",
    "options": [
      "Vi beder Dem om at bekræfte Deres adresse.",
      "Vi beder dig om at bekræfte din adresse.",
      "Vi beder jer om at bekræfte jeres adresse."
    ],
    "correct": "Vi beder dig om at bekræfte din adresse.",
    "note": "Teksten har etableret \"du\" som tiltaleform; det er inkonsekvent pludselig at skifte til \"De\"."
  },
  {
    "id": "reg-kons-03",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Deres sag er nu under behandling.\"",
    "original": "Du vil modtage svar inden for 14 dage.",
    "options": [
      "Du vil modtage svar inden for 14 dage.",
      "De vil modtage svar inden for 14 dage.",
      "I vil modtage svar inden for 14 dage."
    ],
    "correct": "De vil modtage svar inden for 14 dage.",
    "note": "Teksten har allerede etableret \"De\"; det er inkonsekvent at skifte til \"du\" i samme brev."
  },
  {
    "id": "reg-kons-04",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Din bestilling er bekræftet.\"",
    "original": "Vi sender Dem en kvittering på mail.",
    "options": [
      "Vi sender Dem en kvittering på mail.",
      "Vi sender dig en kvittering på mail.",
      "Vi sender jer en kvittering på mail."
    ],
    "correct": "Vi sender dig en kvittering på mail.",
    "note": "Teksten har etableret \"du\"/\"din\"; det er inkonsekvent at skifte til \"Dem\"."
  },
  {
    "id": "reg-kons-05",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Vi takker for Deres henvendelse.\"",
    "original": "Du kan forvente svar i næste uge.",
    "options": [
      "Du kan forvente svar i næste uge.",
      "De kan forvente svar i næste uge.",
      "I kan forvente svar i næste uge."
    ],
    "correct": "De kan forvente svar i næste uge.",
    "note": "Teksten har etableret \"De\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-06",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Husk at medbringe dit kort.\"",
    "original": "De skal også medbringe legitimation.",
    "options": [
      "De skal også medbringe legitimation.",
      "Du skal også medbringe legitimation.",
      "I skal også medbringe legitimation."
    ],
    "correct": "Du skal også medbringe legitimation.",
    "note": "Teksten har etableret \"du\"/\"dit\"; det er inkonsekvent at skifte til \"De\"."
  },
  {
    "id": "reg-kons-07",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Vi beklager den forsinkelse, De har oplevet.\"",
    "original": "Du vil få kompensation for ulejligheden.",
    "options": [
      "Du vil få kompensation for ulejligheden.",
      "De vil få kompensation for ulejligheden.",
      "I vil få kompensation for ulejligheden."
    ],
    "correct": "De vil få kompensation for ulejligheden.",
    "note": "Teksten har etableret \"De\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-08",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Vi glæder os til at se dig.\"",
    "original": "De bedes ankomme senest klokken ti.",
    "options": [
      "De bedes ankomme senest klokken ti.",
      "Du bedes ankomme senest klokken ti.",
      "I bedes ankomme senest klokken ti."
    ],
    "correct": "Du bedes ankomme senest klokken ti.",
    "note": "Teksten har etableret \"du\"; det er inkonsekvent at skifte til \"De\"."
  },
  {
    "id": "reg-kons-09",
    "level": "C1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Det fremgår af Deres kontrakt, at opsigelsesvarslet er tre måneder.\"",
    "original": "Vi anbefaler, at du læser vilkårene grundigt igennem.",
    "options": [
      "Vi anbefaler, at du læser vilkårene grundigt igennem.",
      "Vi anbefaler, at De læser vilkårene grundigt igennem.",
      "Vi anbefaler, at I læser vilkårene grundigt igennem."
    ],
    "correct": "Vi anbefaler, at De læser vilkårene grundigt igennem.",
    "note": "Teksten har etableret \"De\"/\"Deres\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-10",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Du har nu adgang til systemet.\"",
    "original": "Kontakt os, hvis De oplever problemer.",
    "options": [
      "Kontakt os, hvis De oplever problemer.",
      "Kontakt os, hvis du oplever problemer.",
      "Kontakt os, hvis I oplever problemer."
    ],
    "correct": "Kontakt os, hvis du oplever problemer.",
    "note": "Teksten har etableret \"du\"; det er inkonsekvent at skifte til \"De\"."
  },
  {
    "id": "reg-kons-11",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Vi ser frem til at høre fra Dem.\"",
    "original": "Du kan ringe på hverdage mellem 9 og 15.",
    "options": [
      "Du kan ringe på hverdage mellem 9 og 15.",
      "De kan ringe på hverdage mellem 9 og 15.",
      "I kan ringe på hverdage mellem 9 og 15."
    ],
    "correct": "De kan ringe på hverdage mellem 9 og 15.",
    "note": "Teksten har etableret \"Dem\"/\"De\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-12",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Din rejse starter den 3. juni.\"",
    "original": "Vi beder Dem om at tjekke ind senest to timer før afgang.",
    "options": [
      "Vi beder Dem om at tjekke ind senest to timer før afgang.",
      "Vi beder dig om at tjekke ind senest to timer før afgang.",
      "Vi beder jer om at tjekke ind senest to timer før afgang."
    ],
    "correct": "Vi beder dig om at tjekke ind senest to timer før afgang.",
    "note": "Teksten har etableret \"du\"/\"din\"; det er inkonsekvent at skifte til \"Dem\"."
  },
  {
    "id": "reg-kons-13",
    "level": "C1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Deres reklamation er modtaget og vil blive behandlet.\"",
    "original": "Vi kontakter dig, så snart vi har en afgørelse.",
    "options": [
      "Vi kontakter dig, så snart vi har en afgørelse.",
      "Vi kontakter Dem, så snart vi har en afgørelse.",
      "Vi kontakter jer, så snart vi har en afgørelse."
    ],
    "correct": "Vi kontakter Dem, så snart vi har en afgørelse.",
    "note": "Teksten har etableret \"Deres\"/\"De\"; det er inkonsekvent at skifte til \"dig\"."
  },
  {
    "id": "reg-kons-14",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Velkommen som ny kunde hos os.\"",
    "original": "Vi håber, De bliver glad for produktet.",
    "options": [
      "Vi håber, De bliver glad for produktet.",
      "Vi håber, du bliver glad for produktet.",
      "Vi håber, I bliver glade for produktet."
    ],
    "correct": "Vi håber, du bliver glad for produktet.",
    "note": "Teksten er uformel og henvender sig direkte med \"du\" (implicit); det er inkonsekvent at skifte til \"De\"."
  },
  {
    "id": "reg-kons-15",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Vi henviser til Deres brev af 2. marts.\"",
    "original": "Du bedes fremsende de manglende oplysninger.",
    "options": [
      "Du bedes fremsende de manglende oplysninger.",
      "De bedes fremsende de manglende oplysninger.",
      "I bedes fremsende de manglende oplysninger."
    ],
    "correct": "De bedes fremsende de manglende oplysninger.",
    "note": "Teksten har etableret \"Deres\"/\"De\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-16",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Glem ikke at bekræfte din tilmelding.\"",
    "original": "De modtager en påmindelse dagen før.",
    "options": [
      "De modtager en påmindelse dagen før.",
      "Du modtager en påmindelse dagen før.",
      "I modtager en påmindelse dagen før."
    ],
    "correct": "Du modtager en påmindelse dagen før.",
    "note": "Teksten har etableret \"du\"/\"din\"; det er inkonsekvent at skifte til \"De\"."
  },
  {
    "id": "reg-kons-17",
    "level": "C1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Det er vores vurdering, at Deres ansøgning opfylder kravene.\"",
    "original": "Vi beder om, at du indsender de sidste bilag.",
    "options": [
      "Vi beder om, at du indsender de sidste bilag.",
      "Vi beder om, at De indsender de sidste bilag.",
      "Vi beder om, at I indsender de sidste bilag."
    ],
    "correct": "Vi beder om, at De indsender de sidste bilag.",
    "note": "Teksten har etableret \"Deres\"/\"De\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-18",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Du kan følge din pakke online.\"",
    "original": "Kontakt kundeservice, hvis Deres pakke forsinkes.",
    "options": [
      "Kontakt kundeservice, hvis Deres pakke forsinkes.",
      "Kontakt kundeservice, hvis din pakke forsinkes.",
      "Kontakt kundeservice, hvis jeres pakke forsinkes."
    ],
    "correct": "Kontakt kundeservice, hvis din pakke forsinkes.",
    "note": "Teksten har etableret \"du\"/\"din\"; det er inkonsekvent at skifte til \"Deres\"."
  },
  {
    "id": "reg-kons-19",
    "level": "B1",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"De\": \"Vi sætter pris på Deres tilbagemelding.\"",
    "original": "Du kan svare direkte på denne mail.",
    "options": [
      "Du kan svare direkte på denne mail.",
      "De kan svare direkte på denne mail.",
      "I kan svare direkte på denne mail."
    ],
    "correct": "De kan svare direkte på denne mail.",
    "note": "Teksten har etableret \"Deres\"/\"De\"; det er inkonsekvent at skifte til \"du\"."
  },
  {
    "id": "reg-kons-20",
    "level": "B2",
    "mode": "register",
    "issue_type": "address_consistency",
    "context": "Teksten bruger \"du\": \"Du er velkommen til at stille spørgsmål.\"",
    "original": "Vi vender tilbage til Dem hurtigst muligt.",
    "options": [
      "Vi vender tilbage til Dem hurtigst muligt.",
      "Vi vender tilbage til dig hurtigst muligt.",
      "Vi vender tilbage til jer hurtigst muligt."
    ],
    "correct": "Vi vender tilbage til dig hurtigst muligt.",
    "note": "Teksten har etableret \"du\"; det er inkonsekvent at skifte til \"Dem\"."
  }
];

  var EDIT_TEXT = [
  {
    "id": "skole-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære kontor. Min søn var syg hele sidste uge, og han kommer ikke i skole i morgen, fordi han har stadig lidt feber. Han mangler også sin matematikbog, og jeg tror, det ligger i hans taske derhjemme. Jeg håber, I kan sende mig lektierne for denne uge.",
    "issues": [
      {
        "type": "word_order",
        "target": "han har stadig lidt feber",
        "accepted_replacements": [
          "han stadig har lidt feber"
        ]
      },
      {
        "type": "reference",
        "target": "det ligger i hans taske derhjemme",
        "accepted_replacements": [
          "den ligger i hans taske derhjemme"
        ]
      }
    ],
    "note": "Retter ledsætningens ordstilling (\"stadig\" skal stå foran det finitte verbum) og henvisningen til \"matematikbog\" (et en-ord), som skal være \"den\", ikke \"det\"."
  },
  {
    "id": "skole-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære lærer. Jeg skriver angående den kommende skoletur til zoologisk have. Min datter er meget glad for turen, men hun er også lidt nervøs, fordi hun aldrig har prøvet sådan en lang bustur før. Sidste år klaget nogle forældre over, at informationen kom for sent, så jeg håber, I sender programmet i god tid denne gang. Kan De venligst bekræfte, hvilken dag turen finder sted, og om du skal have penge med til frokost.",
    "issues": [
      {
        "type": "tense",
        "target": "Sidste år klaget nogle forældre over",
        "accepted_replacements": [
          "Sidste år klagede nogle forældre over"
        ]
      },
      {
        "type": "register",
        "target": "om du skal have penge med til frokost",
        "accepted_replacements": [
          "om De skal have penge med til frokost"
        ]
      }
    ],
    "note": "Retter datidsformen af \"klage\" (\"klagede\") og den inkonsekvente tiltaleform (\"du\" skal være \"De\", som resten af brevet bruger)."
  },
  {
    "id": "skole-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære skoleledelse. Jeg henvender mig angående den nye ordning for eftermiddagspasning, som blev indført i sidste måned. Flere forældre i klassen har oplevet, at beskederne om ændringerne ikke bliver sendt ud i tide, hvilket gør det svært at planlægge hverdagen. Min søn har desuden fortalt, at personalet nogle gange glemmer give besked, når han skal hente tidligere end normalt. Jeg forstår godt, at skolen er under pres på grund af nye retningslinjer, men jeg mener stadig, at kommunikationen bør forbedres. Vi vil gerne undgå misforståelser fremover, og vi håber derfor, I kan overveje at sende informationen tidligere, helst dagen før. Kan du bekræfte, om det er muligt at indføre en fast ugentlig besked til alle forældre? Jeg ser frem til at høre fra jer snarest.",
    "issues": [
      {
        "type": "infinitive_marker",
        "target": "glemmer give besked",
        "accepted_replacements": [
          "glemmer at give besked"
        ]
      },
      {
        "type": "passive_form",
        "target": "når han skal hente tidligere end normalt",
        "accepted_replacements": [
          "når han skal hentes tidligere end normalt"
        ]
      },
      {
        "type": "pronoun",
        "target": "Kan du bekræfte, om det er muligt",
        "accepted_replacements": [
          "Kan I bekræfte, om det er muligt"
        ]
      }
    ],
    "note": "Mangler infinitivmærket \"at\" efter \"glemmer\", bruger aktiv form hvor passiv (\"blive hentet\") kræves, og blander \"du\" med den høflige flertalsform \"I\"/\"jer\", som resten af brevet bruger."
  },
  {
    "id": "udlejer-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Hej. Jeg skriver, fordi radiatoren i stuen ikke virker ordentligt, og det er koldt i lejligheden om aftenen. Jeg har ringet to gange i sidste uge, men ingen svare endnu. Kan du komme forbi snart og se på det?",
    "issues": [
      {
        "type": "tense",
        "target": "Jeg har ringet to gange i sidste uge",
        "accepted_replacements": [
          "Jeg ringede to gange i sidste uge"
        ]
      },
      {
        "type": "agreement",
        "target": "ingen svare endnu",
        "accepted_replacements": [
          "ingen svarer endnu"
        ]
      }
    ],
    "note": "Datid bruges med et bestemt tidspunkt (\"i sidste uge\"), og \"ingen\" kræver en finit verbalform (\"svarer\"), ikke navneform."
  },
  {
    "id": "udlejer-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver angående støjen fra lejligheden ovenpå, som har generet mig flere gange om natten i den seneste måned. Jeg har talt med naboen selv, men det hjalp desværre ikke ret meget. Min kæreste og jeg sover dårligt, fordi vi hører ikke godt, når musikken er høj efter midnat. Vi har også bemærket en vandskade i køkkenet, og vi tror, den kommer fra badeværelset ovenover. Kan I se på begge problemer snarest muligt? Vi vil gerne have, at du bekræfter skriftligt, hvornår det kan ske.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi vi hører ikke godt",
        "accepted_replacements": [
          "fordi vi ikke hører godt"
        ]
      },
      {
        "type": "pronoun",
        "target": "Vi vil gerne have, at du bekræfter skriftligt",
        "accepted_replacements": [
          "Vi vil gerne have, at I bekræfter skriftligt"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og tiltaleformen skal være konsekvent (\"I\", ikke \"du\", når udlejeren er tiltalt i flertal tidligere i teksten)."
  },
  {
    "id": "udlejer-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver i forlængelse af vores telefonsamtale i sidste uge angående tilbagebetalingen af depositummet efter mit fraflytning den 1. marts. Ifølge lejekontrakten skulle beløbet overføres senest fire uger efter fraflytningsdatoen, men jeg har endnu ikke modtaget nogen penge. Der var allerede mange skade på gulvet ved min indflytning for tre år siden, hvilket fremgår af det indflytningssyn, vi lavede dengang, så disse skader bør ikke trækkes fra depositummet nu. Jeg vedhæfter billeder, der dokumentere tilstanden ved indflytning. Jeg vil sætte stor pris på, hvis I kan undersøge sagen og vende tilbage inden for en uge. Hvis beløbet ikke er overført senest den 15., vil jeg desværre være nødt til at kontakte huslejenævnet. Jeg håber dog, at vi kan løse dette i mindelighed.",
    "issues": [
      {
        "type": "article",
        "target": "mit fraflytning",
        "accepted_replacements": [
          "min fraflytning"
        ]
      },
      {
        "type": "quantifier",
        "target": "Der var allerede mange skade på gulvet",
        "accepted_replacements": [
          "Der var allerede mange skader på gulvet"
        ]
      },
      {
        "type": "agreement",
        "target": "billeder, der dokumentere tilstanden",
        "accepted_replacements": [
          "billeder, der dokumenterer tilstanden"
        ]
      }
    ],
    "note": "Retter genustilpasningen (\"fraflytning\" er et en-ord: \"min\"), flertalsbøjningen efter \"mange\" (\"skader\"), og den finitte verbalform efter \"der\" som subjekt (\"dokumenterer\")."
  },
  {
    "id": "arbejde-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Opdatering fra arbejdspladsen",
    "original": "Hej alle. Projektet går godt, men vi er lidt bagud, fordi vi har ikke nok tid til testfasen. Jeg har talt med kunden i går, og hun var glad for fremskridtet. Vi planlægger at aflevere den færdige rapport til fredag.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi vi har ikke nok tid til testfasen",
        "accepted_replacements": [
          "fordi vi ikke har nok tid til testfasen"
        ]
      },
      {
        "type": "tense",
        "target": "Jeg har talt med kunden i går",
        "accepted_replacements": [
          "Jeg talte med kunden i går"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og et bestemt tidspunkt (\"i går\") kræver datid, ikke førnutid."
  },
  {
    "id": "arbejde-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Opdatering fra arbejdspladsen",
    "original": "Hej alle. Her er en kort status på projektet inden ugens møde. Vi er bagud i forhold til den oprindelige plan, fordi vi har ikke fået de sidste data fra kunden endnu. Designteamet er næsten færdig med de nye skærmbilleder, og de forventer at aflevere dem i morgen. Support-teamet har modtaget mange fejlrapport i denne uge, så vi bør prioritere at rette de mest kritiske fejl først. Jeg foreslår, at vi holder et ekstra møde på torsdag, hvor I kan stille spørgsmål. Skriv endelig til mig, hvis du har brug for mere information inden da.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi vi har ikke fået de sidste data",
        "accepted_replacements": [
          "fordi vi ikke har fået de sidste data"
        ]
      },
      {
        "type": "quantifier",
        "target": "mange fejlrapport i denne uge",
        "accepted_replacements": [
          "mange fejlrapporter i denne uge"
        ]
      },
      {
        "type": "pronoun",
        "target": "hvis du har brug for mere information",
        "accepted_replacements": [
          "hvis I har brug for mere information"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, \"mange\" kræver et flertalsnavneord (\"fejlrapporter\"), og tiltaleformen skal forblive \"I\", siden hele teamet er tiltalt."
  },
  {
    "id": "arbejde-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Opdatering fra arbejdspladsen",
    "original": "Kære kolleger. Som opfølgning på sidste uges statusmøde vil jeg gerne give en opdatering på projektets fremdrift samt redegøre for de udfordringer, vi for nylig er stødt på. Vi har desværre konstateret, at den nye integration med leverandørens system fungerer ikke helt som forventet, hvilket har forsinket testfasen med omtrent to uger. Flere medarbejdere har desuden rapporteret om mange fejl i den seneste version, og disse bør håndteres, før vi kan gå videre til næste milepæl. Jeg har derfor bedt udviklingsteamet om prioritere fejlretning fremfor nye funktioner indtil videre. Samtidig vil jeg opfordre alle til at dokumentere eventuelle nye fejl grundigt, så support-teamet let kan genskabe dem. Hvis du oplever problemer, som ikke allerede er kendte, bedes I kontakte mig direkte i stedet for at vente til næste møde. Jeg sætter stor pris på jeres tålmodighed og fortsatte indsats i denne periode.",
    "issues": [
      {
        "type": "word_order",
        "target": "at den nye integration med leverandørens system fungerer ikke helt som forventet",
        "accepted_replacements": [
          "at den nye integration med leverandørens system ikke fungerer helt som forventet"
        ]
      },
      {
        "type": "infinitive_marker",
        "target": "bedt udviklingsteamet om prioritere fejlretning",
        "accepted_replacements": [
          "bedt udviklingsteamet om at prioritere fejlretning"
        ]
      },
      {
        "type": "pronoun",
        "target": "Hvis du oplever problemer, som ikke allerede er kendte, bedes I kontakte mig direkte",
        "accepted_replacements": [
          "Hvis I oplever problemer, som ikke allerede er kendte, bedes I kontakte mig direkte"
        ]
      }
    ],
    "note": "Retter ledsætningens ordstilling (\"ikke\" foran det finitte verbum), det manglende infinitivmærke \"at\" efter \"om\", og den inkonsekvente tiltaleform (\"du\" skal være \"I\", da kollegerne tiltales i flertal)."
  },
  {
    "id": "klage-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Klage",
    "original": "Jeg skriver for at klage over min seneste ordre, som kom en uge for sent. Pakken var desuden beskadiget, da den endelig ankom, fordi kurereren har ikke pakket den godt nok. Jeg har skrevet til kundeservice to gange, men ingen svare på mine beskeder.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi kurereren har ikke pakket den godt nok",
        "accepted_replacements": [
          "fordi kurereren ikke har pakket den godt nok"
        ]
      },
      {
        "type": "agreement",
        "target": "men ingen svare på mine beskeder",
        "accepted_replacements": [
          "men ingen svarer på mine beskeder"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og \"ingen\" kræver en finit verbalform (\"svarer\")."
  },
  {
    "id": "klage-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Klage",
    "original": "Jeg vil gerne klage over min oplevelse i jeres restaurant i lørdags. Vi havde bestilt bord klokken 19, men vi blev ikke vist til bordet, før klokken 19.45, uden nogen undskyldning fra personalet. Vi fik også et forkert vin til maden, selvom vi havde bestilt noget andet. Da maden endelig kom, var den kold, og tjeneren glemte bringe den dessert, vi havde bestilt. Jeg forstår godt, at det kan være travlt om lørdagen, men jeg synes, at I bør informere gæsterne, hvis der er forsinkelse. Jeg håber, I vil overveje en form for kompensation for den dårlige oplevelse.",
    "issues": [
      {
        "type": "article",
        "target": "Vi fik også et forkert vin til maden",
        "accepted_replacements": [
          "Vi fik også en forkert vin til maden"
        ]
      },
      {
        "type": "infinitive_marker",
        "target": "tjeneren glemte bringe den dessert",
        "accepted_replacements": [
          "tjeneren glemte at bringe den dessert"
        ]
      }
    ],
    "note": "\"vin\" er et en-ord og skal have \"en\", og \"glemme\" kræver infinitivmærket \"at\" foran det følgende udsagnsord."
  },
  {
    "id": "klage-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Klage",
    "original": "Til kundeservice. Jeg skriver for at klage over den måde, min sag er blevet håndteret på i de seneste to måneder. Jeg indsendte oprindeligt min reklamation den 3. oktober, men jeg har siden da kun modtaget to korte svar, som forholder sig ikke til de konkrete spørgsmål, jeg stillede. Sagsbehandleren har desuden flere gange lovet at ringe mig op, men opkaldet kommer aldrig. Jeg finder det stærkt utilfredsstillende, at en virksomhed af jeres størrelse ikke kan overholde sine egne svarfrister. Jeg vil derfor bede om, at sagen straks overdrages til en anden medarbejder, som faktisk har tid til at behandle den ordentligt. Desuden ønsker jeg en skriftlig redegørelse for, hvorfor processen har tage så lang tid. Du bedes bekræfte modtagelsen af denne klage hurtigst muligt. Hvis jeg ikke hører fra jer inden for fem hverdage, vil jeg eskalere sagen til Forbrugerklagenævnet.",
    "issues": [
      {
        "type": "word_order",
        "target": "som forholder sig ikke til de konkrete spørgsmål, jeg stillede",
        "accepted_replacements": [
          "som ikke forholder sig til de konkrete spørgsmål, jeg stillede"
        ]
      },
      {
        "type": "agreement",
        "target": "hvorfor processen har tage så lang tid",
        "accepted_replacements": [
          "hvorfor processen har taget så lang tid"
        ]
      },
      {
        "type": "pronoun",
        "target": "Du bedes bekræfte modtagelsen af denne klage hurtigst muligt.",
        "accepted_replacements": [
          "I bedes bekræfte modtagelsen af denne klage hurtigst muligt."
        ]
      }
    ],
    "note": "Retter ledsætningens ordstilling (\"ikke\" foran det finitte verbum), kræver førnutidens tillægsform (\"taget\") efter \"har\", og fastholder den høflige flertalsform \"I\", som brugt andetsteds i brevet."
  },
  {
    "id": "ansoegning-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Afsnit til en ansøgning",
    "original": "Jeg søger stillingen, fordi jeg har altid interesseret mig for kundeservice og gode oplevelser for andre mennesker. Jeg har arbejdet i en butik i to år, og jeg lærte meget om samarbejde der. Jeg er klar til nye udfordringer og håber, I vil give mig chance.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi jeg har altid interesseret mig for kundeservice",
        "accepted_replacements": [
          "fordi jeg altid har interesseret mig for kundeservice"
        ]
      },
      {
        "type": "article",
        "target": "I vil give mig chance",
        "accepted_replacements": [
          "I vil give mig en chance"
        ]
      }
    ],
    "note": "Ledsætningens \"altid\" skal stå foran det finitte verbum, og \"chance\" er et en-ord, der her kræver det ubestemte kendeord \"en\"."
  },
  {
    "id": "ansoegning-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Afsnit til en ansøgning",
    "original": "Jeg søger optagelse på uddannelsen, fordi jeg gennem mit arbejde har opdaget, at jeg brænder for at løse komplekse problemer sammen med andre. I mit nuværende job har jeg ansvar for flere projekt, som kræver både struktur og kreativitet. Jeg er overbevist om, at uddannelsen vil give mig de værktøjer, jeg mangler for at tage næste skridt i min karriere. Selvom jeg ikke har en traditionel baggrund inden for faget, tror jeg på, at min praktiske erfaring vejer tungt. Jeg håber, du vil give min ansøgning en grundig vurdering, og jeg ser frem til at blive indkaldt til en samtale.",
    "issues": [
      {
        "type": "quantifier",
        "target": "har jeg ansvar for flere projekt",
        "accepted_replacements": [
          "har jeg ansvar for flere projekter"
        ]
      },
      {
        "type": "register",
        "target": "Jeg håber, du vil give min ansøgning en grundig vurdering",
        "accepted_replacements": [
          "Jeg håber, I vil give min ansøgning en grundig vurdering"
        ]
      }
    ],
    "note": "\"flere\" kræver et flertalsnavneord (\"projekter\"), og tiltaleformen til uddannelsen/optagelsesudvalget skal være høflig flertalsform (\"I\"), ikke \"du\"."
  },
  {
    "id": "ansoegning-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Afsnit til en ansøgning",
    "original": "Min beslutning om at søge denne stilling udspringer af en stigende interesse for at arbejde med komplekse analyseopgaver i en organisation, hvor resultaterne reelt gør en forskel. Gennem de seneste fem år har jeg opbygget en solid erfaring inden for dataanalyse, og jeg forvente, at denne baggrund vil gøre mig i stand til hurtigt at sætte mig ind i jeres arbejdsmetoder. I min nuværende stilling har jeg stået i spidsen for flere projekt, der krævede tæt samarbejde med afdelinger, jeg ellers ikke arbejdede med til daglig. Selvom min uddannelsesmæssige baggrund afviger lidt fra den typiske profil til stillingen, mener jeg, at min praktiske tilgang og min evne til at tilpasse mig nye sammenhænge opvejer dette. Jeg vil sætte stor pris på muligheden for at uddybe mine kvalifikationer ved en samtale, og jeg ser frem til at høre fra jer.",
    "issues": [
      {
        "type": "agreement",
        "target": "jeg forvente, at denne baggrund vil gøre mig i stand til",
        "accepted_replacements": [
          "jeg forventer, at denne baggrund vil gøre mig i stand til"
        ]
      },
      {
        "type": "quantifier",
        "target": "jeg stået i spidsen for flere projekt, der krævede",
        "accepted_replacements": [
          "jeg stået i spidsen for flere projekter, der krævede"
        ]
      }
    ],
    "note": "Kræver en finit nutidsform (\"forventer\") frem for navneform, og \"flere\" kræver et flertalsnavneord (\"projekter\")."
  },
  {
    "id": "kommune-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Kommunal besked",
    "original": "Hej. Jeg skriver, fordi jeg mangler svar på min ansøgning om boligstøtte, som jeg sendte for tre uger siden. Jeg har ringet flere gange, men ingen svare klart på, hvornår jeg får svar. Kan I se på sagen snart, fordi jeg betaler ikke huslejen til tiden uden støtten.",
    "issues": [
      {
        "type": "agreement",
        "target": "men ingen svare klart på, hvornår jeg får svar",
        "accepted_replacements": [
          "men ingen svarer klart på, hvornår jeg får svar"
        ]
      },
      {
        "type": "word_order",
        "target": "fordi jeg betaler ikke huslejen til tiden",
        "accepted_replacements": [
          "fordi jeg ikke betaler huslejen til tiden"
        ]
      }
    ],
    "note": "\"ingen\" kræver en finit verbalform (\"svarer\"), og ledsætningens \"ikke\" skal stå foran det finitte verbum."
  },
  {
    "id": "kommune-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Kommunal besked",
    "original": "Kære sagsbehandler. Jeg skriver angående min ansøgning om en vuggestueplads til min søn, som fylder et år i næste måned. Jeg sendte ansøgningen i god tid, men jeg bliver nødt til at skrive igen, fordi jeg har ikke hørt fra jer i tre uger. Min mand og jeg skal begge tilbage på arbejde snart, og vi er derfor meget afhængige af at få en plads hurtigt. Kan du oplyse, hvornår vi kan forvente svar, og om der er nogen ledige plads i vores område lige nu?",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi jeg har ikke hørt fra jer i tre uger",
        "accepted_replacements": [
          "fordi jeg ikke har hørt fra jer i tre uger"
        ]
      },
      {
        "type": "quantifier",
        "target": "om der er nogen ledige plads i vores område lige nu",
        "accepted_replacements": [
          "om der er nogen ledige pladser i vores område lige nu"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og \"nogen ledige\" kræver et flertalsnavneord (\"pladser\")."
  },
  {
    "id": "kommune-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Kommunal besked",
    "original": "Til Borgerservice. Jeg skriver for at klage over den afgørelse, jeg modtog den 12. september vedrørende min ansøgning om økonomisk friplads i daginstitutionen. Ifølge afgørelsen er min indkomst blevet beregnet på baggrund af sidste års lønsedler, men jeg har siden da skiftet job og tjener nu betydeligt mindre. Jeg er bekymret, fordi kommunen reagerer ikke hurtigt nok på min sag, selvom jeg har gjort opmærksom på den ændrede situation flere gange. Jeg har forsøgt at forklare dette per telefon, men sagsbehandleren fortalte mig, at jeg skulle indsende dokumentation igen, hvilket jeg allerede gøre for tre uger siden. Jeg forstår, at kommunen modtager mange ansøgning hver måned, men jeg mener stadig, at min sag burde have fået en hurtigere behandling, især fordi familiens økonomi er presset lige nu. Jeg beder derfor om, at min sag bliver genvurderet med udgangspunkt i mine nuværende lønoplysninger, som jeg vedlægger i denne henvendelse.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi kommunen reagerer ikke hurtigt nok på min sag",
        "accepted_replacements": [
          "fordi kommunen ikke reagerer hurtigt nok på min sag"
        ]
      },
      {
        "type": "agreement",
        "target": "hvilket jeg allerede gøre for tre uger siden",
        "accepted_replacements": [
          "hvilket jeg allerede gjorde for tre uger siden"
        ]
      },
      {
        "type": "quantifier",
        "target": "kommunen modtager mange ansøgning hver måned",
        "accepted_replacements": [
          "kommunen modtager mange ansøgninger hver måned"
        ]
      }
    ],
    "note": "Retter ledsætningens ordstilling (\"ikke\" foran det finitte verbum), kræver datid (\"gjorde\") frem for navneform, og \"mange\" kræver et flertalsnavneord (\"ansøgninger\")."
  },
  {
    "id": "mening-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Kort meningstilkendegivelse",
    "original": "Jeg synes, at vores by mangler flere cykelstier. Mange mennesker cykler hver dag, men vejene er ikke sikre nok, fordi bilerne kører ikke langsomt nok forbi cyklisterne. Der sker allerede mange ulykke hvert år på de samme veje, og kommunen burde investere mere i cykelstier.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi bilerne kører ikke langsomt nok forbi cyklisterne",
        "accepted_replacements": [
          "fordi bilerne ikke kører langsomt nok forbi cyklisterne"
        ]
      },
      {
        "type": "quantifier",
        "target": "Der sker allerede mange ulykke hvert år",
        "accepted_replacements": [
          "Der sker allerede mange ulykker hvert år"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og \"mange\" kræver et flertalsnavneord (\"ulykker\")."
  },
  {
    "id": "mening-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Kort meningstilkendegivelse",
    "original": "Jeg mener, at flere arbejdspladser burde tilbyde mere fleksibilitet omkring hjemmearbejde. Mange medarbejdere er faktisk mere produktive derhjemme, fordi de forstyrres ikke af kolleger hele tiden. Samtidig er der selvfølgelig ulemper, for eksempel at nogle savne den sociale kontakt på kontoret. Jeg tror dog, at løsningen ligger i en fornuftig balance, hvor medarbejderne selv kan vælge, hvor mange dage de arbejder hjemmefra. Ledelsen bør i hvert fald lytte til medarbejdernes ønsker, i stedet for blot at indføre regler ovenfra.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi de forstyrres ikke af kolleger hele tiden",
        "accepted_replacements": [
          "fordi de ikke forstyrres af kolleger hele tiden"
        ]
      },
      {
        "type": "agreement",
        "target": "at nogle savne den sociale kontakt på kontoret",
        "accepted_replacements": [
          "at nogle savner den sociale kontakt på kontoret"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og \"nogle\" som flertalssubjekt kræver en finit verbalform (\"savner\")."
  },
  {
    "id": "mening-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Kort meningstilkendegivelse",
    "original": "Debatten om brugen af kunstig intelligens i folkeskolen er blusset op igen for nylig, og jeg mener, at vi som samfund har brug for en mere nuanceret samtale om emnet. På den ene side kan værktøjerne utvivlsomt støtte elever, der har svært ved at skrive lange tekster, ved at give hurtig og konkret feedback. Det er klart, at teknologien fungerer ikke perfekt endnu, men den udvikler sig hurtigt. Flere lærere har allerede oplevet mange udfordring med elever, der afleverer opgaver, de tydeligvis ikke forstår selv. Jeg tror ikke, at løsningen er et forbud, for det vil blot flytte brugen uden for skolens kontrol. I stedet bør skolerne investere i at undervise eleverne i, hvordan de bruger teknologien ansvarligt og kritisk. Hvis vi ikke handler nu, risikerer vi, at en hel generation mangle grundlæggende skrivefærdigheder om ti år.",
    "issues": [
      {
        "type": "word_order",
        "target": "Det er klart, at teknologien fungerer ikke perfekt endnu",
        "accepted_replacements": [
          "Det er klart, at teknologien ikke fungerer perfekt endnu"
        ]
      },
      {
        "type": "quantifier",
        "target": "Flere lærere har allerede oplevet mange udfordring med elever",
        "accepted_replacements": [
          "Flere lærere har allerede oplevet mange udfordringer med elever"
        ]
      },
      {
        "type": "agreement",
        "target": "at en hel generation mangle grundlæggende skrivefærdigheder om ti år",
        "accepted_replacements": [
          "at en hel generation mangler grundlæggende skrivefærdigheder om ti år"
        ]
      }
    ],
    "note": "Retter ledsætningens ordstilling (\"ikke\" foran det finitte verbum), kræver et flertalsnavneord efter \"mange\" (\"udfordringer\"), og kræver en finit nutidsform (\"mangler\") frem for navneform."
  },
  {
    "id": "begivenhed-b1-01",
    "level": "B1",
    "mode": "edit_text",
    "context": "Begivenhedsbeskrivelse",
    "original": "I denne weekend holder vi sommerfest i gården for alle beboere. Festen starter klokken 14 og fortsætter til sent, fordi vi har ikke planlagt et præcist sluttidspunkt endnu. Vi har allerede mange mad klar til festen, og der vil også være musik og lege til børnene. Alle er velkomne, og man behøver ikke tilmelde sig på forhånd.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi vi har ikke planlagt et præcist sluttidspunkt endnu",
        "accepted_replacements": [
          "fordi vi ikke har planlagt et præcist sluttidspunkt endnu"
        ]
      },
      {
        "type": "quantifier",
        "target": "Vi har allerede mange mad klar til festen",
        "accepted_replacements": [
          "Vi har allerede meget mad klar til festen"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og \"mad\" er et utalleligt stofnavneord, der tager \"meget\", ikke \"mange\"."
  },
  {
    "id": "begivenhed-b2-01",
    "level": "B2",
    "mode": "edit_text",
    "context": "Begivenhedsbeskrivelse",
    "original": "Til efteråret afholder foreningen sin årlige kulturaften i forsamlingshuset, og alle i lokalområdet er inviteret til at deltage. Aftenen byder på musik, korte foredrag og smagsprøver fra lokale producenter, som gerne vil præsentere deres produkt for et bredere publikum. Sidste år deltog der over hundrede gæst, og vi håber, at endnu flere finder vej til arrangementet i år. Der er gratis adgang, men vi beder om tilmelding senest en uge før, fordi vi skal ikke løbe tør for mad og drikke. Kontakt gerne bestyrelsen, hvis du har spørgsmål om arrangementet.",
    "issues": [
      {
        "type": "agreement",
        "target": "deres produkt for et bredere publikum",
        "accepted_replacements": [
          "deres produkter for et bredere publikum"
        ]
      },
      {
        "type": "quantifier",
        "target": "Sidste år deltog der over hundrede gæst",
        "accepted_replacements": [
          "Sidste år deltog der over hundrede gæster"
        ]
      },
      {
        "type": "word_order",
        "target": "fordi vi skal ikke løbe tør for mad og drikke",
        "accepted_replacements": [
          "fordi vi ikke skal løbe tør for mad og drikke"
        ]
      }
    ],
    "note": "Flertalssubjektet \"producenter\"/\"deres\" kræver et flertalsnavneord (\"produkter\"), \"hundrede\" kræver et flertalsnavneord (\"gæster\"), og ledsætningens \"ikke\" skal stå foran det finitte verbum."
  },
  {
    "id": "begivenhed-c1-01",
    "level": "C1",
    "mode": "edit_text",
    "context": "Begivenhedsbeskrivelse",
    "original": "Byrådet indbyder i den forbindelse alle interesserede borgere til den officielle indvielse af det nye bibliotek, som finder sted fredag den 14. i næste måned klokken 16. Arrangementet markerer afslutningen på et renoveringsprojekt, der har stå på i næsten to år, og som har involveret både arkitekter, håndværkere og frivillige fra lokalområdet. Dagen byder på en kort tale fra borgmesteren, en rundvisning i de nye lokaler samt let forplejning i foyeren. Biblioteket har desuden fået mange ny funktion, heriblandt et stillerum, et medieværksted og et større børneområde med plads til oplæsning. Byrådet opfordrer alle til at møde talstærkt op, da arrangementet markerer en vigtig milepæl for hele kommunen. Arrangementet gennemføres, selvom vejrudsigten er ikke helt afklaret endnu. Der kræves ikke tilmelding, men borgere, som ønsker en rundvisning på tegnsprog, bedes henvende sig til biblioteket senest tre dage før arrangementet.",
    "issues": [
      {
        "type": "agreement",
        "target": "et renoveringsprojekt, der har stå på i næsten to år",
        "accepted_replacements": [
          "et renoveringsprojekt, der har stået på i næsten to år"
        ]
      },
      {
        "type": "quantifier",
        "target": "Biblioteket har desuden fået mange ny funktion",
        "accepted_replacements": [
          "Biblioteket har desuden fået mange nye funktioner"
        ]
      },
      {
        "type": "word_order",
        "target": "Arrangementet gennemføres, selvom vejrudsigten er ikke helt afklaret endnu.",
        "accepted_replacements": [
          "Arrangementet gennemføres, selvom vejrudsigten ikke er helt afklaret endnu."
        ]
      }
    ],
    "note": "Kræver førnutidens tillægsform (\"stået\") efter \"har\", et flertalsnavneord og tillægsord efter \"mange\" (\"nye funktioner\"), og ledsætningens \"ikke\" foran det finitte verbum."
  },
  {
    "id": "skole-b1-02",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære lærer. Jeg skriver, fordi min søn har glemt sin regnebog derhjemme to gange i denne uge. Han lover, at han kommer ikke i skole uden den i morgen. Jeg har også bedt ham om at pakke tasken om aftenen, så han altid have den klar. Tak for jeres tålmodighed.",
    "issues": [
      {
        "type": "word_order",
        "target": "at han kommer ikke i skole uden den i morgen",
        "accepted_replacements": [
          "at han ikke kommer i skole uden den i morgen"
        ]
      },
      {
        "type": "agreement",
        "target": "så han altid have den klar",
        "accepted_replacements": [
          "så han altid har den klar"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og ledsætningen kræver en finit nutidsform (\"har\"), ikke navneform."
  },
  {
    "id": "skole-b1-03",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære skolebibliotek. Min søn kan ikke finde sin bog, som han lånte for to uger siden, og han tror, den ligger stadig i skolen. Han sagde, at han lægge den i sin taske i fredags, men den er der ikke mere. Vi har også to andre bog derhjemme, som snart skal afleveres.",
    "issues": [
      {
        "type": "agreement",
        "target": "at han lægge den i sin taske i fredags",
        "accepted_replacements": [
          "at han lagde den i sin taske i fredags"
        ]
      },
      {
        "type": "quantifier",
        "target": "Vi har også to andre bog derhjemme",
        "accepted_replacements": [
          "Vi har også to andre bøger derhjemme"
        ]
      }
    ],
    "note": "Et bestemt tidspunkt (\"i fredags\") kræver datid (\"lagde\"), og talordet \"to\" kræver et flertalsnavneord (\"bøger\")."
  },
  {
    "id": "skole-b1-04",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære kontaktlærer. Jeg kan desværre ikke komme til forældresamtalen på torsdag, fordi jeg arbejde til sent den dag. Kan vi finde et andet tidspunkt i næste uge? Min mand kan måske komme i mit sted, hvis du synes, det er okay. Vi har mange spørgsmål om vores søns udvikling i denne semester.",
    "issues": [
      {
        "type": "agreement",
        "target": "fordi jeg arbejde til sent den dag",
        "accepted_replacements": [
          "fordi jeg arbejder til sent den dag"
        ]
      },
      {
        "type": "article",
        "target": "i denne semester",
        "accepted_replacements": [
          "i dette semester"
        ]
      }
    ],
    "note": "Ledsætningen kræver en finit nutidsform (\"arbejder\"), og \"semester\" er et et-ord, der kræver \"dette\", ikke \"denne\"."
  },
  {
    "id": "skole-b1-05",
    "level": "B1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære skolesekretær. Jeg vil gerne bestille skolebilleder til min datter, men jeg kan ikke finde blanketten, fordi jeg har ikke set den, siden I sendte den. Min datter tror, hun smide den ud ved en fejl. Kan I sende en ny blanket, eller skal jeg bestille den online i stedet?",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi jeg har ikke set den, siden I sendte den",
        "accepted_replacements": [
          "fordi jeg ikke har set den, siden I sendte den"
        ]
      },
      {
        "type": "agreement",
        "target": "Min datter tror, hun smide den ud ved en fejl",
        "accepted_replacements": [
          "Min datter tror, hun smed den ud ved en fejl"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og en afsluttet handling i fortiden kræver datid (\"smed\"), ikke navneform."
  },
  {
    "id": "skole-b2-02",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære klasselærer. Jeg skriver, fordi min søn for nylig har fortalt, at han tit bliver drillet af et par klassekammerater i frikvartererne. Han har ikke sagt noget før nu, fordi han er bange for, at det skulle blive værre. Jeg forstår godt, at I har mange elev at holde styr på i sådan en stor klasse, men jeg håber, I kan holde lidt ekstra øje med situationen de næste par uger. Kan du fortælle mig, om du bemærket noget, og om skolen har en fast procedure for den slags sager?",
    "issues": [
      {
        "type": "quantifier",
        "target": "at I har mange elev at holde styr på",
        "accepted_replacements": [
          "at I har mange elever at holde styr på"
        ]
      },
      {
        "type": "tense",
        "target": "om du bemærket noget",
        "accepted_replacements": [
          "om du har bemærket noget"
        ]
      }
    ],
    "note": "\"mange\" kræver et flertalsnavneord (\"elever\"), og førnutid kræver hjælpeverbet \"har\" (\"har bemærket\")."
  },
  {
    "id": "skole-b2-03",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære SFO. Vores datter skal til lægen tirsdag eftermiddag, så hun bliver hentet klokken 14 i stedet for klokken 16 som normalt. Min mand henter hende denne gang, fordi jeg arbejder langt væk og kan ikke nå det i tide. Kan I venligst notere det i jeres system, så personalet har besked, når han kommer. Vi vil også gerne vide, om hun skal medbringe noget særlig udstyr til næste uges svømmetur, eller om skolen sørger for håndklæder.",
    "issues": [
      {
        "type": "word_order",
        "target": "fordi jeg arbejder langt væk og kan ikke nå det i tide",
        "accepted_replacements": [
          "fordi jeg arbejder langt væk og ikke kan nå det i tide"
        ]
      },
      {
        "type": "agreement",
        "target": "om hun skal medbringe noget særlig udstyr",
        "accepted_replacements": [
          "om hun skal medbringe noget særligt udstyr"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum i den anden sætningsdel, og tillægsordet skal bøjes i intetkøn (\"særligt\") foran et-ordet \"udstyr\"."
  },
  {
    "id": "skole-b2-04",
    "level": "B2",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Kære lærer. Jeg skriver angående den skriftlige prøve, som ligger i næste uge. Vores familie skal til en bisættelse i udlandet samme dag, og vi kan desværre ikke ændre rejseplanerne. Min datter er meget ked af at gå glip af prøven, fordi hun forberedt sig grundigt de sidste par uger. Hun har også øvet med en ven, som går i en anden klasser. Kunne hun eventuelt tage prøven en anden dag, eller findes der en anden løsning? Jeg håber, du kan hjælpe os hurtigt.",
    "issues": [
      {
        "type": "tense",
        "target": "fordi hun forberedt sig grundigt de sidste par uger",
        "accepted_replacements": [
          "fordi hun har forberedt sig grundigt de sidste par uger"
        ]
      },
      {
        "type": "agreement",
        "target": "en ven, som går i en anden klasser",
        "accepted_replacements": [
          "en ven, som går i en anden klasse"
        ]
      }
    ],
    "note": "Førnutid kræver hjælpeverbet \"har\" (\"har forberedt\"), og ental \"en\" kræver et ental navneord (\"klasse\"), ikke flertal."
  },
  {
    "id": "skole-c1-02",
    "level": "C1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Til skolens ledelse. Jeg henvender mig, fordi jeg gennem det seneste halve år har oplevet, at kommunikationen omkring min søns specialundervisning har være mangelfuld. Vi blev i foråret lovet en handleplan inden sommerferien, men vi har endnu ikke modtaget noget skriftligt materiale. Mange gang har jeg forsøgt at kontakte den ansvarlige lærer, men beskeder bliver ikke besvaret, og telefonopkald går ofte til en telefonsvarer. Min søn har desuden fortalt, at han nogle gange glemmer tage sine hjælpemidler med hjem, fordi personalet ikke minder ham om det konsekvent. Jeg forstår, at ressourcerne er begrænsede, men jeg mener stadig, at en elev med særlige behov bør have en fast kontaktperson. Jeg beder derfor om et møde snarest muligt, hvor vi sammen kan lægge en klar og skriftlig plan for resten af skoleåret.",
    "issues": [
      {
        "type": "agreement",
        "target": "kommunikationen omkring min søns specialundervisning har være mangelfuld",
        "accepted_replacements": [
          "kommunikationen omkring min søns specialundervisning har været mangelfuld"
        ]
      },
      {
        "type": "quantifier",
        "target": "Mange gang har jeg forsøgt at kontakte den ansvarlige lærer",
        "accepted_replacements": [
          "Mange gange har jeg forsøgt at kontakte den ansvarlige lærer"
        ]
      },
      {
        "type": "infinitive_marker",
        "target": "han nogle gange glemmer tage sine hjælpemidler med hjem",
        "accepted_replacements": [
          "han nogle gange glemmer at tage sine hjælpemidler med hjem"
        ]
      }
    ],
    "note": "Kræver førnutidens tillægsform (\"været\") efter \"har\", \"mange\" kræver den uregelmæssige flertalsform \"gange\" (ikke \"gang\"), og \"glemmer\" kræver infinitivmærket \"at\" foran det følgende udsagnsord."
  },
  {
    "id": "skole-c1-03",
    "level": "C1",
    "mode": "edit_text",
    "context": "Mail til en skole",
    "original": "Til skolens administration. Jeg skriver i forbindelse med min søns kommende skift til jeres skole, som finder sted, når vi flytter til kommunen ved starten af næste skoleår. Han går i 6. klasse på sin nuværende skole, hvor han klarer sig godt i dansk og matematik. Vi har brug for, at hans karakterer og eventuelle udtalelser fra lærerne videresendes i god tid, og vi håber, de kan sende det hurtigst muligt. Min søn er naturligvis lidt nervøs for at skifte skole midt i et skoleforløb, men han glæder sig til at møde nye klassekammerater og prøve nye fag, som hans nuværende skole ikke tilbyde. Vi vil gerne høre, om det er muligt at besøge skolen, inden vi flytte herhen permanent, så han kan møde sin kommende klasselærer før august.",
    "issues": [
      {
        "type": "reference",
        "target": "vi håber, de kan sende det hurtigst muligt",
        "accepted_replacements": [
          "vi håber, de kan sende dem hurtigst muligt"
        ]
      },
      {
        "type": "agreement",
        "target": "som hans nuværende skole ikke tilbyde",
        "accepted_replacements": [
          "som hans nuværende skole ikke tilbyder"
        ]
      },
      {
        "type": "agreement",
        "target": "inden vi flytte herhen permanent",
        "accepted_replacements": [
          "inden vi flytter herhen permanent"
        ]
      }
    ],
    "note": "\"det\" kan ikke henvise til et flertalsled (\"karakterer og udtalelser fra lærerne\"); det kræver \"dem\". Begge ledsætninger kræver desuden en finit nutidsform (\"tilbyder\", \"flytter\"), ikke navneform."
  },
  {
    "id": "udlejer-b1-02",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Hej. Vaskemaskinen i kælderen er gået i stykker igen, og den larmer meget, når den kører. Jeg har prøvet at bruge den to gange i denne uge, men den stoppe midt i vasken begge gange. Vi har også bemærket en anden problem med tørretumbleren. Kan du sende en reparatør snart?",
    "issues": [
      {
        "type": "agreement",
        "target": "men den stoppe midt i vasken begge gange",
        "accepted_replacements": [
          "men den stopper midt i vasken begge gange"
        ]
      },
      {
        "type": "article",
        "target": "Vi har også bemærket en anden problem med tørretumbleren",
        "accepted_replacements": [
          "Vi har også bemærket et andet problem med tørretumbleren"
        ]
      }
    ],
    "note": "Ledsætningen kræver en finit nutidsform (\"stopper\"), og \"problem\" er et et-ord, der kræver \"et andet\", ikke \"en anden\"."
  },
  {
    "id": "udlejer-b1-03",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Hej. Jeg vil gerne spørge, om jeg må male en væg i stuen, fordi farven er meget gammel og falmet. Jeg lover, at jeg male den tilbage til den oprindelige farve, hvis jeg flytter igen. Jeg vil også gerne sætte nogle hylde op i soveværelset. Må jeg det, eller skal jeg spørge først?",
    "issues": [
      {
        "type": "agreement",
        "target": "Jeg lover, at jeg male den tilbage",
        "accepted_replacements": [
          "Jeg lover, at jeg maler den tilbage"
        ]
      },
      {
        "type": "quantifier",
        "target": "Jeg vil også gerne sætte nogle hylde op i soveværelset",
        "accepted_replacements": [
          "Jeg vil også gerne sætte nogle hylder op i soveværelset"
        ]
      }
    ],
    "note": "Ledsætningen kræver en finit nutidsform (\"maler\"), og \"nogle\" kræver et flertalsnavneord (\"hylder\")."
  },
  {
    "id": "udlejer-b1-04",
    "level": "B1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Hej. Jeg er flyttet ind i lejlighed 4 for en uge siden, og jeg har ikke fået at vide, hvilken parkeringsplads der er min. Min nabo sagde, at pladserne er ikke nummereret, men at der plejer at være en fast aftale. Der står desværre to bil på min plads lige nu. Kan du fortælle mig, hvor jeg skal parkere min bil?",
    "issues": [
      {
        "type": "word_order",
        "target": "at pladserne er ikke nummereret",
        "accepted_replacements": [
          "at pladserne ikke er nummereret"
        ]
      },
      {
        "type": "quantifier",
        "target": "Der står desværre to bil på min plads lige nu",
        "accepted_replacements": [
          "Der står desværre to biler på min plads lige nu"
        ]
      }
    ],
    "note": "Ledsætningens \"ikke\" skal stå foran det finitte verbum, og talordet \"to\" kræver et flertalsnavneord (\"biler\")."
  },
  {
    "id": "udlejer-b2-02",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver, fordi der er kommet en fugtplet på loftet i soveværelset, som bliver større for hver uge, der går. Jeg tror, det kommer fra taget, men jeg er ikke sikker, fordi jeg har ikke adgang til loftsrummet selv. Vi har også bemærket, at der trækker koldt fra vinduet i stuen, selvom det er lukket helt. Kan du sende en håndværker ud for at se på begge ting, gerne inden det bliver rigtig koldt? Vi vil sætte pris på et hurtigt svar.",
    "issues": [
      {
        "type": "reference",
        "target": "Jeg tror, det kommer fra taget",
        "accepted_replacements": [
          "Jeg tror, den kommer fra taget"
        ]
      },
      {
        "type": "word_order",
        "target": "fordi jeg har ikke adgang til loftsrummet selv",
        "accepted_replacements": [
          "fordi jeg ikke har adgang til loftsrummet selv"
        ]
      }
    ],
    "note": "\"fugtplet\" er et en-ord og skal henvises til med \"den\", ikke \"det\", og ledsætningens \"ikke\" skal stå foran det finitte verbum."
  },
  {
    "id": "udlejer-b2-03",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver for at opsige min lejlighed med virkning fra udgangen af næste måned, som aftalt i kontrakten. Jeg vil gerne aftale en dato for det afsluttende syn, så vi kan gennemgå lejlighedens stand sammen. Jeg har boet her i næsten fire år, og jeg har også fået malet to værelse sidste år på egen regning. Er der særlig krav til rengøring, eller er det nok, at jeg gør rent selv inden fraflytning? Jeg hører gerne fra dig snarest, så vi kan planlægge det videre forløb.",
    "issues": [
      {
        "type": "quantifier",
        "target": "jeg har også fået malet to værelse sidste år",
        "accepted_replacements": [
          "jeg har også fået malet to værelser sidste år"
        ]
      },
      {
        "type": "agreement",
        "target": "Er der særlig krav til rengøring",
        "accepted_replacements": [
          "Er der særlige krav til rengøring"
        ]
      }
    ],
    "note": "Talordet \"to\" kræver et flertalsnavneord (\"værelser\"), og flertalsnavneordet \"krav\" kræver den bøjede flertalsform af tillægsordet (\"særlige\")."
  },
  {
    "id": "udlejer-b2-04",
    "level": "B2",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver angående haven bag huset, som flere beboere bruger til at grille og hygge om sommeren. For nylig har en af naboerne sat sine egne møbler derud og fortæller de andre, at området nu er hans private plads. Jeg mener ikke, at det er rimeligt, fordi haven altid har være fælles for alle i ejendommen. Jeg har prøvet at tale med ham selv, men han lytter ikke til mine argument. Kunne du måske sende en fælles besked til alle beboere om, hvordan haven skal bruges fremover?",
    "issues": [
      {
        "type": "agreement",
        "target": "fordi haven altid har være fælles for alle i ejendommen",
        "accepted_replacements": [
          "fordi haven altid har været fælles for alle i ejendommen"
        ]
      },
      {
        "type": "quantifier",
        "target": "men han lytter ikke til mine argument",
        "accepted_replacements": [
          "men han lytter ikke til mine argumenter"
        ]
      }
    ],
    "note": "Førnutid kræver tillægsformen \"været\" efter \"har\", og \"mine\" kræver et flertalsnavneord (\"argumenter\")."
  },
  {
    "id": "udlejer-c1-02",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver i anledning af den varslede huslejestigning, som jeg modtog besked om den 2. i denne måned. Ifølge beskeden skyldes stigningen blandt andet renoveringen af facaden, og der er angiveligt blevet brugt mange million kroner på arbejdet. Jeg forstår godt, at renoveringer koster penge, men jeg synes ikke, at beboerne er blevet tilstrækkeligt informeret, fordi vi modtog ikke nogen skriftlig begrundelse før selve opkrævningen. Jeg vil derfor bede om en mere detaljeret opgørelse, så jeg kan vurdere, om stigningen er rimelig i forhold til lejelovens regler. Jeg har desuden bemærket, at flere af mine naboer har modtage samme brev med forskellige beløb, hvilket undrer mig noget. Hvis det ikke er muligt at fremlægge en klar begrundelse inden for fjorten dage, overvejer jeg at kontakte huslejenævnet for en vurdering af sagen.",
    "issues": [
      {
        "type": "quantifier",
        "target": "der er angiveligt blevet brugt mange million kroner på arbejdet",
        "accepted_replacements": [
          "der er angiveligt blevet brugt mange millioner kroner på arbejdet"
        ]
      },
      {
        "type": "word_order",
        "target": "fordi vi modtog ikke nogen skriftlig begrundelse før selve opkrævningen",
        "accepted_replacements": [
          "fordi vi ikke modtog nogen skriftlig begrundelse før selve opkrævningen"
        ]
      },
      {
        "type": "agreement",
        "target": "flere af mine naboer har modtage samme brev med forskellige beløb",
        "accepted_replacements": [
          "flere af mine naboer har modtaget samme brev med forskellige beløb"
        ]
      }
    ],
    "note": "\"mange\" kræver den uregelmæssige flertalsform \"millioner\", ledsætningens \"ikke\" skal stå foran det finitte verbum (\"ikke modtog\"), og førnutid kræver tillægsformen \"modtaget\" efter \"har\"."
  },
  {
    "id": "udlejer-c1-03",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver for at høre, om det er muligt at fremleje min lejlighed i en periode på seks måneder, da jeg skal arbejde i udlandet i forbindelse med et projekt hos min arbejdsgiver. Jeg har allerede fundet en mulig fremlejer gennem en kollega, som har god erfaring med at bo alene og altid har betale sin husleje til tiden i sin nuværende bolig. Jeg har talt med flere ven om sagen, og de synes, det lyder som en god løsning. Jeg er naturligvis indstillet på, at den endelige beslutning ligger hos dig, og jeg vil gerne sende relevante papirer, hvis det ønskes. Det er vigtigt for mig, at overgangen foregår ordentligt, fordi jeg gerne vil vende tilbage til samme lejlighed, når projektet er afsluttet. Kunne vi aftale et møde i den kommende uge for at gennemgå detaljerne, og kunne du samtidig oplyse, om der er særlig papirarbejde, jeg skal udfylde på forhånd?",
    "issues": [
      {
        "type": "agreement",
        "target": "altid har betale sin husleje til tiden",
        "accepted_replacements": [
          "altid har betalt sin husleje til tiden"
        ]
      },
      {
        "type": "quantifier",
        "target": "Jeg har talt med flere ven om sagen",
        "accepted_replacements": [
          "Jeg har talt med flere venner om sagen"
        ]
      },
      {
        "type": "agreement",
        "target": "om der er særlig papirarbejde, jeg skal udfylde på forhånd",
        "accepted_replacements": [
          "om der er særligt papirarbejde, jeg skal udfylde på forhånd"
        ]
      }
    ],
    "note": "Førnutid kræver tillægsformen \"betalt\" efter \"har\", \"flere\" kræver et flertalsnavneord (\"venner\"), og et-ordet \"papirarbejde\" kræver tillægsordets intetkønsform (\"særligt\")."
  },
  {
    "id": "udlejer-c1-04",
    "level": "C1",
    "mode": "edit_text",
    "context": "Besked til en udlejer",
    "original": "Kære udlejer. Jeg skriver, fordi jeg i sidste uge opdagede, at der havde være nogen inde i min lejlighed, mens jeg var på arbejde, uden at jeg var blevet informeret på forhånd. Ifølge lejekontrakten skal jeg varsles mindst 24 timer før et planlagt besøg, medmindre der er tale om en akut situation. Jeg forstår godt, at der nogle gange kan opstå situation, som kræver hurtig handling, men jeg vil alligevel bede om en forklaring på, hvem der har været inde, og hvorfor jeg ikke blev kontaktet. Jeg synes ikke, at det er i orden, fordi jeg kunne ikke forberede mig på besøget. Jeg sætter stor pris på et godt forhold mellem os, men denne episode har gjort mig usikker på, om min ret til privatliv bliver respekteret. Jeg håber, vi kan finde en løsning, der sikrer, at lignende situationer varsles korrekt fremover.",
    "issues": [
      {
        "type": "agreement",
        "target": "der havde være nogen inde i min lejlighed",
        "accepted_replacements": [
          "der havde været nogen inde i min lejlighed"
        ]
      },
      {
        "type": "quantifier",
        "target": "der nogle gange kan opstå situation, som kræver hurtig handling",
        "accepted_replacements": [
          "der nogle gange kan opstå situationer, som kræver hurtig handling"
        ]
      },
      {
        "type": "word_order",
        "target": "fordi jeg kunne ikke forberede mig på besøget",
        "accepted_replacements": [
          "fordi jeg ikke kunne forberede mig på besøget"
        ]
      }
    ],
    "note": "Pluskvamperfektum kræver tillægsformen \"været\" efter \"havde\", \"situation\" skal stå i flertal (\"situationer\") i denne sammenhæng, og ledsætningens \"ikke\" skal stå foran det finitte verbum."
  }
];

  global.SKRIVEKONTROLLEN_DATA = {
    find_error: FIND_ERROR,
    comma: COMMA,
    sentence_boundary: SENTENCE_BOUNDARY,
    tense_consistency: TENSE_CONSISTENCY,
    reference: REFERENCE,
    edit_text: EDIT_TEXT,
    register: REGISTER
  };
})(typeof window !== 'undefined' ? window : globalThis);
