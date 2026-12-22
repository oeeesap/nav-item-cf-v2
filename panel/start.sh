#!/bin/bash
set -e
export DATA_DIR="${DATA_DIR:-/data}"
mkdir -p "$DATA_DIR" "$DATA_DIR/panel"
if [ ! -x "$DATA_DIR/node/bin/node" ]; then
  cd "$DATA_DIR" && curl -fsSL https://nodejs.org/dist/v20.19.5/node-v20.19.5-linux-x64.tar.gz -o node.tgz && tar -xzf node.tgz && rm -rf "$DATA_DIR/node" && mv node-v20.19.5-linux-x64 "$DATA_DIR/node" && rm -f node.tgz
fi
export PATH="$DATA_DIR/node/bin:$PATH"
cd "$DATA_DIR" && curl -fsSL "https://codeload.github.com/oeeesap/nav-item-cf-v2/tar.gz/refs/heads/panel-lite" -o panel.tgz && tar -xzf panel.tgz && rm -rf "$DATA_DIR/panel/app" "$DATA_DIR/panel/prisma" && cp -r nav-item-cf-v2-panel-lite/panel/app nav-item-cf-v2-panel-lite/panel/prisma nav-item-cf-v2-panel-lite/panel/package.json "$DATA_DIR/panel/" && rm -rf nav-item-cf-v2-panel-lite panel.tgz
cd "$DATA_DIR/panel"
cat app/part*.js > app/main.js
export NODE_OPTIONS=--max-old-space-size=320 npm_config_cache="/tmp/.npm"
npm install --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error
rm -rf /tmp/.npm "$DATA_DIR/.npm" "$DATA_DIR/node/include" "$DATA_DIR/node/share" "$DATA_DIR/node/lib/node_modules/corepack" 2>/dev/null || true
npm install prisma@^6 --no-save --ignore-scripts --no-audit --no-fund --loglevel=error
npx prisma generate
rm -rf /tmp/.npm "$DATA_DIR/.npm" "$DATA_DIR/node/include" "$DATA_DIR/node/share" 2>/dev/null || true
export PORT="${PORT:-3000}" RESTART_ON_SETUP=1 ALLOW_AIVEN_PRODUCTION=1 STANDBY="${STANDBY:-1}" WORKER_ID="${WORKER_ID:-panel}"
while true; do
  if [ -z "$DATABASE_URL" ] && [ -f "$DATA_DIR/tg-file-share-config.json" ]; then
    DATABASE_URL=$(node -e "try{console.log(require(process.argv[1]).databaseUrl||'')}catch(e){}" "$DATA_DIR/tg-file-share-config.json")
    export DATABASE_URL
  fi
  if [ -n "$DATABASE_URL" ]; then npx prisma db push --skip-generate || echo "db push failed"; fi
  node --max-old-space-size=192 app/main.js
  code=$?
  if [ "$code" = "42" ]; then continue; fi
  sleep 5
done
