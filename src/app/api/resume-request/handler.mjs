const action = 'resume_request';
const limit = 8192;
const clean = (value, max) => typeof value === 'string' && value.trim().length <= max ? value.trim() : null;
const result = (status, error) => Response.json(error ? { error } : { ok: true }, { status, headers: { 'cache-control': 'no-store' } });
const retry = () => result(503, 'The form is temporarily unavailable. Please try again later.');

async function readJson(request) {
  const size = Number(request.headers.get('content-length') ?? 0);
  if (!Number.isFinite(size) || size > limit || !request.body) throw new Error();
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let payload = '';
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) { await reader.cancel(); throw new Error(); }
      payload += decoder.decode(value, { stream: true });
    }
  } finally { reader.releaseLock(); }
  return JSON.parse(payload + decoder.decode());
}

export async function handleResumeRequest(request, env, send = fetch) {
  const { TURNSTILE_SECRET_KEY, RESUME_FORM_ORIGIN, EMAIL_API_TOKEN, RESUME_FROM_EMAIL, EMAIL_ACCOUNT_ID } = env;
  const recipient = 'contact@awurster.com';
  if (![TURNSTILE_SECRET_KEY, RESUME_FORM_ORIGIN, EMAIL_API_TOKEN, RESUME_FROM_EMAIL, EMAIL_ACCOUNT_ID].every(Boolean)) return retry();
  if (request.headers.get('origin') !== RESUME_FORM_ORIGIN) return result(403, 'Invalid request origin.');
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return result(415, 'Invalid request format.');
  let data;
  try { data = await readJson(request); } catch { return result(400, 'Invalid submission.'); }
  if (!data || typeof data !== 'object') return result(400, 'Invalid submission.');
  if (data.website) return result(400, 'Invalid submission.');
  const name = clean(data.name, 100);
  const email = clean(data.email, 254);
  const message = clean(data.message, 1000);
  const token = clean(data.token, 2048);
  if (!name || /[\r\n]/.test(name) || !email || !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(email) || message === null || !token) {
    return result(400, 'Check your name, email and verification, then try again.');
  }

  try {
    const verification = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ secret: TURNSTILE_SECRET_KEY, response: token }),
      signal: AbortSignal.timeout(6000),
    });
    if (!verification.ok) return retry();
    const verdict = await verification.json();
    if (!verdict.success || verdict.action !== action || verdict.hostname !== new URL(RESUME_FORM_ORIGIN).hostname) {
      return result(403, 'Verification expired or failed. Please try again.');
    }

    const delivery = await send(`https://api.cloudflare.com/client/v4/accounts/${EMAIL_ACCOUNT_ID}/email/sending/send`, {
      method: 'POST', headers: { authorization: `Bearer ${EMAIL_API_TOKEN}`, 'content-type': 'application/json' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: RESUME_FROM_EMAIL, to: [recipient], reply_to: email,
        subject: 'Résumé request from awurster.com',
        text: `Name: ${name}\nEmail: ${email}\n\n${message || 'No note provided.'}`,
      }),
    });
    if (!delivery.ok) return retry();
    const response = await delivery.json();
    const accepted = ['delivered', 'queued'].some(status =>
      Array.isArray(response.result?.[status]) && response.result[status].includes(recipient));
    return response.success === true && accepted ? result(200) : retry();
  } catch { return retry(); }
}
