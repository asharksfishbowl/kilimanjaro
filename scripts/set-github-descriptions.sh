#!/usr/bin/env bash
# Updates GitHub "About" descriptions for A Shark's Fishbowl repos.
# Requires a personal token with `repo` (or public_repo) scope:
#   GH_TOKEN=... ./scripts/set-github-descriptions.sh
set -euo pipefail

OWNER="${OWNER:-asharksfishbowl}"

edit() {
  local repo="$1"
  local description="$2"
  local homepage="${3:-}"
  echo "→ $OWNER/$repo"
  if [[ -n "$homepage" ]]; then
    gh repo edit "$OWNER/$repo" --description "$description" --homepage "$homepage"
  else
    gh repo edit "$OWNER/$repo" --description "$description"
  fi
}

edit kilimanjaro \
  "Live synthwave hub for A Shark's Fishbowl — React, Rust, Python, SQLite, Three.js, deck.gl" \
  "https://asharksfishbowl.com"

edit fighter-rpg-showdown-3d \
  "2.5D neon fighter RPG with shark fighters, empire map, and XP" \
  "https://asharksfishbowl.com/arena/"

edit ArenaRPG \
  "C++ arena fighter RPG lab — deeper combat and progression on the way to a public build"

edit "N.A.M.E.C" \
  "Co-op fantasy survival RPG in Unreal Engine 5 — dig, craft Jobs, trade with kingdoms, fight Souls-like bosses" \
  "https://namec-wiki.azurewebsites.net/recordings/"

edit Armada \
  "Small-language-model trainer and agent factory with a shared training + runtime harness"

edit swarm-hunter \
  "Agent toolkit that finds and scores online swarms for signal, leads, and donations"

edit DealSniper \
  "Retail deal radar that ranks finds across markets against your price rules"

edit LMC-Theater \
  "Interactive theater experience — showtimes, stages, and neon house lights"

edit asf-studio \
  "Flagship A Shark's Fishbowl studio repo — courses, media, DIY, and experimental software"

edit asf-courses \
  "Project-based software and creative courses from A Shark's Fishbowl"

edit neon-signal-records \
  "Synthwave and soundtrack drops from Neon Signal Records / A Shark's Fishbowl"

edit precious-plastic-lab \
  "Maker lab for recycling scrap plastic into new objects, tools, and teaching kits"

edit multiplatform-cursor-mcp \
  "Multiplatform Cursor MCP experiments from the Fishbowl lab"

edit "707468747768" \
  "Experimental Python thank-you project from the Fishbowl lab"

edit ai-money-maker \
  "Research lab for AI systems that list ideas, execute plans, and realize revenue"

edit the-profit \
  "Instruction set for a Crustafarianism profit agent — insights with a 1984 lens"

edit bluesky-marketing-divison \
  "Bluesky marketing experiments and automation for A Shark's Fishbowl"

echo "Done."
