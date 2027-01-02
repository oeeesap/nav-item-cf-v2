#!/bin/bash
set -u
export DATA_DIR="${DATA_DIR:-/data}"
export BUNDLE_PUBKEY_B64="MCowBQYDK2VwAyEAT4iPkCe/O9fdtbLdJUEJkSjWkO250Wc3GKbRujoX0cc="
REPO_TARBALL="https://codeload.github.com/oeeesap/nav-item-cf-v2/tar.gz/refs/heads/panel-lite"
mkdir -p "$DATA_DIR" "$DATA_DIR/film"
if [ ! -x "$DATA_DIR/node/bin/node" ]; then
  cd "$DATA_DIR" && curl -fsSL https://nodejs.org/dist/v20.19.5/node-v20.19.5-linux-x64.tar.gz -o node.tgz && tar -xzf node.tgz && rm -rf "$DATA_DIR/node" && mv node-v20.19.5-linux-x64 "$DATA_DIR/node" && rm -f node.tgz
fi
export PATH="$DATA_DIR/node/bin:$PATH"
STAGE="$DATA_DIR/.stage-film"
rm -rf "$STAGE" "$DATA_DIR/.npm-cache-film" && mkdir -p "$STAGE"
export SIGNATURE_OK=0
if curl -fsSL "$REPO_TARBALL" -o "$STAGE/b.tgz" && tar -xzf "$STAGE/b.tgz" -C "$STAGE" --wildcards '*/film/*' && rm -f "$STAGE/b.tgz"; then
  SRC="$(find "$STAGE" -maxdepth 2 -type d -name film | head -1)"
  if [ -n "$SRC" ] && node "$SRC/verify.js" "$SRC" > "$STAGE/verify.json"; then
    export SIGNATURE_OK=1
    export BUNDLE_VERSION="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).version)' "$STAGE/verify.json")"
    rm -rf "$DATA_DIR/film/app"
    cp -r "$SRC/app" "$DATA_DIR/film/"
    cp "$SRC/package.json" "$SRC/manifest.json" "$SRC/manifest.sig" "$SRC/verify.js" "$DATA_DIR/film/"
    rm -rf "$DATA_DIR/film/src" && cp -r "$SRC/src" "$DATA_DIR/film/"
    echo "film bundle $BUNDLE_VERSION signature ok"
  else echo "film bundle verification failed, keeping previous" >&2; fi
else echo "film bundle download failed, keeping previous" >&2; fi
rm -rf "$STAGE"
cd "$DATA_DIR/film"
if [ "$SIGNATURE_OK" = "1" ] || [ ! -f app/main.js ]; then cat app/part*.js > app/main.js; fi
if [ ! -f app/main.js ]; then echo "no runnable bundle" >&2; sleep 30; exit 1; fi
export npm_config_cache="$DATA_DIR/.npm-cache-film"
PKG_HASH="$(sha256sum package.json | cut -d' ' -f1)"
if [ ! -d node_modules ] || [ "$(cat .deps-hash 2>/dev/null)" != "$PKG_HASH" ]; then
  npm install --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error
  echo "$PKG_HASH" > .deps-hash
fi
rm -rf "$DATA_DIR/node/include" "$DATA_DIR/node/share" "$DATA_DIR/node/lib/node_modules/corepack" 2>/dev/null || true
export PORT="${PORT:-3000}" STANDBY_FILM=1 DATA_DIR="$DATA_DIR/film-data"
mkdir -p "$DATA_DIR"
while true; do
  node --max-old-space-size=256 app/main.js
  code=$?
  if [ "$code" = "42" ]; then continue; fi
  sleep 5
done
