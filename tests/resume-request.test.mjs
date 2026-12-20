import test from 'node:test';
import assert from 'node:assert/strict';
import { handleResumeRequest } from '../src/app/api/resume-request/handler.mjs';

const env = { TURNSTILE_SECRET_KEY:'test-secret', RESUME_FORM_ORIGIN:'https://example.test', EMAIL_API_TOKEN:'test-key', RESUME_FROM_EMAIL:'from@example.test', EMAIL_ACCOUNT_ID:'account' };
const request = (change = {}, origin = env.RESUME_FORM_ORIGIN) => new Request(origin + '/api/resume-request', {
  method:'POST', headers: { origin, 'content-type':'application/json' },
  body: JSON.stringify({ name:'A Person', email:'visitor@example.test', message:'Hello', token:'test-token', ...change }),
});
const verifier = (extra = {}) => Response.json({ success:true, action:'resume_request', hostname:'example.test', ...extra });
const forbid = () => { throw new Error('Unexpected request'); };

test('valid request delivers only to the configured mailbox', async () => {
  const calls = [];
  const response = await handleResumeRequest(request(), env, async (url, init) => {
    calls.push([url, JSON.parse(init.body)]);
    return calls.length === 1 ? verifier() : Response.json({ success:true, result:{ queued:['contact@awurster.com'] } });
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok:true });
  assert.equal(calls.length, 2);
  assert.equal(calls[1][0], 'https://api.cloudflare.com/client/v4/accounts/account/email/sending/send');
  assert.deepEqual(calls[1][1].to, ['contact@awurster.com']);
  assert.equal(calls[1][1].reply_to, 'visitor@example.test');
});
test('rejects origin, bot fields, injection, and oversized payload', async () => {
  assert.equal((await handleResumeRequest(request({},'https://wrong.test'), env, forbid)).status,403);
  for (const data of [{website:'spam'},{email:'a@example.test\nBcc:x@example.test'},{message:'x'.repeat(10000)}]) {
    assert.equal((await handleResumeRequest(request(data), env, forbid)).status,400);
  }
});
test('never calls mail API for expired or wrong-host verification', async () => {
  for (const verdict of [{ success:false }, { hostname:'wrong.test' }, { action:'other' }]) {
    let calls = 0;
    const response = await handleResumeRequest(request(), env, async () => { calls++; return verifier(verdict); });
    assert.equal(response.status,403);
    assert.equal(calls,1);
  }
});
test('does not claim success when config or delivery is unavailable', async () => {
  assert.equal((await handleResumeRequest(request(), {}, forbid)).status,503);
  const response = await handleResumeRequest(request(), env, async url => url.includes('siteverify') ? verifier() : new Response('', {status:429}));
  assert.equal(response.status,503);
});

test('rejects suppressed, bounced or missing recipient outcomes', async () => {
  for (const result of [{}, { suppressed:['contact@awurster.com'] }, { bounced:['contact@awurster.com'] }]) {
    const response = await handleResumeRequest(request(), env, async url =>
      url.includes('siteverify') ? verifier() : Response.json({ success:true, result }));
    assert.equal(response.status, 503);
  }
});
