#!/usr/bin/env bash
# Local GoTrue (accounts). Usage: pnpm auth setup | pnpm auth start
# Needs the macOS release from github.com/supabase/auth unpacked into api/.data/gotrue/bin.
set -euo pipefail
DATA="$(cd "$(dirname "$0")/.." && pwd)/.data"
BIN="$DATA/gotrue/bin"
[ -x "$BIN/auth" ] || { echo "GoTrue not found in $BIN"; exit 1; }
export GOTRUE_DB_DRIVER=postgres DB_NAMESPACE=auth
export DATABASE_URL="postgres://cinerie_auth:local@localhost:5433/cinerie_auth"
export GOTRUE_DB_MIGRATIONS_PATH="$BIN/migrations"
export GOTRUE_JWT_SECRET=local-dev-secret-at-least-32-characters
export GOTRUE_JWT_AUD=authenticated GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated GOTRUE_JWT_EXP=3600
export API_EXTERNAL_URL=http://localhost:8787/auth GOTRUE_SITE_URL=http://localhost:8081
export GOTRUE_API_HOST=127.0.0.1 PORT=9999
export GOTRUE_EXTERNAL_EMAIL_ENABLED=true GOTRUE_MAILER_AUTOCONFIRM=true GOTRUE_PASSWORD_MIN_LENGTH=8
export GOTRUE_RATE_LIMIT_HEADER=X-Client-IP
case "${1:-}" in
  setup)
    q() { psql -h localhost -p 5433 -qtA "$@"; }
    q -d postgres -c "select 1 from pg_roles where rolname='cinerie_auth'" | grep -q 1 || q -d postgres -c "create role cinerie_auth login password 'local'"
    # Some GoTrue migrations expect a "postgres" role to exist.
    q -d postgres -c "select 1 from pg_roles where rolname='postgres'" | grep -q 1 || q -d postgres -c "create role postgres"
    q -d postgres -c "select 1 from pg_database where datname='cinerie_auth'" | grep -q 1 || q -d postgres -c "create database cinerie_auth owner cinerie_auth"
    q -d cinerie_auth -c "create schema if not exists auth authorization cinerie_auth" -c "alter role cinerie_auth set search_path = auth"
    "$BIN/auth" migrate
    ;;
  start) exec "$BIN/auth" serve ;;
  *) echo "usage: auth setup|start"; exit 1 ;;
esac
