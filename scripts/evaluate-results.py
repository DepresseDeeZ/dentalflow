"""
DentalFlow Level 3 Evaluation Script.
Zero third-party dependencies (Python stdlib only).

Usage:
  1. Validate dataset integrity only:
     python scripts/evaluate-results.py --check-dataset

  2. Evaluate an actual results JSON file exported from n8n/Notion:
     python scripts/evaluate-results.py --actual test-data/actual-results.json
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

LABELS = ["customer", "applicant", "spam", "other"]
ROOT = Path(__file__).resolve().parent.parent
INQUIRIES_PATH = ROOT / "test-data" / "inquiries.json"
EXPECTED_PATH = ROOT / "test-data" / "expected-results.json"


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def check_dataset() -> int:
    inquiries = load_json(INQUIRIES_PATH)
    expected = load_json(EXPECTED_PATH)
    inq_ids = [r["id"] for r in inquiries]
    exp_ids = [r["id"] for r in expected]

    assert len(inquiries) == 20, f"Expected 20 inquiries, found {len(inquiries)}"
    assert inq_ids == exp_ids, "Inquiry IDs and Expected IDs do not match!"

    val_invalid = sum(1 for r in expected if not r["should_pass_validation"])
    dupes = sum(1 for r in expected if r["is_duplicate"])
    reviews = sum(1 for r in expected if r["expect_manual_review"])
    classifiable = [r for r in expected if r["should_pass_validation"] and not r["is_duplicate"]]

    counts = {lbl: sum(1 for r in classifiable if r["expected_type"] == lbl) for lbl in LABELS}

    print("Dataset Integrity: OK")
    print(f"  Total messages:        {len(inquiries)}")
    print(f"  Invalid (pre-LLM):     {val_invalid}")
    print(f"  Duplicates (dedupe):   {dupes}")
    print(f"  Classifiable:          {len(classifiable)} {counts}")
    print(f"  Expected manual rev.:  {reviews}")
    return 0


def evaluate(actual_path: Path) -> int:
    expected_rows = {r["id"]: r for r in load_json(EXPECTED_PATH)}
    actual_rows = {r["id"]: r for r in load_json(actual_path)}

    matrix: dict[str, dict[str, int]] = defaultdict(lambda: defaultdict(int))
    correct = 0
    total_cls = 0
    manual_reviews = 0
    errors = 0
    dupes_prevented = 0
    blocked_invalid = 0

    for row_id, exp in expected_rows.items():
        act = actual_rows.get(row_id)
        if not act:
            errors += 1
            continue

        if act.get("error"):
            errors += 1
            continue

        if not exp["should_pass_validation"]:
            if act.get("validation_blocked"):
                blocked_invalid += 1
            continue

        if exp["is_duplicate"]:
            if act.get("duplicate_blocked"):
                dupes_prevented += 1
            continue

        if act.get("status") == "Needs review":
            manual_reviews += 1

        exp_type = exp["expected_type"]
        act_type = act.get("actual_type", "other")
        matrix[exp_type][act_type] += 1
        total_cls += 1
        if act_type == exp_type:
            correct += 1

    acc = (correct / total_cls * 100.0) if total_cls else 0.0
    print("# DentalFlow Evaluation Report\n")
    print(f"- **Classification Accuracy:** {correct}/{total_cls} ({acc:.1f}%)")
    print(f"- **Manual Reviews Triggered:** {manual_reviews}")
    print(f"- **Invalid Inputs Blocked (pre-LLM):** {blocked_invalid}")
    print(f"- **Duplicates Prevented (idempotency):** {dupes_prevented}")
    print(f"- **Runtime Errors:** {errors}\n")
    print("## Confusion Matrix (rows = expected, cols = actual)\n")
    header = "| Expected \\ Actual | " + " | ".join(LABELS) + " |"
    sep = "| :--- | " + " | ".join([":---:"] * len(LABELS)) + " |"
    print(header)
    print(sep)
    for exp_lbl in LABELS:
        row_vals = " | ".join(str(matrix[exp_lbl][act_lbl]) for act_lbl in LABELS)
        print(f"| **{exp_lbl}** | {row_vals} |")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Evaluate DentalFlow test suite results.")
    parser.add_argument("--check-dataset", action="store_true", help="Validate test-data JSON integrity.")
    parser.add_argument("--actual", type=Path, help="Path to actual results JSON.")
    args = parser.parse_args()

    if args.check_dataset:
        return check_dataset()
    if args.actual:
        return evaluate(args.actual)
    return check_dataset()


if __name__ == "__main__":
    raise SystemExit(main())
