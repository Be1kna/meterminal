(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const waitFor = async (cond, timeout, interval = 250) => {
    const t0 = performance.now();
    while (performance.now() - t0 < timeout) {
      if (cond()) return true;
      await sleep(interval);
    }
    return false;
  };

  const pick = k => document.querySelector(`#m47 .u5o[data-key="${k}"]`)?.click();
  const has  = k => window.MI?.item?.has?.(k) ?? false;

  const hasCaptcha   = () => !!document.querySelector('iframe[src*="challenges.cloudflare"], #turnstile-widget');
  const hasCalibrate = () => !!document.querySelector('.z19');
  const inS18        = () => !!window.MI?.get?.('s18');
  const inS03        = () => !!window.MI?.get?.('s03');

  // ── retryable step ──
  async function step(name, action, expect, opts = {}) {
    const tries = opts.tries ?? 3;
    const wait  = opts.wait  ?? 1000;
    for (let i = 1; i <= tries; i++) {
      action();
      await sleep(wait);
      if (expect()) return true;
      console.log(`[step ${name}] attempt ${i}/${tries} failed — retry`);
      await sleep(400);
    }
    console.error(`[step ${name}] FAILED after ${tries} attempts`);
    return false;
  }

  // ── 1. GREEN ──
  if (document.body.dataset.miRgb !== 'green') {
    document.querySelector('button.w1v[data-color="green"]')?.click();
    await sleep(400);
  }
  console.log('[1] miRgb:', document.body.dataset.miRgb);

  // ── 2. RIN ──
  const r1 = await MI.send('command', 'rin');
  console.log('[2] rin →', r1);
  await sleep(600);

  // ── 3. CAPTCHA ──
  if (hasCaptcha()) {
    console.log('[3] captcha — solve manually (120s max)…');
    const cleared = await waitFor(() => !hasCaptcha() || hasCalibrate() || inS18(), 120000, 500);
    if (!cleared) { console.error('[3] captcha timed out'); return; }
    await sleep(500);
  } else {
    console.log('[3] no captcha');
  }

  // ── 4. WAIT for calibrate or s18 ──
  const got = await waitFor(() => hasCalibrate() || inS18(), 30000, 250);
  if (!got) { console.error('[4] neither calibrate nor s18'); return; }

  // ── 5. CALIBRATE ──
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
    await sleep(1500);
  } else {
    console.log('[5] no calibrate — skip');
  }

  // ── 6. WAIT world render ──
  const worldReady = await waitFor(() => {
    const cv = document.querySelector('#p4x2 canvas');
    if (!cv) return false;
    try {
      const d = cv.getContext('2d').getImageData(cv.width/2, cv.height/2, 1, 1).data;
      return d[0] + d[1] + d[2] > 30;
    } catch { return false; }
  }, 20000, 250);
  if (!worldReady) { console.error('[6] world did not render'); return; }
  console.log('[6] world ready');

  // ── 7. s18Click ──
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

  // ── 8. DRAW ARROW ──
  async function drawArrow() {
    const canvas = document.querySelector('.z5t canvas');
    if (!canvas) { console.error('draw canvas not found'); return false; }
    const rect = canvas.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    async function stroke(points) {
      const px = points.map(([x, y]) => [rect.left + x * W, rect.top + y * H]);
      const [sx, sy] = px[0];
      const o = { bubbles:true, cancelable:true, view:window, clientX:sx, clientY:sy, button:0, buttons:1, pointerId:1, isPrimary:true, pointerType:'mouse' };
      canvas.dispatchEvent(new PointerEvent('pointerdown', o));
      canvas.setPointerCapture(1);
      for (let i = 1; i < px.length; i++) {
        const [x, y] = px[i];
        canvas.dispatchEvent(new PointerEvent('pointermove', { ...o, clientX:x, clientY:y }));
        await sleep(20);
      }
      const [ex, ey] = px[px.length - 1];
      canvas.dispatchEvent(new PointerEvent('pointerup', { ...o, clientX:ex, clientY:ey, buttons:0 }));
      canvas.releasePointerCapture(1);
      await sleep(80);
    }
    await stroke([[0.35, 0.30], [0.25, 0.50], [0.35, 0.70]]);
    await stroke([[0.25, 0.50], [0.75, 0.50]]);
    await stroke([[0.65, 0.30], [0.75, 0.50], [0.65, 0.70]]);
    return true;
  }

  // ── 9. THE CHAIN — with retry ──
  const TREE = [-3.5, 2, -3.5];
  const WATER = [2.5, 0.5, 7.5];
  const PEBBLE = [-1.3, 0.2, 7.5];
  const DOOR = [0, 2, 0];

  console.log('[chain] start');

  // 1. tree → stick h7
  if (!await step('tree→stick', () => click(...TREE), () => has('h7'))) return;
  console.log('[chain] stick ✓');

  // 2. stick on water → h7 gone
  await step('stick→water',
    () => { pick('h7'); setTimeout(() => click(...WATER), 100); },
    () => !has('h7'));

  // 3. pebble → rock n4
  if (!await step('pebble→rock', () => click(...PEBBLE), () => has('n4'))) return;
  console.log('[chain] rock ✓');

  // 4. rock on water → axe w8
  if (!await step('rock→water→axe',
    () => { pick('n4'); setTimeout(() => click(...WATER), 100); },
    () => has('w8'))) return;
  console.log('[chain] axe ✓');

  // 5. axe on tree → log b2
  if (!await step('axe→tree→log',
    () => { pick('w8'); setTimeout(() => click(...TREE), 100); },
    () => has('b2'))) return;
  console.log('[chain] log ✓');

  // 6. axe on water → brush g3
  if (!await step('axe→water→brush',
    () => { pick('w8'); setTimeout(() => click(...WATER), 100); },
    () => has('g3'))) return;
  console.log('[chain] brush ✓');

  // 7. log on water → door s5
  if (!await step('log→water→door',
    () => { pick('b2'); setTimeout(() => click(...WATER), 100); },
    () => has('s5'))) return;
  console.log('[chain] door ✓');

  // 8. place door → s5 gone
  await step('place door',
    () => { pick('s5'); setTimeout(() => click(...DOOR), 100); },
    () => !has('s5'));

  // 9. brush on door → draw panel opens
  if (!await step('brush→door→panel',
    () => { pick('g3'); setTimeout(() => click(...DOOR), 100); },
    () => !!document.querySelector('.z5t canvas'))) {
    console.error('[chain] draw panel never opened — abort');
    return;
  }
  console.log('[chain] draw panel ✓');

  // 10. draw arrow
  await sleep(300);
  await drawArrow();
  await sleep(1500);

  // 11. click door → hotel
  if (!await step('enter door',
    () => click(...DOOR),
    () => inS03(),
    { wait: 1500, tries: 5 })) {
    console.error('[chain] failed to enter hotel — abort');
    return;
  }
  console.log('[chain] in hotel ✓');

  console.log('DONE — in s18:', !!MI.get('s18'), '| in s03:', !!MI.get('s03'));
})();