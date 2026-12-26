# 3. Domeinmodel

Dit model is een modernisatie van concepten in de Chandler-bron. Het is geen
1-op-1 mapping van ChandlerDB-schema-klassen.

Historisch gebruikt Chandler een Note als basiseenheid voor informatie. Notes
kunnen zijn, of gedrag krijgen als, starred items, taken, events, berichten of
adresserbare items. Voor een nieuw model moet elke gekozen representatie dezelfde
semantiek behouden: één duidelijk en stabiel item kan in meerdere contexten worden
gebruikt, zonder dat stamp-/interne repositoryconcepten als technische details in
de UI verschijnen.

## Item

| Eigenschap | Type | Opmerking |
|---|---|---|
| id | UUID | stabiele identifier |
| type | enum/relation | note, task, event, message, contact |
| title | text | gebruikersnaam |
| body | rich text/markdown | hoofdtekst |
| created_at | timestamp | |
| updated_at | timestamp | |
| deleted_at | timestamp? | soft delete |
| private | boolean | |
| read | boolean | |
| needs_reply | boolean | voor toekomstige communication features |
| status | enum | Nieuwbouwkan status per itemtype hebben |
| collections | relation | meerdere collecties mogelijk |

## Task

Een task kan een eigen entiteit zijn of een compositie van Item + TaskDetails.

Aanbevolen velden:

- state: open/completed/cancelled;
- scheduled_at;
- due_at;
- priority;
- responsible;
- completed_at;
- parent_task_id;
- reminder_ids.

De oude `TaskStamp` annotates een `Note`, met taskgerelateerde requestor/requestee-
concepten. Voor een nieuw teammodel kunnen requestor/requestee worden gemapt op
creator/responsible/participants.

## Event

| Eigenschap | Type |
|---|---|
| id | UUID |
| item_id | relation |
| start_at | datetime/timezone |
| end_at/duration | datetime/timedelta |
| all_day | boolean |
| flexible_time | boolean |
| location_id/text | relation or text |
| recurrence_rule_id | relation |
| transparency | enum |
| organizer | relation/text |
| participants | relation/list |

Oude `EventStamp` heeft `startTime`, `duration`, `allDay`, `anyTime`,
`location`, `rruleset`, deelnemers en transparantieconcepten.

## RecurrenceRule

- frequency;
- interval;
- weekdays;
- monthday;
- position;
- count;
- until;
- exclusions;
- additions;
- timezone;
- DTStart.

Recurrence moet als aparte domeinlaag worden behandeld. Occurrences mogen niet
allemaal als editable master-items worden opgeslagen wanneer ze afgeleid kunnen
worden.

## Collection

| Eigenschap | Type |
|---|---|
| id | UUID |
| name | text |
| parent_id | optional |
| kind | manual/smart/system |
| filter | structured filter |
| sources | relations |
| color | text |
| position | integer |

Een item-collection-relatie ondersteunt meerdere collecties.

## Reminder

- id;
- target item/event/task;
- absolute_at;
- relative_offset;
- relative_to;
- status pending/dismissed/snoozed;
- snooze_until;
- prompt_user.

## Triage/status

De oude bron kent NOW/LATER/DONE en timestamps voor recentere sortering.

Historische documentatie verdeelt een collectie in NOW/LATER/DONE-secties.
Events kunnen op basis van hun starttijd automatisch NOW worden; custom tickler
alarms kunnen Notes naar NOW verplaatsen.

Nieuwe optie:

- `status`: inbox/now/later/done;
- `status_changed_at`;
- optioneel section/statusoverride;
- automatische statusregels.

## Contact

- name parts;
- email addresses;
- phone addresses;
- organization;
- relations to events/tasks/messages.

Voor MVP kan dit worden uitgesteld of als eenvoudige ingebedde contacttekst
worden opgenomen.

## Message/account (uitbreiding)

- account;
- folder;
- remote identifier;
- participants;
- subject;
- body;
- sent/received timestamps;
- attachments;
- sync status.

Dit model is functioneel conceptueel. Niet van legacy Python mailklassen
afkoppelen als data-spec.
