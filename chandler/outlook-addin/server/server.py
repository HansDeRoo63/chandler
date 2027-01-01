#!/usr/bin/env python3

import argparse
import html
import json
import os
import re
import ssl
import subprocess
import sys
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote


ROOT = Path(__file__).resolve().parent.parent


def yaml_scalar(value):
    text = "" if value is None else str(value)
    return json.dumps(text, ensure_ascii=False)


def is_chandler_item(text):
    return re.search(r"(?m)^chandler(?:_item)?:\s*true\s*$", text) is not None


def frontmatter(text):
    if not text.startswith("---"):
        return None
    match = re.match(r"\A---\r?\n(.*?)\r?\n---(?:\r?\n)?", text, re.DOTALL)
    return match.group(1) if match else None


def frontmatter_title(text, fallback):
    fm = frontmatter(text)
    if fm:
        match = re.search(r"(?m)^title:\s*(.+)$", fm)
        if match:
            value = match.group(1).strip()
            if value[:1] in ('"', "'"):
                value = value[1:-1]
            return value
    return fallback


def update_frontmatter(text, values):
    match = re.match(r"\A---\r?\n(.*?)\r?\n---(?:\r?\n)?(.*)\Z", text, re.DOTALL)
    if not match:
        body = text
        fm = ""
    else:
        fm = match.group(1)
        body = match.group(2)

    lines = fm.splitlines() if fm else []
    for key, value in values.items():
        pattern = re.compile(rf"^{re.escape(key)}:")
        replacement = f"{key}: {yaml_scalar(value)}"
        lines = [line for line in lines if not pattern.match(line)]
        lines.append(replacement)

    return "---\n" + "\n".join(lines) + "\n---\n" + body


def safe_name(title):
    name = re.sub(r'[\\/:*?"<>|]', "-", title).strip().rstrip(". ")
    name = re.sub(r"\s+", " ", name)
    return name[:120] or "Outlook ticket"


class ChandlerHandler(SimpleHTTPRequestHandler):
    vault = Path()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/api/tickets":
            tickets = []
            folder = self.vault / "Chandler"
            if folder.exists():
                for path in sorted(folder.rglob("*.md")):
                    try:
                        text = path.read_text(encoding="utf-8")
                    except OSError:
                        continue
                    if not is_chandler_item(text):
                        continue
                    rel = path.relative_to(self.vault).as_posix()
                    tickets.append({"path": rel, "title": frontmatter_title(text, path.stem)})
            self.send_json(200, tickets)
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/link":
            self.send_json(404, {"error": "Onbekend endpoint"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            path = payload.get("ticketPath")
            now = datetime.now().astimezone()

            values = {
                "outlook_message_id": payload.get("itemId") or "",
                "outlook_conversation_id": payload.get("conversationId") or "",
                "outlook_web_link": payload.get("webLink") or "",
                "outlook_subject": payload.get("subject") or "",
                "outlook_sender": payload.get("sender") or "",
                "outlook_summary": payload.get("summary") or "",
                "outlook_linked_at": now.isoformat(),
            }

            if path:
                file_path = (self.vault / unquote(path)).resolve()
                vault_root = self.vault.resolve()
                if vault_root not in file_path.parents:
                    self.send_json(400, {"error": "Ticketpad buiten vault"})
                    return
            else:
                title = payload.get("title") or payload.get("subject") or "Outlook ticket"
                folder = self.vault / "Chandler"
                folder.mkdir(parents=True, exist_ok=True)
                base = safe_name(title)
                file_path = folder / f"{base}.md"
                suffix = 2
                while file_path.exists():
                    file_path = folder / f"{base} {suffix}.md"
                    suffix += 1
                created = now.isoformat(timespec="seconds")
                file_path.write_text(
                    "---\n"
                    "chandler: true\n"
                    f"title: {yaml_scalar(title)}\n"
                    "triage: Inbox\n"
                    "task_status: Open\n"
                    f"scheduled_at: {created}\n"
                    f"due_at: {created}\n"
                    "priority:\n"
                    "tickler_at:\n"
                    "starred: false\n"
                    f"created_at: {now.isoformat()}\n"
                    "---\n\n"
                    f"# {title}\n\n"
                    "## Outlook\n\n"
                    "## Notes\n\n",
                    encoding="utf-8",
                )

            text = file_path.read_text(encoding="utf-8")
            file_path.write_text(update_frontmatter(text, values), encoding="utf-8")
            rel = file_path.relative_to(self.vault).as_posix()
            self.send_json(200, {"path": rel})
        except Exception as error:
            self.send_json(500, {"error": str(error)})


def ensure_certificate(cert_dir):
    cert_dir.mkdir(parents=True, exist_ok=True)
    cert = cert_dir / "localhost.crt"
    key = cert_dir / "localhost.key"
    if cert.exists() and key.exists():
        return cert, key
    subprocess.run([
        "openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes",
        "-keyout", str(key), "-out", str(cert), "-days", "365",
        "-subj", "/CN=localhost",
        "-addext", "subjectAltName=DNS:localhost,IP:127.0.0.1",
    ], check=True)
    return cert, key


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--vault", default="/home/deroohans/Documents/testvault")
    parser.add_argument("--port", type=int, default=8443)
    args = parser.parse_args()

    ChandlerHandler.vault = Path(args.vault).expanduser().resolve()
    cert, key = ensure_certificate(ROOT / "certs")

    server = ThreadingHTTPServer(("127.0.0.1", args.port), ChandlerHandler)
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain(certfile=cert, keyfile=key)
    server.socket = context.wrap_socket(server.socket, server_side=True)
    print(f"Chandler Outlook connector running at https://localhost:{args.port}")
    print(f"Vault: {ChandlerHandler.vault}")
    server.serve_forever()


if __name__ == "__main__":
    main()
