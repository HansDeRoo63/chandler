# Chandler Outlook Add-in

This add-in is a local-development Outlook integration skeleton. Outlook is not
installed on this VM, so it cannot be loaded or runtime-tested here.

## What it does

- reads the selected Outlook message's subject and sender;
- reads item/conversation identifiers where exposed by Office.js;
- lists Chandler Markdown tickets from `<vault>/Chandler`;
- creates or updates a Chandler ticket with Outlook metadata;
- runs from a local HTTPS server so Office.js can use it in a task pane.

Office Add-ins cannot safely write arbitrary local vault files directly from
the browser task pane. This project therefore uses a local HTTPS connector that
receives the selected e-mail metadata and writes Markdown in the configured
vault.

## Start

Voor een handmatige Windows-installatie staat de stap-voor-stap procedure in
[INSTALLATIE-WINDOWS.md](INSTALLATIE-WINDOWS.md).

1. Install Python 3 and OpenSSL.
2. Start:

   ```bash
   python3 server/server.py --vault /path/to/obsidian-vault
   ```

3. Open `https://localhost:8443/taskpane.html` once and trust the locally
   generated certificate.
4. Sideload `manifest.xml` in Outlook desktop or Outlook on the web.

The connector writes the certificate under `certs/`. Do not commit that
directory or a private key.

## Vault protocol

Chandler tickets are Markdown files with `chandler: true` frontmatter under
`<vault>/Chandler`.

Outlook metadata is stored in fields such as:

- `outlook_message_id`
- `outlook_conversation_id`
- `outlook_web_link`
- `outlook_subject`
- `outlook_sender`
- `outlook_summary`
- `outlook_linked_at`
