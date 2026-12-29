import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { transformSync } from 'esbuild';

const source = readFileSync(new URL('../supabase/functions/admin-delete-user/index.ts', import.meta.url), 'utf8');
const { code } = transformSync(source, { loader: 'ts', format: 'cjs' });

for (const [name, token, anonymous, role, expected] of [
  ['missing token', '', false, 'admin', 401],
  ['invalid scheme', 'Basic mock', false, 'admin', 401],
  ['anonymous', 'Bearer mock', true, 'admin', 401],
  ['customer', 'Bearer mock', false, 'customer', 403],
  ['supplier', 'Bearer mock', false, 'supplier', 403],
  ['missing role', 'Bearer mock', false, null, 403],
  ['admin reaches method validation', 'Bearer mock', false, 'admin', 405],
]) {
  test(name, async () => {
    let handler;
    const client = {
      auth: { getUser: () => ({ data: { user: { id: 'fixture', is_anonymous: anonymous } } }) },
      from: () => client, select: () => client, eq: () => client,
      maybeSingle: () => ({ data: role && { role } }),
    };
    runInNewContext(code, {
      Response, require: () => ({ createClient: () => client }),
      Deno: { env: { get: () => 'fixture' }, serve: fn => { handler = fn; } },
    });
    const response = await handler(new Request('https://example.invalid', {headers: { Authorization: token }}));
    assert.equal(response.status, expected);
  });
}
