#!/usr/bin/env bash
# One-time server setup. Safe to run again. Run from your laptop: bash deploy/setup-server.sh
set -euo pipefail
HOST="${CINERIE_HOST:-folabuilds}"
WEB_ORIGIN="${WEB_ORIGIN:-https://cinerie-app.pages.dev}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

ssh "$HOST" "sudo bash -s" <<REMOTE
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq nodejs postgresql >/dev/null
id cinerie >/dev/null 2>&1 || useradd --system --home /opt/cinerie --shell /usr/sbin/nologin cinerie
mkdir -p /opt/cinerie/api /etc/cinerie /var/backups/cinerie
sudo -u postgres psql -tAc "select 1 from pg_roles where rolname='cinerie'" | grep -q 1 || sudo -u postgres createuser cinerie
sudo -u postgres psql -tAc "select 1 from pg_database where datname='cinerie'" | grep -q 1 || sudo -u postgres createdb -O cinerie cinerie
chown postgres:postgres /var/backups/cinerie && chmod 700 /var/backups/cinerie
if [ ! -f /etc/cinerie/api.env ]; then
  umask 077
  {
    echo NODE_ENV=production
    echo HOST=127.0.0.1
    echo PORT=3000
    echo "DATABASE_URL=postgres:///cinerie?host=/var/run/postgresql"
    echo "CORS_ORIGIN=$WEB_ORIGIN"
    echo TITLE_PROVIDER=tmdb
  } > /etc/cinerie/api.env
fi
REMOTE

# Copy the TMDB token from your local env to the server without printing it.
grep '^TMDB_API_READ_ACCESS_TOKEN=' "$ROOT/api/.env.development" |
  ssh "$HOST" 'sudo sh -c "sed -i /^TMDB_API_READ_ACCESS_TOKEN=/d /etc/cinerie/api.env && cat >> /etc/cinerie/api.env"'

scp -q "$ROOT/deploy/cinerie-api.service" "$HOST:/tmp/cinerie-api.service"
ssh "$HOST" 'sudo mv /tmp/cinerie-api.service /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable cinerie-api >/dev/null'
echo "Server ready. Next: bash deploy/setup-auth.sh"
