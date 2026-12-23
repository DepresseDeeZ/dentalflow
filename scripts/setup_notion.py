"""
One-shot Notion schema bootstrapper for DentalFlow.
Creates (inside your 'DentalFlow Operations' parent page):
  1. Inquiries
  2. Error Log
  3. Weekly Reports
  4. Research Records

Zero third-party dependencies (uses Python stdlib only).
Reads NOTION_API_KEY from env or prompts securely via getpass (never echoed).
"""

import getpass
import json
import os
import re
import sys
import urllib.error
import urllib.request

NOTION_VERSION = "2022-06-28"
API_BASE = "https://api.notion.com/v1"


def normalize_notion_id(raw: str) -> str:
    """Extract a 32-char Notion ID from a raw ID or full Notion URL."""
    cleaned = raw.strip().split("?")[0].split("#")[0]
    match = re.search(r"([0-9a-fA-F]{32})", cleaned.replace("-", ""))
    if not match:
        raise ValueError(f"Could not find a 32-character Notion ID in: {raw!r}")
    h = match.group(1).lower()
    return f"{h[0:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:32]}"


def notion_request(method: str, path: str, token: str, payload: dict | None = None) -> dict:
    url = f"{API_BASE}{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {token}",
            "Notion-Version": NOTION_VERSION,
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Notion API {e.code} on {path}: {body}") from e


def rich_text_col() -> dict:
    return {"rich_text": {}}


def number_col() -> dict:
    return {"number": {"format": "number"}}


def select_col(options: list[tuple[str, str]]) -> dict:
    return {"select": {"options": [{"name": name, "color": color} for name, color in options]}}


def build_schemas(parent_page_id: str) -> list[tuple[str, str, dict]]:
    parent = {"type": "page_id", "page_id": parent_page_id}
    return [
        (
            "NOTION_INQUIRIES_DB_ID",
            "Inquiries",
            {
                "parent": parent,
                "title": [{"type": "text", "text": {"content": "Inquiries"}}],
                "properties": {
                    "Name": {"title": {}},
                    "Email": {"email": {}},
                    "Message": rich_text_col(),
                    "Type": select_col([
                        ("customer", "blue"),
                        ("applicant", "purple"),
                        ("spam", "gray"),
                        ("other", "yellow"),
                    ]),
                    "Urgency": select_col([
                        ("low", "green"),
                        ("medium", "orange"),
                        ("high", "red"),
                    ]),
                    "Confidence": number_col(),
                    "Summary": rich_text_col(),
                    "Missing info": rich_text_col(),
                    "Draft reply": rich_text_col(),
                    "Research": rich_text_col(),
                    "Status": select_col([
                        ("New", "blue"),
                        ("Needs review", "orange"),
                        ("Approved", "green"),
                        ("Error", "red"),
                    ]),
                    "Dedupe key": rich_text_col(),
                    "Created": {"created_time": {}},
                },
            },
        ),
        (
            "NOTION_ERROR_LOG_DB_ID",
            "Error Log",
            {
                "parent": parent,
                "title": [{"type": "text", "text": {"content": "Error Log"}}],
                "properties": {
                    "Error": {"title": {}},
                    "Workflow": rich_text_col(),
                    "Step": rich_text_col(),
                    "Inquiry": rich_text_col(),
                    "Execution ID": rich_text_col(),
                    "Created": {"created_time": {}},
                },
            },
        ),
        (
            "NOTION_WEEKLY_REPORTS_DB_ID",
            "Weekly Reports",
            {
                "parent": parent,
                "title": [{"type": "text", "text": {"content": "Weekly Reports"}}],
                "properties": {
                    "Week": {"title": {}},
                    "Total": number_col(),
                    "Customers": number_col(),
                    "Applicants": number_col(),
                    "Spam": number_col(),
                    "Needs review": number_col(),
                    "Approved": number_col(),
                    "Errors": number_col(),
                    "Commentary": rich_text_col(),
                },
            },
        ),
        (
            "NOTION_RESEARCH_DB_ID",
            "Research Records",
            {
                "parent": parent,
                "title": [{"type": "text", "text": {"content": "Research Records"}}],
                "properties": {
                    "Company": {"title": {}},
                    "Website": {"url": {}},
                    "Findings": rich_text_col(),
                    "Sources": rich_text_col(),
                    "Research date": {"date": {}},
                    "Status": select_col([
                        ("Pending", "gray"),
                        ("Completed", "green"),
                        ("Needs review", "orange"),
                        ("Error", "red"),
                    ]),
                },
            },
        ),
    ]


def main() -> int:
    token = os.environ.get("NOTION_API_KEY", "").strip()
    if not token:
        token = getpass.getpass("Paste your Notion Internal Integration Secret (hidden): ").strip()
    if not token:
        print("Error: NOTION_API_KEY is required.", file=sys.stderr)
        return 1

    raw_parent = os.environ.get("NOTION_PARENT_PAGE_ID", "").strip()
    if not raw_parent:
        raw_parent = input("Paste the URL or ID of your 'DentalFlow Operations' Notion page: ").strip()
    try:
        parent_page_id = normalize_notion_id(raw_parent)
    except ValueError as err:
        print(f"Error: {err}", file=sys.stderr)
        return 1

    print("\nCreating DentalFlow databases in Notion...\n")
    created_ids: dict[str, str] = {}
    for env_key, name, schema in build_schemas(parent_page_id):
        res = notion_request("POST", "/databases", token, schema)
        db_id = res["id"]
        created_ids[env_key] = db_id
        print(f"  [OK] {name:<18} -> {db_id}")

    print("\nDone! Add these IDs to your local (gitignored) .env if needed:")
    for k, v in created_ids.items():
        print(f"  {k}={v}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
