#!/usr/bin/env bash
# Puts the weekly trend readings on the Raspberry Pi (the one that hosts the Safe Streets test, ROADMAP.md) and runs
# them from cron every Monday at 3:17: the AI crawler and site tech check, then the MCP registry count. Copies only what the crawl needs into ~/apps/ai-crawlers (same layout as the repo)
# and any snapshots already made here into ~/data/ai-crawlers. Rerun after changing the crawl or its libs.
#
#   bash scripts/ai-crawlers/pi-setup.sh [user@host]
set -euo pipefail
HOST="${1:-nityahoyos@192.168.8.193}"
cd "$(dirname "$0")/../.."

ssh "$HOST" 'mkdir -p ~/apps/ai-crawlers/scripts/ai-crawlers ~/apps/ai-crawlers/scripts/mcp-registry ~/apps/ai-crawlers/src/lib ~/apps/ai-crawlers/src/data ~/data/ai-crawlers ~/data/mcp-registry ~/logs ~/bin'
rsync -a scripts/ai-crawlers/crawl.mjs "$HOST":apps/ai-crawlers/scripts/ai-crawlers/
rsync -a scripts/mcp-registry/count.mjs "$HOST":apps/ai-crawlers/scripts/mcp-registry/
rsync -a src/lib/safeFetch.js src/lib/aiCrawlers.js src/lib/llmsTxt.js src/lib/siteTech.js src/lib/mcpRegistry.js "$HOST":apps/ai-crawlers/src/lib/
rsync -a src/data/aiCrawlerSites.json "$HOST":apps/ai-crawlers/src/data/
# Snapshots made on this machine go up; the Pi never deletes or overwrites one it already has.
if [ -d scripts/.cache/ai-crawlers ]; then
  rsync -a --ignore-existing --include='*.json.gz' --include='*.summary.json' --exclude='*' scripts/.cache/ai-crawlers/ "$HOST":data/ai-crawlers/
fi
if [ -d scripts/.cache/mcp-registry ]; then
  rsync -a --ignore-existing --include='20*.json' --include='*.servers.json.gz' --exclude='*' scripts/.cache/mcp-registry/ "$HOST":data/mcp-registry/
fi

ssh "$HOST" 'cat > ~/bin/ai-crawlers.sh' <<'EOF'
#!/usr/bin/env bash
# Weekly trend readings (casa-dev). Installed by scripts/ai-crawlers/pi-setup.sh.
set -o pipefail
. "$HOME/.nvm/nvm.sh" >/dev/null
nvm use 24 >/dev/null
cd "$HOME/apps/ai-crawlers"
date
node scripts/ai-crawlers/crawl.mjs --out="$HOME/data/ai-crawlers" || echo "crawl failed"
node scripts/mcp-registry/count.mjs --out="$HOME/data/mcp-registry" || echo "registry count failed"
EOF
ssh "$HOST" 'chmod +x ~/bin/ai-crawlers.sh && (crontab -l 2>/dev/null | grep -v ai-crawlers.sh; echo "17 3 * * 1 \$HOME/bin/ai-crawlers.sh >> \$HOME/logs/ai-crawlers.log 2>&1") | crontab - && crontab -l | grep ai-crawlers'
