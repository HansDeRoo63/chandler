# 4. UI en gebruikersworkflows

## Hoofdvenster

Aanbevolen lay-out:

1. primaire sidebar;
2. collectie/contentlijst;
3. detail-/previewpaneel;
4. optionele kalenderweek/maand.

Een compacte modus mag sidebar, lijst en detail automatisch aanpassen.

Historisch is een centrale collection/content-/detail-/calendar-ervaring
getoond als samenhangend scherm. Een collectie had All-, Starred- en
Calendar-weergaven; specifieke niet-functionele UX-eisen mogen hieruit worden
afgeleid, maar het 1024×720-startpunt is geen moderne layoutplicht.

## Navigatiestructuur

- Mijn/Alle items;
- Vandaag;
- Inbox;
- Taken;
- Agenda;
- Collecties;
- Zoekresultaten;
- Prullenbak.

De oude Chandler-sidebar had out-of-the-box collecties plus gebruikerscollecties.
Nieuwe namen kunnen worden gelokaliseerd; de conceptuele ordening moet herkenbaar
blijven.

## Workflow: item snel invoeren

1. Gebruiker gebruikt een globale shortcut of Quick Entry.
2. Gebruiker voert tekst in.
3. Applicatie toont herkenning voor type en datum/tijd.
4. Gebruiker kiest of bevestigt type/collectie.
5. Item wordt aangemaakt.
6. Optioneel wordt het detailpaneel geopend.

Legacy prepends kunnen als inspiratie dienen voor keyboard/command-disciplines:
note, starred, alarm/timed reminder, event, message/adresserbaar item, zoeken
en wildcard-Lucenesearch. De oude combinatie en `/t + /e`-/compatibiliteitsregels
zijn niet verplicht over te nemen.

Quick Entry moet niet laten mislukken als natural-language parsing onzeker is;
in dat geval wordt de tekst als note aangemaakt of wordt een expliciete keuze
gevraagd.

## Workflow: taak aanmaken

1. Gebruiker kiest New Task.
2. Titel wordt gevraagd.
3. Beschrijving kan optioneel worden toegevoegd.
4. Due/scheduled datum, priority en collection kunnen worden ingesteld.
5. Opslaan.

## Workflow: afspraak aanmaken

1. Gebruiker kiest New Event in agenda of toolbar.
2. Gebruiker kiest start/eind of sleep een tijdvak.
3. Titel en optionele locatie/beschrijving worden ingevuld.
4. Herhaling/reminder kunnen worden toegevoegd.
5. Opslaan.

Bij conflicten met bestaande afspraken is een waarschuwing wenselijk, geen blokkade
tenzij expliciet gekozen.

## Workflow: triage

1. Gebruiker opent Inbox/Now.
2. Item krijgt status Now/Later/Done of moderne equivalente labels.
3. Statuswijziging past sortering en weergave direct aan.
4. Een datumverandering mag status automatisch suggereren, maar nooit zonder
   expliciete policy items stilzwijgend verplaatsen.

## Workflow: collectie

1. Gebruiker maakt handmatige collectie.
2. Gebruiker voegt items toe/drag items erin.
3. Optioneel worden filters ingesteld voor een smart collection.
4. Items kunnen ook in meerdere collecties voorkomen.

## Workflow: zoeken

1. Gebruiker opent zoekveld.
2. Tekst wordt live gefilterd.
3. Filters kunnen type, status, collectie en datum beperken.
4. Selecting een resultaat opent het detailpaneel.

Historisch konden resultaten worden gefilterd op Starred/Calendar, collectie of
een combinatie daarvan. Het zoekvak kon de zoektekst behouden; een duidelijke
clear/reset-actie en vindbare terugkeer naar het dashboard zijn daarom in een
moderne UX nodig.

## Workflow: importeren, exporteren en upgraden

1. Gebruiker kiest een supported calendarbron/importformat.
2. De app toont een preview van te importeren .ics-data.
3. Gebruiker bevestigt collectie, conflict-/duplicaatbeleid en timezone.
4. Na import worden resultaat en eventuele foutregels getoond.

Voor data-uitvoer:

1. Gebruiker kiest export van notes/events naar een supported format.
2. Export omvat een expliciete locatie, selectie en waarschuwing over
   niet-geëxporteerde attributen.
3. Een app-specifieke backup/export mag niet impliciet de enige herstelmogelijkheid
   zijn.

Upgrade-migraties mogen de gebruiker de gelegenheid geven bestaande data te
herladen of bewust met een schoonere/begindata te starten. Een bestaande backup
moet altijd herkenbaar als herstel-/importbron worden gepresenteerd.

## Workflow: verwijderen/herstellen

1. Gebruiker verwijdert item.
2. Item gaat naar trash.
3. Gebruiker kan herstellen.
4. Definitief verwijderen vraagt bevestiging als data niet exporteerbaar kan worden
   teruggehaald.

## Belangrijke oude UI-begrippen

- stamping: één base item krijgt taak-, event- of messagegedrag;
- dashboard: gecombineerde sectiewaarneming;
- detail view;
- side bar;
- summary view;
- mini-calendar;
- multi-week/timed calendar.

Voor nieuwe bouw worden deze als losse maar samenhangende componenten gedaan.
