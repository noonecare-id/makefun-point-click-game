import { polygon, ellipse, line, box, gradient, glow, seededRandom, lettering } from './paint-tools.js';

function paintHarbourSky(ctx) {
  box(ctx, 0, 0, 1280, 550, gradient(ctx, 0, 0, 0, 550, [[0, '#131c3b'], [0.4, '#344763'], [0.69, '#ba8b83'], [1, '#355967']]));
  const random = seededRandom(531);
  for (let i = 0; i < 75; i++) {
    const x = random() * 1280, y = 75 + random() * 190;
    ellipse(ctx, x, y, i % 11 === 0 ? 1.7 : 0.8, i % 11 === 0 ? 1.7 : 0.8, '#efe7d699');
  }
  for (let i = 0; i < 38; i++) {
    const x = random() * 1300, y = 200 + random() * 100;
    ellipse(ctx, x, y, 45 + random() * 120, 1 + random() * 6, '#d7a7950b');
  }
  glow(ctx, 762, 142, 65, '#fff0cb23');
  ellipse(ctx, 762, 142, 24, 24, '#f4e9c2');
  ellipse(ctx, 771, 134, 22, 23, '#34435d');
  line(ctx, [[593, 237], [600, 233], [608, 237]], '#192c48', 2);
  line(ctx, [[624, 225], [630, 222], [637, 225]], '#192c48', 2);
  polygon(ctx, [[0, 329], [110, 303], [232, 313], [348, 292], [461, 308], [579, 292], [655, 303], [743, 265], [821, 260], [889, 282], [1007, 279], [1117, 309], [1280, 286], [1280, 375], [0, 375]], '#344d63');
  polygon(ctx, [[525, 333], [683, 320], [750, 296], [815, 300], [873, 320], [1027, 316], [1128, 329], [1280, 321], [1280, 365], [525, 365]], '#24495b');
}

function paintVillage(ctx) {
  const houses = [
    [0, 255, 79, 108, '#35444e'], [64, 228, 86, 126, '#655662'],
    [139, 264, 70, 98, '#3d4a58'], [192, 235, 77, 116, '#7c6266'],
    [257, 273, 70, 88, '#4a545c'], [313, 283, 59, 77, '#3e4e5b'],
  ];
  for (const [x, y, w, h, color] of houses) {
    box(ctx, x, y, w, h, color);
    polygon(ctx, [[x - 8, y + 4], [x + w * 0.5, y - 32], [x + w + 7, y + 4]], '#203447', '#9b797454', 2);
    box(ctx, x + w - 23, y - 36, 11, 29, '#344251');
    for (let row = 0; row < 2; row++) for (let col = 0; col < 2; col++) {
      const wx = x + 14 + col * w * 0.43, wy = y + 22 + row * 39;
      glow(ctx, wx + 5, wy + 8, 21, '#efb66a19');
      box(ctx, wx, wy, 11, 19, col === row ? '#f3cb83' : '#bf9770');
      line(ctx, [[wx + 5, wy], [wx + 5, wy + 19]], '#65535b', 1.5);
    }
    line(ctx, [[x, y + h], [x + w, y + h]], '#202f3d', 6);
  }
  line(ctx, [[0, 369], [379, 369]], '#152c3b', 8);
  for (let x = 8; x < 380; x += 38) box(ctx, x, 354, 6, 38, '#1c3340');
}

function paintSea(ctx, lit, time) {
  box(ctx, 0, 351, 1280, 200, gradient(ctx, 0, 351, 0, 550, [[0, '#48717a'], [0.28, '#264e60'], [1, '#152e42']]));
  const random = seededRandom(62);
  for (let i = 0; i < 520; i++) {
    const x = random() * 1280, y = 354 + random() * 190;
    const length = 4 + random() * 34 + (y - 350) / 8;
    line(ctx, [[x, y], [x + length, y]], i % 4 ? '#80b5b323' : '#c3c6ad41', 1 + random());
  }
  for (let i = 0; i < 46; i++) {
    const y = 352 + i * 3.7, width = 4 + i * 0.53;
    const x = 760 + Math.sin(i * 4.7) * width;
    line(ctx, [[x - width, y], [x + width, y]], '#e1c49436', 1.5);
  }
  for (let i = 0; i < 50; i++) {
    const x = 30 + random() * 268, y = 373 + random() * 110;
    line(ctx, [[x, y], [x + 5 + random() * 18, y]], '#f8b16629', 2);
  }
  if (lit) {
    for (let i = 0; i < 60; i++) {
      const x = 952 + random() * 60 - 30, y = 351 + i * 3;
      line(ctx, [[x - i / 2, y], [x + i / 2, y]], '#ffe4a74a', 2);
    }
    paintFerry(ctx, 490 + Math.sin(time * 0.2) * 5, 359);
  } else {
    polygon(ctx, [[504, 365], [557, 365], [545, 374], [514, 374]], '#253b4a');
    line(ctx, [[534, 362], [534, 331]], '#2f4554', 2);
    polygon(ctx, [[532, 333], [511, 360], [532, 360]], '#ac9b9944');
  }
}

function paintFerry(ctx, x, y) {
  glow(ctx, x + 36, y - 15, 80, '#ffdb8a16');
  polygon(ctx, [[x - 28, y], [x + 110, y], [x + 91, y + 20], [x - 7, y + 20]], '#122c3a', '#70908f', 2);
  box(ctx, x - 3, y - 30, 92, 29, '#918a75', 3);
  box(ctx, x + 18, y - 47, 49, 18, '#3c5661', 2);
  for (let i = 0; i < 5; i++) box(ctx, x + i * 16, y - 22, 10, 10, '#ffe3a0', 1);
  box(ctx, x + 40, y - 62, 8, 16, '#243c4b');
  line(ctx, [[x + 6, y - 31], [x + 6, y - 52]], '#81938a', 2);
  polygon(ctx, [[x + 6, y - 52], [x + 28, y - 48], [x + 6, y - 42]], '#c28965');
  for (let i = 0; i < 12; i++) line(ctx, [[x - 10 + i * 9, y + 27 + i % 3 * 4], [x + 8 + i * 9, y + 27 + i % 3 * 4]], '#f5c66e55', 2);
}

function paintLighthouse(ctx, lit, time) {
  // Slightly tapered masonry, with broad weathered terracotta bands.
  polygon(ctx, [[904, 518], [932, 202], [987, 202], [1022, 518]], gradient(ctx, 910, 0, 1030, 0, [[0, '#8d9391'], [0.36, '#e0d7b6'], [0.7, '#c3b69c'], [1, '#657479']]), '#1d3646', 3);
  for (const [y, left, right] of [[260, 927, 994], [353, 919, 1004], [448, 910, 1014]]) {
    polygon(ctx, [[left, y], [right, y], [right + 4, y + 42], [left - 4, y + 42]], gradient(ctx, left, 0, right, 0, [[0, '#8e5557'], [0.4, '#bb7970'], [1, '#824f55']]));
  }
  for (let y = 223; y < 514; y += 13) {
    const left = 932 - (y - 202) * 0.09;
    line(ctx, [[left + 2, y], [988 + (y - 202) * 0.11, y + 1]], '#554e4d1d', 1);
  }
  box(ctx, 936, 192, 49, 11, '#233d4b', 2);
  box(ctx, 918, 187, 85, 10, '#1b3545', 2);
  polygon(ctx, [[923, 185], [923, 139], [997, 139], [997, 185]], '#789590');
  box(ctx, 926, 142, 68, 41, gradient(ctx, 0, 142, 0, 183, [[0, lit ? '#fff1ad' : '#8bb4b0'], [1, lit ? '#e8af50' : '#405b65']]));
  for (const x of [925, 942, 977, 995]) line(ctx, [[x, 140], [x, 186]], '#1c3443', 4);
  polygon(ctx, [[907, 139], [960, 107], [1013, 139]], '#233c4c', '#9e9d8a', 2);
  line(ctx, [[960, 109], [960, 91]], '#c7b590', 3);
  ellipse(ctx, 960, 90, 4, 4, '#e0b87b');
  line(ctx, [[909, 197], [909, 174], [1012, 174], [1012, 197]], '#1b3443', 3);
  for (let x = 918; x < 1012; x += 14) line(ctx, [[x, 175], [x, 197]], '#1b3443', 2);
  for (const y of [233, 326]) {
    box(ctx, 949, y, 23, 32, '#304857', 10);
    box(ctx, 954, y + 5, 9, 23, '#dfb274', 4);
  }
  ctx.beginPath(); ctx.moveTo(923, 517); ctx.lineTo(923, 430); ctx.bezierCurveTo(923, 384, 985, 384, 985, 430); ctx.lineTo(985, 517); ctx.closePath();
  ctx.fillStyle = '#1b303b'; ctx.fill(); ctx.strokeStyle = '#e0c29b'; ctx.lineWidth = 6; ctx.stroke();
  for (let x = 933; x < 982; x += 10) line(ctx, [[x, 419], [x, 513]], '#65757155', 2);
  ellipse(ctx, 972, 464, 4, 4, '#f2c775');
  box(ctx, 899, 515, 129, 11, '#263d48', 3);
  if (lit) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const sweep = Math.sin(time * 0.35) * 30;
    polygon(ctx, [[950, 158], [27, 256 + sweep], [0, 153 + sweep]], gradient(ctx, 0, 0, 960, 0, [[0, '#f4e1a408'], [1, '#ffe7a06b']]));
    polygon(ctx, [[975, 158], [1280, 112 - sweep], [1280, 246 - sweep]], '#ffe5a21c');
    glow(ctx, 960, 159, 95, '#ffe4a45c');
    ctx.restore();
  }
}

function paintJettyBoards(ctx) {
  polygon(ctx, [[349, 398], [967, 398], [1280, 555], [0, 555]], gradient(ctx, 0, 400, 0, 555, [[0, '#62615b'], [0.4, '#4b5053'], [1, '#292f3b']]), '#172d3c', 3);
  const random = seededRandom(447);
  for (let i = 0; i < 11; i++) {
    const y = 401 + Math.pow(i / 10, 1.4) * 150;
    const left = 349 - (y - 398) * 2.35, right = 967 + (y - 398) * 2.1;
    line(ctx, [[left, y], [right, y]], '#131f2e', 2);
    line(ctx, [[left, y + 2], [right, y + 2]], '#bca18435', 1);
    for (let j = 0; j < 17; j++) {
      const x = left + random() * (right - left);
      line(ctx, [[x, y + 5], [x + 12 + random() * 50, y + 5]], '#d1b39212', 1);
    }
  }
  for (const x of [-260, 120, 580, 1020, 1500]) line(ctx, [[610 + (x - 610) * 0.23, 400], [x, 557]], '#15263399', 1.7);
  for (const [x, y, scale] of [[114, 499, 1.2], [364, 410, 0.63], [812, 410, 0.63], [1230, 510, 1.25]]) {
    box(ctx, x, y - 50 * scale, 18 * scale, 100 * scale, '#203443', 4);
    ellipse(ctx, x + 9 * scale, y - 50 * scale, 12 * scale, 5 * scale, '#7e8175');
    line(ctx, [[x - 3, y - 24 * scale], [x + 22 * scale, y - 22 * scale]], '#a69a7e', 4 * scale);
  }
  // A thick foreground rope gives the stage a hand-built edge.
  ctx.beginPath(); ctx.moveTo(0, 481); ctx.quadraticCurveTo(59, 534, 125, 478); ctx.strokeStyle = '#9d9277'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1245, 485); ctx.quadraticCurveTo(1271, 505, 1280, 496); ctx.stroke();
}

function paintBoat(ctx) {
  ellipse(ctx, 229, 487, 148, 17, '#0c223253');
  polygon(ctx, [[83, 421], [333, 425], [298, 481], [143, 476]], '#193848', '#8d9b90', 3);
  polygon(ctx, [[89, 423], [139, 406], [309, 413], [333, 425], [282, 444], [145, 440]], '#5c6867', '#bda98a', 2);
  polygon(ctx, [[120, 423], [156, 414], [290, 419], [277, 432], [159, 432]], '#203746');
  line(ctx, [[134, 455], [302, 459]], '#a57b61', 3);
  line(ctx, [[155, 475], [290, 479]], '#6a8e89', 2);
  line(ctx, [[313, 426], [362, 408]], '#c4b490', 3);
}

function paintSupplies(ctx) {
  polygon(ctx, [[650, 455], [676, 439], [761, 450], [735, 466]], '#a38b65', '#2a3942', 2);
  polygon(ctx, [[650, 455], [735, 466], [735, 529], [650, 515]], '#6d6656', '#263541', 2);
  polygon(ctx, [[735, 466], [761, 450], [761, 509], [735, 529]], '#434f4c', '#263541', 2);
  for (let x = 663; x < 735; x += 20) line(ctx, [[x, 459], [x, 519]], '#343f40', 2);
  line(ctx, [[655, 463], [730, 520], [730, 474], [655, 511]], '#b29b73', 6);
  lettering(ctx, 'OIL', 678, 493, 17, '#ddc599', 'serif', 'bold');
  box(ctx, 1088, 445, 77, 78, gradient(ctx, 1088, 0, 1165, 0, [[0, '#234454'], [0.5, '#497c80'], [1, '#203e51']]), 14);
  ellipse(ctx, 1126, 446, 38, 13, '#759b98');
  ellipse(ctx, 1126, 444, 29, 8, '#345c66');
  for (const y of [460, 503]) box(ctx, 1087, y, 79, 7, '#182f41', 2);
  box(ctx, 1119, 431, 14, 13, '#b3a07a', 3);
  lettering(ctx, 'LAMP', 1100, 487, 14, '#c7d5bf', 'sans-serif', 'bold');
  ellipse(ctx, 1190, 524, 27, 7, '#192b38');
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.ellipse(1190, 519 - i * 3, 24 - i * 2, 7, 0, 0, Math.PI * 2); ctx.strokeStyle = '#9b9175'; ctx.lineWidth = 3; ctx.stroke();
  }
}

function paintStringLights(ctx) {
  ctx.beginPath(); ctx.moveTo(-10, 163); ctx.bezierCurveTo(140, 283, 324, 193, 410, 147);
  ctx.strokeStyle = '#172f41'; ctx.lineWidth = 3; ctx.stroke();
  for (const [x, y] of [[20, 183], [67, 208], [118, 222], [171, 224], [223, 216], [274, 201], [323, 182], [370, 161]]) {
    line(ctx, [[x, y], [x, y + 10]], '#263b4a', 2);
    glow(ctx, x, y + 15, 25, '#ffc87533');
    ellipse(ctx, x, y + 13, 4, 7, '#ffe0a0');
  }
}

export function paintJetty(ctx, state) {
  paintHarbourSky(ctx); paintVillage(ctx); paintSea(ctx, state.lit, state.time);
  paintBoat(ctx); paintJettyBoards(ctx); paintLighthouse(ctx, state.lit, state.time); paintSupplies(ctx); paintStringLights(ctx);
}
