# DentalFlow — KI-gestütztes Geschäftsprozess-Automatisierungssystem

Portfolio-Projekt für die **GOESMANN DIGITAL CONSULTING GmbH (GDC)**, Paderborn.  
DentalFlow automatisiert zentrale Abläufe einer fiktiven deutschen Zahnarztpraxis mit **100 % synthetischen Daten**:

1. **Kundenanfragen** — Erfassung, strukturierte Klassifizierung, Dringlichkeitseinstufung, sichere deutsche Antwortentwürfe und menschliche Freigabe
2. **Bewerbungsanfragen** — strukturierte Erfassung ohne automatisches Ranking oder Ablehnen
3. **Unternehmensrecherche & Reporting** — wöchentliche Kennzahlen in Notion und quellenbasierte, SSRF-sichere Recherche

## Status

| Level | Name | Status |
| :--- | :--- | :--- |
| **1** | **Router** (Formular → Validierung → Gemini `3.6 Flash` JSON → Notion) | ✅ Fertig |
| **2** | **Trust** (Idempotenz, QC-Prüfung, deutscher Antwortentwurf, Safety-Check, Error Log) | ✅ Fertig |
| **3** | **Action** (ClickUp-Vorlage, Wochenbericht live, 20-Nachrichten-Testsuite) | ✅ Fertig *(ClickUp-Vorlage bereit)* |
| **4** | **Research** (SSRF-sichere Website-Recherche, quellenbasierte Ergebnisse) | ✅ Fertig |
| **5** | **Dashboard** (Next.js 15 + TypeScript Console, Landing Page, `/setup`, `/api/intake`) | ✅ Fertig |

## Demo-Video (45s)

[![DentalFlow Demo-Video ansehen](docs/media/dentalflow-demo-poster.jpg)](docs/media/DentalFlow_Demo.mp4)

**[DentalFlow_Demo.mp4 ansehen / herunterladen](docs/media/DentalFlow_Demo.mp4)** (`1080p`, `45s`, `100 % synthetische Demodaten`).

---

## Schnellstart (5 Minuten)

```powershell
# 1. Repository klonen
git clone https://github.com/DepresseDeeZ/dentalflow.git
cd dentalflow

# 2. n8n lokal mit Docker starten (http://localhost:5678; unter Windows ggf. docker.exe)
docker compose up -d

# 3. Alle 4 Notion-Datenbanken anlegen (Elternseite vorher mit Integration verbinden)
python scripts/setup_notion.py

# 4. Landing Page & Operations Dashboard starten (http://localhost:3000)
cd dashboard
Copy-Item .env.local.example .env.local   # Notion-Secret + 4 DB-IDs für Live-Daten eintragen
npm install
npm run build
npm run start
```

> Ohne `dashboard/.env.local` startet das Dashboard direkt mit explizit gekennzeichneten **Demo-Daten**.

Importiere anschließend die bereinigten Workflow-JSON-Dateien aus `workflows/` in n8n (`••• → Import JSON`), verknüpfe `DentalFlow Notion` und `DentalFlow Gemini`, **wähle in jedem Gemini-Node dein Modell aus** (in den bereinigten Exports ist `modelId.value` absichtlich leer `""`), veröffentliche `DentalFlow - Error Handler` und hinterlege ihn in den Workflow-Einstellungen. Eine ausführliche Schritt-für-Schritt-Anleitung findest du in [docs/setup.md](docs/setup.md) sowie direkt in der Web-App unter **`http://localhost:3000/setup`**.

## Beliebige Web-Formulare anbinden (`POST /api/intake`)

```bash
curl -X POST http://localhost:3000/api/intake \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Anna Becker",
    "email": "anna.becker@example.com",
    "source": "webflow_contact_form",
    "message": "Ich habe starke Zahnschmerzen und brauche dringend einen Termin."
  }'
```

Funktioniert mit OnePage, Webflow, Tally, WordPress, React und eigenen HTML-Formularen — inklusive Rate-Limiting (`429`), 32-KB-Größenlimit (`413`), optionaler Bearer-Auth (`INTAKE_WEBHOOK_SECRET`, `401`), HTML-Escaping, Prompt-Injection-Kennzeichnung, SSRF-Prüfung und idempotentem `dedupeKey`.

## Dokumentation

- [Setup & Connect Guide (EN)](docs/setup.md) — Docker, Notion, Gemini, n8n-Workflows, `.env.local`, externe Formulare & Troubleshooting (auch unter `/setup` in der App)
- [Architektur (EN)](docs/architecture.md) — Systemdiagramm, 5 Level, Notion-Schemas, Sicherheits- & Performance-Konzept
- [Testing & Verifikation (EN)](docs/testing.md) — 20-Nachrichten-Testsuite, Idempotenz, SSRF-Test & API-Checks
- [Security Review (EN)](docs/security-review.md) — OWASP API / LLM01 / Secrets-Prüfung und offene Härtungspunkte für Produktion

## Projektstruktur

```text
dentalflow/
├── docker-compose.yml       # Lokales n8n gebunden an 127.0.0.1:5678
├── .env.example             # Vorlage für lokale Umgebungsvariablen
├── workflows/level-1..4/    # Bereinigte n8n-Workflow-JSONs (ohne Secrets)
├── test-data/               # 20 synthetische deutsche Anfragen + Soll-Labels
├── scripts/                 # setup_notion.py & evaluate-results.py (nur Python-Stdlib)
├── docs/                    # Setup, Architektur, Testing, Sicherheit & Interview
└── dashboard/               # Next.js 15 Landing Page, /setup, Dashboard & /api/intake
```

## Sicherheits- & Datenschutzrichtlinie

- Alle Daten sind **100 % synthetisch**.
- Keine Secrets, API-Tokens oder Zugangsdaten werden in Git gespeichert.
- KI-Antworten werden **niemals automatisch versendet**.
- Bewerbungen werden **niemals automatisch gerankt oder abgelehnt**.
