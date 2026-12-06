import { polygon, ellipse, line, box, gradient, glow } from './paint-tools.js';

export function paintMira(ctx, state) {
  const bob = state.moving ? Math.sin(state.time * 17) * 3 : Math.sin(state.time * 1.8) * 0.8;
  const foot = 548;
  ellipse(ctx, state.x, foot - 2, 57, 9, '#08172566');
  ctx.save(); ctx.translate(state.x, foot + bob); ctx.scale(state.facing, 1);
  // Boots and the asymmetrical, wind-caught keeper's coat.
  const step = state.moving ? Math.sin(state.time * 17) * 8 : 0;
  polygon(ctx, [[-24, -40], [-25 + step, -6], [-33 + step, -1], [-3 + step, -1], [-3, -40]], '#152d3c', '#0d2231', 2);
  polygon(ctx, [[11, -41], [16 - step, -5], [14 - step, 0], [44 - step, 0], [34 - step, -9], [30, -44]], '#132939', '#0d2231', 2);
  polygon(ctx, [[-22, -182], [20, -184], [41, -145], [34, -106], [61, -35], [11, -24], [-50, -37], [-36, -100], [-43, -142]], gradient(ctx, -50, 0, 60, 0, [[0, '#276b78'], [0.46, '#4d9196'], [1, '#1f4e65']]), '#122f43', 3);
  polygon(ctx, [[-22, -167], [-8, -145], [-22, -43], [-43, -40], [-31, -96]], '#61a1a039');
  polygon(ctx, [[8, -162], [24, -150], [31, -99], [50, -40], [24, -35]], '#16394e5c');
  line(ctx, [[-9, -143], [-7, -45]], '#c6b89788', 2);
  for (const y of [-132, -112, -91]) ellipse(ctx, 1, y, 2.7, 2.7, '#d8c295');
  polygon(ctx, [[-31, -136], [-42, -108], [-29, -82], [-17, -91], [-26, -112], [-14, -142]], '#397784', '#173b50', 2);
  polygon(ctx, [[23, -153], [43, -117], [66, -120], [69, -106], [37, -98], [11, -135]], '#3d8088', '#173b50', 2);
  ellipse(ctx, 66, -113, 10, 8, '#d5aa86');
  polygon(ctx, [[-9, -205], [15, -204], [17, -177], [-8, -176]], '#bc826a');
  // Bun and hair frame are deliberately legible at contact-sheet size.
  ellipse(ctx, -18, -225, 19, 21, '#182c3c');
  ellipse(ctx, -22, -235, 13, 13, '#283241');
  ellipse(ctx, 1, -214, 29, 34, '#1e2d3d');
  ellipse(ctx, 10, -209, 22, 27, '#dfb28c');
  polygon(ctx, [[-18, -224], [9, -245], [27, -224], [8, -228], [-2, -211], [-5, -190], [-20, -202]], '#253343');
  polygon(ctx, [[26, -214], [34, -203], [26, -202]], '#dfb28c');
  line(ctx, [[19, -213], [23, -212]], '#233747', 2.5);
  line(ctx, [[22, -195], [28, -197]], '#925d56', 1.5);
  ellipse(ctx, 5, -201, 5, 3, '#ca8d77');
  // Ochre scarf, including the long pennant trailing into the breeze.
  polygon(ctx, [[-17, -183], [20, -187], [27, -173], [-9, -166], [-23, -174]], '#e3ad62', '#b87b4f', 1);
  polygon(ctx, [[-13, -176], [-42, -170], [-82, -188], [-73, -169], [-89, -163], [-42, -156], [-11, -166]], '#d49651');
  line(ctx, [[-73, -172], [-41, -162], [-22, -167]], '#f0c37a', 2);
  paintHandLantern(ctx, 69, -94);
  ctx.restore();
}

function paintHandLantern(ctx, x, y) {
  glow(ctx, x, y + 18, 57, '#ffc16a27');
  ctx.beginPath(); ctx.arc(x, y, 12, Math.PI, 0); ctx.strokeStyle = '#e3be7a'; ctx.lineWidth = 3; ctx.stroke();
  polygon(ctx, [[x - 14, y + 5], [x + 14, y + 5], [x + 18, y + 38], [x - 18, y + 38]], '#253b43', '#caa26b', 2);
  box(ctx, x - 10, y + 9, 20, 23, gradient(ctx, x, y, x, y + 34, [[0, '#f0b45e'], [1, '#ffe8a5']]), 2);
  polygon(ctx, [[x - 17, y + 5], [x, y - 4], [x + 17, y + 5]], '#a98255');
  line(ctx, [[x, y + 8], [x, y + 34]], '#9b7449', 2);
  box(ctx, x - 19, y + 36, 38, 5, '#b18a59', 2);
}

export function paintToma(ctx, state) {
  ctx.save(); ctx.translate(260, 501);
  ellipse(ctx, 0, -1, 44, 7, '#0c22395c');
  // Oar runs behind a stocky, bearded silhouette.
  line(ctx, [[50, -185], [35, -12]], '#b19b76', 7);
  polygon(ctx, [[35, -28], [27, 6], [40, 12], [44, -25]], '#a4906d', '#364847', 2);
  polygon(ctx, [[-25, -44], [-27, -6], [-38, 0], [-7, 0], [-2, -45]], '#192d3d');
  polygon(ctx, [[8, -44], [9, 0], [40, 0], [31, -10], [29, -45]], '#182a3a');
  polygon(ctx, [[-24, -129], [21, -132], [35, -89], [29, -35], [-37, -35], [-39, -86]], gradient(ctx, -40, 0, 40, 0, [[0, '#314d59'], [0.5, '#547176'], [1, '#223e50']]), '#122c3c', 3);
  polygon(ctx, [[-11, -126], [7, -126], [11, -47], [-16, -47]], '#b99768');
  for (let y = -112; y < -45; y += 13) line(ctx, [[-12, y], [10, y]], '#6a6554', 3);
  polygon(ctx, [[22, -119], [39, -89], [49, -94], [55, -82], [32, -72], [13, -102]], '#4a686d', '#1d3847', 2);
  ellipse(ctx, 48, -87, 8, 7, '#c79f7e');
  ellipse(ctx, -2, -151, 26, 29, '#c6a17d');
  polygon(ctx, [[-26, -155], [-22, -129], [-2, -111], [19, -128], [25, -151], [11, -144], [0, -149], [-8, -143]], '#a4aaa0');
  line(ctx, [[-14, -139], [-7, -122]], '#d4c9ad', 2);
  line(ctx, [[9, -140], [2, -122]], '#d4c9ad', 2);
  ellipse(ctx, 4, -151, 9, 6, '#d3ab84');
  line(ctx, [[11, -160], [16, -160]], '#20394a', 2);
  box(ctx, -39, -177, 75, 10, '#172e3e', 5);
  polygon(ctx, [[-24, -177], [-17, -199], [19, -198], [26, -176]], '#263e4b', '#5c7373', 2);
  line(ctx, [[-22, -180], [24, -180]], '#c29d66', 4);
  if (state.lit) { glow(ctx, -2, -150, 50, '#ffd99216'); }
  ctx.restore();
}
