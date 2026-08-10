import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { parseServerEnvironment } from '@bestone/config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GITHUB_AUTHORIZE_URL = 'https://github.com/login/oauth/authorize';

/**
 * Native Decap CMS GitHub OAuth endpoint.
 *
 * Decap CMS is configured with `base_url` + `auth_endpoint` (see
 * `apps/web/public/admin/config.yml`) and opens this route in a popup when a
 * content editor clicks "Authenticate". This handler starts the GitHub OAuth
 * authorization-code flow by redirecting to GitHub. GitHub subsequently sends
 * the user back to `/api/auth/callback` (see `route.ts` in the sibling
 * `callback/` directory), which exchanges the code for an access token.
 */
export function GET() {
  const env = parseServerEnvironment(process.env);

  const clientId = env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return NextResponse.json(
      { error: 'GitHub OAuth is not configured (missing GITHUB_OAUTH_CLIENT_ID).' },
      { status: 500 },
    );
  }

  const webUrl = env.NEXT_PUBLIC_WEB_URL.replace(/\/+$/, '');
  const redirectUri = `${webUrl}/api/auth/callback`;

  const authorizeUrl = new URL(GITHUB_AUTHORIZE_URL);
  authorizeUrl.searchParams.set('client_id', clientId);
  authorizeUrl.searchParams.set('redirect_uri', redirectUri);
  authorizeUrl.searchParams.set('scope', 'repo,user');
  authorizeUrl.searchParams.set('state', randomBytes(16).toString('hex'));

  return NextResponse.redirect(authorizeUrl.toString());
}
