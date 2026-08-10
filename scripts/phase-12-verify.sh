#!/usr/bin/env bash
set -euo pipefail

export DATABASE_URL="${DATABASE_URL:-postgresql://postgres:postgres@localhost:5432/bestone}"
export NEXT_PUBLIC_APP_ENV="${NEXT_PUBLIC_APP_ENV:-development}"
export NEXT_PUBLIC_WEB_URL="${NEXT_PUBLIC_WEB_URL:-http://localhost:3000}"
export NEXT_PUBLIC_ADMIN_URL="${NEXT_PUBLIC_ADMIN_URL:-http://localhost:3001}"

echo "1/7 Static no-placeholder/no-IBE audit"
node scripts/phase-11-static-audit.mjs

echo "2/7 Prisma schema validate"
pnpm --filter @bestone/database db:validate

echo "3/7 Prisma client generate"
pnpm --filter @bestone/database db:generate

echo "4/7 UI type-check"
pnpm --filter @bestone/ui type-check

echo "5/7 Web type-check"
pnpm --filter @bestone/web type-check

echo "6/7 Admin type-check"
pnpm --filter @bestone/admin type-check

echo "7/7 Production builds"
pnpm --filter @bestone/web build
pnpm --filter @bestone/admin build

echo "Phase 12 verification completed."
