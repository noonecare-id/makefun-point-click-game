import { box, line, lettering, gradient } from './paint-tools.js';
import { objective } from './dialogue.js';
import { verbFeedback } from './hotspots.js';

function wrapDialogue(ctx, text, width) {
  const words = text.split(' '); const lines = []; let current = '';
  for (const word of words) {
    const next = current ? current + ' ' + word : word;
    if (ctx.measureText(next).width > width && current) { lines.push(current); current = word; }
    else current = next;
  }
  if (current) lines.push(current);
  return lines;
}

export function paintInterface(ctx, state) {
  box(ctx, 0, 0, 1280, 111, gradient(ctx, 0, 0, 0, 111, [[0, '#0d192df2'], [0.74, '#101d31d9'], [1, '#101d3100']]));
  lettering(ctx, 'MIRA', 30, 48, 42, '#f8e8c4', 'Georgia, serif');
  lettering(ctx, 'AND THE TIDE LANTERN', 166, 45, 21, '#e7cfaa', 'Georgia, serif');
  lettering(ctx, objective(state), 32, 77, 18, '#b6d2ce');
  ctx.textAlign = 'right';
  lettering(ctx, state.scene === 'jetty' ? '01 / THE EVENING JETTY' : '02 / THE LANTERN ROOM', 1246, 38, 14, '#d8bc8e', 'sans-serif', 'bold');
  lettering(ctx, 'A / D  Walk     E  Interact     1–4  Pockets', 1246, 64, 14, '#9db7bc');
  ctx.textAlign = 'left';
  box(ctx, 0, 548, 1280, 77, '#0b1b2cf5');
  line(ctx, [[30, 548], [1250, 548]], '#d3b47e88', 1);
  lettering(ctx, state.dialogue.speaker.toUpperCase(), 32, 574, 14, '#e4b870', 'sans-serif', 'bold');
  ctx.font = '21px Georgia, serif';
  const lines = wrapDialogue(ctx, state.dialogue.text, 988);
  lines.forEach((text, i) => lettering(ctx, text, 245, 578 + i * 28, 21, '#f1e8d2', 'Georgia, serif'));
  // The verb stays on the scene edge rather than competing with the conversation.
  box(ctx, 355, 514, 571, 29, '#0d2635e6', 14, '#78978a55');
  ctx.textAlign = 'center';
  lettering(ctx, verbFeedback(state), 640, 534, 16, '#efcf93', 'sans-serif', 'bold');
  ctx.textAlign = 'left';
  if (state.lit) paintWinBanner(ctx);
}

function paintWinBanner(ctx) {
  box(ctx, 405, 106, 445, 92, '#102d3be8', 10, '#d8b77a');
  lettering(ctx, 'A LIGHT TO COME HOME TO', 429, 136, 20, '#ffe0a3', 'Georgia, serif');
  lettering(ctx, 'The ferry is safe. Well kept, Mira.', 429, 164, 17, '#c7ddd0');
  box(ctx, 697, 170, 133, 21, '#d3b67c', 10);
  lettering(ctx, 'Play again  ·  R', 710, 185, 13, '#142c39', 'sans-serif', 'bold');
}

export function playAgainAt(x, y) { return x >= 697 && x <= 830 && y >= 168 && y <= 198; }
