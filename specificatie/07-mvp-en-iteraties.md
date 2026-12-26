# 7. MVP en iteraties

## MVP 1 — lokale kern

- native desktop shell;
- SQLite;
- create/read/update/delete voor items;
- notes;
- taken;
- collecties;
- quick entry;
- basiszoek;
- trash/restore.

Acceptatie:

- app start op Linux;
- data blijft na herstart;
- een note/task wordt opgeslagen en gewijzigd;
- een deleted item kan worden hersteld;
- basiszoek geeft verwachte resultaten.

## MVP 2 — agenda

- events;
- dag/week/maandweergave;
- all-day events;
- locaties als tekst;
- herinneringen;
- basisrecurrence.

Acceptatie:

- event aanmaken/slepen indien onderdeel van UX;
- dag/week navigatie;
- recurring event wordt gegenereerd;
- timezone/DST-test op basisdatum.

## MVP 3 — triage en personal workflows

- status NOW/LATER/DONE of equivalente UI;
- dashboard;
- scheduled/due dates;
- mini-calendar;
- detailpaneel;
- keyboard navigation.

## Iteratie: smart collecties en advanced search

- structured filters;
- saved searches;
- meerdere criteria;
- handmatige + slimme collecties.

## Iteratie: communicatie

- contacten;
- e-mailaccounts;
- mailadapters;
- tasks/requests/invites;
- attachments.

Deze scope wordt pas gestart na een aparte threat/dataarchitectuur review.

## Iteratie: sync/deling

- sync protocol/API;
- conflict resolution;
- online/offline status;
- gedeelde collecties;
- multi-device.

## Iteratie: extensibility

- plugin API;
- import/export;
- API voor externe apps;
- third-party adapters.

## Legacy migratie-uitbreiding

Onderzoek in aparte fase:

- welke oude dataformats uitleesbaar zijn;
- rechten/licentie;
- oude datums/timezones;
- recurrence/conversion;
- attachments;
- sharing data;
- testmigratie naar een nieuwe database.

Gegevens moeten worden geëxporteerd/omgezet in een toolingproces, niet door het
nieuwe app direct afhankelijk te maken van oude Chandler-runtime.

Historische overgangsprocedures kunnen als vereistenbron worden gebruikt:

- .ics-import voor agenda-/kalenderdata;
- export van notes/events naar .ics;
- app-specifieke `.chex`-data als legacy backup/herstelbron;
- upgrades die bestaande data detecteren en de gebruiker laten herladen;
- .chex-import moet met de nieuwe database worden gemigreerd via gecontroleerde
  tooling met preview, validatie en herstelpunt.
