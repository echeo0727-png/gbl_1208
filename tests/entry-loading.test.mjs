import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const source = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
// 실제 HTML의 진입 코드를 실행하되 네트워크 모듈 로딩만 대체한다.
const run = new (Object.getPrototypeOf(async function () {}).constructor)(
  'loadModule', 'console', 'document', source.replace(/\bimport\(/g, 'loadModule(')
);
const sdkUrl = 'https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js';
const quiet = { warn() {}, error() {} };

test('entry waits for SDK before importing boot and passes the created instance', async () => {
  const calls = [];
  const sdk = {};
  let release;
  const waiting = new Promise(resolve => { release = resolve; });
  const pending = run(async url => {
    calls.push(url);
    if (url === sdkUrl) {
      await waiting;
      return { createSDK() { calls.push('create'); return sdk; } };
    }
    assert.equal(url, './boot.js');
    return { async boot(value) { assert.equal(value, sdk); calls.push('boot'); } };
  }, quiet, {});
  assert.deepEqual(calls, [sdkUrl]);
  release();
  await pending;
  assert.deepEqual(calls, [sdkUrl, 'create', './boot.js', 'boot']);
  assert.equal((html.match(/<script\b/g) || []).length, 1);
});

test('SDK download failure still invokes browser boot without an SDK', async () => {
  let started = false;
  await run(async url => {
    if (url === sdkUrl) throw new Error('CDN unavailable');
    return { async boot(sdk) { assert.equal(sdk, undefined); started = true; } };
  }, quiet, {});
  assert(started);
});

test('boot import or execution failure replaces the loading message', async () => {
  for (const failImport of [true, false]) {
    const message = { textContent: 'loading' };
    await run(async url => {
      if (url === sdkUrl) return { createSDK: () => ({}) };
      if (failImport) throw new Error('module unavailable');
      return { async boot() { throw new Error('game unavailable'); } };
    }, quiet, { getElementById: () => message });
    assert(message.textContent.includes('다시 열어 주세요'));
  }
});
