# Outlook add-in handmatig installeren op Windows

Deze instructie gaat uit van een handmatig gekopieerde Chandler-map en een
Windows-pc met Outlook desktop of Outlook on the web.

## 1. Vereisten

Op de Windows-pc zijn nodig:

- Python 3;
- OpenSSL;
- Outlook desktop (Microsoft 365/Office) of Outlook on the web;
- een Obsidian-vault;
- de volledige map `chandler/outlook-addin`.

Controleer Python en OpenSSL in PowerShell:

```powershell
py --version
openssl version
```

Als OpenSSL niet gevonden wordt, installeer het bijvoorbeeld via winget:

```powershell
winget install -e --id FireDaemon.OpenSSL
```

Heropen PowerShell na de installatie.

## 2. Plaats de bestanden

Kopieer de volledige add-inmap naar een vaste Windows-locatie, bijvoorbeeld:

```text
C:\Tools\Chandler\chandler-outlook-addin
```

De map moet ten minste deze bestanden bevatten:

```text
manifest.xml
taskpane.html
taskpane.js
taskpane.css
commands.html
server\server.py
assets\
```

## 3. Start de lokale Chandler-connector

Open PowerShell en start de connector met het absolute pad naar het
Obsidian-vault:

```powershell
cd C:\Tools\Chandler\chandler-outlook-addin
py server\server.py --vault "C:\Users\<Windows-gebruiker>\Documents\<Obsidian-vault>"
```

Voorbeeld:

```powershell
py server\server.py --vault "C:\Users\Hans\Documents\ObsidianVault"
```

De connector schrijft nieuwe tickets in:

```text
<Obsidian-vault>\Chandler
```

Laat dit PowerShell-venster open tijdens het gebruik. De connector draait op:

```text
https://localhost:8443
```

## 4. Vertrouw het lokale HTTPS-certificaat

Open in Edge of Chrome:

```text
https://localhost:8443/taskpane.html
```

Accepteer bij de certificaatwaarschuwing de geavanceerde toegang tot
localhost. De connector genereert bij de eerste start automatisch:

- `certs\localhost.crt`;
- `certs\localhost.key`.

Deze bestanden zijn lokale ontwikkelgegevens en mogen niet worden gedeeld of
gecommit.

## 5. Installeer het manifest in Outlook desktop

1. Open Outlook.
2. Open **Apps beheren** in het rechterdeelvenster of het Outlook-ribbon.
3. Kies **My add-ins**.
4. Open **Custom add-ins**.
5. Kies **Add from file**.
6. Selecteer:

   ```text
   C:\Tools\Chandler\chandler-outlook-addin\manifest.xml
   ```

7. Bevestig de installatie en start Outlook opnieuw indien de knop niet direct
   zichtbaar is.

Sommige beheerde bedrijfsaccounts blokkeren custom add-ins. In dat geval moet
een Outlook- of Microsoft-365-beheerder de sideload-policy toestaan of de
add-in via een geautoriseerde beheerderscatalogus beschikbaar stellen.

## 6. Installeer het manifest in Outlook on the web

1. Open Outlook in een browser.
2. Open **Instellingen**.
3. Kies **Apps beheren** of **Add-ins beheren**.
4. Open het onderdeel **Custom add-ins**.
5. Kies **Add from file**.
6. Selecteer `manifest.xml`.
7. Bevestig de installatie.

Afhankelijk van tenantpolicy kan sideloading voor Outlook on the web zijn
uitgeschakeld.

## 7. Gebruik de add-in

1. Houd de connector actief in PowerShell.
2. Open een gelezen Outlook-e-mail.
3. Klik op **Aan Chandler koppelen** in het Outlook-ribbon.
4. Koppel het bericht aan een bestaand Chandler-ticket of maak een nieuw ticket.

Tickets worden geschreven in de map `Chandler` in het geconfigureerde
Obsidian-vault.

## Problemen

### De knop staat niet in Outlook

- Start Outlook opnieuw.
- Controleer onder **My add-ins** of **Chandler Outlook** is ingeschakeld.
- Controleer of het geselecteerde bericht een gelezen e-mailbericht is.
- Controleer of in `manifest.xml` en in de actieve connector exact poort
  `8443` wordt gebruikt.

### `localhost:8443` is niet bereikbaar

- Controleer of het PowerShell-venster nog draait.
- Start de connector opnieuw.
- Open:

  ```text
  https://localhost:8443/taskpane.html
  ```

### Er verschijnt een certificaatwaarschuwing

Open eerst de taskpane-URL rechtstreeks in Edge of Chrome en accepteer het
lokale certificaat. Herstart Outlook daarna indien nodig.

### Outlook toont geen tickets

- Controleer of het `--vault`-pad naar de juiste Obsidian-vault verwijst.
- Controleer of de Markdown-tickets in `<vault>\Chandler` staan.
- Controleer of de tickets frontmatter met `chandler: true` bevatten.
