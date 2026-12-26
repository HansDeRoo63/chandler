# 6. Niet-functionele eisen

## Platform

- primaire support: Linux desktop;
- secundair: macOS en Windows;
- Wayland en X11 moeten zonder crash kunnen worden gestart;
- packaging als AppImage, Flatpak of distributiepackage; exacte keuze wordt later
  vastgesteld.

## Performance

- app moet binnen acceptabele tijd starten op een gewone desktop;
- lijst van duizenden items moet vloeiend kunnen worden gebladerd;
- zoeken moet lokaal binnen een seconde veelgebruikte MVP-queries beantwoorden;
- calendarweek kan honderden items tonen met lazy loading indien nodig.

Concrete SLA’s worden vastgesteld na prototype-metingen.

## Betrouwbaarheid

- geen dataverlies bij onverwachte app afsluiting;
- database-transacties voor samengestelde wijzigingen;
- backups/export;
- migrations moeten backward-compatible of expliciet rollbackbaar zijn;
- reminder scheduler moet bij volgende start gemiste reminders verwerken volgens
  policy.

Historische Chandler Desktop-export/back-up gebruikte onder meer een `.chex`-
bestand en automatische export bij afsluiten als herstelmechanisme. Voor een
nieuwe toepassing moet een backup/restore functionaliteit, indien aangeboden,
expliciete import/preflight, versie-compatibiliteit en herstelstatus hebben.
Automatisch opstarten of afsluiten mag geen stil verlies veroorzaken.

## Security en privacy

- lokale data-at-rest versleuteling indien platform en threat model dit vereisen;
- geen accounts/data naar externe services zonder toestemming;
- geheimen in OS keyring, niet in repositoryconfig;
- veilige exportopties;
- duidelijke indicatie bij sync/deletion.

## Accessibility

- keyboard navigatie;
- shortcuts;
- zichtbare focus;
- juiste labels voor schermlezers;
- voldoende contrast;
- schaalbare tekst/interface;
- geen essentiële informatie uitsluitend door kleur.

## Lokalisatie

- UI strings via één localization framework;
- datum/tijd/timezone correct;
- tekst richting blijft uitbreidbaar;
- locale-afhankelijke natural language parsing apart configureerbaar.

## Timezone en datum

- alle stored timestamps met UTC/offset of volledige timezone metadata;
- lokale UI-omzetting;
- DST-overgang testcases;
- all-day items niet als moment in lokale tijd behandelen;
- recurrerende events behouden origin timezone en presentatie policy.

## Observability

- lokale logs;
- geen sensitive content in logs;
- crash reports opt-in;
- diagnostische export;
- structured errors met user-safe message.

## Testen

- unit tests voor domeinregels;
- integration tests voor repositories;
- UI tests voor kernworkflows;
- recurrence edge cases;
- timezone/DST tests;
- packaging en upgrade tests;
- migrations tests.

- import/export tests voor iCalendar en andere ondersteunde formats;
- backup/restore/upgrade tests met oude en nieuwe data-versies;
- capability tests voor view-only en view-and-edit integraties;
- sync/subscription tests waarin de verschillen tussen publishen, abonnements en
  tweerichtingssynchronisatie expliciet worden getest.
