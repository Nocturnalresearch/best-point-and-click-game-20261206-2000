/* hotspots.js — the three clickable places: lantern, old Bram, sea chest. */
(function () {
  'use strict';

  var HOTSPOTS = [
    {
      id: 'lantern',
      label: 'Brass Lantern',
      hint: 'The keeper\u2019s lantern, dark and dry.',
      x: 556, y: 424, r: 78,
      walkX: 556
    },
    {
      id: 'bram',
      label: 'Old Bram',
      hint: 'Bram dozes by the fire, snoring softly.',
      x: 955, y: 430, r: 92,
      walkX: 860
    },
    {
      id: 'chest',
      label: 'Sea Chest',
      hint: 'A locked sea chest under the window.',
      x: 195, y: 478, r: 104,
      walkX: 320
    }
  ];

  function at(x, y) {
    for (var i = HOTSPOTS.length - 1; i >= 0; i--) {
      var h = HOTSPOTS[i];
      var dx = x - h.x, dy = y - h.y;
      if (dx * dx + dy * dy <= h.r * h.r) return h;
    }
    return null;
  }

  function draw(ctx, s, t) {
    for (var i = 0; i < HOTSPOTS.length; i++) {
      var h = HOTSPOTS[i];
      var isHover = s.hover === h.id;
      var isFocus = s.focusIndex === i;
      var pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 2.1);
      var alpha = isHover || isFocus ? 0.95 : 0.45 + 0.25 * pulse;
      // Glowing ring so the hotspot reads as usable at a glance.
      ctx.strokeStyle = 'rgba(255, 214, 110, ' + alpha + ')';
      ctx.lineWidth = isHover || isFocus ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r * (0.82 + 0.05 * pulse), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 214, 110, ' + (alpha * 0.10) + ')';
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r * 0.82, 0, Math.PI * 2);
      ctx.fill();
      // Label pill, always on so the cover shows all three.
      var labelY = h.y - h.r - 22;
      ctx.font = 'bold 17px Georgia, serif';
      var w = ctx.measureText(h.label).width + 22;
      ctx.fillStyle = isHover || isFocus ? 'rgba(20, 26, 20, 0.92)' : 'rgba(20, 26, 20, 0.78)';
      ctx.strokeStyle = 'rgba(255, 214, 110, ' + alpha + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(h.x - w / 2, labelY - 13, w, 26, 13);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(h.label, h.x, labelY + 1);
      // A small sparkle dot above the label.
      ctx.fillStyle = 'rgba(255, 230, 150, ' + (0.4 + 0.6 * pulse) + ')';
      ctx.beginPath();
      ctx.arc(h.x, labelY - 22, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  window.GULL = window.GULL || {};
  window.GULL.hotspots = {
    list: HOTSPOTS,
    at: at,
    draw: draw
  };
})();
