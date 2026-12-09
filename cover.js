// 같은 판화를 HTML 캔버스에 먼저 찍고, CDN이 준비되면 Phaser 장면에서 표시한다.
const canvas = document.querySelector('#print');
const ctx = canvas.getContext('2d');
const ink = '#203e34', gold = '#ceaa67', paper = '#f6f2e8';
let scene;
let phaserGame;
let suspended = false;

export function pauseCover(paused) {
  suspended = paused;
  if (phaserGame) {
    if (paused) phaserGame.loop.sleep();
    else phaserGame.loop.wake();
  }
}

function path(points, fill, stroke = gold, width = 1) {
  ctx.beginPath();
  for (const [i, [x, y]] of points.entries()) {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function hill(top, color, spacing) {
  const shape = [...top, [480, 285], [-20, 285]];
  path(shape, color);
  ctx.save();
  ctx.clip();
  for (let y = -5; y < 285; y += spacing) {
    path(top.map(([x, h]) => [x, h + y]), null, gold, .55);
  }
  ctx.restore();
}

function cottage(x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  path([[1, 0], [44, 0], [44, 17], [1, 17]], paper, ink);
  path([[-5, 1], [4, -8], [15, -13], [32, -12], [42, -7], [50, 1]], gold, ink, 1.6);
  path([[11, 17], [11, 6], [20, 6], [20, 17]], ink, ink);
  path([[28, 5], [37, 5], [37, 12], [28, 12]], ink, ink);
  ctx.restore();
}

export function drawCover(year) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 460, 280);
  // 가느다란 햇살과 산등성이, 초가, 고랑을 겹친 3색 목판화.
  const sunX = 305 - (year - 1908) * .65;
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(sunX, 71, 26, 0, 2 * Math.PI);
  ctx.fill();
  for (let i = 0; i < 36; i++) {
    const a = i * Math.PI / 18;
    const ray = r => [sunX + Math.cos(a) * r, 71 + Math.sin(a) * r];
    path([ray(31), ray(i % 2 ? 38 : 43)], null, gold, .7);
  }
  hill([[-20, 123], [28, 107], [65, 83], [92, 97], [150, 58], [174, 72], [190, 67], [236, 98], [277, 77], [329, 107], [381, 83], [430, 100], [480, 82]], ink, 5);
  hill([[-20, 116], [35, 123], [84, 109], [121, 118], [175, 98], [225, 113], [254, 110], [309, 127], [380, 105], [418, 116], [480, 108]], ink, 7);
  path([[-20, 151], [73, 144], [143, 150], [228, 136], [302, 144], [381, 124], [480, 120], [480, 280], [-20, 280]], ink);
  cottage(118, 137, .69);
  cottage(159, 129, .91);
  cottage(211, 133, .54);
  // 굽은 논두렁 사이에 간격이 벌어지는 고랑을 그린다.
  for (let i = 0; i < 19; i++) {
    ctx.beginPath();
    ctx.moveTo(-5, 150 + i * 7.3);
    ctx.bezierCurveTo(115, 139 + i * 2.7, 250 + i * 3, 163 + i * 2.1, 224 - i * 4, 184 + i * 4);
    ctx.bezierCurveTo(194 - i * 6, 211 + i * 3, 49 - i * 6, 203 + i * 5, -10, 225 + i * 6);
    ctx.strokeStyle = gold;
    ctx.lineWidth = i % 5 === 0 ? 1.9 : .7;
    ctx.stroke();
  }
  for (let i = 0; i < 22; i++) {
    ctx.beginPath();
    ctx.moveTo(472, 131 + i * 7.4);
    ctx.bezierCurveTo(323, 151 + i * 4, 280 + i * 3, 165 + i * 4, 261 + i * 2, 185 + i * 5);
    ctx.bezierCurveTo(237, 217 + i * 4, 150, 214 + i * 7, 96 - i * 3, 283);
    ctx.lineWidth = i % 5 === 0 ? 1.9 : .7;
    ctx.stroke();
  }
  if (scene) scene.textures.get('field').refresh();
}

function mountScene() {
  if (!window.Phaser) return;
  phaserGame = new Phaser.Game({
    type: Phaser.CANVAS, parent: 'landscape', width: canvas.width, height: canvas.height,
    backgroundColor: ink, banner: false, audio: { noAudio: true }, fps: { target: 24 },
    scene: {
      create() {
        scene = this;
        this.textures.addCanvas('field', canvas);
        this.add.image(0, 0, 'field').setOrigin(0);
        if (suspended) this.game.loop.sleep();
      }
    }
  });
}

drawCover(1908);
if (window.Phaser) mountScene();
else document.querySelector('#phaser').addEventListener('load', mountScene, { once: true });
