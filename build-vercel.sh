#!/usr/bin/env bash
# Produce a Vercel Build Output API bundle (.vercel/output) for the static
# site, then deploy it with:  bunx vercel deploy --prebuilt
#
# The site is a pure static site in ./www, so the bundle is just a copy of
# www/ plus a routes config that maps extensionless paths (/book) to their
# .html files. No framework, no build step, no node_modules.
set -euo pipefail
cd "$(dirname "$0")"
umask 002

echo "[1/1] assemble .vercel/output (Build Output API v3, static)"
rm -rf .vercel/output
mkdir -p .vercel/output/static
cp -R www/. .vercel/output/static/

cat > .vercel/output/config.json <<'JSON'
{
  "version": 3,
  "routes": [
    { "handle": "filesystem" },
    { "src": "/favicon", "dest": "/favicon.svg" }
  ]
}
JSON

echo "done -> .vercel/output ready for: bunx vercel deploy --prebuilt"
