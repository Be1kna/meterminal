(async () => {
  'use strict';
  if (typeof window._s18enterStop === 'function') window._s18enterStop();

  let alive = true;
  const STOPPED = { stopped: true };
  const sleep = ms => new Promise(r => setTimeout(r, ms)).then(() => { if (!alive) throw STOPPED; });
  const waitFor = async (cond, timeout, interval = 250) => {
    const t0 = performance.now();
    while (performance.now() - t0 < timeout) {
      if (cond()) return true;
      await sleep(interval);
    }
    return false;
  };
  const log  = msg => console.log('[s18enter] ' + msg);
  const fail = msg => { log('failed: ' + msg); stop(); };
  function stop() {
    alive = false;
    if (window._s18enterStop === stop) delete window._s18enterStop;
  }
  window._s18enterStop = stop;

  // ── items ──
  const NAMES = { h7: 'stick', n4: 'rock', w8: 'axe', b2: 'log', g3: 'brush', s5: 'door' };
  const pick = k => document.querySelector(`#m47 .u5o[data-key="${k}"]`)?.click();
  // the inventory button is the source of truth (MI.item.has may be missing)
  const has = k => !!document.querySelector(`#m47 .u5o[data-key="${k}"]`) || !!window.MI?.item?.has?.(k);
  const got = (...keys) => log('got ' + keys.map(k => `${NAMES[k] || k} (${k})`).join(', '));

  // ── scenes ──
  const sceneOn = id => {
    const MI = window.MI;
    if (!MI) return false;
    return typeof MI.active === 'function' ? !!MI.active(id) : !!MI.get?.(id);
  };
  const inS18 = () => sceneOn('s18');
  const inS03 = () => sceneOn('s03');
  const inS23 = () => sceneOn('s23');

  const hasCaptcha   = () => !!document.querySelector('iframe[src*="challenges.cloudflare"], #turnstile-widget');
  const hasCalibrate = () => !!document.querySelector('.z19');

  // ── retryable step (silent; the caller logs what it got) ──
  async function step(action, expect, opts = {}) {
    const tries = opts.tries ?? 3;
    const wait  = opts.wait  ?? 1000;
    for (let i = 1; i <= tries; i++) {
      action();
      await sleep(wait);
      if (expect()) return true;
      await sleep(400);
    }
    return false;
  }

  // ── world clicks (s18 api.surface projects world coords to the canvas) ──
  window.s18Click = function (wx, wy, wz) {
    const cv = document.querySelector('#p4x2 canvas');
    const scn = window.MI.get('s18');
    if (!cv || !scn?.api?.surface) return false;
    const surf = scn.api.surface({ stay: true });
    if (!surf?.project) return false;
    const [sx, sy, depth] = surf.project(wx, wy, wz);
    if (!depth || depth <= 0) return false;
    const r = cv.getBoundingClientRect();
    const M = cv.width, S = cv.height;
    const cx = r.left + (sx / M) * r.width;
    const cy = r.top + (sy / S) * r.height;
    const o = { bubbles:true, cancelable:true, view:window, clientX:cx, clientY:cy, button:0, buttons:0, pointerId:1, isPrimary:true, pointerType:'mouse' };
    cv.dispatchEvent(new PointerEvent('pointerdown', { ...o, buttons:1 }));
    cv.dispatchEvent(new PointerEvent('pointerup', o));
    cv.dispatchEvent(new MouseEvent('click', o));
    return true;
  };
  const click = (x, y, z) => window.s18Click(x, y, z);

  // ── draw "<-->" on the draw panel ──
  async function drawArrow() {
    const canvas = document.querySelector('.z5t canvas');
    if (!canvas) return false;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    async function stroke(points) {
      const px = points.map(([x, y]) => [rect.left + x * W, rect.top + y * H]);
      const [sx, sy] = px[0];
      const o = { bubbles:true, cancelable:true, view:window, clientX:sx, clientY:sy, button:0, buttons:1, pointerId:1, isPrimary:true, pointerType:'mouse' };
      canvas.dispatchEvent(new PointerEvent('pointerdown', o));
      try { canvas.setPointerCapture(1); } catch { /* synthetic pointer */ }
      for (let i = 1; i < px.length; i++) {
        const [x, y] = px[i];
        canvas.dispatchEvent(new PointerEvent('pointermove', { ...o, clientX:x, clientY:y }));
        await sleep(20);
      }
      const [ex, ey] = px[px.length - 1];
      canvas.dispatchEvent(new PointerEvent('pointerup', { ...o, clientX:ex, clientY:ey, buttons:0 }));
      try { canvas.releasePointerCapture(1); } catch { /* not captured */ }
      await sleep(80);
    }
    await stroke([[0.35, 0.30], [0.25, 0.50], [0.35, 0.70]]);
    await stroke([[0.25, 0.50], [0.75, 0.50]]);
    await stroke([[0.65, 0.30], [0.75, 0.50], [0.65, 0.70]]);
    return true;
  }

  async function run() {
    // ── 1. wait for the s18 scene (or its calibration panel, which comes first) ──
    await waitFor(() => inS18() || hasCalibrate(), Infinity, 300);
    log('started');

    // ── 2. captcha (solve by hand, silent), then calibration ──
    if (hasCaptcha()) {
      if (!await waitFor(() => !hasCaptcha() || hasCalibrate() || inS18(), 120000, 500)) return fail('captcha timed out');
      await sleep(500);
    }
    if (!hasCalibrate()) await waitFor(hasCalibrate, 1500);   // the panel may show up just after the scene
    if (hasCalibrate()) {
      await sleep(400);
      for (const k of ['d', 'b', 'a', 'c']) {
        const b = document.querySelector(`.z19[data-k="${k}"]`);
        if (!b || b.disabled) continue;
        const r = b.getBoundingClientRect();
        const cx = r.left + r.width  * (0.3 + Math.random() * 0.4);
        const cy = r.top  + r.height * (0.3 + Math.random() * 0.4);
        const o = { bubbles:true, cancelable:true, view:window, clientX:cx, clientY:cy, button:0, buttons:1, pointerId:1, isPrimary:true, pointerType:'mouse' };
        b.dispatchEvent(new PointerEvent('pointerdown', o));
        b.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons:0 }));
        await sleep(240 + Math.random() * 420);
      }
      if (!await waitFor(() => !hasCalibrate(), 6000)) return fail('calibration not solved');
      await sleep(1500);
      log('calibration solved');
    }

    // ── 3. wait for the world to render ──
    const worldReady = await waitFor(() => {
      const cv = document.querySelector('#p4x2 canvas');
      if (!cv) return false;
      try {
        const d = cv.getContext('2d').getImageData(cv.width/2, cv.height/2, 1, 1).data;
        return d[0] + d[1] + d[2] > 30;
      } catch { return false; }
    }, 20000, 250);
    if (!worldReady) return fail('world did not render');

    // ── 4. the chain ──
    const TREE = [-3.5, 2, -3.5];
    const WATER = [2.5, 0.5, 7.5];
    const PEBBLE = [-1.3, 0.2, 7.5];
    const DOOR = [0, 2, 0];

    // press tree -> stick
    if (!await step(() => click(...TREE), () => has('h7'))) return fail('no stick (h7) from the tree');
    got('h7');

    // press water with stick -> no more stick
    await step(() => { pick('h7'); setTimeout(() => click(...WATER), 100); }, () => !has('h7'));

    // press pebble -> rock
    if (!await step(() => click(...PEBBLE), () => has('n4'))) return fail('no rock (n4) from the pebble');
    got('n4');

    // press water with rock -> axe
    if (!await step(() => { pick('n4'); setTimeout(() => click(...WATER), 100); }, () => has('w8')))
      return fail('no axe (w8) from the water');
    got('w8');

    // press tree with axe -> log
    if (!await step(() => { pick('w8'); setTimeout(() => click(...TREE), 100); }, () => has('b2')))
      return fail('no log (b2) from the tree');
    got('b2');

    // press water with axe -> rock and brush
    if (!await step(() => { pick('w8'); setTimeout(() => click(...WATER), 100); }, () => has('n4') && has('g3')))
      return fail('no rock (n4) + brush (g3) from the water');
    got('n4', 'g3');

    // press water with log -> door
    if (!await step(() => { pick('b2'); setTimeout(() => click(...WATER), 100); }, () => has('s5')))
      return fail('no door (s5) from the water');
    got('s5');

    // ── 5. place the door -> no more door ──
    if (!await step(() => { pick('s5'); setTimeout(() => click(...DOOR), 100); }, () => !has('s5')))
      return fail('could not place the door (s5)');
    log('placed the door');

    // ── 6. press the door with the brush -> draw panel -> draw <--> ──
    if (!await step(() => { pick('g3'); setTimeout(() => click(...DOOR), 100); },
                    () => !!document.querySelector('.z5t canvas')))
      return fail('the draw panel never opened');
    await sleep(300);
    if (!await drawArrow()) return fail('draw canvas not found');
    await sleep(1500);
    log('Arrow drawn');

    // ── 7. click the door again, see which scene we end up in ──
    for (let i = 1; i <= 5; i++) {
      click(...DOOR);
      await waitFor(() => inS03() || inS23(), 4000, 200);
      if (inS03()) { log('completed'); return stop(); }
      if (inS23()) { log('failed to finish'); return stop(); }
    }
    log('failed to finish');
    stop();
  }

  run().catch(e => { if (e !== STOPPED) console.error('[s18enter] error:', e); stop(); });
})();
