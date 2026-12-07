/* inventory.js — the strip along the bottom: two objects at start, a third earned. */
(function () {
  'use strict';

  var STRIP_Y = 624;
  var SLOT = { x: 24, y: 634, w: 88, h: 76, gap: 12 };

  function makeInventory() {
    return {
      items: [
        { id: 'key', name: 'Brass Key', desc: 'A heavy brass key, warm from your pocket.' },
        { id: 'oil', name: 'Oil Can', desc: 'Half full of lamp oil. Smells of the sea.' }
      ],
      selected: null
    };
  }

  function addFlint(inv) {
    for (var i = 0; i < inv.items.length; i++) {
      if (inv.items[i].id === 'flint') return;
    }
    inv.items.push({ id: 'flint', name: 'Storm-Flint', desc: 'A grey flint that sparks blue in the dark.' });
  }

  function slotAt(inv, x, y) {
    if (y < SLOT.y || y > SLOT.y + SLOT.h) return -1;
    for (var i = 0; i < inv.items.length; i++) {
      var sx = SLOT.x + i * (SLOT.w + SLOT.gap);
      if (x >= sx && x <= sx + SLOT.w) return i;
    }
    return -1;
  }

  function drawIcon(ctx, id, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    if (id === 'key') {
      ctx.strokeStyle = '#d9b64a';
      ctx.fillStyle = '#d9b64a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-8, -10, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(16, 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(16, 12);
      ctx.lineTo(10, 18);
      ctx.moveTo(11, 7);
      ctx.lineTo(6, 12);
      ctx.stroke();
    } else if (id === 'oil') {
      ctx.fillStyle = '#7a7d84';
      ctx.beginPath();
      ctx.moveTo(-14, -12);
      ctx.lineTo(10, -12);
      ctx.lineTo(14, 12);
      ctx.lineTo(-14, 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#5a5d64';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(10, -10);
      ctx.lineTo(20, -18);
      ctx.lineTo(24, -10);
      ctx.stroke();
      ctx.fillStyle = '#c9a227';
      ctx.fillRect(-6, -18, 8, 8);
      ctx.fillStyle = '#e8b921';
      ctx.beginPath();
      ctx.arc(0, 2, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'flint') {
      ctx.fillStyle = '#9aa4ad';
      ctx.beginPath();
      ctx.moveTo(-14, 10);
      ctx.lineTo(-4, -14);
      ctx.lineTo(10, -8);
      ctx.lineTo(16, 8);
      ctx.lineTo(2, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e8eef2';
      ctx.beginPath();
      ctx.moveTo(-4, -12);
      ctx.lineTo(4, -4);
      ctx.lineTo(-2, 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#cfe6ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(14, -16);
      ctx.lineTo(20, -22);
      ctx.moveTo(18, -12);
      ctx.lineTo(24, -14);
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw(ctx, inv, s) {
    ctx.fillStyle = '#1c1710';
    ctx.fillRect(0, STRIP_Y, 1280, 96);
    ctx.fillStyle = '#3a2c1c';
    ctx.fillRect(0, STRIP_Y, 1280, 3);
    for (var i = 0; i < inv.items.length; i++) {
      var item = inv.items[i];
      var sx = SLOT.x + i * (SLOT.w + SLOT.gap);
      var isSel = inv.selected === item.id;
      ctx.fillStyle = isSel ? '#4a3a18' : '#2c2418';
      ctx.strokeStyle = isSel ? '#ffd66e' : '#6d5a3a';
      ctx.lineWidth = isSel ? 3 : 2;
      ctx.beginPath();
      ctx.roundRect(sx, SLOT.y, SLOT.w, SLOT.h, 8);
      ctx.fill();
      ctx.stroke();
      drawIcon(ctx, item.id, sx + SLOT.w / 2, SLOT.y + 32);
      ctx.font = '13px Georgia, serif';
      ctx.fillStyle = isSel ? '#ffe9a8' : '#d9c9a0';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, sx + SLOT.w / 2, SLOT.y + SLOT.h - 8);
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillStyle = '#8a7a55';
      ctx.textAlign = 'left';
      ctx.fillText(String(i + 1), sx + 6, SLOT.y + 14);
    }
    // Hint line on the right of the strip.
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillStyle = '#b9a06a';
    ctx.textAlign = 'right';
    var hint = inv.selected
      ? 'Holding the ' + inv.selected + ' \u2014 click a hotspot to use it.'
      : 'Click an object to hold it, then click a hotspot to use it.';
    ctx.fillText(hint, 1256, STRIP_Y + 52);
    ctx.textAlign = 'left';
  }

  window.GULL = window.GULL || {};
  window.GULL.inventory = {
    STRIP_Y: STRIP_Y,
    makeInventory: makeInventory,
    addFlint: addFlint,
    slotAt: slotAt,
    draw: draw
  };
})();
