#!/usr/bin/env bash
# Copy the static site into dist/ (kept for familiarity with the old flow;
# the live server actually serves ./www directly, so this is optional).
set -euo pipefail
cd "$(dirname "$0")"
umask 002
rm -rf dist
mkdir -p dist
cp -R www/. dist/
echo "site copied to dist/"
