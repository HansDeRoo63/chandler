# Intent: Chandler-concepten in een Obsidian-plugin MVP 1

Status: bevestigd

Datum: 26 december 2026

## Statement of Intent

- **Outcome:** Een Obsidian-plugin voor professionele/academische werk- en studieorganisatie, met Chandler-achtige triage en planning bovenop Markdown-notities, met minder nadruk op een zelfstandige Chandler-achtige app.
- **User:** Een professional/student die persoonlijke vault-notities beheert.
- **Why now:** Deze reden is nog niet expliciet vastgesteld in het interview. Een latere verfijning moet vastleggen welk huidig probleem of welke verandering deze plugin nu noodzakelijk maakt.
- **Success:** Getemplateerde Chandler-notities zijn zichtbaar in een dashboard, en triage, taakstatus, planningdata en alarms werken betrouwbaar.
- **Constraint:** Betrouwbare opslag zonder dataverlies is niet onderhandelbaar. Markdown/frontmatter blijft de opslagvorm; Markdown-notities met Chandler/template-frontmatter zijn de canonical items.
- **Out of scope:** Aparte plugincollecties, een Chandler-achtige quick entry, en e-mail, contacten en communicatie in MVP 1. Agenda/calender en sync zijn nog niet definitief uitgewerkt en horen niet als onbevestigde MVP-beloften te worden gelezen.

## Bevestigde MVP 1-concepten

### Productvorm

MVP 1 is een Obsidian-plugin, geen onafhankelijke desktopapplicatie.

De plugin moet Chandler-concepten gebruiken als inspiratie en workflow bovenop Obsidian, niet als exacte clone van Chandler. Native Obsidian-functies krijgen voorrang boven het namaken van Chandler-componenten.

### Notitie als basiseenheid

- Alleen notities met een Chandler/template-frontmatter zijn Chandler-items in MVP 1.
- Gewone Obsidian-notities worden niet automatisch Chandler-items.
- De Markdown-body bevat de notitieinhoud/lichaam.
- Titel, triage-status, taakstatus, scheduled/due-data, prioriteit, alarm/tickler datum, starred en mapcontext moeten in het MVP-model kunnen worden gerepresenteerd.

Het exacte frontmatter-schema wordt nog niet als definitief vastgesteld beschouwd.

### Context en collecties

- Obsidian-mappen zijn de context/collectieweergave voor MVP 1.
- Er komt geen apart plugin-collectiesysteem.
- Tags, wiki-links of een apart plugin-collectiemodel mogen niet worden gepresenteerd als MVP-contract, tenzij ze later expliciet worden bevestigd.

### Triage

NOW/LATER/DONE-triage is kern voor MVP 1.

Het dashboard moet minimaal ondersteuning bieden voor:

- Inbox voor nieuwe/ongeclasseerde items;
- NOW;
- LATER;
- DONE.

### Taken

Beschikbare taakstatussen:

- Open;
- In uitvoering;
- Geblokkeerd;
- Voltooid;
- Geannuleerd.

Voltooid suggereert DONE, maar de gebruiker bevestigt de triage-overgang. Andere taakstatussen worden niet automatisch aan een specifieke triagestatus gekoppeld zonder verdere beslissing.

### Planning

Planning heeft twee gescheiden velden:

- `scheduled_at`: wanneer aan de notitie/taak wordt gewerkt;
- `due_at`: wanneer het gereed moet zijn/de deadline.

Het dashboard moet items op scheduled/due datum kunnen tonen. Overdue taken moeten herkenbaar zijn.

### Tickler alarms

Een Tickler alarm zet de gerelateerde notitie automatisch naar NOW.

Voor MVP 1 is dit statusgedrag het gekozen alarmgedrag; andere gedragspunten, zoals meldingen, bevestiging of herinneringen zonder statuswijziging, horen niet tot deze bevestigde basis.

### Dashboard

Het MVP-dashboard bevat/ondersteunt:

- Inbox voor nieuwe/ongeclasseerde items;
- NOW-items;
- LATER-items;
- DONE-items;
- taken op scheduled/due datum;
- overdue taken;
- verschuldigde alarms.

Het is nog niet besloten welke visuele indeling, tabbladen of secties dit precies krijgt.

## Bewuste uitsluitingen MVP 1

- Geen zelfstandige Chandler-desktopapplicatie.
- Geen aparte plugincollecties; maps zijn de canonieke context.
- Geen Chandler-achtige quick-entry interface. Native Obsidian creation, templates of command palette kunnen worden onderzocht als vervanging.
- Geen e-mail, contacten of communicatie.
- Geen onbevestigde belofte voor agenda/calender.
- Geen onbevestigde belofte voor synchronisatie/deling.
- Geen exacte legacy Chandler quick-entry prepends als compatibiliteitscontract.

## Nog te bevestigen of te verfijnen

1. “Why now”: welk concreet huidig probleem leidt tot dit project?
2. Exact frontmatter-schema en veldnamen.
3. Precisie van Inbox: is dit een triagestatus/sectie of een filter voor ongeclasseerde items?
4. Visuele indeling van het dashboard.
5. Alarmplanning en verwerking: tijdzone, herstartgedrag en wat er gebeurt wanneer een vault gesloten is.
6. Gedrag voor Voltooid -> DONE-bevestiging en eventuele rollback.
7. Agenda/calender: of dit wel/niet in MVP 1 hoort en, zo ja, in welke beperkte vorm.
8. Sync: of/hoe Obsidian Sync of andere synchronisatie buiten MVP-bereik blijft.

## Vervolg

Dit intent-document is geen technische specificatie. Pas na eventuele verdere verfijning kan het worden omgezet in:

- een Obsidian-plugin MVP-specificatie;
- een capability-/dataschemaontwerp;
- of een implementatieplan.
