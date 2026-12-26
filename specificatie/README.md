# Chandler — specificatie voor een nieuwe desktopapplicatie

Deze map beschrijft de bestaande Chandler-desktopapplicatie als functionele
referentie voor een nieuwe implementatie. De documenten zijn afgeleid van de
broncode onder `chandler/`. Ze beschrijven geen legacy-portingplan en zijn geen
garantie dat alle beschreven functies in Chandler 1.0 identiek zijn
geïmplementeerd.

## Status van de documenten

- **Brongebaseerd:** gedrag en concepten die rechtstreeks in broncode,
  klassen, menu’s, views of tests zijn terug te vinden.
- **Afgeleid:** samenhang en prioriteiten die uit meerdere brononderdelen zijn
  geconcludeerd.
- **Nieuwbouwvoorstel:** doelen voor de moderne applicatie die niet in oude
  code letterlijk voorkomen.

Waar de oude implementatie zwak of verouderd is, wordt dit in de documenten
expliciet gemarkeerd.

## Documenten

1. [Scope en productvisie](01-scope-en-productvisie.md)
2. [Functionele specificatie](02-functionele-specificatie.md)
3. [Domeinmodel](03-domeinmodel.md)
4. [Gebruikersinterfaces en workflows](04-ui-en-workflows.md)
5. [Technische nieuwbouwarchitectuur](05-technische-architectuur.md)
6. [Niet-functionele eisen](06-niet-functionele-eisen.md)
7. [MVP en iteraties](07-mvp-en-iteraties.md)
8. [Bronverwijzingen](08-bronverwijzingen.md)
9. [Consistentiecontrole](09-consistentiecontrole.md)

Naast de repositorybronnen bevat document 8 ook verwijzingen naar historische
Chandler-projectdocumentatie. Die documentatie is context voor het oorspronkelijke
productgedrag en is niet per definitie een verplicht productcontract voor de
nieuwe implementatie.

## Kernconcept

Chandler combineert persoonlijke informatie door verschillende soorten
“stamps” toe te voegen aan een basis-item. Daardoor kan één item tegelijkertijd
een notitie, taak, gebeurtenis of berichtachtige entiteit zijn. Voor een nieuwe
applicatie kan dit concept worden vereenvoudigd tot een duidelijk type of een
compositie van optionele kenmerken, afhankelijk van de gekozen UX.

Het gewenste resultaat is een lokale, snelle desktopapp voor:

- notes en personal knowledge;
- taken en triage;
- kalenderitems en terugkerende afspraken;
- collecties en zoekbare weergaven;
- snelle invoer;
- optionele communicatie/synchronisatie.
