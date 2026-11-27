'use strict';

const assert = require('node:assert/strict');
const { after, test } = require('node:test');
const { outboundFetch } = require('../outbound.js');

const originalFetch = global.fetch;
after(() => {
  global.fetch = originalFetch;
});

test('outbound requests enforce the host and protocol allowlist', async () => {
  await assert.rejects(outboundFetch('http://api.ibb.gov.tr/iett'));
  await assert.rejects(outboundFetch('https://api.ibb.gov.tr.attacker.invalid/'));
  await assert.rejects(outboundFetch('https://user@api.ibb.gov.tr/'));
  await assert.rejects(outboundFetch('https://127.0.0.1/'));
  await assert.rejects(outboundFetch('https://api.ibb.gov.tr/admin'));
  await assert.rejects(outboundFetch('https://iett.rednexie.workers.dev/other'));
});

test('outbound requests allow only numeric IETT announcement detail paths', async () => {
  await assert.rejects(outboundFetch('https://iett.istanbul/Announcement/Detail/not-a-number'));
  let captured;
  global.fetch = async (url, options) => {
    captured = { url, options };
    return new Response('ok');
  };

  const response = await outboundFetch('https://iett.istanbul/Announcement/Detail/3357');

  assert.equal(response.status, 200);
  assert.equal(captured.url.pathname, '/Announcement/Detail/3357');
  assert.equal(captured.options.redirect, 'manual');
});

test('outbound requests drop unsafe headers and disable redirects', async () => {
  let captured;
  global.fetch = async (url, options) => {
    captured = { url, options };
    return new Response('ok');
  };

  const response = await outboundFetch('https://api.ibb.gov.tr/iett/ibb/ibb.asmx', {
    method: 'POST',
    headers: {
      Host: '127.0.0.1',
      'X-Forwarded-For': '203.0.113.1',
      'Content-Type': 'application/json'
    },
    body: '{}'
  });

  assert.equal(response.status, 200);
  assert.equal(captured.url.hostname, 'api.ibb.gov.tr');
  assert.equal(captured.options.headers.has('host'), false);
  assert.equal(captured.options.headers.has('x-forwarded-for'), false);
  assert.equal(captured.options.headers.get('content-type'), 'application/json');
  assert.equal(captured.options.redirect, 'manual');
  assert.equal(captured.options.method, 'POST');
});

test('outbound requests reject redirects without following them', async () => {
  const originalInfo = console.info;
  const originalWarn = console.warn;
  global.fetch = async () => new Response(null, {
    status: 302,
    headers: { Location: 'https://127.0.0.1/admin' }
  });
  console.info = () => {};
  console.warn = () => {};

  try {
    await assert.rejects(
      outboundFetch('https://api.ibb.gov.tr/iett/ibb/ibb.asmx'),
      /redirect blocked/i
    );
  } finally {
    console.info = originalInfo;
    console.warn = originalWarn;
  }
});

test('outbound requests enforce the per-host request budget', async () => {
  const originalInfo = console.info;
  const originalWarn = console.warn;
  global.fetch = async () => new Response('ok');
  console.info = () => {};
  console.warn = () => {};

  try {
    for (let i = 0; i < 120; i++) {
      await outboundFetch('https://nasilgiderim.iett.gov.tr/router');
    }
    await assert.rejects(
      outboundFetch('https://nasilgiderim.iett.gov.tr/router'),
      /rate limit/i
    );
  } finally {
    console.info = originalInfo;
    console.warn = originalWarn;
  }
});
