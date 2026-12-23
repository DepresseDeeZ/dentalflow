# DentalFlow — KI-gestütztes Geschäftsprozess-Automatisierungssystem

Portfolio-Projekt für die **GOESMANN DIGITAL CONSULTING GmbH (GDC)**, Paderborn.  
DentalFlow automatisiert zentrale Abläufe einer fiktiven deutschen Zahnarztpraxis mit **100 % synthetischen Daten**:

1. **Kundenanfragen** — Erfassung, strukturierte Klassifizierung, Dringlichkeitseinstufung, sichere deutsche Antwortentwürfe, Eskalation
2. **Bewerbungsanfragen** — strukturierte Erfassung ohne automatisches Ranking oder Ablehnen
3. **Unternehmensrecherche & Reporting** — wöchentliche Kennzahlen und quellenbasierte Recherche

## Status

| Level | Name | Status |
| :--- | :--- | :--- |
| **1** | **Router** (Formular → Validierung → Gemini `3.6 Flash` JSON → Notion) | ✅ Fertig |
| **2** | **Trust** (Idempotenz, QC-Prüfung, deutscher Antwortentwurf, Safety-Check, Error Log) | ✅ Fertig |
| **3** | **Action** (ClickUp-Vorlage, Wochenbericht live, 20-Nachrichten-Testsuite) | ✅ Fertig *(ClickUp-Vorlage bereit)* |
| **4** | **Research** (SSRF-sichere Website-Recherche, quellenbasierte Ergebnisse) | ✅ Fertig |
| **5** | **Dashboard** (Next.js + TypeScript Operations Dashboard) | ✅ Fertig |

## Lokales Setup

1. n8n starten:
   ```powershell
   docker.exe compose up -d
   ```
2. n8n im Browser öffnen: `http://localhost:5678`.
3. Level 5 Operations Dashboard starten:
   ```powershell
   cd dashboard
   npm install
   npm run dev
   ```
   Öffne `http://localhost:3000` *(kopiere `dashboard/.env.local.example` nach `dashboard/.env.local`, um Live-Notion-Daten serverseitig anzubinden; andernfalls werden explizit gekennzeichnete Demo-Daten angezeigt).*
4. Bei Bedarf `.env.example` nach `.env` kopieren (`.env` niemals committen).
5. API-Schlüssel direkt in den **n8n Credentials** hinterlegen (niemals in exportierten Workflow-JSON-Dateien).

## Sicherheits- & Datenschutzrichtlinie

- Alle Daten sind **100 % synthetisch**.
- Keine Secrets, API-Tokens oder Zugangsdaten werden in Git gespeichert.
- KI-Antworten werden **niemals automatisch versendet**.
- Bewerbungen werden **niemals automatisch gerankt oder abgelehnt**.
