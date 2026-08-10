import type { NextRequest } from 'next/server';
import { parseServerEnvironment } from '@bestone/config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GITHUB_TOKEN_URL = 'https://github.com/login/oauth/access_token';

const HTML_CONTENT_TYPE = 'text/html; charset=utf-8';

/**
 * Renders the tiny handshake page that Decap CMS expects from an OAuth proxy.
 *
 * After exchanging the authorization code, this page posts a
 * `authorization:github:<status>:<payload>` message back to the CMS window
 * (the `window.opener`), which is what Decap CMS listens for to complete the
 * login. The JSON payload is serialized once and reused so it stays escaped and
 * valid inside the inline `<script>`.
 */
function renderAuthHtml(status: 'success' | 'error', content: unknown): Response {
  const serialized = JSON.stringify(content).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Authorizing…</title>
  </head>
  <body>
    <p id="message"></p>
    <script>
      (function () {
        var messageEl = document.getElementById('message');
        function sendMessage(message) {
          if (messageEl) messageEl.innerText = message;
          document.title = message;
        }
        function receiveMessage(message) {
          window.opener.postMessage('authorization:github:${status}:${serialized}', message.origin);
          window.removeEventListener('message', receiveMessage, false);
          sendMessage('Authorized, closing…');
        }
        sendMessage('Authorizing…');
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:github', '*');
      })();
    </script>
  </body>
</html>`;

  return new Response(html, { status: 200, headers: { 'Content-Type': HTML_CONTENT_TYPE } });
}

/**
 * GitHub OAuth callback for Decap CMS.
 *
 * Receives `code` + `state` from GitHub, exchanges the code for an access
 * token, and returns the handshake page that hands the token to the CMS popup.
 */
export async function GET(request: NextRequest) {
  const env = parseServerEnvironment(process.env);

  const code = request.nextUrl.searchParams.get('code');
  const clientId = env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = env.GITHUB_OAUTH_CLIENT_SECRET;

  if (!code) {
    return renderAuthHtml('error', { error: 'GitHub returned no authorization code.' });
  }

  if (!clientId || !clientSecret) {
    return renderAuthHtml('error', {
      error: 'GitHub OAuth is not configured (missing GITHUB_OAUTH_CLIENT_ID/SECRET).',
    });
  }

  const webUrl = env.NEXT_PUBLIC_WEB_URL.replace(/\/+$/, '');
  const redirectUri = `${webUrl}/api/auth/callback`;

  try {
    const tokenResponse = await fetch(GITHUB_TOKEN_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri,
      }),
    });

    const data = (await tokenResponse.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (!data.access_token || data.error) {
      return renderAuthHtml('error', {
        error: data.error_description ?? data.error ?? 'GitHub token exchange failed.',
      });
    }

    return renderAuthHtml('success', { token: data.access_token, provider: 'github' });
  } catch (error) {
    return renderAuthHtml('error', {
      error: error instanceof Error ? error.message : 'Unexpected OAuth error.',
    });
  }
}
