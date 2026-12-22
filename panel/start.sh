#!/bin/bash
set -e
export DATA_DIR="${DATA_DIR:-/data}"
mkdir -p "$DATA_DIR" /tmp/panel
if [ ! -x /tmp/node/bin/node ]; then
  cd /tmp && curl -fsSL https://nodejs.org/dist/v20.19.5/node-v20.19.5-linux-x64.tar.gz -o node.tgz && tar -xzf node.tgz && rm -rf /tmp/node && mv node-v20.19.5-linux-x64 /tmp/node && rm -f node.tgz
fi
export PATH="/tmp/node/bin:$PATH"
cd /tmp && curl -fsSL "https://codeload.github.com/oeeesap/nav-item-cf-v2/tar.gz/refs/heads/panel-lite" -o panel.tgz && tar -xzf panel.tgz && rm -rf /tmp/panel && mv nav-item-cf-v2-panel-lite/panel /tmp/panel && rm -f panel.tgz
cd /tmp/panel
cat app/part*.js > app/main.js
npm install --omit=dev --ignore-scripts --no-audit --no-fund
npm install prisma@^6 --no-save --ignore-scripts --no-audit --no-fund
npx prisma generate
npm cache clean --force >/dev/null 2>&1 || true
rm -rf /root/.npm /tmp/node/include /tmp/node/share 2>/dev/null || true
export PORT="${PORT:-3000}" RESTART_ON_SETUP=1 ALLOW_AIVEN_PRODUCTION=1 STANDBY="${STANDBY:-1}" WORKER_ID="${WORKER_ID:-panel}"
while true; do
  if [ -z "$DATABASE_URL" ] && [ -f "$DATA_DIR/tg-file-share-config.json" ]; then
    DATABASE_URL=$(node -e "try{console.log(require(process.argv[1]).databaseUrl||'')}catch(e){}" "$DATA_DIR/tg-file-share-config.json")
    export DATABASE_URL
  fi
  if [ -n "$DATABASE_URL" ]; then npx prisma db push --skip-generate || echo "db push failed"; fi
  node --max-old-space-size=256 app/main.js
  code=$?
  if [ "$code" = "42" ]; then continue; fi
  sleep 5
done
