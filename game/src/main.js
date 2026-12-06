import { createStory, interact, inventoryItems } from './story-state.js';
import { giveHint } from './dialogue.js';
import { stagedStory } from './shots.js';
import { paintJetty } from './paint-jetty.js';
import { paintLanternRoom } from './paint-lantern-room.js';
import { paintMira, paintToma } from './paint-actors.js';
import { sceneHotspots, findHotspot, paintHotspots } from './hotspots.js';
import { inventoryAt, paintInventory } from './inventory-strip.js';
import { paintInterface, playAgainAt } from './paint-interface.js';
import { paintGrain, ellipse, line } from './paint-tools.js';
import { playInteraction } from './sound.js';

const canvas = document.getElementById('harbour');
const ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot');
let state = shot ? stagedStory(shot) : createStory();
const heldKeys = new Set();
let previousTime = 0;
let walkMarker = null;

function position(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: (event.clientX - rect.left) * 1280 / rect.width, y: (event.clientY - rect.top) * 720 / rect.height };
}

function restart() { state = createStory(); heldKeys.clear(); walkMarker = null; }

function approach(hotspot) {
  state.targetX = hotspot.walk;
  state.pending = hotspot.id;
  state.moving = Math.abs(state.x - state.targetX) > 3;
  if (!state.moving) finishInteraction();
}

function finishInteraction() {
  const id = state.pending;
  state.pending = null; state.moving = false; walkMarker = null;
  if (id) playInteraction(interact(state, id));
}

canvas.addEventListener('pointermove', event => {
  const p = position(event); const hotspot = findHotspot(state, p.x, p.y);
  state.hover = p.y < 545 ? hotspot?.id ?? null : null;
  canvas.style.cursor = inventoryAt(state, p.x, p.y) ? 'pointer' : hotspot && p.y < 545 ? state.selected ? 'crosshair' : 'pointer' : p.y > 96 && p.y < 548 ? 'crosshair' : 'default';
});
canvas.addEventListener('pointerleave', () => { state.hover = null; });
canvas.addEventListener('pointerdown', event => {
  canvas.focus(); const p = position(event);
  if (state.lit && playAgainAt(p.x, p.y)) { restart(); return; }
  const item = inventoryAt(state, p.x, p.y);
  if (item) {
    state.selected = state.selected === item.id ? null : item.id;
    state.pending = null; playInteraction(true); return;
  }
  if (p.x > 1090 && p.y >= 640) { giveHint(state); return; }
  if (p.y < 102 || p.y > 548) return;
  const hotspot = findHotspot(state, p.x, p.y);
  if (hotspot) approach(hotspot);
  else {
    state.targetX = Math.max(85, Math.min(1180, p.x)); state.pending = null;
    walkMarker = { x: state.targetX, age: 0 };
  }
});

window.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  if (['arrowleft', 'arrowright', 'a', 'd', 'e', 'h', '1', '2', '3', '4', 'escape', 'r'].includes(key)) event.preventDefault();
  heldKeys.add(key);
  if (event.repeat) return;
  if (key === 'h') giveHint(state);
  if (key === 'escape') { state.selected = null; state.pending = null; }
  if (key === 'r' && state.lit) restart();
  if (/^[1-4]$/.test(key)) {
    const item = inventoryItems(state)[Number(key) - 1];
    if (item) state.selected = state.selected === item.id ? null : item.id;
  }
  if (key === 'e') {
    const nearest = [...sceneHotspots(state)].sort((a, b) => Math.abs(a.walk - state.x) - Math.abs(b.walk - state.x))[0];
    approach(nearest);
  }
});
window.addEventListener('keyup', event => heldKeys.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => heldKeys.clear());

function updateWalking(dt) {
  const direction = Number(heldKeys.has('d') || heldKeys.has('arrowright')) - Number(heldKeys.has('a') || heldKeys.has('arrowleft'));
  if (direction) {
    state.pending = null;
    state.targetX = Math.max(85, Math.min(1180, state.x + direction * 460 * dt));
  }
  const distance = state.targetX - state.x;
  state.moving = Math.abs(distance) > 0.5;
  if (state.moving) {
    state.facing = Math.sign(distance);
    const speed = state.pending ? 860 : 540;
    state.x += Math.sign(distance) * Math.min(Math.abs(distance), speed * dt);
  }
  if (Math.abs(state.targetX - state.x) < 1 && state.pending) finishInteraction();
  if (walkMarker) { walkMarker.age += dt; if (walkMarker.age > 0.65) walkMarker = null; }
}

function paintFrame() {
  ctx.clearRect(0, 0, 1280, 720);
  if (state.scene === 'jetty') { paintJetty(ctx, state); paintToma(ctx, state); }
  else paintLanternRoom(ctx, state);
  if (walkMarker) {
    ctx.save(); ctx.globalAlpha = 1 - walkMarker.age / 0.65;
    ellipse(ctx, walkMarker.x, 542, 17, 4, '#e4c79266');
    line(ctx, [[walkMarker.x - 5, 540], [walkMarker.x + 5, 540]], '#f3d294', 2); ctx.restore();
  }
  paintMira(ctx, state);
  paintGrain(ctx);
  paintHotspots(ctx, state);
  paintInterface(ctx, state);
  paintInventory(ctx, state);
}

function frame(timestamp) {
  const dt = Math.min((timestamp - previousTime) / 1000 || 0, 0.035); previousTime = timestamp;
  // Staged captures keep decoration still; mouse and keyboard interactions still work.
  if (!shot) state.time += dt;
  updateWalking(dt); paintFrame();
  window.__shotReady = true;
  requestAnimationFrame(frame);
}

// Read-only inspection is useful when checking the staged scenes in a local browser.
window.__mira = { get state() { return state; } };
paintFrame();
window.__shotReady = true;
requestAnimationFrame(frame);
