import { polygon, ellipse, line, box, gradient, glow, seededRandom, lettering } from './paint-tools.js';

function paintArchedWindow(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h); ctx.closePath();
  ctx.fillStyle = '#182f42'; ctx.fill(); ctx.strokeStyle = '#b4966e'; ctx.lineWidth = 11; ctx.stroke(); ctx.clip();
  box(ctx, x, y, w, h, gradient(ctx, x, y, x, y + h, [[0, '#243d5d'], [0.6, '#a38484'], [0.61, '#53828b'], [1, '#244e62']]));
  polygon(ctx, [[x, y + h * 0.62], [x + 49, y + h * 0.57], [x + 110, y + h * 0.61], [x + w, y + h * 0.51], [x + w, y + h * 0.65], [x, y + h * 0.65]], '#3d596c');
  for (let i = 0; i < 23; i++) {
    const yy = y + h * 0.67 + i * 4;
    line(ctx, [[x + (i * 41) % w, yy], [x + (i * 41) % w + 36, yy]], '#c0d2c738', 1.5);
  }
  line(ctx, [[x + w / 2, y], [x + w / 2, y + h]], '#263d4a', 7);
  line(ctx, [[x, y + h * 0.54], [x + w, y + h * 0.54]], '#263d4a', 6);
  ctx.restore();
  box(ctx, x - 13, y + h - 3, w + 26, 14, '#bb9b70', 3);
}

function paintGreatLens(ctx, state) {
  ellipse(ctx, 779, 525, 126, 15, '#201d2355');
  polygon(ctx, [[725, 399], [833, 399], [850, 518], [707, 518]], gradient(ctx, 710, 0, 850, 0, [[0, '#665945'], [0.45, '#a78b5b'], [1, '#4c4840']]), '#303237', 3);
  box(ctx, 700, 508, 158, 16, '#393b36', 4, '#c4a06a');
  for (let y = 427; y < 499; y += 18) {
    line(ctx, [[729, y], [830, y]], '#d1b5774d', 2);
    ellipse(ctx, 776, y + 9, 3, 3, '#514a3e');
  }
  box(ctx, 671, 397, 215, 16, '#bb9b60', 5, '#302f31');
  box(ctx, 683, 202, 12, 198, '#b79860', 4, '#2c3437');
  box(ctx, 864, 202, 12, 198, '#b79860', 4, '#2c3437');
  ellipse(ctx, 780, 302, 91, 106, gradient(ctx, 682, 230, 871, 348, [[0, '#a5c5b4'], [0.24, '#638a89'], [0.5, '#d3ddbc'], [0.65, '#598080'], [1, '#97b6a3']]));
  ctx.save();
  ctx.beginPath(); ctx.ellipse(780, 302, 91, 106, 0, 0, Math.PI * 2); ctx.clip();
  for (let i = 0; i < 13; i++) {
    ctx.beginPath(); ctx.ellipse(780, 302, 14 + i * 6, 26 + i * 6, 0, 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 ? '#f3e7ae99' : '#254e5d88'; ctx.lineWidth = i % 2 ? 2 : 4; ctx.stroke();
  }
  polygon(ctx, [[732, 200], [751, 200], [818, 407], [800, 407]], '#eff7cf55');
  polygon(ctx, [[762, 197], [770, 197], [838, 401], [830, 405]], '#eff7cf44');
  if (!state.clean) {
    const random = seededRandom(84);
    for (let i = 0; i < 110; i++) ellipse(ctx, 701 + random() * 155, 220 + random() * 165, 5 + random() * 14, 3 + random() * 12, '#2c30314a');
  } else glow(ctx, 775, 297, 96, '#f7edb01e');
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(780, 302, 93, 108, 0, 0, Math.PI * 2); ctx.strokeStyle = '#d7b56b'; ctx.lineWidth = 6; ctx.stroke();
  ellipse(ctx, 780, 302, 14, 20, '#e6d1a6');
  box(ctx, 760, 372, 40, 25, '#b8995c', 5, '#373737');
  box(ctx, 773, 360, 14, 16, '#42382f', 2);
  ellipse(ctx, 689, 301, 9, 12, '#bb975d'); ellipse(ctx, 870, 301, 9, 12, '#bb975d');
  polygon(ctx, [[666, 205], [779, 168], [893, 205]], '#3b4644', '#bb9f6d', 3);
  box(ctx, 660, 204, 240, 9, '#b5945f', 3);
}

function paintReservoir(ctx, state) {
  ellipse(ctx, 1000, 525, 91, 9, '#20252c55');
  box(ctx, 939, 444, 127, 76, gradient(ctx, 939, 0, 1066, 0, [[0, '#6d705c'], [0.35, '#b0a277'], [1, '#575f54']]), 20, '#3c423b');
  ellipse(ctx, 1002, 446, 62, 18, '#b8a479');
  box(ctx, 991, 420, 20, 21, '#bda66e', 3, '#3b423c');
  polygon(ctx, [[978, 411], [1024, 411], [1009, 430], [994, 430]], '#c8af77', '#494b3e', 2);
  ellipse(ctx, 1001, 410, 23, 6, '#3b433e');
  box(ctx, 961, 463, 11, 41, '#2d4545', 5, '#c0ab79');
  box(ctx, 964, state.fueled ? 468 : 493, 5, state.fueled ? 32 : 7, '#e5bd6d', 2);
  lettering(ctx, 'TIDE OIL', 985, 488, 15, '#e5d8b4', 'serif', 'bold');
  line(ctx, [[940, 467], [919, 467], [919, 395], [805, 395]], '#847650', 9);
  line(ctx, [[941, 466], [920, 466], [920, 394], [805, 394]], '#c9b47c', 3);
  ellipse(ctx, 1050, 502, 10, 5, '#353e3b');
}

export function paintLanternRoom(ctx, state) {
  box(ctx, 0, 0, 1280, 550, gradient(ctx, 0, 0, 1280, 500, [[0, '#303b49'], [0.5, '#665e53'], [1, '#3c4141']]));
  glow(ctx, 772, 293, 480, '#e6b46c26');
  // Warm, irregular mortar courses behind the iron lens cage.
  for (let row = 0; row < 12; row++) {
    const y = 91 + row * 36;
    line(ctx, [[0, y], [1280, y]], '#c8af7c16', 2);
    for (let col = 0; col < 10; col++) {
      const x = col * 151 + (row % 2) * 75;
      line(ctx, [[x, y], [x, y + 36]], '#172d3a24', 2);
    }
  }
  paintArchedWindow(ctx, 70, 130, 193, 252);
  paintArchedWindow(ctx, 420, 123, 177, 250);
  paintArchedWindow(ctx, 988, 112, 205, 245);
  // Roof ribs and low rafters make the room feel round.
  polygon(ctx, [[0, 92], [1280, 92], [1280, 119], [676, 87], [0, 126]], '#1d303c');
  line(ctx, [[682, 86], [337, 120], [296, 422]], '#26333b', 17);
  line(ctx, [[682, 86], [903, 116], [919, 365]], '#28373b', 14);
  line(ctx, [[0, 399], [1280, 399]], '#1b303a', 15);
  box(ctx, 0, 420, 1280, 135, gradient(ctx, 0, 420, 0, 555, [[0, '#7b6d57'], [1, '#3b3e3e']]));
  for (let i = 0; i < 9; i++) {
    const y = 422 + i * i * 2;
    line(ctx, [[0, y], [1280, y]], '#202e3666', 2);
  }
  for (let x = -300; x < 1700; x += 160) line(ctx, [[660 + (x - 660) * 0.3, 420], [x, 550]], '#26333b88', 2);
  // Open stairwell, large enough to read as an exit.
  polygon(ctx, [[61, 439], [200, 435], [250, 548], [9, 548]], '#182b39', '#ab956e', 4);
  for (let i = 0; i < 6; i++) line(ctx, [[54 - i * 5, 456 + i * 16], [204 + i * 7, 452 + i * 16]], '#71817a', 6);
  line(ctx, [[36, 473], [49, 402], [198, 397], [226, 486]], '#c3ac7f', 6);
  for (const x of [65, 111, 161, 201]) line(ctx, [[x, 402], [x + 5, 442]], '#3c4846', 4);
  paintGreatLens(ctx, state); paintReservoir(ctx, state);
  box(ctx, 1112, 220, 72, 17, '#6f6350', 4, '#b19a72');
  ctx.beginPath(); ctx.arc(1148, 235, 8, 0, Math.PI); ctx.strokeStyle = '#e0bd7b'; ctx.lineWidth = 3; ctx.stroke();
  if (!state.cloth) {
    polygon(ctx, [[1144, 237], [1120, 260], [1129, 334], [1153, 327], [1176, 333], [1165, 261], [1151, 238]], '#d7cdb2', '#6f776c', 2);
    line(ctx, [[1145, 254], [1141, 318]], '#b3b49e', 3);
    line(ctx, [[1152, 261], [1161, 319]], '#f1e0ba', 3);
  }
  // A small wall light establishes the warm/cool split without outside assets.
  glow(ctx, 344, 258, 135, '#f5b56b34');
  box(ctx, 334, 224, 24, 47, '#263d42', 4, '#c8a76d');
  box(ctx, 339, 231, 14, 30, '#f3d79a', 3);
  polygon(ctx, [[329, 223], [346, 209], [363, 223]], '#b59662');
  box(ctx, 331, 271, 30, 5, '#c1a06a', 2);
}
