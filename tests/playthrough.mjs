import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { createStory, interact } from '../game/src/story-state.js';

// Run with a local serve.ts instance on 8080. CDP is spoken directly: no test library.
const browser = spawn('/home/hatch/workspace/tools/cft-chrome/chrome-linux64/chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1280,720', '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/mira-playthrough-browser', 'about:blank',
], { stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let socket;
const errors = [];
try {
  let tabs;
  for (let attempt = 0; attempt < 100; attempt++) {
    try { tabs = await (await fetch('http://127.0.0.1:9222/json/list')).json(); break; }
    catch { await delay(100); }
  }
  assert(tabs, 'Chrome debugging endpoint started');
  socket = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
  let sequence = 0;
  const pending = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') errors.push(message.params);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id); pending.delete(message.id);
      message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async expression => {
    const response = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
    return response.result.value;
  };
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
  async function waitFor(expression) {
    for (let attempt = 0; attempt < 120; attempt++) {
      if (await evaluate(expression)) return;
      await delay(40);
    }
    throw new Error('Timed out waiting for ' + expression);
  }
  async function navigate(query) {
    await send('Page.navigate', { url: 'http://127.0.0.1:8080/' + query });
    await delay(120);
    await waitFor('window.__shotReady === true');
  }
  async function click(x, y) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    await waitFor('!window.__mira.state.pending');
  }
  async function check(flag) { assert.equal(await evaluate('window.__mira.state.' + flag), true, flag); }
  for (const name of ['cover', 'dialogue', 'room', 'finale']) {
    await navigate('?shot=' + name);
    assert.equal(await evaluate('document.querySelector("canvas").width'), 1280);
    console.log('Staged render ready:', name);
  }
  await navigate('');
  await click(260, 400); await check('talked');
  await click(700, 475); await check('flask');
  await click(710, 675); await click(1120, 475); await check('oil');
  await click(260, 675); await click(950, 450); await check('visited');
  assert.equal(await evaluate('window.__mira.state.scene'), 'room');
  await click(1140, 270); await check('cloth');
  await click(480, 675); await click(780, 300);
  assert.equal(await evaluate('window.__mira.state.lit'), false);
  assert.match(await evaluate('window.__mira.state.dialogue.text'), /sooty.*empty/);
  await click(940, 675); await click(780, 300); await check('clean');
  await click(710, 675); await click(1000, 470); await check('fueled');
  await click(480, 675); await click(780, 300); await check('lit');
  assert.equal(await evaluate('window.__mira.state.scene'), 'jetty');
  await click(260, 400);
  assert.match(await evaluate('window.__mira.state.dialogue.text'), /brought oil, cleared the soot/);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'r', code: 'KeyR' });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'r', code: 'KeyR' });
  assert.equal(await evaluate('window.__mira.state.lit'), false);
  assert.equal(await evaluate('window.__mira.state.flask'), false);
  console.log('Mouse playthrough, early-light refusal, NPC memory and keyboard restart passed.');
  assert.deepEqual(errors, [], 'No browser runtime or console errors');

  // Check the other legal repair order, and that every inventory/target pair responds.
  const alternate = createStory();
  for (const [item, target] of [[null, 'crate'], ['flask', 'barrel'], ['key', 'door'], [null, 'cloth'], ['flask', 'reservoir'], ['cloth', 'lens'], ['matches', 'lens']]) {
    alternate.selected = item; interact(alternate, target);
  }
  assert(alternate.lit, 'Filling before cleaning also wins');
  for (const item of ['key', 'matches', 'flask', 'cloth']) {
    for (const target of ['toma', 'crate', 'door', 'barrel', 'cloth', 'lens', 'reservoir', 'stairs']) {
      const s = createStory(); Object.assign(s, { flask: true, cloth: true, selected: item });
      interact(s, target); assert.equal(typeof s.dialogue.text, 'string');
    }
  }
  console.log('Alternate puzzle order and all item/target responses passed.');
} finally {
  socket?.close(); browser.kill('SIGTERM');
}
