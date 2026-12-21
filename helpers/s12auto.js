(function () {
  'use strict';

  // Stop a previous copy of this snippet, if pasted twice.
  if (typeof window._s12AutoStop === 'function') window._s12AutoStop();

  // -- s12 game rules (from dz73ne59.js) -------------------------------------
  // Jump (gear "up", only when lift <= 0.1 && vy === 0): vy = 590, lift = 0.2.
  // Each frame: lift += vy*dt; vy -= 1620*dt; monsters x -= speed*dt.
  // Hit test uses a FIXED hero x of 36 (not hero.x):
  //   36+60 > m.x+5 && 36+16 < m.x+m.w-5 && lift < m.h - 12
  // Monsters: y = 376 - h, h in 36..52, w in 39..56.
  var HIT_L = 36 + 16, HIT_R = 36 + 60;
  var JUMP_VY = 590, GRAVITY = 1620;
  var AIRTIME = 2 * JUMP_VY / GRAVITY; // ~0.73s

  var stopped = false;
  var rafId = null;
  var jumps = 0;
  var lastJumpAt = -1e9;   // rAF time (ms) of our last jump press
  var lastRestartAt = -1e9;
  var keyupTimer = null;
  var lastFrameT = 0, dt = 1 / 60; // game uses the same rAF timestamps

  // -- structures.txt (s12): started -> N% completed (every 2500 of 10000) ->
  //    failed a jump (retry) -> cake r12 -> completed. These are the only logs.
  var TARGET_SCORE = 10000, STEP_SCORE = 2500, CAKE = 'r12';
  var startedLogged = false, wasIn = false, failLogged = false;
  var milestone = 0;                    // 2500-steps already reported in this run
  var simScore = 0, simOver = false;    // pixel mode: score simulated from the game's speed law
  var frameDt = 1 / 60, lastCakeCheck = 0;
  // The cake is only looked for once the score reached TARGET_SCORE (the finale
  // claims it), or when a server reply hands out an item list containing it
  // (only counted if we did not already own it when the run started).
  var cakeArmed = false, hadCake = false;
  function log(m) { console.log('[s12auto] ' + m); }
  function hasItem(k) {
    try {
      var mi = MI();
      return !!document.querySelector('#m47 .u5o[data-key="' + k + '"]') ||
             !!(mi && mi.item && typeof mi.item.has === 'function' && mi.item.has(k));
    } catch (e) { return false; }
  }
  function reportProgress(score) {
    if (score >= TARGET_SCORE) cakeArmed = true;
    var m = Math.min(4, Math.floor(score / STEP_SCORE));
    while (milestone < m) { milestone++; log(milestone * 25 + '% completed'); }
  }
  function noteFail() {                 // game over: report once, start counting again
    if (!failLogged) { failLogged = true; log('failed a jump'); }
    milestone = 0;
  }

  // -- Scene gate: ONLY act while s12 is the active scene --------------------
  function MI() { return window.MI; }
  function inS12() {
    try {
      var mi = MI();
      if (mi && typeof mi.active === 'function') return !!mi.active('s12');
    } catch (e) { /* fall through */ }
    return false;
  }

  // -- Emulate Space exactly as the game listens for it ----------------------
  // keydown -> setLever("up") -> gear("up") -> jump; keyup -> setLever("center").
  // Always release before pressing again so the lever never sticks at "up".
  var KEY = { key: ' ', code: 'Space', keyCode: 32, which: 32,
              bubbles: true, cancelable: true, view: window };
  function releaseKey() {
    if (keyupTimer) {
      clearTimeout(keyupTimer); keyupTimer = null;
      window.dispatchEvent(new KeyboardEvent('keyup', KEY));
    }
  }
  function pressSpace() {
    releaseKey();
    window.dispatchEvent(new KeyboardEvent('keydown', KEY));
    keyupTimer = setTimeout(function () {
      keyupTimer = null;
      window.dispatchEvent(new KeyboardEvent('keyup', KEY));
    }, 60);
  }

  // -- Jump timing: simulate the game's own physics --------------------------
  // Minimal clearance (lift - needed) over the frames where the monster
  // overlaps the hero horizontally, if we press Space after `delay` frames.
  function clearance(m, speed, delay, step) {
    var x = m.x, lift = 0, vy = 0, worst = Infinity, need = m.h - 12;
    for (var k = 1; k <= 300; k++) {
      if (k === delay + 1) { vy = JUMP_VY; lift = 0.2; }
      if (lift > 0 || vy > 0) {
        lift += vy * step; vy -= GRAVITY * step;
        if (lift <= 0) { lift = 0; vy = 0; }
      }
      x -= speed * step;
      if (x + m.w - 5 <= HIT_L) break;            // monster has passed
      if (HIT_R > x + 5) worst = Math.min(worst, lift - need);
    }
    return worst;
  }
  // Jump on the frame that gives the biggest clearance: now is at least as
  // good as one frame later. (Far away: both equal & negative -> wait.)
  function bestToJumpNow(m, speed) {
    if (!(speed > 0)) return false;
    var c0 = clearance(m, speed, 0, dt), c1 = clearance(m, speed, 1, dt);
    if (c0 === Infinity) return false;
    return c0 >= c1 && (c0 >= 0 || c0 > c1);
  }

  // -- Path 1: the real game state --------------------------------------------
  // The scene only hands its state to a partner via api.attach(partner).
  // Calling attach ourselves would evict the real partner (xdvajeu5.js, the
  // 10000-points finale), so instead wrap attach and keep what it returns.
  // The game object is one persistent object, so one capture lasts the page.
  var captured = null, hookedApi = null, origAttach = null;
  function hookAttach() {
    try {
      var mi = MI();
      var scn = mi && typeof mi.get === 'function' && mi.get('s12');
      var api = scn && scn.api;
      if (!api || typeof api.attach !== 'function' || api.attach.__s12auto) return;
      origAttach = api.attach;
      var wrapped = function () {
        var r = origAttach.apply(this, arguments);
        if (r && r.game) captured = r;
        return r;
      };
      wrapped.__s12auto = true;
      api.attach = wrapped;
      hookedApi = api;
    } catch (e) { /* ignore */ }
  }
  function unhookAttach() {
    if (hookedApi && hookedApi.attach && hookedApi.attach.__s12auto) {
      hookedApi.attach = origAttach;
    }
    hookedApi = null;
  }

  // -- Server replies: the finale's claim answers with the item list ------------
  var fetchWrapped = null, fetchBefore = null;
  function hookFetch() {
    if (typeof window.fetch !== 'function') return;
    fetchBefore = window.fetch;
    fetchWrapped = function () {
      var p = fetchBefore.apply(this, arguments);
      p.then(function (r) {
        if (stopped) return;
        r.clone().json().then(function (d) {
          var items = d && Array.isArray(d.items) ? d.items : null;
          if (!stopped && startedLogged && !hadCake && items &&
              items.some(function (it) { return it && it.k === CAKE; })) {
            log('completed'); stop();
          }
        }).catch(function () {});
      }, function () {});
      return p;
    };
    window.fetch = fetchWrapped;
  }
  function unhookFetch() {
    if (fetchWrapped && window.fetch === fetchWrapped) window.fetch = fetchBefore;
    fetchWrapped = null;
  }

  function stepFromState(g, now) {
    if (g.active) { failLogged = false; reportProgress(g.score); }
    if (!g.active) {
      // Game over: Space is also the restart key.
      if (g.over) noteFail();
      if (g.over && now - lastRestartAt > 500) { lastRestartAt = now; pressSpace(); }
      return;
    }
    if (g.lift > 0.1 || g.vy !== 0) return;     // airborne: jump is ignored
    var list = g.monsters || [];
    var near = null;
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.x + m.w - 5 <= HIT_L) continue;      // already passed
      if (!near || m.x < near.x) near = m;
    }
    if (near && bestToJumpNow(near, g.speed)) { lastJumpAt = now; jumps++; pressSpace(); }
  }

  // -- Path 2: pixel scan (until the state is captured) -----------------------
  // Monsters are drawn with exactly these three colours (fillRect, no
  // smoothing), and every row/column edge of every sprite is painted, so a
  // scan gives the exact box: x = left, w = right-left+1, h = 376 - top.
  // The hero sprite covers x < ~123 and is drawn on top, so scan right of it
  // and track the monster by its BACK edge (the front hides behind the hero
  // right when the jump must happen at low speed).
  var SCAN_X0 = 126, SCAN_Y0 = 318, SCAN_Y1 = 373;
  function isMonsterPx(r, g, b) {
    return (r === 233 && g === 226 && b === 197) ||
           (r === 102 && g === 114 && b === 118) ||
           (r === 24 && g === 26 && b === 33);
  }
  function scanNearest(canvas) {
    var ctx = canvas.getContext && canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || !canvas.width || canvas.width <= SCAN_X0) return null;
    var w = canvas.width - SCAN_X0, h = SCAN_Y1 - SCAN_Y0;
    var img;
    try { img = ctx.getImageData(SCAN_X0, SCAN_Y0, w, h); } catch (e) { return null; }
    var d = img.data, top = new Int16Array(w).fill(-1);
    for (var y = 0; y < h; y++) {
      var row = y * w * 4;
      for (var x = 0; x < w; x++) {
        if (top[x] >= 0) continue;
        var o = row + x * 4;
        if (isMonsterPx(d[o], d[o + 1], d[o + 2])) top[x] = y;
      }
    }
    var left = -1;
    for (var x = 0; x < w; x++) if (top[x] >= 0) { left = x; break; }
    if (left < 0) return null;
    var right = left, minTop = top[left], gap = 0;
    for (var x = left; x < w; x++) {
      if (top[x] >= 0) { right = x; gap = 0; if (top[x] < minTop) minTop = top[x]; }
      else if (++gap > 2) break;
    }
    return {
      right: SCAN_X0 + right,
      left: SCAN_X0 + left,
      leftClipped: left === 0,
      rightClipped: right >= w - 1,
      h: 376 - (SCAN_Y0 + minTop),
    };
  }

  var estSpeed = 168;  // carried over between monsters (speed only grows)
  var track = null;    // {right, w, h, t0, r0, tLast}
  // Game-over box (rgba(6,11,10,.87) over the background) darkens two points
  // near its top corners to sum ~36 (plain background: 87). The finale ("won")
  // paints the same box but also a flame whose orange pixel is at (w/2-2, 214).
  function gameOverShown(canvas) {
    var ctx = canvas.getContext && canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || canvas.width < 120) return false;
    try {
      var a = ctx.getImageData(40, 162, 1, 1).data;
      var b = ctx.getImageData(canvas.width - 40, 162, 1, 1).data;
      if (a[0] + a[1] + a[2] >= 55 || b[0] + b[1] + b[2] >= 55) return false;
      var f = ctx.getImageData(Math.round(canvas.width / 2) - 2, 214, 1, 1).data;
      return !(f[0] > 220 && f[1] > 110 && f[1] < 160 && f[2] < 80);
    } catch (e) { return false; }
  }

  function stepFromPixels(canvas, now) {
    if (gameOverShown(canvas)) {
      if (!simOver) { simOver = true; noteFail(); }
      track = null;
      if (now - lastRestartAt > 500) { lastRestartAt = now; pressSpace(); }
      return;
    }
    if (simOver) { simOver = false; simScore = 0; failLogged = false; track = null; } // restarted
    var ob = scanNearest(canvas);
    if (!ob) { track = null; return; }
    var same = track && ob.right <= track.right + 2 &&
               ob.right >= track.right - (400 * dt + 12);
    if (!same) {
      track = { right: ob.right, w: 0, h: ob.h, t0: now, r0: ob.right, tLast: now };
    } else if (ob.right !== track.right) {
      track.right = ob.right; track.tLast = now;
    }
    if (!ob.leftClipped && !ob.rightClipped) track.w = ob.right - ob.left + 1;
    if (!ob.leftClipped) track.h = Math.max(track.h, ob.h);
    if (ob.rightClipped) { track.t0 = now; track.r0 = ob.right; return; } // entering

    // Speed from the back edge over the whole approach (long baseline).
    var span = (track.tLast - track.t0) / 1000;
    if (span >= 0.25) {
      var v = (track.r0 - track.right) / span;
      if (v > 150 && v < 310) estSpeed = v;
    }
    if (now - lastJumpAt < AIRTIME * 1000 + 30) return; // still in the air
    var mw = track.w || 56;
    var m = { x: track.right - mw + 1, w: mw, h: track.h || 52 };
    if (m.x + m.w - 5 <= HIT_L) return;
    if (bestToJumpNow(m, estSpeed)) { lastJumpAt = now; jumps++; pressSpace(); }
  }

  // -- Main loop --------------------------------------------------------------
  function tick(t) {
    if (stopped) return;
    if (lastFrameT) {
      var f = (t - lastFrameT) / 1000;
      if (f > 0 && f < 0.2) dt = dt * 0.8 + Math.min(0.045, f) * 0.2;
      frameDt = Math.max(0, Math.min(0.045, f));   // the game caps its step at 45ms
    }
    lastFrameT = t;
    try {
      hookAttach();
      if (inS12()) {
        if (!wasIn) {                                  // entered the s12 scene
          wasIn = true; simScore = 0; simOver = false; milestone = 0; failLogged = false;
          if (!startedLogged) { startedLogged = true; hadCake = hasItem(CAKE); log('started'); }
        }
        if (captured && captured.game) stepFromState(captured.game, t);
        else {
          var cv = document.getElementById('d3b');
          if (cv && cv.getBoundingClientRect().width > 0) {
            stepFromPixels(cv, t);
            if (!simOver && simScore < TARGET_SCORE) {   // no game state: count the score ourselves
              simScore += Math.min(290, 168 + 0.25 * simScore) * frameDt / 12;
              reportProgress(simScore);
            }
          }
        }
      } else {
        wasIn = false;
        track = null;
        releaseKey();
      }
      // the finale hands out the cake (r12): that is the end. Look for it only
      // after the target score (a reply with the item ends it earlier, see hookFetch).
      if (cakeArmed && t - lastCakeCheck > 500) {
        lastCakeCheck = t;
        if (hasItem(CAKE)) { log('completed'); return stop(); }
      }
    } catch (e) { /* never break the page over the auto-player */ }
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    releaseKey();
    unhookAttach();
    unhookFetch();
    if (window._s12AutoStop === stop) delete window._s12AutoStop;
  }

  window._s12AutoStop = stop;
  window._s12Auto = {
    stop: stop,
    jumps: function () { return jumps; },
    mode: function () { return captured ? 'state' : 'pixels'; },
  };
  hookFetch();
  rafId = requestAnimationFrame(tick);
})();
