#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
