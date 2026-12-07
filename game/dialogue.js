/* dialogue.js — the lines on screen, and Bram, who remembers what you did. */
(function () {
  'use strict';

  var INTRO = 'The lamp is dark, and the ship comes at dusk.';

  // Bram's memory: his line changes after each step of the puzzle.
  function bramLine(s) {
    if (s.lit) return '(half-asleep, smiling) \u201cThere she burns\u2026 just like your gran\u2019s lamp, girl.\u201d';
    if (s.chestOpen) return '\u201cStorm-flint! Strike it on the lantern, Wren \u2014 quick, before the tide turns.\u201d';
    if (s.oiled) return '\u201cOiled her, good. Now the flint \u2014 locked in the sea chest, key\u2019s on your belt.\u201d';
    if (s.talked) return '\u201cOil the lantern first, Wren. The flint\u2019s locked in the chest, and the ship won\u2019t wait.\u201d';
    return '(waking with a snort) \u201cWren? Ah \u2014 the great lamp needs oil, and the flint\u2019s locked in the sea chest. Hurry, the ship comes at dusk.\u201d';
  }

  function wrapText(ctx, text, maxWidth) {
    var words = text.split(' ');
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var trial = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(trial).width > maxWidth && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = trial;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function draw(ctx, s) {
    if (!s.dialogue) return;
    var boxX = 40, boxY = 516, boxW = 1200, boxH = 92;
    ctx.fillStyle = 'rgba(12, 18, 22, 0.88)';
    ctx.strokeStyle = 'rgba(255, 214, 110, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 12);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillStyle = '#ffd66e';
    ctx.fillText(s.dialogue.speaker, boxX + 22, boxY + 30);
    ctx.font = '19px Georgia, serif';
    ctx.fillStyle = '#f4ead2';
    var lines = wrapText(ctx, s.dialogue.text, boxW - 44);
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], boxX + 22, boxY + 58 + i * 24);
    }
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillStyle = '#b9a06a';
    ctx.textAlign = 'right';
    ctx.fillText('Esc to close', boxX + boxW - 16, boxY + 26);
  }

  window.GULL = window.GULL || {};
  window.GULL.dialogue = {
    INTRO: INTRO,
    bramLine: bramLine,
    draw: draw,
    makeLine: function (speaker, text) { return { speaker: speaker, text: text }; }
  };
})();
