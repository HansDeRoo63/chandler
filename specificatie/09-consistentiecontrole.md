# Consistentiecontrole van de specificatie

Datum: 26 december 2026

Deze lijst bevat de onderlinge consistentiecontrole van de bestanden in deze
map. De bronverwijzingen zijn gecontroleerd op bestaan; de vastgestelde
inconsistenties zijn nog geen fouten in de broncode, maar verschillen of
onduidelijkheden in de nieuwe specificatie.

## Samenvatting

De specificaties zijn inhoudelijk grotendeels consistent: scope, domein,
architectuur, niet-functionele eisen en roadmap gebruiken dezelfde kernconcepten
(items, taken, events, collecties, quick entry, triage en reminders). De grootste
risico's zitten in de afbakening van MVP 1, de mate waarin bepaalde eisen als
MVP-verplicht moeten worden gelezen en verschillende terminologie voor status en
synchronisatie.

## Lijst van bevindingen

| # | Documenten | Bevinding | Impact | Aanbeveling |
|---|---|---|---|---|
| 1 | 01 en 07 | [01-scope-en-productvisie.md](/home/deroohans/chandler/specificatie/01-scope-en-productvisie.md) noemt notes, taken én kalendergebeurtenissen als MVP-scope. [07-mvp-en-iteraties.md](/home/deroohans/chandler/specificatie/07-mvp-en-iteraties.md) plaatst events en kalenderweergaven pas in MVP 2. | Midden | Geef expliciet aan of MVP-scope in 01 een complete eind-MVP is en MVP 1/2 faseringen zijn, of herdefinieer MVP 1/2. |
| 2 | 01 en 07 | 01 noemt undo/redo als MVP-succescriterium en lokale aanmaak, wijziging, verwijdering en herstel. In MVP 1 in 07 worden CRUD, trash/restore en basiszoek genoemd, maar undo/redo ontbreekt expliciet uit scope en acceptatiecriteria. | Midden | Voeg undo/redo toe aan MVP 1 of zet het als eigen acceptatiecriterium na MVP 1. |
| 3 | 02 en 07 | 02 beschrijft uitgebreide kalender-, recurrence-, zoek- en dashboardmogelijkheden. 07 gebruikt daarover een gefaseerde MVP/iteratie-indeling, maar noemt niet per sectie in 02 welke subset voor MVP 1/2 minimaal is. | Midden | Voeg per uitgebreid functioneel gebied een MVP-subset of “niet voor MVP” duiding toe. |
| 4 | 02 en 07 | 02 noemt maandweergave en mini-calendar als vereiste/navigatieonderdeel, terwijl 07 in MVP 2 alleen dag-/weeknavigatie als acceptatie noemt en mini-calendar pas in MVP 3. | Laag | Maak duidelijk of maandweergave en mini-calendar MVP 2 dan wel MVP 3 zijn. |
| 5 | 03 en 02 | Item status wordt in 03 als “Nieuwbouwkan status per itemtype hebben”, terwijl 02 notes, taken en agenda-items deels eigen statusvelden gebruiken en 04/07 NOW/LATER/DONE als aparte triage introduceert. | Midden | Leg de scheiding vast tussen itemstatus, taakstatus en triage/status. |
| 6 | 01, 02, 03 en 07 | Notes, taken en events vormen samen MVP-functies, maar Item.type in 03 bevat ook message en contact. 02/07 behandelen deze als uitbreiding, wat inhoudelijk past maar niet expliciet wordt gekoppeld aan het domeinenum. | Laag | Markeer in het domeinmodel welke typewaarden MVP, later of uitbreidingsscope zijn. |
| 7 | 02, 05 en 07 | De technische architectuur 05 adviseert Tauri 2 óf Electron, SQLite en een domein-/service-laag. 07 noemt voor MVP 1 alleen een native desktop shell en SQLite; dit sluit aan, maar houdt de uiteindelijke keuze bewust open. | Laag | Houd deze keuze open, maar benoem Tauri als voorkeursrichting en Electron als alternatief consequent. |
| 8 | 01, 06 en 07 | 01 noemt Linux als eerste platform; 06 bevestigt Linux als primaire support en macOS/Windows als secundair. 07 accepteert MVP 1 op Linux. Dit is consistent. | Geen | Geen wijziging nodig. |
| 9 | 06 en 07 | Niet-functionele eisen noemen concrete kwaliteitseisen maar ook veel meetpunten na prototype-metingen of latere vaststelling. De roadmap heeft weinig meetbare acceptatiecriteria voor performance, betrouwbaarheid en accessibility. | Midden | Koppel minimaal één meetbare MVP-gate of expliciet uitstelbesluit aan elk niet-functioneel risicogebied. |
| 10 | 02, 05 en 07 | Sync/deling staat in 02 als uitbreidingsfunctie, wordt in 05 achter adapterinterfaces geplaatst en in 07 pas na een threat/dataarchitectuur review gestart. Dit is consistent. | Geen | Geen wijziging nodig. |
| 11 | 02 en 04 | 02 gebruikt voor triage “Inkomend/Nu/Later/Afgelopen” of “Vandaag/Volgende/Afgerond”; 04 gebruikt NOW/LATER/DONE en 07 NOW/LATER/DONE/equivalente UI. | Laag | Kies canonieke labels voor triage of documenteer dat de alternatieve labels varianten zijn. |
| 12 | 02, 03 en 05 | De terminologie voor herinneringen is grotendeels consistent (absolute/relative, snooze, pending/dismissed). 05 gebruikt “reminder scheduler”, 02 “herinneringen” en 03 statuswaarden. | Geen | Geen wijziging nodig; een korte Engelse/Nederlandse termmapping zou voldoende zijn. |
| 13 | 02 en 03 | Recurrenceconcepten zijn consistent: master event, regels, uitsluitingen, individuele/future/all-occurrence wijzigingen en timezone. 05 vult dit aan met exceptions, edited/moved occurrences. | Geen | Geen wijziging nodig. |
| 14 | 03 en 05 | 03 beschrijft collections, recurrence, reminders en itemrelaties. 05 noemt voor persistence daarnaast items, item_collections, tasks, events, recurrence_rules en reminders; contacts en sync metadata zijn afhankelijk van scope. Dit sluit inhoudelijk aan. | Geen | Geen wijziging nodig. |
| 15 | 08 | Alle genoemde primaire bronbronnen, UI-bronnen en `chandler/LICENSE.txt` zijn op het opgegeven repositorypad aanwezig. De bronverwijzingen zijn dus technisch bereikbaar. | Geen | Controleer bij latere repositoryverplaatsingen opnieuw. |
| 16 | 02, 04, 05, 06, 07 en 08 | De historische Get Started-documentatie voegt import/export, backup/upgrades, kalendercapabilities, sharing/subscriptions, quick-entry-prepends en legacy IMAP/e-mailflows toe. Deze details zijn als historische/contextuele bron opgenomen, niet als verplichte MVP-capabilities. | Laag | Behandel legacy-formats en protocols als adapters/migratieopties en laat MVP-beslissing expliciet vastleggen. |

## Consistente onderdelen

- De kernconcepten zijn consequent items/notes/tasks/events/collections.
- Scope en roadmap sluiten aan op een lokale-first desktopapplicatie.
- Legacy Chandler is consequent gepositioneerd als referentie en niet als runtime die
  direct opnieuw moet worden gebruikt.
- Recurrence-, reminder-, collection- en triageconcepten komen in de
  functionele, domein- en architectuurdocumenten met weinig inhoudelijke drift
  terug.
- 08 bevat voor alle gecontroleerde code- en UI-paden geldige verwijzingen.
- 08 onderscheidt repositorybronnen van historische projectdocumentatie en vermeldt
  dat legacy Get Started-informatie niet zonder meer een nieuwbouwcontract is.

## Aanbevolen opvolgactie

1. Los bevinding 1 en 2 op, omdat deze de MVP-afbakening direct bepalen.
2. Maak MVP-subsets voor kalender, recurrence, search en dashboard expliciet.
3. Leg canonieke status-/triagevelden en labels vast.
4. Voeg voor niet-functionele eisen minimaal één MVP-gate toe.
5. Pas daarna de roadmap en acceptatiecriteria aan zodat ze exact met 01 en 02
   overeenkomen.
