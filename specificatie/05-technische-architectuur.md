# 5. Technische nieuwbouwarchitectuur

## Aanbevolen richting

- Tauri 2 met Rust backend + TypeScript/React UI voor een kleine native binary;
- of Electron + TypeScript/React als sneller ontwikkelbaar maar zwaarder alternatief;
- SQLite als lokale database;
- een aparte domein-/service-laag;
- repository/interfaces zodat synchronisatie later kan worden toegevoegd;
- platform native packages voor Linux eerst.

Technologiekeuze is een advies. Het bestaande document is geen
implementatievoorschrift.

## Architectuurlagen

```text
UI (React/native web)
  -> applicatie-services/commands
  -> repositories
  -> SQLite + systeemservices

Integraties (calendar/mail/sync)
  -> adapterinterfaces
  -> repositories
```

## Kernmodules

- `items`: create/update/delete/search;
- `tasks`;
- `events`;
- `recurrence`;
- `collections`;
- `triage`;
- `reminders`;
- `quick-entry`;
- `calendar-view`;
- `search`;
- `import-export`;
- `sync-adapters`.

Import/export moet naast iCalendar-export/import en app-specifieke backup in
expliciete adapters worden gemodelleerd. Het historische systeem gebruikte onder
meer `.ics` voor agenda-/itemuitwisseling en een `.chex`-bestand voor
app-specifieke data/back-up; deze formats zijn legacy-input en geen voorgeschreven
runtime-afhankelijkheid voor een nieuwe applicatie.

## Persistence

Gebruik SQLite met expliciete migrations.

Minimale tabellen:

- items;
- item_collections;
- collections;
- tasks;
- events;
- recurrence_rules;
- reminders;
- contacts indien in scope;
- sync metadata indien in scope;
- audit/change log voor undo en synchronisatie.

Opslagmodel moet soft delete, timestamps en UUID’s ondersteunen.

## API-grenzen

Gebruik commands als:

- `CreateItem`;
- `UpdateItem`;
- `DeleteItem`;
- `RestoreItem`;
- `CreateTask`;
- `UpdateTask`;
- `CreateEvent`;
- `UpdateEvent`;
- `CreateOccurrenceOverride`;
- `SearchItems`;
- `ApplyTriageStatus`.

UI-componenten mogen database en repositorylagen niet direct afweten waar dit
vermijdbaar is.

## Recurrence

Leg recurrence uit in een aparte module. Behandel:

- master event;
- gegenereerde occurrences;
- exceptions;
- edited occurrences;
- moved occurrences;
- future changes.

Daarna pas een UI-layer gebruiken om eventinstellingen te tonen.

## Reminder scheduler

- app opstartcontrole;
- OS notificatie;
- database/queue voor pending reminders;
- snooze;
- stabiliteit bij klok-/timezonewissels.

## Search

- SQLite FTS voor MVP indien platform ondersteunen;
- item index op title/body;
- structured filters apart;
- later externe zoekservice alleen indien nodig.

## Integratieprincipes

- geen directe UI-afhankelijkheid van oude Chandler mail/IMAP-code;
- protocols achter adapters;
- sync cursors/tokens apart van content;
- conflictmodel voor later.

Synchronisatieadapters moeten capabilities uitdrukken: lees-/schrijfondersteuning,
tweerichtingssync, view-only subscriptions, collection/publication-ondersteuning,
conflicten en attributen die niet gedeeld kunnen worden. Protocols zoals CalDAV
en iCalendar kunnen daarachter worden afgeschermd. Houd subscriptions en
publishing bij voorkeur als verschillende dataflows; automatische sync van één
bron impliceert niet dat alle abonnements-/subscription-relaties automatisch
worden gesynchroniseerd.

## Legacy-hergebruik

Onderzoek of oude data/schema/export bruikbaar is. Mogelijk hergebruik:

- concepten en workflows;
- natural-language/commandnamen;
- tests als requirements;
- iCalendar-achtige representaties.

Niet als directe runtime proberen te hergebruiken:

- Python 2 source;
- ChandlerDB;
- wxPython UI;
- Zope/Twisted-legacy integratie;
- oude native dependencies.
