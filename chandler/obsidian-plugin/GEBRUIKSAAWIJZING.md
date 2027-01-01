# Gebruiksaanwijzing — Chandler MVP-plugin

## Doel

Deze plugin toont Chandler/MVP-notities in een dashboard. Alleen Markdown-
notities met Chandler-frontmatter worden als item meegenomen. De plugin maakt
geen aparte collecties; de Obsidian-map van een notitie is de context.

## Installatie

1. Kopieer de map `obsidian-plugin` naar de vault als:
   `.obsidian/plugins/chandler-hello-world/`.
2. Zorg dat minimaal `manifest.json`, `main.js` en `styles.css` in die map staan.
3. Open Obsidian: **Settings → Community plugins**.
4. Zet Community plugins/Restricted Mode zoals nodig en activeer
   **Chandler MVP**.
5. Heropen de vault of gebruik **Reload plugins** als Obsidian deze plugin
   voor het eerst toevoegt.

## Chandler-template gebruiken

1. Kopieer `templates/Chandler Item.md` naar een templates-map in de vault,
   bijvoorbeeld `Templates/Chandler Item.md`.
2. Ga in Obsidian naar **Settings → Templates**.
3. Stel bij **Template folder location** de map `Templates` in.
4. Maak een nieuwe notitie.
5. Open de command palette (`Ctrl+P` of `Cmd+P`).
6. Voer **Templates: Insert template** uit.
7. Kies **Chandler Item**.
8. Vervang `{{title}}` door de titel en vul de frontmattervelden in.

Voorbeeld:

```yaml
---
chandler: true
title: Voorbereiden tentamen
triage: Inbox
task_status: Open
scheduled_at: 2026-12-27
due_at: 2026-12-28
priority: medium
tickler_at: 2026-12-27T09:00:00
starred: false
---

# Voorbereiden tentamen

## Notes

Lees hoofdstukken 1 tot 3.
```

Vervang datums bij voorkeur door ISO-achtige waarden zoals `YYYY-MM-DD` of
`YYYY-MM-DDTHH:mm:ss`.

## Chandler-item herkennen

Een notitie wordt alleen als Chandler-item behandeld als de frontmatter
`chandler: true` bevat. `chandler_item: true` wordt ook ondersteund.

Een gewone Obsidian-notitie zonder één van deze waarden wordt niet getoond in
het dashboard.

## Dashboard openen

Open in de command palette:

**Open Chandler MVP dashboard**

Je kunt ook het dashboard-ribbonicoon gebruiken als het beschikbaar is.

Het dashboard opent standaard in een nieuw pop-out Obsidian-venster. De plugin
probeert dit venster op dezelfde positie en grootte als het huidige Obsidian-
venster te zetten. OS-vensterbeperkingen kunnen voorkomen dat Electron een
venster exact verplaatst of vergroot.

Het dashboard opent in het rechterpaneel en toont:

- Inbox;
- NOW;
- LATER;
- DONE;
- Scheduled;
- Due;
- Overdue;
- verschuldigde ticklers.

Het dashboard heeft nu een Chandler-achtig overzicht met een compacte
samenvattingsbalk, Inbox en Overdue naast elkaar, NOW/LATER/DONE-triagevelden
naast elkaar en een onderste planning-/aandachtsgebied.

Dashboardregels zijn compact: titel en eventueel Ticklermetadata staan links;
triage en taakstatus
staan rechts in de bovenste rij en Scheduled/Due daaronder. Metadata wordt
afgekort en bij smalle panelbreedte gaat de regel controles naar een tweede regel.

Gebruik **Vernieuwen** als een item niet direct opnieuw wordt weergegeven.

## Nieuw Chandler-ticket snel maken

Gebruik het Chandler-ribbonicoon **Nieuw Chandler-ticket** of de command palette:

**Nieuw Chandler-ticket**

Na succesvol laden toont de plugin een statusbalktekst **Chandler MVP loaded**
en een korte melding. Als alleen een algemene snelknop verschijnt, kon het
custom Chandler-icoon niet worden geregistreerd; de plugin gebruikt dan een
built-in fallbackicoon.

1. Voer een titel in.
2. Klik op **Maken** of druk op Enter.
3. De plugin maakt het bestand in de map `Chandler/` wanneer deze nog niet
   bestaat.
4. De nieuwe notitie wordt direct geopend.

Het bestand krijgt een `Chandler Item`-achtig frontmatterblok met triage
`Inbox` en taakstatus `Open`. Bij aanmaak blijven `scheduled_at` en `due_at`
leeg; `tickler_at` blijft leeg.
Er wordt ook een `created_at`-waarde in ISO UTC opgeslagen. Als een bestand
met dezelfde naam al bestaat, krijgt de nieuwe variant een nummer.

## Triage gebruiken

Elke dashboardregel heeft een triagekeuze:

- `Inbox`;
- `NOW`;
- `LATER`;
- `DONE`.

In een Chandler-ticket in **Reading view** staan bovenaan ook triageknoppen.
Klik op een status om `triage` in de frontmatter te wijzigen. Deze controles
worden maximaal één keer per ticketweergave getoond, ook wanneer Obsidian de
Read-mode-preview opnieuw rendert.

Een verandering wordt als frontmatterwaarde `triage` opgeslagen.

Inbox is in deze MVP de sectie voor ongeclasseerde/new items. Het exacte
Inbox-contract kan later worden verfijnd.
Inbox-items kunnen niet als Scheduled/Due/Overdue verschijnen en de datumvelden
voor Scheduled en Due zijn in het dashboard uitgeschakeld totdat het item via
NOW of LATER is gepland.

## Taakstatus gebruiken

Elke regel heeft een taakstatuskeuze:

- `Open`;
- `In uitvoering`;
- `Geblokkeerd`;
- `Voltooid`;
- `Geannuleerd`.

In een Chandler-ticket in **Reading view** staat ook een dropdown voor
`Taakstatus`. Een keuze wordt opgeslagen als `task_status`.

Een verandering wordt als frontmatterwaarde `task_status` opgeslagen.

Als een taakstatus `Voltooid` is en triage niet `DONE`, toont het dashboard een
bevestigingsknop **Voltooid — DONE bevestigen**. Na bevestiging wordt
`triage: DONE` opgeslagen. De plugin koppelt taakstatus en triage dus niet
stiekem; zij suggereert alleen DONE.

## Planning gebruiken

- `scheduled_at`: wanneer aan de notitie/taak wordt gewerkt.
- `due_at`: deadline/vereiste gereedheid.

In het dashboard hebben Scheduled en Due elk een dropdown. Het bereik begint
bij de ingestelde datum; als er nog geen datum is ingesteld, begint het bereik
bij vandaag. De dropdown loopt door tot zeven dagen na die startdatum.
Kies **Niet ingesteld** om het veld te verwijderen.
De dropdowns zijn voor alle ticketstatussen beschikbaar. Een datum wordt pas
zichtbaar in Scheduled, Due of Overdue wanneer het ticket de triage `NOW` of
`LATER` heeft.

Scheduled- en Due-secties zijn gesorteerd op datum.

Een item telt als overdue als `due_at` in het verleden ligt en de taakstatus niet
`Voltooid` is. Een item met triage `Inbox` telt nooit als overdue, ook niet als
een oude `due_at`-waarde in het frontmatter aanwezig is.
Een item met triage `DONE` telt ook nooit als overdue.
Alleen items met triage `NOW` of `LATER` kunnen Scheduled/Due/Overdue verschijnen.

## Tickler alarms gebruiken

Vul `tickler_at` in met een datum/tijd.

Wanneer de plugin start of eenmaal per minuut controleert of een ticklerdatum
bereikt is:

- wordt `triage: NOW` opgeslagen;
- verschijnt het item in NOW en in de sectie verschuldigde ticklers.

De tickler wordt niet automatisch verwijderd. Stel een nieuw ticklerdatum in of
wijzig de triage handmatig als het alarm niet meer relevant is.

## Context/map gebruiken

De map van een Chandler-notitie wordt als context in het dashboard getoond.
Er is geen apart plugin-collectiesysteem.

Bijvoorbeeld:

- `Werk/Project.md`;
- `Studie/Cursus.md`.

Verplaats of hernoem de notitie in Obsidian om de context te wijzigen.

## Bestandsweergave openen

Klik op de titel van een dashboardregel om de bijbehorende Markdown-notitie te
openen.

## Hello World

Voor een eenvoudige smoke test bestaat nog het command:

**Say hello**

Dit toont een Obsidian-notificatie.

## Verwachte frontmattervelden

| Veld | Betekenis | Voorbeeld |
|---|---|---|
| `chandler` | Markeert een Chandler-item | `true` |
| `title` | Weergavetitel; anders wordt de bestandsnaam gebruikt | `Voorbereiden tentamen` |
| `triage` | NOW/LATER/DONE-triage of Inbox | `NOW` |
| `task_status` | Taakstatus | `Open` |
| `scheduled_at` | Moment waarop gewerkt wordt | `2026-12-27` |
| `due_at` | Deadline | `2026-12-28` |
| `priority` | Prioriteit | `medium` |
| `tickler_at` | Tickler datum/tijd | `2026-12-27T09:00:00` |
| `starred` | Starred-markering | `false` |

## Bekende beperkingen MVP 1

- Geen Chandler-achtige quick-entry interface.
- Geen aparte plugincollecties.
- Geen agenda/calendarsynchronisatie.
- Geen sync/deling, e-mail, contacten of communicatie.
- Geen offline scheduler terwijl Obsidian niet draait; ticklers worden verwerkt
  bij pluginstart en tijdens de actieve Obsidian-sessie.
- De plugin heeft geen aparte database; frontmatter is de bron.
- Het dashboard is een eerste MVP-implementatie en heeft nog geen geavanceerde
  filtering, sortopties of drag-and-drop.

## Problemen oplossen

### Chandler-items verschijnen niet

Controleer:

- `chandler: true` staat in geldige YAML-frontmatter;
- de notitie heeft een `.md`-extensie;
- Obsidian heeft de frontmatter geïndexeerd; wacht even of heropen de vault;
- in het dashboard op **Vernieuwen** klikken.

### Dashboard opent niet

Controleer of:

- de plugin actief is;
- `main.js`, `manifest.json` en `styles.css` in de pluginmap staan;
- de plugin na wijzigingen opnieuw is geladen.

### Nieuw Chandler-ticket-knop maakt geen bestand

Controleer of:

- een titel is ingevuld;
- de vault beschrijfbaar is;
- er niet al een ongeldige bestandsnaam wordt gebruikt.

### Tickler verandert niet naar NOW

Controleer of:

- `tickler_at` een leesbare datum/tijd is;
- `chandler: true` staat;
- Obsidian actief is;
- pluginstart of de minuutcontrole al heeft plaatsgevonden.
