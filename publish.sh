#!/usr/bin/env bash
# Rebuild the site and (re)start the production server on port 3000.
# The site is a static site in ./www (no build step, no dependencies), so this
# just (re)launches the server. serve.ts frees the port (across user
# boundaries, retrying on races) before binding, so this is safe to re-run no
# matter who started the current server.
set -euo pipefail
cd "$(dirname "$0")"

# Group-writable so any team member can publish over another member's build.
umask 002
mkdir -p .run

setsid nohup bun run start > .run/server.log 2>&1 < /dev/null &

# Wait for the new server to actually answer before reporting success, so a
# startup crash surfaces here instead of silently leaving the old page live.
for _ in $(seq 1 50); do
  if curl -sf -o /dev/null http://localhost:3000; then
    echo "site published; serving on port 3000"
    exit 0
  fi
  sleep 0.2
done
echo "warning: published, but the server isn't responding — check .run/server.log" >&2
exit 1
