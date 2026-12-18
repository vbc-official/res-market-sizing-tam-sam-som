#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="457"
SKILL_SLUG="res-market-sizing-tam-sam-som"
REPO_URL="https://github.com/vbc-official/res-market-sizing-tam-sam-som.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Product & Value Proposition" "What is being sold, pricing model (SaaS, transactional, hardware), and expected ACV/ARPU."
  printf '  - %s: %s\n' "Target Customer Segments" "Ideal customer profiles (company size, vertical, persona, or consumer demographic)."
  printf '  - %s: %s\n' "Geographic & Delivery Scope" "Target regions, languages, compliance certifications, and distribution channels."
  printf '  - %s: %s\n' "Time Horizon" "Target year(s) for SOM capture (typically Year 1-3 or Year 5)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bottoms-up TAM, SAM, and SOM calculation model with explicit formulas."
  printf '%s\n' "2. [ ] Top-down vs. bottoms-up reconciliation note explaining any variance."
  printf '%s\n' "3. [ ] Bear / Base / Bull sensitivity table on ACV and adoption rate."
  printf '%s\n' "4. [ ] Cited assumption register linking every count and benchmark to its source."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
