#!/usr/bin/env bash
# Install or update GoTrue (accounts) on the server. Safe to run again. Run after setup-server.sh.
set -euo pipefail
HOST="${CINERIE_HOST:-folabuilds}"
WEB_ORIGIN="${WEB_ORIGIN:-https://cinerie-app.pages.dev}"
PUBLIC_API="${PUBLIC_API:-https://api-server.folabuilds.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION=v2.199.0
SHA256=629215d75323cfea6a12788f76104a5ceaca47b50bab8989eba8c09c51265d8f # linux arm64

ssh "$HOST" "sudo bash -s" <<REMOTE
set -euo pipefail
tmp=\$(mktemp -d)
curl -fsSL -o "\$tmp/auth.tar.gz" https://github.com/supabase/auth/releases/download/$VERSION/auth-$VERSION-arm64.tar.gz
echo "$SHA256  \$tmp/auth.tar.gz" | sha256sum -c --quiet
mkdir -p "\$tmp/out" && tar -xzf "\$tmp/auth.tar.gz" -C "\$tmp/out"
rm -rf /opt/cinerie/auth && mv "\$tmp/out" /opt/cinerie/auth && rm -rf "\$tmp"
chown -R root:root /opt/cinerie/auth && chmod -R a+rX /opt/cinerie/auth

if [ ! -f /etc/cinerie/auth.env ]; then
  umask 077
  db_password=\$(openssl rand -hex 24)
  secret=\$(openssl rand -hex 32)
  sudo -u postgres psql -qtAc "select 1 from pg_roles where rolname='cinerie_auth'" | grep -q 1 || sudo -u postgres createuser cinerie_auth
  echo "alter role cinerie_auth login password '\$db_password'" | sudo -u postgres psql -q
  sudo -u postgres psql -tAc "select 1 from pg_database where datname='cinerie_auth'" | grep -q 1 || sudo -u postgres createdb -O cinerie_auth cinerie_auth
  sudo -u postgres psql -q -d cinerie_auth -c "create schema if not exists auth authorization cinerie_auth" -c "alter role cinerie_auth set search_path = auth"
  cat > /etc/cinerie/auth.env <<ENV
GOTRUE_DB_DRIVER=postgres
DB_NAMESPACE=auth
DATABASE_URL=postgres://cinerie_auth:\$db_password@127.0.0.1:5432/cinerie_auth
GOTRUE_DB_MIGRATIONS_PATH=/opt/cinerie/auth/migrations
GOTRUE_JWT_SECRET=\$secret
GOTRUE_JWT_AUD=authenticated
GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated
GOTRUE_JWT_EXP=3600
API_EXTERNAL_URL=$PUBLIC_API/auth
GOTRUE_SITE_URL=$WEB_ORIGIN
GOTRUE_API_HOST=127.0.0.1
PORT=9999
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
# No mail service yet: accounts are not email-verified and there is no password reset.
GOTRUE_MAILER_AUTOCONFIRM=true
GOTRUE_DISABLE_SIGNUP=false
GOTRUE_PASSWORD_MIN_LENGTH=8
GOTRUE_RATE_LIMIT_HEADER=X-Client-IP
ENV
fi

# Give the API the same signing secret, and drop the old shared access code.
sed -i '/^APP_ACCESS_TOKEN=/d; /^AUTH_JWT_SECRET=/d; /^AUTH_URL=/d' /etc/cinerie/api.env
echo AUTH_URL=http://127.0.0.1:9999 >> /etc/cinerie/api.env
grep '^GOTRUE_JWT_SECRET=' /etc/cinerie/auth.env | sed 's/^GOTRUE_/AUTH_/' >> /etc/cinerie/api.env

cat > /etc/cron.d/cinerie-backup <<'CRON'
30 2 * * * postgres for db in cinerie cinerie_auth; do pg_dump -Fc \$db > /var/backups/cinerie/\$db-\$(date +\%F).dump; done; find /var/backups/cinerie -name '*.dump' -mtime +14 -delete
CRON
REMOTE

scp -q "$ROOT/deploy/cinerie-auth.service" "$HOST:/tmp/cinerie-auth.service"
ssh "$HOST" 'sudo mv /tmp/cinerie-auth.service /etc/systemd/system/ && sudo chown root:root /etc/systemd/system/cinerie-auth.service && sudo systemctl daemon-reload && sudo systemctl enable cinerie-auth >/dev/null 2>&1; sudo systemctl restart cinerie-auth && sleep 4 && curl -fsS localhost:9999/health; echo'
echo "Accounts ready. Next: bash deploy/deploy-api.sh"
