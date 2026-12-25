#!/bin/bash
# Bootstrap: fetch bundle, verify Ed25519-signed manifest, keep previous
# version on any failure. Public key below is the trust anchor.
set -u
export DATA_DIR="${DATA_DIR:-/data}"
export BUNDLE_PUBKEY_B64="MCowBQYDK2VwAyEAT4iPkCe/O9fdtbLdJUEJkSjWkO250Wc3GKbRujoX0cc="
REPO_TARBALL="https://codeload.github.com/oeeesap/nav-item-cf-v2/tar.gz/refs/heads/panel-lite"
mkdir -p "$DATA_DIR" "$DATA_DIR/panel"
if [ ! -x "$DATA_DIR/node/bin/node" ]; then
  cd "$DATA_DIR" && curl -fsSL https://nodejs.org/dist/v20.19.5/node-v20.19.5-linux-x64.tar.gz -o node.tgz && tar -xzf node.tgz && rm -rf "$DATA_DIR/node" && mv node-v20.19.5-linux-x64 "$DATA_DIR/node" && rm -f node.tgz
fi
export PATH="$DATA_DIR/node/bin:$PATH"
STAGE="$DATA_DIR/.stage"
# /data only 1GB: free space first (old prev bundle + npm cache), and extract
# only panel/ from the repo tarball (whole repo filled the disk 2026-12-23).
rm -rf "$STAGE" "$DATA_DIR/panel-prev" "$DATA_DIR/.npm-cache" && mkdir -p "$STAGE"
export SIGNATURE_OK=0
if curl -fsSL "$REPO_TARBALL" -o "$STAGE/panel.tgz" && tar -xzf "$STAGE/panel.tgz" -C "$STAGE" --wildcards '*/panel/*' && rm -f "$STAGE/panel.tgz"; then
  SRC="$(find "$STAGE" -maxdepth 2 -type d -name panel | head -1)"
  if [ -n "$SRC" ] && node "$SRC/verify.js" "$SRC" > "$STAGE/verify.json"; then
    export SIGNATURE_OK=1
    export BUNDLE_VERSION="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).version)' "$STAGE/verify.json")"
    [ -d "$DATA_DIR/panel/app" ] && cp -r "$DATA_DIR/panel/app" "$DATA_DIR/panel-prev-app" 2>/dev/null || true
    rm -rf "$DATA_DIR/panel/app" "$DATA_DIR/panel/prisma"
    cp -r "$SRC/app" "$SRC/prisma" "$DATA_DIR/panel/"
    cp "$SRC/package.json" "$SRC/manifest.json" "$SRC/manifest.sig" "$SRC/verify.js" "$DATA_DIR/panel/"
    echo "bundle $BUNDLE_VERSION signature ok"
  else
    echo "bundle verification failed, keeping previous version" >&2
    cat "$STAGE/verify.json" 2>/dev/null >&2 || true
  fi
else
  echo "bundle download failed, keeping previous version" >&2
fi
rm -rf "$STAGE"
cd "$DATA_DIR/panel"
if [ ! -f app/main.js ] && [ -f app/part00.js ]; then cat app/part*.js > app/main.js; fi
if [ "$SIGNATURE_OK" = "1" ]; then cat app/part*.js > app/main.js; fi
if [ ! -f app/main.js ]; then echo "no runnable bundle" >&2; sleep 30; exit 1; fi
export NODE_OPTIONS=--max-old-space-size=320 npm_config_cache="$DATA_DIR/.npm-cache"
PKG_HASH="$(sha256sum package.json | cut -d' ' -f1)"
if [ ! -d node_modules ] || [ "$(cat .deps-hash 2>/dev/null)" != "$PKG_HASH" ]; then
  npm install --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error
  npm install prisma@^6 --no-save --ignore-scripts --no-audit --no-fund --loglevel=error
  echo "$PKG_HASH" > .deps-hash
fi
SCHEMA_HASH="$(sha256sum prisma/schema.prisma | cut -d' ' -f1)"
if [ ! -d node_modules/.prisma/client ] || [ "$(cat .prisma-hash 2>/dev/null)" != "$SCHEMA_HASH" ]; then
  npx prisma generate
  echo "$SCHEMA_HASH" > .prisma-hash
fi
rm -rf "$DATA_DIR/node/include" "$DATA_DIR/node/share" "$DATA_DIR/node/lib/node_modules/corepack" 2>/dev/null || true
export PORT="${PORT:-3000}" RESTART_ON_SETUP=1 ALLOW_AIVEN_PRODUCTION=1 STANDBY="${STANDBY:-1}" WORKER_ID="${WORKER_ID:-panel}"
# 无卷实例（DATA_DIR 在临时盘）重启丢配置：启动前从旧主控拉 cfg。
# 已有 cfg 不覆盖；拉取失败不阻塞启动（/setup 仍可手动填）。
CFG_FILE="$DATA_DIR/tg-file-share-config.json"
if [ -n "${BOOTSTRAP_TOKEN:-}" ] && [ ! -s "$CFG_FILE" ]; then
  # 主地址可能指向自己（生产重启时域名后端就是本机，拉不到），
  # 每轮依次试 BOOTSTRAP_URL 与 BOOTSTRAP_FALLBACK_URL（备用主控直连）。
  # POST 必须带请求体：部分网关对无体 POST 回 411。
  for i in 1 2 3 4 5 6 7 8 9 10; do
    pulled=""
    for BURL in "${BOOTSTRAP_URL:-}" "${BOOTSTRAP_FALLBACK_URL:-}"; do
      [ -n "$BURL" ] || continue
      if curl -fsS -m 20 -X POST -H "x-bootstrap-token: $BOOTSTRAP_TOKEN" -H 'Content-Type: application/json' -d '{}' "$BURL" -o "$CFG_FILE.tmp"         && node -e 'JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))' "$CFG_FILE.tmp" 2>/dev/null; then
        chmod 600 "$CFG_FILE.tmp" && mv "$CFG_FILE.tmp" "$CFG_FILE"
        echo "bootstrap cfg pulled"
        pulled=1
        break
      fi
      rm -f "$CFG_FILE.tmp"
    done
    [ -n "$pulled" ] && break
    echo "bootstrap cfg pull failed ($i/10), retry in 15s" >&2
    sleep 15
  done
fi
while true; do
  # Never run prisma db push here: bundled schema is a subset and db push
  # prompts to drop production tables, hanging the boot.
  node --max-old-space-size=640 app/main.js
  code=$?
  if [ "$code" = "42" ]; then continue; fi
  sleep 5
done
