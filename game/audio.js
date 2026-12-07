/* audio.js — tiny procedural WebAudio blips. No audio files, no network. */
(function () {
  'use strict';
  var ctx = null;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  }

  function tone(freq, dur, type, gain, when) {
    var ac = ensure();
    if (!ac) return;
    var t0 = ac.currentTime + (when || 0);
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  window.GULL = window.GULL || {};
  window.GULL.audio = {
    ensure: ensure,
    click: function () { tone(660, 0.09, 'triangle', 0.05); },
    walk: function () { tone(330, 0.06, 'sine', 0.03); },
    pick: function () { tone(520, 0.1, 'triangle', 0.06); tone(780, 0.12, 'triangle', 0.05, 0.07); },
    refuse: function () { tone(220, 0.16, 'sine', 0.05); tone(185, 0.2, 'sine', 0.04, 0.09); },
    success: function () {
      tone(523, 0.18, 'triangle', 0.07);
      tone(659, 0.18, 'triangle', 0.07, 0.12);
      tone(784, 0.3, 'triangle', 0.08, 0.24);
      tone(1047, 0.4, 'triangle', 0.06, 0.36);
    },
    win: function () {
      tone(392, 0.25, 'triangle', 0.07);
      tone(523, 0.25, 'triangle', 0.07, 0.16);
      tone(659, 0.25, 'triangle', 0.07, 0.32);
      tone(784, 0.5, 'triangle', 0.09, 0.48);
      tone(1047, 0.7, 'triangle', 0.07, 0.64);
    }
  };
})();
