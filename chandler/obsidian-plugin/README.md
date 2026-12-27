# Chandler MVP

Zie [GEBRUIKSAAWIJZING.md](GEBRUIKSAAWIJZING.md) voor installatie, templates,
dashboard, frontmatter, ticklers en probleemoplossing.

Een MVP 1-Obsidian-plugin voor Chandler-concepten.

## Functionaliteit

- Chandler MVP-dashboard in het rechterpaneel;
- dashboardsecties voor Inbox, NOW, LATER, DONE, scheduled/due, overdue en
  verschuldigde ticklers;
- triage- en taakstatus kunnen vanuit dashboardregels worden gewijzigd;
- Voltooid suggereert DONE en vraagt om bevestiging;
- Chandler-tickets tonen in Reading view triageknoppen en een taakstatus-dropdown;
- een verlopen tickler zet de bijbehorende note automatisch naar NOW;
- Obsidian-mappen vormen de context; de plugin heeft geen aparte collecties.

## Chandler-notitie

Alleen Markdown-notities met `chandler: true` of `chandler_item: true` worden
als item behandeld. Voorbeeld:

Een kant-en-klare template staat in `templates/Chandler Item.md`. Kopieer deze
map of alleen het bestand naar een templates-map in je vault. Stel die map in
onder **Settings > Templates > Template folder location**.

```yaml
---
chandler: true
title: Voorbereiden studiemateriaal
triage: Inbox
task_status: Open
scheduled_at: 2026-12-27
due_at: 2026-12-28
priority: medium
tickler_at: 2026-12-27T09:00:00
starred: false
---

Markdown body
```

Ondersteunde triage: `Inbox`, `NOW`, `LATER`, `DONE`.

Ondersteunde taakstatussen: `Open`, `In uitvoering`, `Geblokkeerd`,
`Voltooid`, `Geannuleerd`.

## Handmatige installatie

1. Kopieer deze map als `.obsidian/plugins/chandler-hello-world/` in een Obsidian vault.
2. Zorg dat `manifest.json` en `main.js` in die map staan.
3. Open Obsidian en activeer **Chandler Hello World** onder **Settings > Community plugins**.
4. Open via het dashboard-ribbonicoon of command palette **Open Chandler MVP dashboard**.

Het snelcreatie-ribbonicoon gebruikt een Chandler-achtige fox-custom icon.

Het aparte **Say hello**-command blijft als ontwikkel/smoketest beschikbaar.

Deze plugin heeft geen buildstep en bestaat uit direct door Obsidian geladen JavaScript.
