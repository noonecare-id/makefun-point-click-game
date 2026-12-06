import { box, lettering } from './paint-tools.js';
import { inventoryItems } from './story-state.js';

const jetty = [
  { id: 'toma', name: 'Toma · ferryman', x: 205, y: 310, w: 112, h: 191, walk: 355, labelX: 145, labelY: 286, verb: 'Talk to' },
  { id: 'crate', name: 'Supply crate', x: 647, y: 437, w: 115, h: 89, walk: 615, labelX: 627, labelY: 408, verb: 'Open' },
  { id: 'door', name: 'Lantern door', x: 914, y: 384, w: 82, h: 135, walk: 865, labelX: 871, labelY: 353, verb: 'Enter' },
  { id: 'barrel', name: 'Oil barrel', x: 1082, y: 427, w: 90, h: 102, walk: 1050, labelX: 1064, labelY: 397, verb: 'Inspect' },
];
const room = [
  { id: 'lens', name: 'Great lens · lamp', x: 655, y: 179, w: 246, h: 256, walk: 595, labelX: 669, labelY: 145, verb: 'Inspect' },
  { id: 'reservoir', name: 'Oil reservoir', x: 924, y: 397, w: 156, h: 134, walk: 885, labelX: 932, labelY: 367, verb: 'Inspect' },
  { id: 'cloth', name: 'Lens cloth', x: 1110, y: 212, w: 83, h: 124, walk: 1080, labelX: 1080, labelY: 179, verb: 'Take' },
  { id: 'stairs', name: 'Down to jetty', x: 60, y: 411, w: 172, h: 119, walk: 250, labelX: 66, labelY: 379, verb: 'Go' },
];

export function sceneHotspots(state) { return state.scene === 'jetty' ? jetty : room; }

export function findHotspot(state, x, y) {
  return sceneHotspots(state).find(h => (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || (x >= h.labelX && x <= h.labelX + h.name.length * 10 + 30 && y >= h.labelY - 23 && y <= h.labelY + 9));
}

export function verbFeedback(state) {
  const item = inventoryItems(state).find(i => i.id === state.selected);
  const h = sceneHotspots(state).find(h => h.id === state.hover);
  if (item) return `Use ${item.name.toLowerCase()} ${h ? 'on ' + h.name.toLowerCase() : 'on…'}`;
  if (h) return `${h.verb} ${h.name.toLowerCase()}`;
  return 'Walk to the light   ·   Click an outlined object to interact';
}

export function paintHotspots(ctx, state) {
  for (const h of sceneHotspots(state)) {
    const active = state.hover === h.id;
    ctx.save(); ctx.setLineDash([2, 7]); ctx.lineWidth = active ? 2 : 1.3;
    ctx.strokeStyle = active ? '#ffdc99' : '#b9d6cd99';
    ctx.beginPath(); ctx.roundRect(h.x - 5, h.y - 5, h.w + 10, h.h + 10, 13); ctx.stroke();
    ctx.restore();
    ctx.font = 'bold 18px sans-serif';
    const width = ctx.measureText(h.name).width + 34;
    box(ctx, h.labelX, h.labelY - 24, width, 34, active ? '#f6d292' : '#102a36ee', 17, '#a5c8bd80');
    lettering(ctx, h.name, h.labelX + 17, h.labelY - 1, 18, active ? '#142b36' : '#f4e9ce', 'sans-serif', 'bold');
  }
}
