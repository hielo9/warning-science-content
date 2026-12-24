/**
 * Warning: Science Content — Pre-Moderated Comments Worker
 *
 * Receives comment submissions from https://warningsciencecontent.com,
 * validates input + honeypot (+ optional Cloudflare Turnstile),
 * and opens a GitHub Pull Request adding a JSON file to:
 *   src/data/comments/<postSlug>/<timestamp>-<id>.json
 *
 * Merging the PR approves and publishes the comment; closing it rejects spam.
 *
 * Required Cloudflare Worker Secrets / Variables:
 *   - GITHUB_TOKEN (Secret): Fine-grained PAT scoped ONLY to
 *       hielo9/warning-science-content with Contents (Read & Write)
 *       and Pull Requests (Read & Write).
 *   - GITHUB_OWNER (Var, optional): defaults to "hielo9"
 *   - GITHUB_REPO  (Var, optional): defaults to "warning-science-content"
 *   - TURNSTILE_SECRET_KEY (Secret, optional): enables Turnstile verification
 */

const ALLOWED_ORIGINS = new Set([
  'https://warningsciencecontent.com',
  'https://www.warningsciencecontent.com',
]);

function corsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.has(origin)
    ? origin
    : 'https://warningsciencecontent.com';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function jsonResponse(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(origin),
    },
  });
}

async function ghApi(token, method, path, body) {
  const res = await fetch(`https://api.github.com/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'warning-science-content-comments-worker',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let parsed = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = { raw: text };
  }

  if (!res.ok) {
    throw new Error(`GitHub API ${method} ${path} failed (${res.status}): ${JSON.stringify(parsed)}`);
  }
  return parsed;
}

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405, origin);
    }

    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse({ error: 'Origin not allowed' }, 403, origin);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400, origin);
    }

    // Silent honeypot trap: pretend success so bots move on without creating a PR
    if (payload.website && String(payload.website).trim().length > 0) {
      return jsonResponse({ ok: true, pending: true }, 200, origin);
    }

    const postSlug = String(payload.postSlug || '').trim().toLowerCase();
    const postTitle = String(payload.postTitle || postSlug).trim().slice(0, 140);
    const author = String(payload.author || '').trim();
    const body = String(payload.body || '').trim();

    if (!/^[a-z0-9][a-z0-9-/]{0,120}$/.test(postSlug) || postSlug.includes('..')) {
      return jsonResponse({ error: 'Invalid post identifier.' }, 400, origin);
    }
    if (author.length < 1 || author.length > 80) {
      return jsonResponse({ error: 'Please enter a name (1–80 characters).' }, 400, origin);
    }
    if (body.length < 2 || body.length > 4000) {
      return jsonResponse({ error: 'Please enter a comment (2–4,000 characters).' }, 400, origin);
    }

    // Optional Cloudflare Turnstile verification
    if (env.TURNSTILE_SECRET_KEY) {
      const token = String(payload.turnstileToken || '').trim();
      if (!token) {
        return jsonResponse({ error: 'Please complete the verification check.' }, 400, origin);
      }
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
          remoteip: request.headers.get('CF-Connecting-IP') || '',
        }),
      });
      const verifyJson = await verifyRes.json();
      if (!verifyJson.success) {
        return jsonResponse({ error: 'Verification failed. Please try again.' }, 400, origin);
      }
    }

    if (!env.GITHUB_TOKEN) {
      return jsonResponse({ error: 'Comment service is not configured yet.' }, 500, origin);
    }

    const owner = env.GITHUB_OWNER || 'hielo9';
    const repo = env.GITHUB_REPO || 'warning-science-content';
    const now = new Date();
    const isoDate = now.toISOString();
    const stamp = isoDate.replace(/[:.]/g, '-').slice(0, 19) + 'Z';
    const rand = crypto.randomUUID().slice(0, 6);
    const branchName = `comment/${postSlug.replace(/\//g, '-')}-${stamp}-${rand}`;
    const filePath = `src/data/comments/${postSlug}/${stamp}-${rand}.json`;

    const commentJson = JSON.stringify(
      {
        postSlug,
        author,
        date: isoDate,
        body,
      },
      null,
      2
    ) + '\n';

    try {
      // 1. Get main HEAD SHA
      const mainRef = await ghApi(env.GITHUB_TOKEN, 'GET', `repos/${owner}/${repo}/git/ref/heads/main`);
      const baseSha = mainRef.object.sha;

      // 2. Create a new branch for this pending comment
      await ghApi(env.GITHUB_TOKEN, 'POST', `repos/${owner}/${repo}/git/refs`, {
        ref: `refs/heads/${branchName}`,
        sha: baseSha,
      });

      // 3. Commit the comment JSON file to the branch
      await ghApi(env.GITHUB_TOKEN, 'PUT', `repos/${owner}/${repo}/contents/${filePath}`, {
        message: `Add comment on ${postSlug} by ${author}`,
        content: toBase64Utf8(commentJson),
        branch: branchName,
      });

      // 4. Open Pull Request for moderation (Merge = Approve, Close = Reject)
      const prBody = [
        `### New Pending Comment`,
        `- **Post:** ${postTitle} (\`${postSlug}\`)`,
        `- **Author:** ${author}`,
        `- **Date:** ${isoDate}`,
        ``,
        `---`,
        ``,
        body,
        ``,
        `---`,
        `*Merge this PR to publish the comment on warningsciencecontent.com, or close it to reject.*`,
      ].join('\n');

      await ghApi(env.GITHUB_TOKEN, 'POST', `repos/${owner}/${repo}/pulls`, {
        title: `Comment on ${postSlug} by ${author}`,
        head: branchName,
        base: 'main',
        body: prBody,
      });

      return jsonResponse({ ok: true, pending: true }, 200, origin);
    } catch (err) {
      console.error(err);
      return jsonResponse({ error: 'Could not submit comment right now. Please try again later.' }, 502, origin);
    }
  },
};
