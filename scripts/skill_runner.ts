import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
