#!/usr/bin/env bash
# Local Postgres in api/.data (port 5433). Usage: pnpm db start|stop|status
set -e
export LC_ALL=en_US.UTF-8 LANG=en_US.UTF-8
DIR="$(cd "$(dirname "$0")/.." && pwd)/.data"
BIN="$(brew --prefix postgresql@17)/bin"
case "$1" in
  start)
    [ -d "$DIR" ] || { "$BIN/initdb" --locale=C -E UTF8 -D "$DIR" -A trust >/dev/null; }
    "$BIN/pg_ctl" -D "$DIR" -o "-p 5433 -k /tmp" -l "$DIR/server.log" start || true
    "$BIN/createdb" -h localhost -p 5433 cinerie 2>/dev/null || true
    ;;
  stop) "$BIN/pg_ctl" -D "$DIR" stop ;;
  status) "$BIN/pg_ctl" -D "$DIR" status ;;
  *) echo "usage: db start|stop|status"; exit 1 ;;
esac
