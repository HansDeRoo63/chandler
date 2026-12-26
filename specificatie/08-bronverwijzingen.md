# 8. Bronverwijzingen

Deze specificatie is afgeleid uit het repository onder:

```text
/home/deroohans/chandler
```

Belangrijkste codebronnen:

- [chandler/parcels/osaf/pim/items.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/items.py)
  — abstract `ContentItem`, metadata, relaties en statusconcepten.
- [chandler/parcels/osaf/pim/tasks.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/tasks.py)
  — task stamping.
- [chandler/parcels/osaf/pim/notes.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/notes.py)
  — notitie-kind en iCalendar-extensies.
- [chandler/parcels/osaf/pim/calendar/Calendar.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/calendar/Calendar.py)
  — EventStamp, start/duration/all-day/location/recurrence.
- [chandler/parcels/osaf/pim/calendar/Recurrence.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/calendar/Recurrence.py)
  — recurrence rulesets.
- [chandler/parcels/osaf/pim/collections.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/collections.py)
  — indexen, collecties en setoperaties.
- [chandler/parcels/osaf/pim/triage.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/triage.py)
  — NOW/LATER/DONE triage.
- [chandler/parcels/osaf/pim/reminders.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/reminders.py)
  — reminders, pending entries en snoozeconcepten.
- [chandler/parcels/osaf/pim/stamping.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/stamping.py)
  — stamping-architectuur.
- [chandler/parcels/osaf/pim/quickentry_commands.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/quickentry_commands.py)
  — quick-entry commandconcepten.

Belangrijkste UI-bronnen:

- [chandler/parcels/osaf/views/main/Main.py](/home/deroohans/chandler/chandler/parcels/osaf/views/main/Main.py)
- [chandler/parcels/osaf/views/main/mainblocks.py](/home/deroohans/chandler/chandler/parcels/osaf/views/main/mainblocks.py)
- [chandler/parcels/osaf/views/main/Dashboard.py](/home/deroohans/chandler/chandler/parcels/osaf/views/main/Dashboard.py)
- [chandler/parcels/osaf/views/main/SideBar.py](/home/deroohans/chandler/chandler/parcels/osaf/views/main/SideBar.py)
- [chandler/parcels/osaf/views/main/events.py](/home/deroohans/chandler/chandler/parcels/osaf/views/main/events.py)
- [chandler/parcels/osaf/views/detail/detail.py](/home/deroohans/chandler/chandler/parcels/osaf/views/detail/detail.py)

Andere relevante domeinen:

- [chandler/parcels/osaf/pim/mail.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/mail.py)
- [chandler/parcels/osaf/pim/contacts.py](/home/deroohans/chandler/chandler/parcels/osaf/pim/contacts.py)
- [chandler/parcels/osaf/sharing/](/home/deroohans/chandler/chandler/parcels/osaf/sharing)
- [chandler/parcels/osaf/pim/tests/](/home/deroohans/chandler/chandler/parcels/osaf/pim/tests)
- [chandler/parcels/osaf/pim/calendar/tests/](/home/deroohans/chandler/chandler/parcels/osaf/pim/calendar/tests)

## Historische projectdocumentatie

Een Wayback-archiefsnapshot van de Chandler Get Started-pagina (2015-02-10)
werd gebruikt als historische, niet-normatieve productdocumentatie:

- [Chandler Projects / Get Started](https://web.archive.org/web/20150210004739/http://chandlerproject.org/Projects/GetStarted)

Dit snapshot beschrijft onder meer:

- Note als basiseenheid, collecties en NOW/LATER/DONE-triage;
- All-, Starred- en Calendar-weergaven;
- automatische triage van Events en Tickler Alarms;
- .ics-import/export, subscriptionprocedures en .chex-backup/upgrades;
- Chandler Hub sharing/publishing/subscriptionflows;
- quick-entry prepends en repositorysearch;
- historische IMAP/e-mailflows;
- beperkingen van mobile sync en bepaalde tweerichtingscalendersynchronisaties.

Het live `http://chandlerproject.org/Projects/GetStarted`-adres was niet
betrouwbaar beschikbaar tijdens deze controle. Het gespecificeerde Wayback-snapshot
is daarom de citeerbare bron voor de hierboven genoemde historische details.

De lokale [chandler-get-started-mirror](/home/deroohans/websites/chandler-get-started)
bevatte geen opgeslagen pagina-inhoud en geen aanvullende leesbare bron voor
deze update.

## Aandachtspunten

- oude broncode is Python 2-era en maakt grote delen van implementatiespecifieke
  dependencies zichtbaar;
- niet elk bestand is noodzakelijk actueel of volledig;
- “source map” in dit document betekent niet dat elk genoemd concept exact
  zichtbaar is in een nieuwe UI;
- nieuwe eisen mogen afwijken als ze beter passen bij de moderne UX.

## Licentie

De lokale Chandler-source noemt Apache License 2.0 in
[chandler/LICENSE.txt](/home/deroohans/chandler/chandler/LICENSE.txt).
Bij hergebruik van source in een nieuwe toepassing moeten licentievereisten,
NOTICE-bestanden, copyrights en externe dependencylicenties apart worden
beoordeeld.
