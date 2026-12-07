/* main.js — boot, game loop, input wiring. Click to walk, click to act. */
(function () {
  'use strict';

  var G = window.GULL;
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');

  var s = G.puzzle.makeState();
  var inv = G.inventory.makeInventory();
  var wren = G.character.makeWren();
  var pending = null; // { kind: 'interact' | 'use', hotspotId: string, itemId?: string }
  var lastTs = 0;

  function phase() {
    if (s.lit) return 'lit';
    if (s.chestOpen) return 'chest-open';
    if (s.oiled) return 'oiled';
    return 'unlit';
  }

  function toGameCoords(ev) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (1280 / r.width),
      y: (ev.clientY - r.top) * (720 / r.height)
    };
  }

  function doPending() {
    if (!pending) return;
    var p = pending;
    pending = null;
    var result;
    if (p.kind === 'use') {
      result = G.puzzle.useItemOn(s, inv, p.itemId, p.hotspotId);
      if (result === 'win') G.audio.win();
      else if (result === 'refuse') G.audio.refuse();
      else G.audio.success();
      inv.selected = null;
    } else {
      result = G.puzzle.interact(s, inv, p.hotspotId);
      if (result === 'talk') G.audio.pick();
      else G.audio.click();
    }
  }

  function walkAnd(hotspot, kind, itemId) {
    G.character.walkTo(wren, hotspot.walkX);
    pending = { kind: kind, hotspotId: hotspot.id, itemId: itemId || null };
    G.audio.walk();
  }

  function clickAt(x, y) {
    G.audio.ensure();
    if (y >= G.inventory.STRIP_Y) {
      var idx = G.inventory.slotAt(inv, x, y);
      if (idx >= 0) {
        var item = inv.items[idx];
        inv.selected = inv.selected === item.id ? null : item.id;
        G.audio.pick();
      }
      return;
    }
    var h = G.hotspots.at(x, y);
    if (h) {
      if (inv.selected) walkAnd(h, 'use', inv.selected);
      else walkAnd(h, 'interact');
      return;
    }
    // Empty floor: just walk there.
    G.character.walkTo(wren, x);
    pending = null;
    G.audio.walk();
  }

  canvas.addEventListener('click', function (ev) {
    var p = toGameCoords(ev);
    clickAt(p.x, p.y);
  });

  canvas.addEventListener('mousemove', function (ev) {
    var p = toGameCoords(ev);
    var h = G.hotspots.at(p.x, p.y);
    s.hover = h ? h.id : null;
    var overSlot = p.y >= G.inventory.STRIP_Y && G.inventory.slotAt(inv, p.x, p.y) >= 0;
    canvas.style.cursor = (h || overSlot) ? 'pointer' : 'default';
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      s.dialogue = null;
      inv.selected = null;
      return;
    }
    if (ev.key >= '1' && ev.key <= '3') {
      var idx = Number(ev.key) - 1;
      if (idx < inv.items.length) {
        var item = inv.items[idx];
        inv.selected = inv.selected === item.id ? null : item.id;
        G.audio.pick();
      }
      return;
    }
    if (ev.key === 'Tab') {
      ev.preventDefault();
      s.focusIndex = (s.focusIndex + 1) % G.hotspots.list.length;
      s.hover = G.hotspots.list[s.focusIndex].id;
      return;
    }
    if (ev.key === 'Enter' && s.focusIndex >= 0) {
      var h = G.hotspots.list[s.focusIndex];
      if (inv.selected) walkAnd(h, 'use', inv.selected);
      else walkAnd(h, 'interact');
    }
  });

  function drawTitle() {
    ctx.font = 'bold 26px Georgia, serif';
    var title = 'The Last Light of Gull Rock';
    var w = ctx.measureText(title).width + 36;
    ctx.fillStyle = 'rgba(12, 20, 24, 0.72)';
    ctx.strokeStyle = 'rgba(255, 214, 110, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(640 - w / 2, 8, w, 36, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 640, 27);
  }

  function drawWinBanner(t) {
    var a = Math.min(1, (performance.now() - s.winAt) / 600);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(10, 16, 20, 0.78)';
    ctx.fillRect(0, 250, 1280, 120);
    ctx.strokeStyle = 'rgba(255, 214, 110, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 250);
    ctx.lineTo(1280, 250);
    ctx.moveTo(0, 370);
    ctx.lineTo(1280, 370);
    ctx.stroke();
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('THE LAMP IS LIT', 640, 296);
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillStyle = '#f4ead2';
    ctx.fillText('The ship is safe \u2014 Gull Rock shines again.', 640, 342);
    ctx.restore();
  }

  function frame(ts) {
    var dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    var t = ts / 1000;
    G.character.update(wren, dt);
    if (!wren.walking && pending) doPending();

    ctx.clearRect(0, 0, 1280, 720);
    G.scene.draw(ctx, s, t);
    G.character.drawBram(ctx, s, t);
    G.character.draw(ctx, wren, t);
    G.hotspots.draw(ctx, s, t);
    G.dialogue.draw(ctx, s);
    G.inventory.draw(ctx, inv, s);
    drawTitle();
    if (s.won) drawWinBanner(t);
    requestAnimationFrame(frame);
  }

  // Exposed for automated play-testing: real state, read-only shape.
  window.GULLGAME = {
    state: s,
    inv: inv,
    wren: wren,
    phase: phase,
    hotspotAt: function (x, y) { var h = G.hotspots.at(x, y); return h ? h.id : null; },
    clickAt: clickAt
  };

  requestAnimationFrame(frame);
})();
