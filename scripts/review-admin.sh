#!/usr/bin/env bash
set -euo pipefail

export DATABASE_URL="${DATABASE_URL:-postgresql://user:password@localhost:5432/bestone}"
export NEXT_PUBLIC_APP_ENV="${NEXT_PUBLIC_APP_ENV:-development}"
export NEXT_PUBLIC_WEB_URL="${NEXT_PUBLIC_WEB_URL:-http://localhost:3000}"
export NEXT_PUBLIC_ADMIN_URL="${NEXT_PUBLIC_ADMIN_URL:-http://localhost:3001}"

npx pnpm@9.15.0 --filter @bestone/admin dev
