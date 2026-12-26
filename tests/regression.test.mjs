/* Regression tests for Rashes in the ED. No packages needed.
   Run from the repository root with:  node --test tests/regression.test.mjs
   Needs Node 22 or later and Chrome or Chromium (set CHROME_PATH if it is not found).
   Everything runs against a temporary local server; no live site is contacted. */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.jpg': 'image/jpeg', '.png': 'image/png' };
const CHROME = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
const CARDS = 47;

let failing = new Set(); // paths the server answers with HTTP 503
let server, origin, chrome, profile, socket, nextId = 1;
const waiting = new Map();

function send(method, params = {}, sessionId) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    waiting.set(id, { resolve, reject, method });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
}

before(async () => {
  assert.ok(CHROME, 'Chrome or Chromium was not found. Set CHROME_PATH.');
  server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    const file = join(ROOT, normalize(path === '/' ? '/index.html' : path));
    if (failing.has(path)) { res.writeHead(503); res.end('unavailable'); return; }
    if (!file.startsWith(ROOT) || !existsSync(file)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;

  profile = mkdtempSync(join(tmpdir(), 'ed-rashes-test-'));
  chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--disable-background-networking', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const url = await new Promise((resolve, reject) => {
    let log = '';
    chrome.stderr.on('data', (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) resolve(m[0]); });
    chrome.on('exit', () => reject(new Error('Chrome stopped early: ' + log)));
  });
  socket = new WebSocket(url);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  socket.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    const w = waiting.get(msg.id);
    if (!w) return;
    waiting.delete(msg.id);
    if (msg.error) w.reject(new Error(w.method + ': ' + msg.error.message)); else w.resolve(msg.result);
  };
});

after(async () => {
  if (socket) socket.close();
  if (chrome && chrome.exitCode === null) { const gone = new Promise((r) => chrome.once('exit', r)); chrome.kill(); await gone; }
  if (server) { server.closeAllConnections(); server.close(); }
  if (profile) rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/* A tab with its own storage. worker: false loads the page without the offline cache. */
async function open(path = '/', { worker = false, width = 1000, height = 800 } = {}) {
  const { browserContextId } = await send('Target.createBrowserContext');
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const cdp = (method, params) => send(method, params, sessionId);
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  if (!worker) await cdp('Page.addScriptToEvaluateOnNewDocument', { source: 'delete Navigator.prototype.serviceWorker;' });
  const page = {
    cdp,
    async run(expression) {
      const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async until(expression, what = expression) {
      const end = Date.now() + 8000;
      for (;;) {
        try { if (await page.run(expression)) return; } catch (e) { if (Date.now() > end) throw e; }
        if (Date.now() > end) assert.fail('Timed out waiting for: ' + what);
        await new Promise((r) => setTimeout(r, 25));
      }
    },
    async goto(to) {
      await page.run('window.__old = true');
      await cdp('Page.navigate', { url: origin + to });
      await page.until(`!window.__old && document.readyState === 'complete' && location.href !== 'about:blank'`, 'page load');
    },
    async reload() {
      await page.run('window.__old = true');
      await cdp('Page.reload');
      await page.until(`!window.__old && document.readyState === 'complete'`, 'page reload');
    },
    async press(key, code) {
      await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: code, text: key === 'Enter' ? '\r' : undefined });
      await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: code });
    },
    // Two animation frames after a timer: enough for hashchange and dialog close events to have run.
    settle: () => page.run('new Promise((r) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 150))'),
    close: () => send('Target.disposeBrowserContext', { browserContextId })
  };
  await page.goto(path);
  return page;
}
const click = (selector) => `document.querySelector(${JSON.stringify(selector)}).click()`;
const cardOpen = `document.getElementById('card').open`;

test('every card, pattern and finder reference resolves', () => {
  const window = {};
  for (const f of ['data-emergency', 'data-urgent', 'data-common', 'finder']) new Function('window', readFileSync(join(ROOT, 'js', f + '.js'), 'utf8'))(window);
  const ids = new Set(window.RASH_DATA.map((r) => r.id));
  const patterns = new Set(window.RASH_PATTERNS.map((p) => p.id));
  assert.equal(window.RASH_DATA.length, CARDS);
  assert.equal(ids.size, CARDS);
  for (const r of window.RASH_DATA) for (const p of r.patterns) assert.ok(patterns.has(p), r.id + ' uses unknown pattern ' + p);
  for (const [name, node] of Object.entries(window.RASH_FINDER)) for (const o of node.options) {
    if (o.next) assert.ok(window.RASH_FINDER[o.next], name + ' leads to unknown question ' + o.next);
    for (const id of [...(o.likely || []), ...(o.dontMiss || [])]) assert.ok(ids.has(id), name + ' refers to unknown card ' + id);
  }
});

test('B01: a failed data request uses the cached copy, so no diagnosis disappears', async () => {
  const page = await open('/', { worker: true });
  try {
    await page.until('navigator.serviceWorker.controller !== null', 'offline cache in control');
    failing.add('/js/data-emergency.js');
    await page.goto('/?again=1#/browse');
    assert.match(await page.run(`document.querySelector('#results [role=status]').textContent`), new RegExp(`^${CARDS} of ${CARDS} `));
    await page.run(`location.hash = '#/find/start/sick/sick~5'`);
    await page.until(`document.querySelector('.grid .tile')`);
    assert.equal(await page.run(`document.querySelector('.grid .tile').getAttribute('href')`), '#/rash/anaphylaxis');
  } finally { failing.clear(); await page.close(); }
});

test('B01: a file that was never cached still returns the server error', async () => {
  const page = await open('/', { worker: true });
  try {
    await page.until('navigator.serviceWorker.controller !== null', 'offline cache in control');
    assert.equal(await page.run(`fetch('not-in-the-cache.js').then((r) => r.status)`), 404);
  } finally { await page.close(); }
});

for (const file of ['data-emergency', 'data-urgent', 'data-common', 'finder', 'art']) {
  test(`B01: without a cached copy, a missing ${file}.js shows a warning and a retry, not a partial list`, async () => {
    failing.add(`/js/${file}.js`);
    const page = await open('/#/find/start/sick/sick~5');
    try {
      for (const hash of ['#/find/start/sick/sick~5', '#/browse', '#/', '#/rash/urticaria']) {
        await page.run(`location.hash = '${hash}'`);
        await page.settle();
        assert.equal(await page.run(`document.querySelectorAll('#view .tile, #view .way, #view .option').length`), 0, hash);
        assert.match(await page.run(`(document.querySelector('#view [role=alert]') || {}).textContent || ''`), /did not load completely/, hash);
        assert.equal(await page.run(cardOpen), false, hash);
      }
      failing.clear();
      await page.run('window.__old = true');
      await page.run(click('#retry'));
      await page.until(`!window.__old && document.readyState === 'complete'`, 'retry');
      await page.run(`location.hash = '#/browse'`);
      await page.until(`document.querySelectorAll('#results .tile').length === ${CARDS}`, 'all cards after retry');
    } finally { failing.clear(); await page.close(); }
  });
}

test('B02: Skip to content moves focus to the page and stays on it', async () => {
  for (const hash of ['#/', '#/find', '#/browse', '#/reference']) {
    const page = await open('/' + hash);
    try {
      const heading = await page.run(`document.querySelector('#view h1').textContent`);
      await page.run(`document.querySelector('.skip').focus()`);
      await page.press('Enter', 13);
      await page.settle();
      assert.equal(await page.run('location.hash'), hash);
      assert.equal(await page.run(`document.querySelector('#view h1').textContent`), heading);
      assert.equal(await page.run('document.activeElement.id'), 'main');
    } finally { await page.close(); }
  }
});

test('B03: By name searches every card, and keeps its search after a card is closed', async () => {
  const page = await open('/');
  try {
    await page.run(click('.btn-red'));
    await page.until(`document.querySelector('[data-level=emergency]')?.getAttribute('aria-pressed') === 'true'`);
    await page.run(click('.tabs [data-tab=home]'));
    await page.until(`document.querySelector('.way[href="#/browse/search"]')`);
    await page.run(click('.way[href="#/browse/search"]'));
    await page.until(`document.getElementById('q')`);
    assert.match(await page.run(`document.querySelector('#results [role=status]').textContent`), new RegExp(`^${CARDS} of`));
    await page.run(`(() => { const q = document.getElementById('q'); q.value = 'impetigo'; q.dispatchEvent(new Event('input')); })()`);
    assert.ok(await page.run(`!!document.querySelector('#results a[href="#/rash/impetigo"]')`), 'Impetigo is found');
    await page.run(click('[data-age=child]'));
    await page.run(click('#results a[href="#/rash/impetigo"]'));
    await page.until(cardOpen);
    await page.run(click('#card-close'));
    await page.settle();
    assert.equal(await page.run(`document.getElementById('q').value`), 'impetigo');
    assert.equal(await page.run(`document.querySelector('[data-age=child]').getAttribute('aria-pressed')`), 'true');
  } finally { await page.close(); }
});

/* Opens the last card on the Browse page and returns the place the reader was at. */
async function openLastCard(page) {
  await page.run(`(() => { const t = [...document.querySelectorAll('#results .tile')].pop(); t.id = 'last-tile'; t.scrollIntoView(); t.focus({ preventScroll: true }); })()`);
  await page.settle();
  const y = await page.run('scrollY');
  assert.ok(y > 1000, 'the list is scrolled');
  await page.run(click('#last-tile'));
  await page.until(cardOpen);
  return y;
}
async function assertSamePlace(page, y) {
  await page.settle();
  assert.equal(await page.run(cardOpen), false, 'the card is closed');
  assert.equal(await page.run('location.hash'), '#/browse');
  assert.equal(await page.run('document.activeElement.id'), 'last-tile', 'focus is on the same tile');
  assert.ok(Math.abs(await page.run('scrollY') - y) < 2, 'the scroll position is kept');
}

test('B04: browser Back from a card keeps the reader’s place', async () => {
  const page = await open('/#/browse', { width: 320, height: 568 });
  try {
    const y = await openLastCard(page);
    await page.run('history.back()');
    await assertSamePlace(page, y);
  } finally { await page.close(); }
});

for (const [how, dismiss] of [['the close button', (p) => p.run(click('#card-close'))], ['Escape', (p) => p.press('Escape', 27)]]) {
  test(`B04: a card closed with ${how} does not come back with browser Back`, async () => {
    const page = await open('/#/', { width: 320, height: 568 });
    try {
      await page.run(click('.tabs [data-tab=browse]'));
      await page.until(`document.querySelector('#results .tile')`);
      const y = await openLastCard(page);
      await dismiss(page);
      await assertSamePlace(page, y);
      await page.run('history.back()');
      await page.settle();
      assert.equal(await page.run(cardOpen), false);
      assert.match(await page.run('location.hash'), /^(#\/)?$/);
    } finally { await page.close(); }
  });
}

test('B04: closing after following a link between cards returns to the list, not the first card', async () => {
  const page = await open('/#/browse');
  try {
    const y = await openLastCard(page);
    await page.run(`location.hash = '#/rash/meningococcal'`);
    await page.until(`document.getElementById('card-title').textContent === 'Meningococcal disease'`);
    await page.run(click('#card-body .links a'));
    await page.until(`document.getElementById('card-title').textContent !== 'Meningococcal disease'`);
    await page.run('history.back()');
    await page.until(`document.getElementById('card-title').textContent === 'Meningococcal disease'`);
    assert.equal(await page.run(cardOpen), true, 'Back steps to the previous card');
    await page.run(click('#card-close'));
    await assertSamePlace(page, y);
  } finally { await page.close(); }
});

test('B04: a card opened from a direct link closes to Start without adding a history entry', async () => {
  const page = await open('/#/rash/meningococcal');
  try {
    await page.until(cardOpen);
    const length = await page.run('history.length');
    await page.run(click('#card-close'));
    await page.settle();
    assert.equal(await page.run('location.hash'), '#/');
    assert.equal(await page.run('history.length'), length);
    assert.equal(await page.run(cardOpen), false);

    await page.goto('/?direct=2#/rash/meningococcal');
    await page.run(click('#card-body .links a'));
    await page.until(`document.getElementById('card-title').textContent !== 'Meningococcal disease'`);
    await page.run(click('#card-close'));
    await page.settle();
    assert.equal(await page.run('location.hash'), '#/');
    assert.equal(await page.run(cardOpen), false);
    await page.run(click('.tabs [data-tab=browse]'));
    await page.until(`document.querySelector('#results .tile')`);
    await page.run(click('#results .tile'));
    await page.until(cardOpen);
    assert.equal(await page.run(cardOpen), true, 'cards still open afterwards');
  } finally { await page.close(); }
});

test('B04: closing a card after the page is reloaded returns to its list', async () => {
  const page = await open('/#/browse');
  try {
    await openLastCard(page);
    await page.reload();
    await page.until(cardOpen);
    await page.run(click('#card-close'));
    await page.until(`location.hash === '#/browse' && document.querySelectorAll('#results .tile').length === ${CARDS}`);
    assert.equal(await page.run(cardOpen), false);
  } finally { await page.close(); }
});

test('B05: the offline cache removes its own old versions and leaves other caches alone', async () => {
  const page = await open('/manifest.webmanifest', { worker: true });
  try {
    await page.run(`Promise.all(['other-test-cache', 'ed-rashes-v5'].map((n) => caches.open(n)))`);
    await page.goto('/');
    await page.until('navigator.serviceWorker.controller !== null', 'offline cache in control');
    const names = await page.run('caches.keys()');
    assert.ok(names.includes('other-test-cache'), 'the unrelated cache is kept');
    assert.ok(!names.includes('ed-rashes-v5'), 'the old version is removed');
    assert.equal(names.filter((n) => n.startsWith('ed-rashes-')).length, 1);
  } finally { await page.close(); }
});

test('B06: larger text does not push the page wider than a narrow screen', async () => {
  const page = await open('/', { width: 320, height: 568 });
  try {
    for (const size of [16, 20, 24, 32]) for (const hash of ['#/', '#/browse', '#/find', '#/find/start/sick', '#/find/start/sick/sick~5']) {
      await page.run(`document.documentElement.style.fontSize = '${size}px'; location.hash = '${hash}'`);
      await page.settle();
      const wide = await page.run(`document.documentElement.scrollWidth`);
      assert.ok(wide <= 320, `${hash} is ${wide}px wide at a ${size}px root font`);
      const cut = await page.run(`[...document.querySelectorAll('.tile, .option, .way, .pattern')].filter((e) => e.scrollWidth > e.clientWidth + 1).length`);
      assert.equal(cut, 0, `${hash}: boxes with cut-off content at ${size}px`);
    }
  } finally { await page.close(); }
});
