# How to Open the Bestone Apps Locally

## Why `localhost refused to connect` happens

`localhost` always means **your own computer**, not the Arena sandbox. The server that was started during automated review ran inside the sandbox and was stopped after the route checks completed.

To open the app in your browser, run the dev server on your own machine or start it in an environment that exposes a preview URL.

## Install Dependencies

From the repository root:

```bash
npx pnpm@9.15.0 install
```

## Start the Web App

macOS/Linux/Git Bash:

```bash
./scripts/review-web.sh
```

Then open:

```text
http://localhost:3000
```

## Start the Admin App

In a second terminal:

```bash
./scripts/review-admin.sh
```

Then open:

```text
http://localhost:3001/dashboard
```

## Windows PowerShell Alternative

Web app:

```powershell
$env:DATABASE_URL="postgresql://user:password@localhost:5432/bestone"
$env:NEXT_PUBLIC_APP_ENV="development"
$env:NEXT_PUBLIC_WEB_URL="http://localhost:3000"
$env:NEXT_PUBLIC_ADMIN_URL="http://localhost:3001"
$env:PII_ENCRYPTION_KEY_BASE64="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="
$env:PII_ENCRYPTION_KEY_VERSION="1"
$env:PII_HMAC_PEPPER_BASE64="BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB="
$env:CSRF_HMAC_SECRET_BASE64="CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC="
$env:FORM_INTENT_HMAC_SECRET_BASE64="DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD="
npx pnpm@9.15.0 --filter @bestone/web dev
```

Admin app in another PowerShell window:

```powershell
$env:DATABASE_URL="postgresql://user:password@localhost:5432/bestone"
$env:NEXT_PUBLIC_APP_ENV="development"
$env:NEXT_PUBLIC_WEB_URL="http://localhost:3000"
$env:NEXT_PUBLIC_ADMIN_URL="http://localhost:3001"
npx pnpm@9.15.0 --filter @bestone/admin dev
```

## Notes

- The public pages can render from mock fallback data without a real database.
- The secure inquiry submit POST requires a real PostgreSQL database and migration to persist records.
- The form-intent endpoint works with the demo secrets above.
- The `/dev/design-system` route is for review only and must be removed or protected before production.
