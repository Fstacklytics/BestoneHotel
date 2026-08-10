#!/usr/bin/env bash
set -euo pipefail

export DATABASE_URL="${DATABASE_URL:-postgresql://user:password@localhost:5432/bestone}"
export NEXT_PUBLIC_APP_ENV="${NEXT_PUBLIC_APP_ENV:-development}"
export NEXT_PUBLIC_WEB_URL="${NEXT_PUBLIC_WEB_URL:-http://localhost:3000}"
export NEXT_PUBLIC_ADMIN_URL="${NEXT_PUBLIC_ADMIN_URL:-http://localhost:3001}"

echo "1/7 Static no-placeholder/no-IBE audit"
node scripts/phase-11-static-audit.mjs

echo "2/7 Prisma schema validate"
npx pnpm@9.15.0 --filter @bestone/database db:validate

echo "3/7 Prisma client generate"
npx pnpm@9.15.0 --filter @bestone/database db:generate

echo "4/7 UI type-check"
npx pnpm@9.15.0 --filter @bestone/ui type-check

echo "5/7 Web type-check"
npx pnpm@9.15.0 --filter @bestone/web type-check

echo "6/7 Admin type-check"
npx pnpm@9.15.0 --filter @bestone/admin type-check

echo "7/7 Production builds"
npx pnpm@9.15.0 --filter @bestone/web build
npx pnpm@9.15.0 --filter @bestone/admin build

echo "Phase 12 verification completed."
