# 1. Scope en productvisie

## Doel

Een nieuwe desktopapplicatie ontwikkelen die de kernwaarde van Chandler
behoudt: persoonlijke en projectinformatie kunnen worden vastgelegd, geordend,
gefilterd en in verschillende contexten worden bekeken.

De oude applicatie is referentie voor productconcepten en workflows. De nieuwe
applicatie is geen directe port van Python 2, wxPython, ChandlerDB of de oude
UI-frameworklaag.

## Primaire gebruikers

- gebruikers die taken, agenda en notes in één persoonlijke omgeving willen
  beheren;
- gebruikers die snel vrije tekst willen invoeren en daarna willen classificeren;
- gebruikers die taken en afspraken willen organiseren in collecties;
- eventueel teams die later gedeelde collecties of agenda-gegevens willen gebruiken.

## In scope voor een nieuwe MVP

- lokale aanmaak, wijziging, verwijdering en herstel van items;
- notes, taken en kalendergebeurtenissen;
- lijsten/collecties;
- zoeken en basisfilters;
- “quick entry” voor snelle invoering;
- Weergave in lijst, detail, taakoverzicht en kalender;
- lokale opslag in een moderne database;
- Linux als eerst platform.

## Uitbreidingsscope

- herinneringen en snooze;
- terugkerende afspraken;
- contactgegevens;
- e-mailintegratie;
- CalDAV/CardDAV;
- gedeelde collecties;
- synchronisatie tussen apparaten;
- import/export;
- plugins en extensies;
- offline/online conflictafhandeling;
- integratie met andere agenda- en taakbronnen.

## Buiten scope voor het eerste product

- een volledige compatibele recreatie van Chandler 1.0;
- ondersteuning van legacy ChandlerDB-data zonder aparte migratieanalyse;
- binary-compatibiliteit met oude plugins;
- ondersteuning van alle oude synchronisatieprotocols;
- een legacy Python 2-runtime binnen de nieuwe applicatie.

## Productprincipes

1. **Snel invoeren gaat vóór uitgebreide formulieren.**
2. **Een item moet in context bruikbaar zijn.** Notes, taken en events mogen
   in lijsten, een agenda of een collectie worden gevonden.
3. **Gebruikers kunnen organiseren zonder rigid typesysteem.**
4. **Lokale werking is leidend.** Netwerkfuncties mogen niet nodig zijn voor
   basisgebruik.
5. **Concepten blijven eenvoudig.** Oude overlap en interne repositorybegrippen
   moeten in de UX niet zichtbaar zijn als technische details.
6. **Gegevens zijn exporteerbaar en eigendom van de gebruiker.**

## Succescriteria MVP

- een gebruiker kan binnen drie acties een note, taak of afspraak toevoegen;
- een item is vindbaar via zoektekst;
- taken kunnen worden gefilterd op status/collection;
- gebeurtenissen kunnen in een dag-/weekweergave worden weergegeven;
- gegevens blijven na herstart beschikbaar;
- basisbewerkingen zijn undo/redo-waardig;
- de applicatie start betrouwbaar op ondersteunde Linux-distributies.
