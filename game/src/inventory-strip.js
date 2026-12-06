import { box, ellipse, line, polygon, lettering, gradient } from './paint-tools.js';
import { inventoryItems } from './story-state.js';

export function inventoryAt(state, x, y) {
  if (y < 641 || y > 708) return null;
  const index = Math.floor((x - 165) / 224);
  return x >= 165 && x < 1061 ? inventoryItems(state)[index] : null;
}

export function paintItemIcon(ctx, id, x, y, state) {
  ctx.save(); ctx.translate(x, y);
  if (id === 'key') {
    ctx.beginPath(); ctx.arc(-9, -5, 10, 0, Math.PI * 2); ctx.strokeStyle = '#e8c580'; ctx.lineWidth = 5; ctx.stroke();
    line(ctx, [[0, 0], [20, 15], [25, 9]], '#e8c580', 5);
    line(ctx, [[13, 10], [18, 4]], '#e8c580', 4);
    ellipse(ctx, -11, -8, 3, 2, '#fff0ae');
  } else if (id === 'matches') {
    ctx.rotate(-0.16);
    box(ctx, -22, -17, 43, 35, '#c0926b', 4, '#f0cf97');
    box(ctx, -17, -15, 30, 31, '#963f45', 2);
    polygon(ctx, [[-3, -10], [4, 1], [1, 10], [-8, 6], [-9, 1]], '#efd399');
    line(ctx, [[15, -9], [15, 11]], '#443939', 3);
  } else if (id === 'flask') {
    box(ctx, -17, -10, 35, 33, gradient(ctx, -17, 0, 18, 0, [[0, '#9b8657'], [0.5, '#e2c787'], [1, '#927447']]), 10, '#e2cc91');
    box(ctx, -7, -22, 15, 15, '#c6b27d', 3);
    box(ctx, -8, -23, 17, 6, '#677b78', 2);
    line(ctx, [[-10, 7], [-4, 3], [3, 9], [10, 5]], '#6d744f', 2);
    if (state.oil) ellipse(ctx, 5, 13, 4, 5, '#664e30');
  } else if (id === 'cloth') {
    polygon(ctx, [[-21, -14], [12, -18], [24, 16], [-12, 21]], '#d9d8bd', '#899d94', 2);
    line(ctx, [[-12, -8], [6, -11], [14, 12], [-3, 15]], '#a6b6a4', 2);
    line(ctx, [[-15, -12], [-6, 18]], '#f4e7c8', 2);
  }
  ctx.restore();
}

export function paintInventory(ctx, state) {
  box(ctx, 0, 625, 1280, 95, '#101f2d');
  line(ctx, [[24, 625], [1256, 625]], '#728d874d', 1);
  lettering(ctx, 'POCKETS', 30, 666, 14, '#c6d2be', 'sans-serif', 'bold');
  lettering(ctx, 'Select → use', 30, 689, 14, '#94aaa9');
  const items = inventoryItems(state);
  for (let i = 0; i < 4; i++) {
    const x = 165 + i * 224, item = items[i];
    const selected = item && state.selected === item.id;
    box(ctx, x, 640, 212, 66, selected ? '#3c4e4c' : '#1b303c', 9, selected ? '#f1cd86' : '#3f5a6180');
    lettering(ctx, String(i + 1), x + 9, 656, 11, selected ? '#f5d395' : '#819c9d');
    if (item) {
      paintItemIcon(ctx, item.id, x + 44, 674, state);
      lettering(ctx, item.name, x + 77, 680, 18, '#efdfbc', 'sans-serif', 'bold');
    } else lettering(ctx, '—', x + 99, 680, 20, '#45616a');
  }
  lettering(ctx, 'H  Hint', 1114, 662, 16, '#d5cfb7');
  lettering(ctx, 'E  Interact', 1114, 688, 16, '#9bb3b2');
}
