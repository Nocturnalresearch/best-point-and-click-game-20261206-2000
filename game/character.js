/* character.js — Wren, the young lighthouse keeper. Draws her and walks her to clicks. */
(function () {
  'use strict';

  var FLOOR_Y = 548;
  var WALK_SPEED = 250;

  function makeWren() {
    return { x: 640, y: FLOOR_Y, tx: 640, walking: false, facing: 1, bob: 0, arrivedAt: 0 };
  }

  function walkTo(wren, x) {
    wren.tx = Math.max(70, Math.min(1210, x));
    wren.walking = Math.abs(wren.tx - wren.x) > 4;
  }

  function update(wren, dt) {
    if (!wren.walking) return;
    var dx = wren.tx - wren.x;
    var step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      wren.x = wren.tx;
      wren.walking = false;
    } else {
      wren.x += Math.sign(dx) * step;
      wren.facing = dx > 0 ? 1 : -1;
    }
    wren.bob += dt * 11;
  }

  function draw(ctx, wren, t) {
    var x = wren.x, y = wren.y;
    var bob = wren.walking ? Math.abs(Math.sin(wren.bob)) * 4 : Math.sin(t * 1.6) * 1.2;
    var f = wren.facing;
    ctx.save();
    ctx.translate(x, y - bob);
    // Soft shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(0, bob + 2, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // Legs and boots.
    var legSwing = wren.walking ? Math.sin(wren.bob) * 7 : 0;
    ctx.strokeStyle = '#3a2c1c';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -34);
    ctx.lineTo(-6 + legSwing, 0);
    ctx.moveTo(6, -34);
    ctx.lineTo(6 - legSwing, 0);
    ctx.stroke();
    ctx.fillStyle = '#241a10';
    ctx.fillRect(-12 + legSwing, -4, 13, 6);
    ctx.fillRect(0 - legSwing, -4, 13, 6);
    // Yellow oilskin coat — the silhouette that reads across the room.
    ctx.fillStyle = '#e8b921';
    ctx.beginPath();
    ctx.moveTo(-20, -78);
    ctx.quadraticCurveTo(-26, -46, -22, -30);
    ctx.lineTo(22, -30);
    ctx.quadraticCurveTo(26, -46, 20, -78);
    ctx.quadraticCurveTo(0, -86, -20, -78);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#b98f12';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -80);
    ctx.lineTo(0, -32);
    ctx.stroke();
    // Collar and belt.
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(-16, -80, 32, 6);
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(-22, -48, 44, 5);
    // Arms: one swings while walking, the other rests.
    ctx.strokeStyle = '#e8b921';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-18, -72);
    ctx.lineTo(-26 - (wren.walking ? Math.sin(wren.bob) * 5 : 0), -44);
    ctx.moveTo(18, -72);
    ctx.lineTo(26 + (wren.walking ? Math.sin(wren.bob) * 5 : 0), -44);
    ctx.stroke();
    // Head.
    ctx.fillStyle = '#e8b98f';
    ctx.beginPath();
    ctx.arc(0, -96, 13, 0, Math.PI * 2);
    ctx.fill();
    // Sou'wester hat.
    ctx.fillStyle = '#d9a91c';
    ctx.beginPath();
    ctx.arc(0, -100, 14, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-19, -104, 38, 6);
    ctx.fillStyle = '#b98f12';
    ctx.fillRect(-19, -98, 38, 3);
    // Face: two eyes and a small smile, turned toward facing.
    ctx.fillStyle = '#241a10';
    ctx.beginPath();
    ctx.arc(-4 + f * 2, -96, 1.8, 0, Math.PI * 2);
    ctx.arc(5 + f * 2, -96, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a4a2a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(1 + f * 2, -90, 4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  // Bram: an old sailor dozing in his armchair by the fire, grey beard, blue cap.
  function drawBram(ctx, s, t) {
    var x = 955, y = 500;
    var breathe = Math.sin(t * 1.1) * 2;
    ctx.save();
    ctx.translate(x, y);
    // Armchair.
    ctx.fillStyle = '#5a2e22';
    ctx.beginPath();
    ctx.roundRect(-52, -96, 104, 100, 14);
    ctx.fill();
    ctx.fillStyle = '#6d3a2c';
    ctx.beginPath();
    ctx.roundRect(-58, -58, 18, 62, 8);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(40, -58, 18, 62, 8);
    ctx.fill();
    // Bram's body: striped fisherman's sweater.
    ctx.fillStyle = '#3a5a7a';
    ctx.beginPath();
    ctx.moveTo(-30, -66 + breathe * 0.3);
    ctx.quadraticCurveTo(-34, -20, -28, -6);
    ctx.lineTo(28, -6);
    ctx.quadraticCurveTo(34, -20, 30, -66 + breathe * 0.3);
    ctx.quadraticCurveTo(0, -76 + breathe * 0.3, -30, -66 + breathe * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#e8e0c8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-31, -44);
    ctx.lineTo(31, -44);
    ctx.moveTo(-32, -26);
    ctx.lineTo(32, -26);
    ctx.stroke();
    // Arms folded over his belly.
    ctx.strokeStyle = '#3a5a7a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-28, -58);
    ctx.quadraticCurveTo(-8, -34, 8, -36);
    ctx.moveTo(28, -58);
    ctx.quadraticCurveTo(10, -34, -6, -36);
    ctx.stroke();
    // Head, tilted in sleep.
    ctx.save();
    ctx.translate(0, -84 + breathe * 0.4);
    ctx.rotate(0.12);
    ctx.fillStyle = '#e8b98f';
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    // Grey beard.
    ctx.fillStyle = '#d9d9d2';
    ctx.beginPath();
    ctx.moveTo(-13, -2);
    ctx.quadraticCurveTo(-12, 18, 0, 20);
    ctx.quadraticCurveTo(12, 18, 13, -2);
    ctx.quadraticCurveTo(0, 6, -13, -2);
    ctx.closePath();
    ctx.fill();
    // Closed eyes and a snore.
    ctx.strokeStyle = '#241a10';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.quadraticCurveTo(-5, -1, -2, -4);
    ctx.moveTo(3, -4);
    ctx.quadraticCurveTo(6, -1, 9, -4);
    ctx.stroke();
    // Blue sailor's cap.
    ctx.fillStyle = '#2c4a6e';
    ctx.beginPath();
    ctx.arc(0, -6, 15, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-17, -8, 34, 5);
    ctx.restore();
    // Sleepy "Z" drifting up.
    var zOff = (t * 14) % 40;
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillStyle = 'rgba(220, 230, 240, ' + (0.9 - zOff / 44) + ')';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('z', 34, -108 - zOff);
    ctx.restore();
  }

  window.GULL = window.GULL || {};
  window.GULL.character = {
    FLOOR_Y: FLOOR_Y,
    makeWren: makeWren,
    walkTo: walkTo,
    update: update,
    draw: draw,
    drawBram: drawBram
  };
})();
