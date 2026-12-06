// Canvas painting: three scenes, the keeper, Miso, and the lamp's beam.
import { state } from './state.js';
import { scenes } from './scenes.js';

const W = 960;
const H = 540;

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function stars(ctx, t) {
  ctx.fillStyle = '#dfe8ff';
  for (let i = 0; i < 70; i++) {
    const x = (i * 137) % W;
    const y = (i * 89) % 240;
    const tw = 0.5 + 0.5 * Math.sin(t / 700 + i);
    ctx.globalAlpha = 0.35 + 0.5 * tw;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function moon(ctx, x, y) {
  ctx.fillStyle = '#f7ecd0';
  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247,236,208,0.18)';
  ctx.beginPath();
  ctx.arc(x, y, 44, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, t, y0) {
  const g = ctx.createLinearGradient(0, y0, 0, H);
  g.addColorStop(0, '#16305e');
  g.addColorStop(1, '#0a1a38');
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, W, H - y0);
  ctx.strokeStyle = 'rgba(190,215,255,0.5)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = y0 + 14 + row * 22 + Math.sin(x / 60 + t / 500 + row) * 3;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function lighthouseTower(ctx) {
  ctx.fillStyle = '#e8e2d4';
  ctx.fillRect(52, 120, 92, 330);
  ctx.fillStyle = '#b23a3a';
  ctx.fillRect(52, 190, 92, 42);
  ctx.fillRect(52, 300, 92, 42);
  ctx.fillStyle = '#22304f';
  ctx.fillRect(44, 96, 108, 26);
  ctx.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#33456e';
  ctx.fillRect(70, 60, 56, 38);
  ctx.strokeStyle = '#101830';
  ctx.strokeRect(70, 60, 56, 38);
  ctx.fillStyle = '#101830';
  ctx.beginPath();
  ctx.moveTo(62, 60);
  ctx.lineTo(98, 34);
  ctx.lineTo(134, 60);
  ctx.closePath();
  ctx.fill();
}

function cottageExterior(ctx) {
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(712, 250, 200, 202);
  ctx.fillStyle = '#33261a';
  ctx.beginPath();
  ctx.moveTo(700, 252);
  ctx.lineTo(812, 196);
  ctx.lineTo(924, 252);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(724, 292, 44, 44);
  ctx.strokeStyle = '#33261a';
  ctx.strokeRect(724, 292, 44, 44);
  ctx.beginPath();
  ctx.moveTo(746, 292);
  ctx.lineTo(746, 336);
  ctx.moveTo(724, 314);
  ctx.lineTo(768, 314);
  ctx.stroke();
  ctx.fillStyle = '#6e4f30';
  ctx.fillRect(742, 268, 92, 184);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(820, 366, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawCat(ctx, x, y, fed) {
  ctx.fillStyle = '#2a2f45';
  ctx.beginPath();
  ctx.ellipse(x, y, 34, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 28, y - 12, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 22);
  ctx.lineTo(x + 24, y - 32);
  ctx.lineTo(x + 28, y - 22);
  ctx.moveTo(x + 32, y - 22);
  ctx.lineTo(x + 37, y - 31);
  ctx.lineTo(x + 40, y - 21);
  ctx.fill();
  ctx.strokeStyle = '#2a2f45';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 32, y);
  ctx.quadraticCurveTo(x - 52, y - 6, x - 48, y - 20);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x + 32, y - 13, 2.4, 0, Math.PI * 2);
  ctx.arc(x + 39, y - 13, 2.4, 0, Math.PI * 2);
  ctx.fill();
  if (fed) {
    ctx.fillStyle = '#c9d6f2';
    ctx.beginPath();
    ctx.ellipse(x + 52, y + 8, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawKeeper(ctx, x, floorY, t, walking) {
  const bob = walking ? Math.abs(Math.sin(t / 120)) * 4 : 0;
  const y = floorY - bob;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(x, floorY + 6, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  const swing = walking ? Math.sin(t / 120) * 8 : 0;
  ctx.strokeStyle = '#1c2438';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 42);
  ctx.lineTo(x - 6 + swing, y - 2);
  ctx.moveTo(x + 5, y - 42);
  ctx.lineTo(x + 7 - swing, y - 2);
  ctx.stroke();
  ctx.fillStyle = '#31517d';
  ctx.beginPath();
  ctx.moveTo(x - 17, y - 40);
  ctx.lineTo(x - 13, y - 96);
  ctx.lineTo(x + 13, y - 96);
  ctx.lineTo(x + 17, y - 40);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c8574a';
  ctx.fillRect(x - 13, y - 100, 26, 8);
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x, y - 112, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22304f';
  ctx.fillRect(x - 15, y - 126, 30, 6);
  ctx.fillRect(x - 9, y - 140, 18, 15);
  ctx.strokeStyle = '#31517d';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 12, y - 90);
  ctx.lineTo(x + 20 - swing, y - 58);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x + 21 - swing, y - 52, 4, 0, Math.PI * 2);
  ctx.fill();
}

function hotspotGlow(ctx, h, t) {
  ctx.save();
  ctx.strokeStyle = `rgba(255,217,138,${0.65 + 0.3 * Math.sin(t / 200)})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(h.x + 2, h.y + 2, h.w - 4, h.h - 4);
  ctx.restore();
}

function paintHarbor(ctx, t) {
  sky(ctx, '#0d1730', '#27406e');
  stars(ctx, t);
  moon(ctx, 848, 70);
  sea(ctx, t, 330);
  ctx.fillStyle = '#3a4157';
  ctx.fillRect(0, 430, W, 110);
  ctx.fillStyle = '#2c3348';
  for (let i = 0; i < 12; i++) ctx.fillRect(i * 84 + 8, 448 + (i % 3) * 22, 62, 5);
  lighthouseTower(ctx);
  cottageExterior(ctx);
  ctx.fillStyle = '#22304f';
  ctx.fillRect(140, 300, 8, 140);
  ctx.fillStyle = '#9fd8e8';
  ctx.beginPath();
  ctx.moveTo(144, 302);
  ctx.lineTo(166, 340);
  ctx.lineTo(144, 392);
  ctx.lineTo(122, 340);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2b6ea8';
  ctx.fillRect(136, 348, 16, 30);
  ctx.fillStyle = '#7a5c38';
  ctx.beginPath();
  ctx.moveTo(272, 404);
  ctx.lineTo(338, 404);
  ctx.lineTo(330, 452);
  ctx.lineTo(280, 452);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9d6f2';
  ctx.beginPath();
  ctx.ellipse(300, 402, 20, 6, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a3b3b';
  ctx.fillRect(552, 440, 110, 14);
  drawCat(ctx, state.flags.catFed ? 660 : 600, 432, state.flags.catFed);
  if (!state.flags.catFed) {
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(596, 446, 14, 5);
  }
}

function paintCottage(ctx, t) {
  sky(ctx, '#3a2c1e', '#57402a');
  ctx.fillStyle = '#6b4e30';
  ctx.fillRect(0, 430, W, 110);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 100, 430);
    ctx.lineTo(i * 100 - 20, 540);
    ctx.stroke();
  }
  ctx.fillStyle = '#16305e';
  ctx.fillRect(96, 120, 170, 150);
  moon(ctx, 220, 160);
  ctx.strokeStyle = '#33261a';
  ctx.lineWidth = 6;
  ctx.strokeRect(96, 120, 170, 150);
  ctx.beginPath();
  ctx.moveTo(181, 120);
  ctx.lineTo(181, 270);
  ctx.stroke();
  ctx.fillStyle = '#7a5c38';
  ctx.fillRect(330, 372, 220, 16);
  ctx.fillRect(348, 388, 14, 62);
  ctx.fillRect(518, 388, 14, 62);
  if (!state.flags.lampLit) {
    ctx.fillStyle = '#c8574a';
    ctx.fillRect(372, 352, 34, 20);
    ctx.fillStyle = '#f3e9d2';
    ctx.fillRect(372, 352, 34, 6);
  }
  if (!state.flags.wickTrimmed) {
    ctx.strokeStyle = '#dfe7ff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(470, 356);
    ctx.lineTo(494, 370);
    ctx.moveTo(494, 356);
    ctx.lineTo(470, 370);
    ctx.stroke();
  }
  ctx.fillStyle = '#4a3826';
  ctx.fillRect(700, 210, 150, 240);
  ctx.strokeStyle = '#2c2013';
  ctx.strokeRect(714, 226, 122, 208);
  if (state.flags.storeOpen) {
    ctx.fillStyle = '#2c2013';
    ctx.fillRect(714, 226, 60, 208);
    ctx.fillStyle = '#8a6a3b';
    ctx.fillRect(800, 330, 26, 44);
  } else {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(775, 330, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(856, 260, 84, 196);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(872, 362, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a3b3b';
  ctx.fillRect(300, 452, 360, 40);
  ctx.fillStyle = '#ffca7a';
  ctx.beginPath();
  ctx.arc(480, 90, 10 + Math.sin(t / 300) * 2, 0, Math.PI * 2);
  ctx.fill();
}

function paintLantern(ctx, t) {
  sky(ctx, '#0d1730', '#1d2c52');
  stars(ctx, t);
  sea(ctx, t, 360);
  ctx.strokeStyle = '#101830';
  ctx.lineWidth = 8;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 240, 0);
    ctx.lineTo(i * 240, 400);
    ctx.stroke();
  }
  ctx.fillStyle = '#2c3348';
  ctx.fillRect(0, 440, W, 100);
  ctx.fillStyle = '#22304f';
  ctx.fillRect(452, 370, 56, 80);
  ctx.fillStyle = '#33456e';
  ctx.beginPath();
  ctx.arc(483, 258, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9fb4dd';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(483, 258, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(483, 258, 40, 0, Math.PI * 2);
  ctx.stroke();
  const f = state.flags;
  ctx.fillStyle = '#101830';
  ctx.fillRect(468, 300, 30, 44);
  if (f.lampOiled) {
    ctx.fillStyle = '#c98a2b';
    ctx.fillRect(468, 322, 30, 22);
  }
  ctx.strokeStyle = f.wickTrimmed ? '#f3e9d2' : '#8a8a7a';
  ctx.lineWidth = f.wickTrimmed ? 4 : 7;
  ctx.beginPath();
  ctx.moveTo(483, 300);
  ctx.lineTo(483, 284);
  ctx.stroke();
  if (f.lampLit) {
    const flicker = Math.sin(t / 90) * 3;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.ellipse(483, 268, 12, 20 + flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,233,168,0.16)';
    ctx.beginPath();
    ctx.moveTo(483, 258);
    ctx.lineTo(960, 150 + Math.sin(t / 900) * 40);
    ctx.lineTo(960, 330 + Math.sin(t / 900) * 40);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0a1226';
    ctx.beginPath();
    ctx.moveTo(790, 392);
    ctx.lineTo(880, 392);
    ctx.lineTo(866, 408);
    ctx.lineTo(802, 408);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(828, 360, 6, 32);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(824, 352, 14, 8);
  }
  ctx.fillStyle = '#7a5c38';
  ctx.fillRect(150, 404, 110, 14);
  ctx.fillStyle = '#f3e9d2';
  ctx.fillRect(168, 380, 66, 26);
  ctx.strokeStyle = '#8a7a5a';
  ctx.strokeRect(168, 380, 66, 26);
  ctx.fillStyle = '#22304f';
  ctx.fillRect(846, 300, 90, 170);
}

const painters = { harbor: paintHarbor, cottage: paintCottage, lantern: paintLantern };

export function renderScene(ctx, t) {
  painters[state.scene](ctx, t);
  const floorY = scenes[state.scene].floorY;
  const walking = Math.abs(state.keeperTargetX - state.keeperX) > 2;
  drawKeeper(ctx, state.keeperX, floorY, t, walking);
  const hover = state.hoverHotspot;
  if (hover) hotspotGlow(ctx, hover, t);
}
