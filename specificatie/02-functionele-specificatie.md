# 2. Functionele specificatie

## 2.1 Content items

De oude bron heeft een abstract `ContentItem` als basis voor notities, taken,
agenda-items, berichten en contacten.

### Vereiste velden

- titel/naam;
- hoofdtekst;
- aanmaakdatum;
- laatste wijzigingsdatum;
- privé/openbaar-indicatie indien gedeeld werken wordt ondersteund;
- collectie(s)/labels;
- leesstatus;
- eventuele foutmelding voor synchronisatieintegraties.

Historische Chandler-basis: in Chandler is de Note het basisonderdeel voor
informatie. Een Note kan daarnaast als starred item worden gemarkeerd, als Event
op de kalender worden geplaatst, of via e-mail worden verzonden/adresseren.
Een nieuwe implementatie hoeft dit stampingmodel niet letterlijk over te nemen,
maar moet wel expliciet bepalen hoe vergelijkbare composities worden gemodelleerd.

### Bewerkingen

- aanmaken;
- openen/bewerken;
- dupliceren;
- verwijderen naar prullenbak;
- definitief verwijderen;
- herstellen;
- verplaatsen/kopiëren naar collecties;
- undo/redo.

## 2.2 Notes

Een note bevat:

- titel;
- tekst/lichaam;
- aanmaak- en wijzigingsmetadata;
- optionele labels/collecties;
- optionele reminders;
- triage/status.

## 2.3 Taken

Een taak is een note/item met taakgedrag.

Aanbevolen moderne velden:

- titel;
- beschrijving;
- status/open-voltooid;
- optionele vervaldatum;
- optionele geplande datum;
- prioriteit;
- subtaken indien geïmplementeerd;
- toewijzing/verantwoordelijke voor toekomstig teamgebruik;
- collectie/label;
- herinnering.

De oude Chandler-visie gebruikte onder meer NOW/LATER/DONE-triage. Dit mag in
een nieuwe app worden weergegeven als status, workflowkolom of aparte triage-
actie, maar hoeft niet exact als buttons te worden gekopieerd.

## 2.4 Agenda-items

Een kalenderitem heeft:

- titel;
- startdatum/tijd;
- einddatum/tijd of duur;
- all-day-optie;
- flexible “any time”-representatie indien gewenst;
- locatie;
- notitie/omschrijving;
- deelnemers;
- organisatiebeheerder;
- transparantie/bezit-status;
- reminders;
- terugkeerregel;
- uitzonderingen en gewijzigde occurrences.

Vereiste kalenderweergaven:

- dag;
- week;
- maand;
- agenda/lijst;
- mini-calendar voor navigatie.

## 2.5 Terugkerende afspraken

Functionele eisen:

- dagelijks, wekelijks, maandelijks en jaarlijks;
- aangepaste intervallen;
- einddatum of aantal occurrences;
- uitsluitingen;
- individuele occurrence wijzigen;
- deze en toekomstige occurrences wijzigen;
- alle occurrences wijzigen;
- één occurrence verwijderen;
- toekomstige occurrences verwijderen.

Voor MVP kan een beperkte subset worden geïmplementeerd. De oude bron bevat
echter uitgebreide recurrenceconcepten; deze mogen niet worden verward met een
enkelvoudige notitieveld-implementatie.

## 2.6 Collecties

Een collectie is een georganiseerde set items.

Ondersteunen:

- handmatige collecties;
- smart collecties/filtercollecties;
- nested/bron-collecties indien in MVP bruikbaar;
- labels als lichtere vorm van meerdere organisatiecontexten;
- prullenbak;
- exclusies/filters;
- drag-and-drop indien desktop-UX dit ondersteunt;
- hernoemen en kleuren.

Collecties moeten niet alleen een fysieke map zijn. Een item mag in meerdere
collecties voorkomen.

In de historische desktopversie konden items via drag-and-drop of kopiëren/
plakken aan meerdere collecties worden toegevoegd; knippen/plakken kan worden
gebruikt om ze te verplaatsen. Een collectie kende All-, Starred- en Calendar-
weergaven. Voor deze specificatie zijn dit productconcepten en geen voorgeschreven
UI-implementatie.

Collecties kunnen naar NOW/LATER/DONE worden gescheiden in drie triage-secties.
Events kunnen op basis van hun datum/tijd automatisch worden getriaged en gaan
op het beginmoment naar NOW. Een custom tickler alarm kan een Note automatisch
naar NOW verplaatsen.

## 2.7 Zoeken

Basisvereisten:

- zoektekst over titel en body;
- filter op type;
- filter op collectie;
- filter op datum;
- filter op status/taak;
- recente zoekopdrachten;
- zoekresultaten als lijst en eventueel dashboard.

Uitbreiding:

- index op geselecteerde velden;
- syntax voor geavanceerde queries;
- fuzzy search;
- vrije tekst door command-syntax in quick entry.

Zoekresultaten kunnen in de historische toepassing worden gefilterd op
Starred/Calendar, collectie of beide. Het zoekvak behoudt de zoektekst tot deze
wordt gewist. Repository-/niveau zoekacties mogen niet per ongeluk de focus in
een open note laten hangen; voor een nieuwe toepassing moeten zoekresultaten
expliciete focus-/navigatieregels krijgen.

## 2.8 Quick entry

Chandler bevat quick-entry commando’s die een vrije tekstregel kunnen verwerken,
bijvoorbeeld als note, task, event, message, request of invite.

Minimale nieuwe UX:

- globale shortcut;
- één invoerveld;
- natural-language parsing voor datum/tijd;
- commands via `/task`, `/event`, `/note` of UX-equivalent;
- voorbeeldweergave voordat een item wordt aangemaakt;
- correctie van verkeerd herkende data mogelijk;
- geselecteerde collectie als bestemming.

Voor de historische Chandler Desktop quick entry waren experimentele prepends
beschikbaar:

- `/n`: note;
- `/s`: starred note;
- `/t`: alarm of een note met een timed reminder;
- `/e`: event;
- `/m`: message/adresserbare notitie;
- `/f`: zoeken in de repository;
- `/l`: Lucene-wildcardzoek.

Prepends konden in bepaalde combinaties worden gebruikt, bijvoorbeeld `/s /m`
voor een starred message en `/e /m` voor een uitnodiging/event met adresvelden.
Deze prepends zijn historische voorbeelden; een nieuwe UI moet geen exacte
compatibiliteitslaag beloven zonder parser- en UX-onderzoek.

Voorbeeld (geen exacte parsercontract):

- `Morgen 10:00 stand-up` → event;
- `/task rapportage sturen vrijdag` → taak;
- `/note idee voor release` → note.

## 2.9 Dashboard/overzicht

De oude UI bevat een dashboard met secties en triage. Voor nieuwe MVP:

- Inkomend/Nu/Later/Afgelopen of “Vandaag/Volgende/Afgerond”;
- lijst met items;
- sortering op triage/status en datum;
- snelactie voor statuswijziging;
- kalenderpreview;
- detailpreview.

## 2.10 Navigatie en hoofdvenster

Minimaal:

- sidebar met verzamelingen;
- hoofdinhoud;
- detailpaneel;
- toolbar;
- menu’s en shortcuts;
- search;
- quick-entry;
- mini-calendar.

De oude toepassing heeft een brede 1024×720 desktoplayout als basis. De nieuwe
applicatie moet responsief zijn en een smalle modus ondersteunen.

## 2.11 Herinneringen

- absolute datum/tijd;
- relatieve herinnering ten opzichte van start/einde;
- melding;
- snooze;
- dismiss;
- pending reminder;
- reminder voor recurring items.

## 2.12 E-mail/contacten

Broncode bevat account-, mailbox-, bericht-, contact- en adresconcepten. Voor
MVP kunnen deze worden gedeclareerd als uitbreidingsscope. Een nieuw e-mail-
of messagingmodel moet niet worden afgeleid van Chandler’s legacy IMAP/POP/SMTP-
implementatie.

Historisch beschikte Chandler Desktop over uitgaande en inkomende mailaccounts,
auto-configuratie en test van accountinstellingen. Notes/events konden als
e-mail worden geadresseerd/verzonden en als updates opnieuw worden verzonden.
Voor inkomende IMAP-mail konden speciale IMAP-mappen worden aangemaakt:
Chandler Events, Chandler Messages en Chandler Starred. Berichten in deze mappen
vonden hun weg naar het Dashboard; Chandler Events-items verschenen daarnaast
op de kalender.

Deze details zijn alleen legacy-context. Een moderne implementatie moet deze
mailflows pas na een aparte threat/dataarchitectuur review uitvoeren.

## 2.13 Synchronisatie/deling

- later gedeelde collecties;
- later multi-device synchronisatie;
- zichtbaar sync-/conflictstatus;
- geen stille verlies van gebruikersdata;
- expliciete account- en toestemmingbeheer.

Historische Chandler-documentatie onderscheidt in ieder geval import/subscription,
publishing en synchronisatie:

- .ics-calendarbestanden kunnen worden geïmporteerd en notes/events kunnen naar
  .ics worden geëxporteerd;
- iCal-, Google-, Lightning-/CalDAV-abonnementen kunnen view-only of
  view-and-edit zijn, afhankelijk van protocol en client;
- sommige integraties ondersteunen geen tweerichtingssynchronisatie;
- subscriptions konden apart moeten worden aangehouden op Desktop en Chandler Hub;
- publishen/synchroniseren kan tussen Desktop en Chandler Hub plaatsvinden,
  terwijl het Dashboard, In, Out en Trash volgens de historische documentatie
  niet gepubliceerd konden worden;
- sharing URLs konden view-only of view-and-edit toegang geven;
- een subset van share-/privacyattributen kon niet onafhankelijk worden gekozen
  voor zichzelf en voor anderen;
- directe mobiele synchronisatie werd niet aangeboden.

Voor nieuwe uitbreidingen moeten deze beperkingen worden gemodelleerd als
expliciete capabilities, niet als generieke “synchronisatie” of als onvoorwaardelijke
tweerichtingsgarantie.
