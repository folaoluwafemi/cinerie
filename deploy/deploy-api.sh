#!/usr/bin/env bash
# Build the API into two files, copy them to the server, migrate and restart.
set -euo pipefail
HOST="${CINERIE_HOST:-folabuilds}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
pnpm --filter @cinerie/api build
rsync -a --delete api/dist/ "$HOST:/tmp/cinerie-api/"
ssh "$HOST" 'set -e
  sudo rsync -a --delete /tmp/cinerie-api/ /opt/cinerie/api/
  sudo -u cinerie env DATABASE_URL="postgres:///cinerie?host=/var/run/postgresql" node /opt/cinerie/api/migrate.mjs
  sudo systemctl restart cinerie-api
  sleep 2
  curl -fsS localhost:3000/health; echo'
