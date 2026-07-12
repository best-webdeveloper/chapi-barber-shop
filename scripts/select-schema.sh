#!/bin/bash
# ============================================================
# Auto-selects the right Prisma schema based on DATABASE_URL.
#
# - If DATABASE_URL starts with "postgresql://" or "postgres://"
#   → uses the PostgreSQL schema (for Vercel + Supabase)
# - Otherwise (including "file:..." or unset)
#   → uses the SQLite schema (for local dev)
#
# This runs automatically via the "postinstall" and "prebuild"
# npm scripts, so Vercel picks PostgreSQL while local dev keeps
# SQLite without any manual switching.
# ============================================================

set -e

cd "$(dirname "$0")/.."

DB_URL="${DATABASE_URL:-}"
SCHEMA_DIR="prisma"
ACTIVE="$SCHEMA_DIR/schema.prisma"

if [[ "$DB_URL" == postgresql://* ]] || [[ "$DB_URL" == postgres://* ]]; then
  echo "[select-schema] PostgreSQL detected → using schema.postgres.prisma"
  cp "$SCHEMA_DIR/schema.postgres.prisma" "$ACTIVE"
else
  echo "[select-schema] SQLite (or no DATABASE_URL) → using schema.sqlite.prisma"
  cp "$SCHEMA_DIR/schema.sqlite.prisma" "$ACTIVE"
fi

echo "[select-schema] Active schema: $(grep 'provider =' "$ACTIVE" | head -1)"
