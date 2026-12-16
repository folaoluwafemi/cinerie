#!/usr/bin/env bash
# Build the web app and upload it to Cloudflare Pages. Needs `wrangler login` once.
set -euo pipefail
cd "$(cd "$(dirname "$0")/.." && pwd)"
pnpm --filter @cinerie/app build
wrangler pages deploy app/dist --project-name "${PAGES_PROJECT:-cinerie-app}"
