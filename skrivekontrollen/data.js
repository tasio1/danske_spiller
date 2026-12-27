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
  }
];

  global.SKRIVEKONTROLLEN_DATA = {
    find_error: FIND_ERROR,
    comma: [],
    sentence_boundary: [],
    tense_consistency: [],
    reference: [],
    edit_text: [],
    register: []
  };
})(typeof window !== 'undefined' ? window : globalThis);
