/* puzzle.js — the story-driven state machine: unlit -> oiled -> chest-open -> lit. */
(function () {
  'use strict';

  var D = window.GULL.dialogue;

  function makeState() {
    return {
      talked: false,
      oiled: false,
      chestOpen: false,
      lit: false,
      won: false,
      dialogue: D.makeLine('Wren', D.INTRO),
      selected: null,
      hover: null,
      focusIndex: -1,
      winAt: 0
    };
  }

  // What happens when Wren arrives at a hotspot with no item in hand.
  function interact(s, inv, hotspotId) {
    if (hotspotId === 'bram') {
      s.talked = true;
      s.dialogue = D.makeLine('Bram', D.bramLine(s));
      return 'talk';
    }
    if (hotspotId === 'lantern') {
      if (s.lit) {
        s.dialogue = D.makeLine('Wren', 'The lamp burns bright. The ship will see Gull Rock tonight.');
        return 'look';
      }
      if (s.oiled) {
        s.dialogue = D.makeLine('Wren', 'The lantern is oiled and ready. It only needs a spark \u2014 the storm-flint.');
        return 'look';
      }
      s.dialogue = D.makeLine('Wren', 'The lantern is dry as bone. Bram said it needs oil \u2014 and the flint is locked away.');
      return 'look';
    }
    if (hotspotId === 'chest') {
      if (s.chestOpen) {
        s.dialogue = D.makeLine('Wren', 'The chest stands open. The storm-flint is mine now.');
        return 'look';
      }
      s.dialogue = D.makeLine('Wren', 'Locked tight. The brass key should fit \u2014 if I\u2019m holding it.');
      return 'look';
    }
    return 'none';
  }

  // What happens when Wren uses a held item on a hotspot. Never a dead end.
  function useItemOn(s, inv, itemId, hotspotId) {
    if (itemId === 'oil' && hotspotId === 'lantern') {
      if (s.lit) {
        s.dialogue = D.makeLine('Wren', 'The lamp already burns \u2014 no more oil needed.');
        return 'refuse';
      }
      if (s.oiled) {
        s.dialogue = D.makeLine('Wren', 'The lantern is already oiled. It needs a spark now.');
        return 'refuse';
      }
      s.oiled = true;
      s.dialogue = D.makeLine('Wren', 'Oil glugs into the lantern. One turn of the wick\u2026 now it only needs a spark.');
      return 'oil';
    }
    if (itemId === 'key' && hotspotId === 'chest') {
      if (s.chestOpen) {
        s.dialogue = D.makeLine('Wren', 'The chest is already open.');
        return 'refuse';
      }
      s.chestOpen = true;
      window.GULL.inventory.addFlint(inv);
      s.dialogue = D.makeLine('Wren', 'The key turns! Inside, wrapped in oilcloth \u2014 the storm-flint. Bram kept it safe all these years.');
      return 'chest';
    }
    if (itemId === 'flint' && hotspotId === 'lantern') {
      if (s.lit) {
        s.dialogue = D.makeLine('Wren', 'The lamp already burns bright.');
        return 'refuse';
      }
      if (!s.oiled) {
        s.dialogue = D.makeLine('Wren', 'No good \u2014 the lantern is dry. Oil it first, or the spark will catch nothing.');
        return 'refuse';
      }
      s.lit = true;
      s.won = true;
      s.winAt = performance.now();
      s.dialogue = D.makeLine('Wren', 'The flint strikes \u2014 the great lamp wakes! Its beam sweeps the sea, and the ship turns safe toward Gull Rock.');
      return 'win';
    }
    var refusals = {
      'key|lantern': 'Wren: \u201cThe lantern takes oil and fire, not keys.\u201d',
      'key|bram': 'Wren: \u201cBram would only grumble if I poked him with a key.\u201d',
      'oil|chest': 'Wren: \u201cOil won\u2019t open a lock \u2014 the brass key will.\u201d',
      'oil|bram': 'Wren: \u201cBram doesn\u2019t need oiling. He needs waking, and gently.\u201d',
      'flint|chest': 'Wren: \u201cThe flint is for striking light, not for prying locks.\u201d',
      'flint|bram': 'Wren: \u201cI won\u2019t strike sparks near old Bram\u2019s beard.\u201d'
    };
    var line = refusals[itemId + '|' + hotspotId] || 'Wren: \u201cThat won\u2019t work here.\u201d';
    s.dialogue = D.makeLine('Wren', line.replace(/^Wren: /, ''));
    return 'refuse';
  }

  window.GULL = window.GULL || {};
  window.GULL.puzzle = {
    makeState: makeState,
    interact: interact,
    useItemOn: useItemOn
  };
})();
