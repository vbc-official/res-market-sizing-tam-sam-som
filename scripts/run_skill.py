#!/usr/bin/env python3
"""Python runner and input validator for res-market-sizing-tam-sam-som."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "457",
  "slug": "res-market-sizing-tam-sam-som",
  "title": "Defensible Top-Down and Bottoms-Up TAM, SAM, and SOM Market Sizing",
  "description": "Builds auditable Total Addressable Market (TAM), Serviceable Addressable Market (SAM), and Serviceable Obtainable Market (SOM) models by reconciling bottoms-up unit economics with top-down industry benchmarks.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Product & Value Proposition",
      "detail": "What is being sold, pricing model (SaaS, transactional, hardware), and expected ACV/ARPU."
    },
    {
      "field": "Target Customer Segments",
      "detail": "Ideal customer profiles (company size, vertical, persona, or consumer demographic)."
    },
    {
      "field": "Geographic & Delivery Scope",
      "detail": "Target regions, languages, compliance certifications, and distribution channels."
    },
    {
      "field": "Time Horizon",
      "detail": "Target year(s) for SOM capture (typically Year 1-3 or Year 5)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Market Boundaries and Unit of Analysis",
      "actions": [
        "Specify the exact buyer unit (e.g., mid-market US hospitals, SMB e-commerce merchants, active smartphone users).",
        "Establish annual revenue per unit (ACV, ARPU, or gross margin take-rate) rather than gross transaction volume."
      ]
    },
    {
      "stepTitle": "Build Bottoms-Up TAM and SAM",
      "actions": [
        "Count total global/regional units matching the broad problem space and multiply by realistic ACV for TAM.",
        "Apply explicit eligibility filters (geography, tech stack, compliance, budget tier) to narrow TAM to SAM."
      ]
    },
    {
      "stepTitle": "Model Capacity-Constrained SOM",
      "actions": [
        "Calculate realistic 3-to-5 year obtainable share based on sales capacity, CAC payback, churn, and competitive win rates.",
        "Verify that implied market share % of SAM aligns with comparable category entrants."
      ]
    },
    {
      "stepTitle": "Triangulate with Top-Down Benchmarks",
      "actions": [
        "Gather 2-3 reputable top-down industry sizing figures and adjust them to match your exact product scope.",
        "Reconcile any >30% gap between top-down and bottoms-up estimates by auditing pricing or segment definitions."
      ]
    },
    {
      "stepTitle": "Run Sensitivity Analysis and Document Assumptions",
      "actions": [
        "Produce Bear, Base, and Bull scenarios varying ACV and penetration rate.",
        "Package a transparent assumption table citing every census, filing, or benchmark source."
      ]
    }
  ],
  "rules": [
    "Bottoms-Up Formula: TAM = Total Target Buyers x Realistic Annual Spend; SAM = TAM x Eligibility Filter %; SOM = SAM x Realistic Capture % (or Sales Capacity x Win Rate x ACV).",
    "Revenue vs. GMV Rule: Always size market in net revenue (or take-rate) to the business, never raw GMV unless explicitly labeled.",
    "Share Sanity Rule: Claiming >10% SOM within 3 years in a fragmented market requires explicit distribution advantage proof."
  ],
  "pitfalls": [
    "Citing a giant macro industry number ('the $500B healthcare market') and claiming 'we only need 1%' without bottoms-up math.",
    "Confusing total customer revenue with willingness-to-pay for your specific software or service.",
    "Using unadjusted global TAM figures when the product only supports one language or regulatory regime."
  ],
  "checklist": [
    "Bottoms-up TAM, SAM, and SOM calculation model with explicit formulas.",
    "Top-down vs. bottoms-up reconciliation note explaining any variance.",
    "Bear / Base / Bull sensitivity table on ACV and adoption rate.",
    "Cited assumption register linking every count and benchmark to its source."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
