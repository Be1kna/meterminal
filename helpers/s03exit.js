(function () {
  'use strict';
  if (typeof window._s03exitStop === 'function') window._s03exitStop();

  const TARGETS = ['03-k86cph', '03-ha533r', '03-qudknx'];
  const END_ROOM = '03-f4d99a';     // room with the exit door
  const HOTEL_ROOM = '03-ak7ahy';   // room after "МИ" is drawn
  const BRUSH = 'g3';
  const ROCK = 'n4';
  const REPLY_MS = 3600;            // min time from a click to the next action (counted from the click)
  const LATE_MS = 6000;            // a reply later than REPLY_MS is still waited for, up to this
  const MAX_CLICKS = 500;           // safety limit for the whole run

  let alive = true;
  const STOPPED = { stopped: true };
  const sleep = ms => new Promise(r => setTimeout(r, ms)).then(() => { if (!alive) throw STOPPED; });
  const fileName = s => String(s || '').split('/').pop().split('?')[0] || '—';
  const qsa = sel => Array.from(document.querySelectorAll(sel));
  const log = msg => console.log('[s03exit] ' + msg);

  async function waitFor(cond, timeout, every = 150) {
    const t0 = performance.now();
    for (;;) {
      if (cond()) return true;
      if (performance.now() - t0 >= timeout) return false;
      await sleep(every);
    }
  }

  // ── server replies: scene clicks go through fetch('/api/puzzle'), so hook
  //    fetch + XHR (like s03new) and keep the last view (bg = current room).
  //    Kept on window: the hook is installed once per page.
  const views = () => window.__s03exitViews || 0;      // replies that carried a view
  const resps = () => window.__s03exitResp || 0;       // replies from /api/puzzle
  const room = () => fileName(window.__s03exitLastView?.bg).split('.')[0].replace('—', '');
  (function hook() {
    if (window.__s03exitHook3) return;
    window.__s03exitHook3 = true;
    const note = (d, url) => {
      if (!d || typeof d !== 'object') return;
      if (String(url || '').includes('/api/puzzle')) window.__s03exitResp = resps() + 1;
      const v = d.view || (d.reply && d.reply.view);
      if (v && v.bg) { window.__s03exitLastView = v; window.__s03exitViews = views() + 1; }
    };
    const parse = t => { try { return JSON.parse(t); } catch { return null; } };
    const f0 = window.fetch;
    if (f0) window.fetch = function (...a) {
      const url = typeof a[0] === 'string' ? a[0] : a[0]?.url;
      return f0.apply(this, a).then(r => {
        r.clone().text().then(t => note(parse(t), url)).catch(() => {});
        return r;
      });
    };
    const open0 = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (m, url) {
      this.addEventListener('load', () => note(parse(this.responseText), url));
      return open0.apply(this, arguments);
    };
  })();

  // ── scene / inventory ──
  const inS03 = () => {
    const MI = window.MI;
    if (!MI) return false;
    return typeof MI.active === 'function' ? !!MI.active('s03') : !!MI.get?.('s03');
  };
  // the inventory button is the source of truth (MI.item.has may be missing)
  const has = k => !!document.querySelector(`#m47 .u5o[data-key="${k}"]`) || !!window.MI?.item?.has?.(k);
  const picked = () =>
    document.querySelector('#m47 .u5o.d3bu')?.dataset.key || window.MI?.item?.picked?.() || null;
  const pick = k => document.querySelector(`#m47 .u5o[data-key="${k}"]`)?.click();
  async function clearPick() {
    if (picked()) {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await sleep(80);
    }
  }
  const hasCaptcha = () => !!document.querySelector('.z4j, .z19, iframe[src*="challenges.cloudflare"], #turnstile-widget');
  async function noCaptcha() { while (hasCaptcha()) await sleep(400); }

  // ── doors (<img class="j5f"> in #x54c; the face overlay is a <canvas class="j5f">) ──
  function getDoors() {
    return qsa('#x54c img.j5f')
      .filter(e => !e.hidden && e.getBoundingClientRect().width > 0)
      .sort((a, b) => {
        const ar = a.getBoundingClientRect(), br = b.getBoundingClientRect();
        const ax = ar.left + ar.width / 2, bx = br.left + br.width / 2;
        return ax !== bx ? ax - bx : (ar.top + ar.height / 2) - (br.top + br.height / 2);
      });
  }
  const findDoor = name => getDoors().find(d => fileName(d.src).split('.')[0] === name);

  function dispatchClickAt(el, cx, cy) {
    const o = { bubbles: true, cancelable: true, view: window, clientX: cx, clientY: cy, button: 0, buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' };
    const o0 = Object.assign({}, o, { buttons: 0 });
    el.dispatchEvent(new PointerEvent('pointerdown', o));
    el.dispatchEvent(new MouseEvent('mousedown', o));
    el.dispatchEvent(new PointerEvent('pointerup', o0));
    el.dispatchEvent(new MouseEvent('mouseup', o0));
    el.dispatchEvent(new MouseEvent('click', o0));
  }
  function clickDoor(door) {
    const r = door.getBoundingClientRect();
    dispatchClickAt(door, r.left + r.width / 2, r.top + r.height / 2);
  }
  function clickFloor() {
    const cv = document.querySelector('#x54c canvas');
    if (!cv) return;
    const r = cv.getBoundingClientRect();
    for (let i = 0; i < 12; i++) {
      const cx = r.left + r.width * (0.15 + Math.random() * 0.7);
      const cy = r.top + r.height * (0.2 + Math.random() * 0.6);
      const el = document.elementFromPoint(cx, cy);
      if (!(el && el.closest && el.closest('.j5f'))) { dispatchClickAt(cv, cx, cy); return; }
    }
    dispatchClickAt(cv, r.left + r.width / 2, r.top + r.height * 0.75);
  }

  // click, then wait for the server reply with the new view and for the new
  // room's doors to replace the old ones. REPLY_MS is counted from the CLICK
  // (the next action is never earlier than click + REPLY_MS). A late reply is
  // not re-clicked: we keep waiting for it (up to LATE_MS), and the caller's
  // next click goes out right after it arrives. false = no reply at all
  // (the scene ignored the click).
  let clicks = 0;
  async function clickAndWait(fn) {
    if (++clicks > MAX_CLICKS) throw new Error('too many clicks');
    await noCaptcha();
    const v0 = views(), old = getDoors();
    const t0 = performance.now();
    fn();
    if (!await waitFor(() => views() > v0, LATE_MS)) return false;
    await waitFor(() => !old.length || !old[0].isConnected, 3000);
    const rest = REPLY_MS - (performance.now() - t0);
    await sleep(rest > 0 ? rest : 300);   // on time: pad to REPLY_MS; late: short layout settle
    return true;
  }
  async function onlyDoor() {
    await waitFor(() => getDoors().length > 0, 8000);
    return getDoors()[0] || null;
  }

  // ── drawing panel (zcpi2ayn.js: canvas 663x252) ──
  const drawCanvas = () => qsa('canvas').find(c => c.width === 663 && c.height === 252 && c.offsetParent !== null) || null;

  // "МИ" in the middle, strokes in 0..1 of the canvas, letters ~64% of its height
  function letterStrokes() {
    const y0 = 0.18, y1 = 0.82, w = 0.18;
    const mx = 0.28, ix = 0.54;                       // left edges of М and И
    return [
      [[mx, y1], [mx, y0], [mx + w / 2, y0 + (y1 - y0) * 0.62], [mx + w, y0], [mx + w, y1]],  // М
      [[ix, y0], [ix, y1], [ix + w, y0], [ix + w, y1]],                                        // И
    ];
  }
  // add intermediate points (the panel keeps a point only if it moved >2px)
  function densify(pts, rect) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      const n = Math.max(1, Math.ceil(Math.hypot((bx - ax) * rect.width, (by - ay) * rect.height) / 10));
      for (let k = 1; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]);
    }
    return out;
  }
  async function drawMI(canvas) {
    const rect = canvas.getBoundingClientRect();
    for (const stroke of letterStrokes()) {
      const px = densify(stroke, rect).map(([x, y]) => [rect.left + x * rect.width, rect.top + y * rect.height]);
      const [sx, sy] = px[0];
      const o = { bubbles: true, cancelable: true, view: window, clientX: sx, clientY: sy, button: 0, buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse' };
      canvas.dispatchEvent(new PointerEvent('pointerdown', o));
      for (let i = 1; i < px.length; i++) {
        canvas.dispatchEvent(new PointerEvent('pointermove', { ...o, clientX: px[i][0], clientY: px[i][1] }));
        await sleep(20);
      }
      const [ex, ey] = px[px.length - 1];
      canvas.dispatchEvent(new PointerEvent('pointerup', { ...o, clientX: ex, clientY: ey, buttons: 0 }));
      await sleep(150);   // the next stroke must start before the panel's 1s auto-send
    }
  }

  // ── the run ──
  function fail(msg) { log('failed: ' + msg); stop(); }

  async function run() {
    // 1. wait for the s03 scene
    await waitFor(inS03, Infinity, 500);
    log('started');
    await waitFor(() => getDoors().length > 0, 15000);

    // 2. doors 1..3 in order; no such door in the room -> click the floor
    for (let n = 0; n < TARGETS.length;) {
      await clearPick();
      const door = findDoor(TARGETS[n]);
      const ok = await clickAndWait(door ? () => clickDoor(door) : clickFloor);
      if (door && ok) { n++; log(`door ${n}/${TARGETS.length} clicked`); }
      else if (!ok) await sleep(300);
    }

    // 3. the finish room must be the exit room
    await waitFor(room, 4000);
    if (room() !== END_ROOM) return fail(`finish room is "${room() || '?'}", expected ${END_ROOM}`);
    log('exit door found');

    // 4. brush on the only door -> draw panel
    if (!has(BRUSH)) return fail(`no brush (${BRUSH}) in the inventory`);
    let cv = null;
    for (let t = 1; t <= 3 && !cv; t++) {
      const door = await onlyDoor();
      if (!door) continue;
      await noCaptcha();
      if (picked() !== BRUSH) { await clearPick(); pick(BRUSH); await sleep(150); }
      clickDoor(door);
      await waitFor(() => drawCanvas(), 4000);   // opens after the server accepted the item
      cv = drawCanvas();
    }
    if (!cv) return fail('the draw panel did not open');

    // 5. draw "МИ"; the panel sends it ~1s after the last stroke and closes
    await sleep(300);
    await drawMI(cv);
    if (!await waitFor(() => !drawCanvas(), 8000)) return fail('the draw panel did not close');
    log('"МИ" drawn');

    // 6. click the only door once again -> hotel room
    for (let t = 1; t <= 5 && room() !== HOTEL_ROOM; t++) {
      await clearPick();
      const door = await onlyDoor();
      if (door) await clickAndWait(() => clickDoor(door));
    }
    if (room() !== HOTEL_ROOM) return fail(`room is "${room() || '?'}", expected ${HOTEL_ROOM}`);
    log('hotel exited');

    // 7. the only door there -> leaves s03 and we have the rock
    const done = () => !inS03() && has(ROCK);
    for (let t = 1; t <= 5 && !done(); t++) {
      await clearPick();
      const door = await onlyDoor();
      if (door) { await noCaptcha(); clickDoor(door); }
      await waitFor(done, 8000);
    }
    if (!done()) return fail(`still in s03: ${inS03()}, rock (${ROCK}): ${has(ROCK)}`);
    log('completed');
    stop();
  }

  function stop() {
    alive = false;
    if (window._s03exitStop === stop) delete window._s03exitStop;
  }
  window._s03exitStop = stop;

  run().catch(e => { if (e !== STOPPED) console.error('[s03exit] error:', e); stop(); });
})();
