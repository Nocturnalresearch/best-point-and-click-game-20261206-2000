/* scene.js — the painted cottage: walls, rainy window, fireplace, workbench, chest, beam. */
(function () {
  'use strict';

  // Deterministic speckles so the painted grain never shimmers between frames.
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var rng = mulberry32(20261207);
  var grain = [];
  for (var i = 0; i < 420; i++) {
    grain.push({ x: rng() * 1280, y: rng() * 624, r: 0.6 + rng() * 1.8, a: 0.03 + rng() * 0.06 });
  }
  var rain = [];
  for (var j = 0; j < 46; j++) {
    rain.push({ x: 52 + rng() * 260, y: 66 + rng() * 220, len: 10 + rng() * 14, sp: 190 + rng() * 120 });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawWindow(ctx, s, t) {
    // Frame and dusk sky over a restless teal sea.
    ctx.save();
    ctx.fillStyle = '#4a3423';
    roundRect(ctx, 36, 52, 300, 252, 10);
    ctx.fill();
    ctx.fillStyle = '#2c4a5e';
    ctx.fillRect(48, 64, 276, 228);
    var sky = ctx.createLinearGradient(0, 64, 0, 292);
    sky.addColorStop(0, '#1d3a4d');
    sky.addColorStop(0.55, '#2e5a6e');
    sky.addColorStop(1, '#0e2a33');
    ctx.fillStyle = sky;
    ctx.fillRect(48, 64, 276, 228);
    // Low sun smudge on the horizon.
    var sun = ctx.createRadialGradient(190, 210, 4, 190, 210, 70);
    sun.addColorStop(0, 'rgba(255, 190, 90, 0.55)');
    sun.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(48, 64, 276, 228);
    // Sea.
    ctx.fillStyle = '#12333d';
    ctx.fillRect(48, 196, 276, 96);
    ctx.strokeStyle = 'rgba(180, 220, 230, 0.35)';
    ctx.lineWidth = 2;
    for (var w = 0; w < 4; w++) {
      var wy = 214 + w * 20;
      var off = Math.sin(t * 0.9 + w * 1.7) * 8;
      ctx.beginPath();
      ctx.moveTo(56 + off, wy);
      ctx.quadraticCurveTo(120 + off, wy - 5, 186 + off, wy);
      ctx.quadraticCurveTo(250 + off, wy + 5, 316, wy);
      ctx.stroke();
    }
    // The great lamp's beam sweeping the sea once lit.
    if (s.lit) {
      var ang = -0.5 + 0.45 * Math.sin(t * 0.7);
      ctx.save();
      ctx.translate(186, 96);
      ctx.rotate(ang);
      var beam = ctx.createLinearGradient(0, 0, 0, 220);
      beam.addColorStop(0, 'rgba(255, 230, 150, 0.85)');
      beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(14, 0);
      ctx.lineTo(70, 220);
      ctx.lineTo(-70, 220);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // A small ship, safe in the beam.
      var sx = 150 + Math.sin(t * 0.25) * 12;
      ctx.fillStyle = '#0a1a20';
      ctx.beginPath();
      ctx.moveTo(sx - 26, 252);
      ctx.lineTo(sx + 26, 252);
      ctx.lineTo(sx + 18, 266);
      ctx.lineTo(sx - 18, 266);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(sx - 2, 228, 3, 26);
      ctx.fillStyle = 'rgba(255, 230, 150, 0.9)';
      ctx.beginPath();
      ctx.arc(sx, 226, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Rain streaks on the glass.
    ctx.strokeStyle = 'rgba(200, 225, 235, 0.4)';
    ctx.lineWidth = 1.5;
    for (var r = 0; r < rain.length; r++) {
      var d = rain[r];
      var dy = ((d.y + t * d.sp) % 220) + 64;
      ctx.beginPath();
      ctx.moveTo(d.x, dy);
      ctx.lineTo(d.x - 2, dy + d.len);
      ctx.stroke();
    }
    // Mullions and sill.
    ctx.fillStyle = '#4a3423';
    ctx.fillRect(180, 64, 12, 228);
    ctx.fillRect(48, 172, 276, 12);
    ctx.fillRect(28, 292, 316, 16);
    ctx.restore();
  }

  function drawFireplace(ctx, s, t) {
    var flick = 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 5.3);
    var glow = ctx.createRadialGradient(1120, 420, 10, 1120, 420, 190);
    glow.addColorStop(0, 'rgba(255, 150, 50, ' + (0.35 * flick) + ')');
    glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(880, 240, 400, 360);
    // Stone surround, right of Bram's chair so the fire stays visible.
    ctx.fillStyle = '#6d6a63';
    roundRect(ctx, 1010, 300, 220, 240, 8);
    ctx.fill();
    ctx.fillStyle = '#8a867e';
    for (var i = 0; i < 5; i++) {
      ctx.fillRect(1018 + i * 42, 308 + (i % 2) * 60, 36, 54);
    }
    // Firebox.
    ctx.fillStyle = '#1c1210';
    roundRect(ctx, 1060, 380, 120, 130, 10);
    ctx.fill();
    // Flames.
    ctx.fillStyle = 'rgba(255, 120, 30, 0.9)';
    ctx.beginPath();
    ctx.moveTo(1082, 500);
    ctx.quadraticCurveTo(1072, 450 - 14 * flick, 1092, 428 - 10 * flick);
    ctx.quadraticCurveTo(1102, 460, 1115, 448 - 12 * flick);
    ctx.quadraticCurveTo(1128, 470, 1120, 500);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 210, 90, 0.95)';
    ctx.beginPath();
    ctx.moveTo(1094, 500);
    ctx.quadraticCurveTo(1098, 470, 1112, 456);
    ctx.quadraticCurveTo(1120, 480, 1116, 500);
    ctx.closePath();
    ctx.fill();
    // Mantel with a ship-in-a-bottle and a brass clock.
    ctx.fillStyle = '#4a3423';
    ctx.fillRect(1000, 288, 240, 16);
    ctx.fillStyle = '#2e5a6e';
    ctx.fillRect(1030, 262, 44, 26);
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.arc(1196, 276, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f4ead2';
    ctx.beginPath();
    ctx.arc(1196, 276, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawWorkbench(ctx, s, t) {
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(392, 470, 330, 18);
    ctx.fillRect(404, 488, 16, 74);
    ctx.fillRect(694, 488, 16, 74);
    ctx.fillStyle = '#6d4a2c';
    ctx.fillRect(392, 470, 330, 6);
    // Tools and a coil of rope on the bench.
    ctx.strokeStyle = '#8a6a3f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(430, 456, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(430, 456, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#7a7d84';
    ctx.fillRect(660, 446, 42, 8);
    ctx.fillRect(672, 440, 6, 20);
    // The brass lantern, the room's focal point, standing on the bench.
    var lx = 556, ly = 436;
    var lg = ctx.createRadialGradient(lx, ly, 6, lx, ly, 120);
    var warm = s.lit ? 0.85 : (s.oiled ? 0.4 : 0.22);
    lg.addColorStop(0, 'rgba(255, 200, 90, ' + warm + ')');
    lg.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = lg;
    ctx.fillRect(lx - 120, ly - 120, 240, 240);
    ctx.fillStyle = '#8a6d1f';
    ctx.fillRect(lx - 26, ly - 52, 52, 10);
    ctx.beginPath();
    ctx.arc(lx, ly - 52, 12, Math.PI, 0);
    ctx.strokeStyle = '#8a6d1f';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = s.lit ? 'rgba(255, 226, 130, 0.95)' : 'rgba(190, 200, 205, 0.5)';
    ctx.fillRect(lx - 24, ly - 42, 48, 66);
    ctx.strokeStyle = '#6d5416';
    ctx.lineWidth = 3;
    ctx.strokeRect(lx - 24, ly - 42, 48, 66);
    ctx.beginPath();
    ctx.moveTo(lx - 24, ly - 42);
    ctx.lineTo(lx + 24, ly + 24);
    ctx.moveTo(lx + 24, ly - 42);
    ctx.lineTo(lx - 24, ly + 24);
    ctx.stroke();
    if (s.lit) {
      var fl = 0.8 + 0.2 * Math.sin(t * 11);
      ctx.fillStyle = 'rgba(255, 190, 60, ' + fl + ')';
      ctx.beginPath();
      ctx.ellipse(lx, ly - 8, 7, 13, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8a6d1f';
    ctx.fillRect(lx - 30, ly + 24, 60, 10);
  }

  function drawChest(ctx, s) {
    var cx = 195, cy = 498;
    ctx.fillStyle = '#3d2a16';
    ctx.fillRect(cx - 105, cy - 8, 210, 16);
    ctx.fillStyle = '#5a3d24';
    roundRect(ctx, cx - 100, cy - 64, 200, 72, 8);
    ctx.fill();
    ctx.fillStyle = '#6d4a2c';
    roundRect(ctx, cx - 100, cy - 64, 200, 26, 8);
    ctx.fill();
    ctx.strokeStyle = '#2c1e10';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy - 64);
    ctx.lineTo(cx - 34, cy + 8);
    ctx.moveTo(cx + 34, cy - 64);
    ctx.lineTo(cx + 34, cy + 8);
    ctx.stroke();
    if (s.chestOpen) {
      // Lid swung open, storm-flint glowing inside.
      ctx.fillStyle = '#6d4a2c';
      ctx.save();
      ctx.translate(cx, cy - 60);
      ctx.rotate(-0.9);
      roundRect(ctx, -100, -26, 200, 26, 8);
      ctx.fill();
      ctx.restore();
      var fg = ctx.createRadialGradient(cx, cy - 30, 2, cx, cy - 30, 46);
      fg.addColorStop(0, 'rgba(180, 220, 255, 0.8)');
      fg.addColorStop(1, 'rgba(180, 220, 255, 0)');
      ctx.fillStyle = fg;
      ctx.fillRect(cx - 46, cy - 76, 92, 92);
      ctx.fillStyle = '#9aa4ad';
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy - 18);
      ctx.lineTo(cx - 4, cy - 44);
      ctx.lineTo(cx + 16, cy - 30);
      ctx.lineTo(cx + 24, cy - 12);
      ctx.lineTo(cx + 2, cy - 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e8eef2';
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 40);
      ctx.lineTo(cx + 2, cy - 30);
      ctx.lineTo(cx - 4, cy - 20);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#c9a227';
      ctx.fillRect(cx - 12, cy - 44, 24, 26);
      ctx.beginPath();
      ctx.arc(cx, cy - 30, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#2c1e10';
      ctx.fill();
      ctx.fillRect(cx - 2, cy - 30, 4, 8);
    }
  }

  window.GULL = window.GULL || {};
  window.GULL.scene = {
    draw: function (ctx, s, t) {
      // Walls: warm amber lamplight below, deep teal dusk above.
      var wall = ctx.createLinearGradient(0, 0, 0, 624);
      wall.addColorStop(0, '#274b5c');
      wall.addColorStop(0.45, '#3a4a44');
      wall.addColorStop(1, '#6d4a2c');
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, 1280, 624);
      // Plank lines.
      ctx.strokeStyle = 'rgba(0,0,0,0.12)';
      ctx.lineWidth = 2;
      for (var y = 70; y < 560; y += 56) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1280, y);
        ctx.stroke();
      }
      // Floor.
      var floor = ctx.createLinearGradient(0, 540, 0, 624);
      floor.addColorStop(0, '#7a5a36');
      floor.addColorStop(1, '#4a3423');
      ctx.fillStyle = floor;
      ctx.fillRect(0, 540, 1280, 84);
      ctx.strokeStyle = 'rgba(0,0,0,0.25)';
      for (var fx = 40; fx < 1280; fx += 96) {
        ctx.beginPath();
        ctx.moveTo(fx, 540);
        ctx.lineTo(fx - 14, 624);
        ctx.stroke();
      }
      // Rug.
      ctx.fillStyle = '#7d2e2e';
      roundRect(ctx, 480, 560, 340, 46, 20);
      ctx.fill();
      ctx.strokeStyle = '#c9a227';
      ctx.lineWidth = 3;
      roundRect(ctx, 492, 568, 316, 30, 14);
      ctx.stroke();

      drawWindow(ctx, s, t);
      drawFireplace(ctx, s, t);
      drawWorkbench(ctx, s, t);
      drawChest(ctx, s);

      // Warm lamp glow over the whole room once the lamp is lit.
      if (s.lit) {
        var all = ctx.createRadialGradient(640, 300, 60, 640, 300, 700);
        all.addColorStop(0, 'rgba(255, 210, 110, 0.16)');
        all.addColorStop(1, 'rgba(255, 210, 110, 0)');
        ctx.fillStyle = all;
        ctx.fillRect(0, 0, 1280, 624);
      }
      // Painted grain.
      ctx.fillStyle = '#000';
      for (var g = 0; g < grain.length; g++) {
        var d = grain[g];
        ctx.globalAlpha = d.a;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  };
})();
