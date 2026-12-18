---
name: res-market-sizing-tam-sam-som
description: >-
  Use when: Preparing investor pitch decks, business cases, or annual strategic plans that require credible market size estimates. Builds auditable Total Addressable Market (TAM), Serviceable Addressable Market (SAM), and Serviceable Obtainable Market (SOM) models by reconciling bottoms-up unit economics with top-down industry benchmarks. Produces: Bottoms-up TAM, SAM, and SOM calculation model with explicit formulas. | Kích hoạt khi cần: Ước tính quy mô thị trường TAM, SAM, SOM từ trên xuống và dưới lên - Xây dựng mô hình quy mô thị trường TAM, SAM và SOM có thể kiểm chứng bằng cách đối chiếu kinh tế đơn vị từ dưới lên với dữ liệu chuẩn ngành từ trên xuống..
---

# Defensible Top-Down and Bottoms-Up TAM, SAM, and SOM Market Sizing (Ước tính quy mô thị trường TAM, SAM, SOM từ trên xuống và dưới lên)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-market-sizing-tam-sam-som`
> **VI Summary:** Xây dựng mô hình quy mô thị trường TAM, SAM và SOM có thể kiểm chứng bằng cách đối chiếu kinh tế đơn vị từ dưới lên với dữ liệu chuẩn ngành từ trên xuống.

## 1. When to Use / Khi nào kích hoạt
- Preparing investor pitch decks, business cases, or annual strategic plans that require credible market size estimates.
- Evaluating whether a new product line or geographic expansion justifies R&D and go-to-market investment.
- Stress-testing inflated third-party market research claims using concrete customer counts and pricing.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Bottoms-Up Primacy: Ground TAM/SAM in countable target buyers multiplied by realistic annual contract value (ACV) or spend.
- Top-Down Triangulation: Use macro industry reports only as a sanity-check ceiling, never as the sole basis for SOM.
- Explicit Funnel Filters: Document every geographic, technical, regulatory, and go-to-market filter narrowing TAM to SAM and SAM to SOM.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Product & Value Proposition** | What is being sold, pricing model (SaaS, transactional, hardware), and expected ACV/ARPU. |
| **Target Customer Segments** | Ideal customer profiles (company size, vertical, persona, or consumer demographic). |
| **Geographic & Delivery Scope** | Target regions, languages, compliance certifications, and distribution channels. |
| **Time Horizon** | Target year(s) for SOM capture (typically Year 1-3 or Year 5). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Define Market Boundaries and Unit of Analysis
  - Specify the exact buyer unit (e.g., mid-market US hospitals, SMB e-commerce merchants, active smartphone users).
  - Establish annual revenue per unit (ACV, ARPU, or gross margin take-rate) rather than gross transaction volume.

### Step 2: Build Bottoms-Up TAM and SAM
  - Count total global/regional units matching the broad problem space and multiply by realistic ACV for TAM.
  - Apply explicit eligibility filters (geography, tech stack, compliance, budget tier) to narrow TAM to SAM.

### Step 3: Model Capacity-Constrained SOM
  - Calculate realistic 3-to-5 year obtainable share based on sales capacity, CAC payback, churn, and competitive win rates.
  - Verify that implied market share % of SAM aligns with comparable category entrants.

### Step 4: Triangulate with Top-Down Benchmarks
  - Gather 2-3 reputable top-down industry sizing figures and adjust them to match your exact product scope.
  - Reconcile any >30% gap between top-down and bottoms-up estimates by auditing pricing or segment definitions.

### Step 5: Run Sensitivity Analysis and Document Assumptions
  - Produce Bear, Base, and Bull scenarios varying ACV and penetration rate.
  - Package a transparent assumption table citing every census, filing, or benchmark source.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Bottoms-Up Formula: TAM = Total Target Buyers x Realistic Annual Spend; SAM = TAM x Eligibility Filter %; SOM = SAM x Realistic Capture % (or Sales Capacity x Win Rate x ACV).
- Revenue vs. GMV Rule: Always size market in net revenue (or take-rate) to the business, never raw GMV unless explicitly labeled.
- Share Sanity Rule: Claiming >10% SOM within 3 years in a fragmented market requires explicit distribution advantage proof.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Citing a giant macro industry number ('the $500B healthcare market') and claiming 'we only need 1%' without bottoms-up math.
- [!] Confusing total customer revenue with willingness-to-pay for your specific software or service.
- [!] Using unadjusted global TAM figures when the product only supports one language or regulatory regime.

### Verification Checklist
- [ ] Bottoms-up TAM, SAM, and SOM calculation model with explicit formulas.
- [ ] Top-down vs. bottoms-up reconciliation note explaining any variance.
- [ ] Bear / Base / Bull sensitivity table on ACV and adoption rate.
- [ ] Cited assumption register linking every count and benchmark to its source.
