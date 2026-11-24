if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const t = document.createElement("style");
  ((t.textContent =
    "#u3r{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:99996;pointer-events:none;display:none;image-rendering:pixelated;image-rendering:crisp-edges}body.q4y #u3r{display:block}#e5aw{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;background:#000;z-index:100000;display:none;touch-action:none}body.d4m #e5aw{display:block;background:#000 url(/api/asset/08-a) center center/cover no-repeat}body.d4m{background:#000!important;overflow:hidden!important}body.d4m::after{display:none}"),
    document.head.append(t));
})(),
  (() => {
    "use strict";
    const t = window.MI_CORE;
    if (!t) return;
    const {
        $: e,
        input: n,
        facectx: a,
        miAmbientStop: o,
        stopMiSpeech: r,
        miRememberAction: c,
        hideCalcResult: i,
      } = t,
      l = document.createElement("canvas");
    l.id = "u3r";
    const h = document.createElement("div");
    ((h.id = "e5aw"), e("a5u").before(l, h));
    let d = 0,
      s = null,
      m = null;
    const u = e("u3r"),
      f = u.getContext("2d", { alpha: !0 }),
      p = document.createElement("canvas");
    ((p.width = 224), (p.height = 160));
    const g = p.getContext("2d", { alpha: !1 }),
      M = g.createImageData(p.width, p.height);
    let w = 0;
    function y(t) {
      return Math.min(1, Math.max(0, t));
    }
    function b(n) {
      if (!t.u19 || t.u20) return;
      const a = (n - d) / 1e3;
      if (a >= 5) return void v();
      const o = y((a - 0.72) / 4.02),
        r = o * o * (3 - 2 * o),
        c = y(a / 5);
      if (n - w < 37) return;
      ((w = n),
        (function () {
          const t = window.innerWidth,
            e = window.innerHeight,
            n = Math.min(window.devicePixelRatio || 1, 1.2);
          ((u.width === Math.ceil(t * n) && u.height === Math.ceil(e * n)) ||
            ((u.width = Math.ceil(t * n)), (u.height = Math.ceil(e * n))),
            f.setTransform(n, 0, 0, n, 0, 0),
            (f.imageSmoothingEnabled = !1));
        })());
      const i = f,
        l = window.innerWidth,
        h = window.innerHeight;
      i.clearRect(0, 0, l, h);
      const s = e("f22").getBoundingClientRect();
      i.save();
      const m = (function (t, e, n, a, o, r) {
        const c = 22 * n,
          i = e.left * (1 - n) - 28 * n,
          l = e.right + (a - e.right) * n + 28 * n,
          h = e.top * (1 - n) - 28 * n,
          d = e.bottom + (o - e.bottom) * n + 28 * n,
          s = (t) =>
            0.54 * Math.sin(0.137 * t + 15 * r) +
            0.23 * Math.sin(0.79 * t - 19 * r) +
            0.23 * Math.sin(0.23 * t + 8 * r);
        (t.beginPath(), t.moveTo(i, h));
        for (let e = i; e <= l; e += 22) t.lineTo(e, h + s(e) * c);
        t.lineTo(l, h);
        for (let e = h; e <= d; e += 22) t.lineTo(l + s(e + 70) * c, e);
        t.lineTo(l, d);
        for (let e = l; e >= i; e -= 22) t.lineTo(e, d + s(e + 170) * c);
        t.lineTo(i, d);
        for (let e = d; e >= h; e -= 22) t.lineTo(i + s(e + 260) * c, e);
        return (t.closePath(), { left: i, right: l, top: h, bottom: d });
      })(i, s, r, l, h, a);
      (i.clip(),
        (function (t) {
          const e = M.data,
            n = M.width,
            a = M.height,
            o = Math.floor(Math.random() * a);
          for (let r = 0; r < a; r++) {
            const a = Math.abs(r - o) < 4 ? 46 : 0,
              c = Math.random() < 0.045 * t ? 75 : 0;
            for (let o = 0; o < n; o++) {
              const i = 4 * (r * n + o),
                l = Math.random(),
                h = Math.floor(6 + l * l * 210 + a + c),
                d = Math.random() < 0.027 * t ? 37 : 0;
              ((e[i] = Math.min(255, h)),
                (e[i + 1] = Math.min(255, h + d)),
                (e[i + 2] = Math.min(255, h + Math.floor(0.65 * d))),
                (e[i + 3] = 255));
            }
          }
          g.putImageData(M, 0, 0);
        })(c),
        (i.globalAlpha = 0.78 + 0.22 * c),
        i.drawImage(p, 0, 0, l, h),
        (i.globalAlpha = 1));
      const b = 4 + Math.floor(28 * c);
      for (let t = 0; t < b; t++) {
        const t = m.top + Math.random() * Math.max(1, m.bottom - m.top),
          e = 1 + Math.random() * (16 * c + 2);
        ((i.fillStyle =
          Math.random() < 0.6 ? "rgba(0,0,0,.78)" : "rgba(225,246,235,.48)"),
          i.fillRect(m.left, t, Math.max(0, m.right - m.left), e));
      }
      for (let t = 0; t < 2 + Math.floor(11 * c); t++) {
        const e = m.top + Math.random() * (m.bottom - m.top),
          n = m.left + Math.random() * (m.right - m.left),
          a = (40 + 170 * Math.random()) * (0.4 + c);
        ((i.fillStyle = t % 2 ? "rgba(186,209,200,.65)" : "rgba(0,0,0,.8)"),
          i.fillRect(n, e, a, 2 + Math.floor(7 * Math.random())));
      }
      if ((i.restore(), o > 0)) {
        const t = 4 + Math.floor(55 * o);
        for (let e = 0; e < t; e++) {
          const t = Math.floor(4 * Math.random()),
            e = (0.2 + 0.85 * Math.random()) * o;
          let n, a, r, c;
          (0 === t
            ? ((n = s.left - Math.random() * s.left * e),
              (a = s.top + Math.random() * s.height),
              (r = 4 + 34 * Math.random()),
              (c = 1 + 6 * Math.random()))
            : 1 === t
              ? ((n = s.right),
                (a = s.top + Math.random() * s.height),
                (r = (l - s.right) * e),
                (c = 1 + 5 * Math.random()))
              : 2 === t
                ? ((n = s.left + Math.random() * s.width),
                  (a = s.top - Math.random() * s.top * e),
                  (r = 1 + 7 * Math.random()),
                  (c = 4 + 45 * Math.random()))
                : ((n = s.left + Math.random() * s.width),
                  (a = s.bottom),
                  (r = 1 + 10 * Math.random()),
                  (c = (h - s.bottom) * e)),
            (i.fillStyle =
              Math.random() < 0.65
                ? "rgba(185,209,195,.45)"
                : "rgba(11,17,15,.85)"),
            i.fillRect(
              Math.floor(n),
              Math.floor(a),
              Math.max(1, Math.floor(r)),
              Math.max(1, Math.floor(c)),
            ));
        }
      }
    }
    function v() {
      if (
        !t.u20 &&
        ((t.u20 = !0),
        (t.u19 = !1),
        document.body.classList.remove("q4y"),
        document.body.classList.add("d4m"),
        f.clearRect(0, 0, u.width, u.height),
        s)
      ) {
        const t = s;
        ((s = null), clearInterval(t.crackleTimer));
        try {
          (t.source.stop(), t.howl.stop(), t.trem.stop());
        } catch (t) {}
        try {
          t.ac.close().catch(() => {});
        } catch (t) {}
      }
    }
    (t.scene("s08", {
      frame(e) {
        t.u19 && b(e);
      },
      cancel() {
        if (
          (t.u19 || t.u20) &&
          ((t.u19 = !1),
          (t.u20 = !1),
          clearTimeout(m),
          (m = null),
          document.body.classList.remove("q4y", "d4m"),
          f.clearRect(0, 0, u.width, u.height),
          s)
        ) {
          const t = s;
          ((s = null), clearInterval(t.crackleTimer));
          try {
            (t.source.stop(), t.howl.stop(), t.trem.stop());
          } catch (t) {}
          try {
            t.ac.close().catch(() => {});
          } catch (t) {}
        }
      },
    }),
      document.addEventListener("mi:unlock", (e) => {
        const a = e.detail || {};
        (a.data,
          "s08" !== a.scene ||
            t.u13 ||
            t.busy() ||
            (t.miRememberAction(),
            i(),
            t.u19 ||
              t.u20 ||
              t.u13 ||
              t.unlocked ||
              t.showingError ||
              t.u21 ||
              ((t.u19 = !0),
              o(),
              (n.value = ""),
              n.blur(),
              t.speechActive && r(),
              (d = performance.now()),
              (w = 0),
              document.body.classList.add("q4y"),
              (function () {
                try {
                  const e = window.AudioContext || window.webkitAudioContext;
                  if (!e) return;
                  const n = new e();
                  n.resume().catch(() => {});
                  const a = n.createGain();
                  (a.gain.setValueAtTime(0.007, n.currentTime),
                    a.gain.exponentialRampToValueAtTime(
                      0.19,
                      n.currentTime + 4.85,
                    ),
                    a.connect(n.destination));
                  const o = n.createDynamicsCompressor();
                  ((o.threshold.value = -18),
                    (o.ratio.value = 5),
                    (o.attack.value = 0.006),
                    (o.release.value = 0.18),
                    o.connect(a));
                  const r = n.createBuffer(1, 2 * n.sampleRate, n.sampleRate),
                    c = r.getChannelData(0);
                  for (let t = 0; t < c.length; t++)
                    c[t] = 2 * Math.random() - 1;
                  const i = n.createBufferSource();
                  ((i.buffer = r), (i.loop = !0));
                  const l = n.createBiquadFilter();
                  ((l.type = "bandpass"),
                    (l.frequency.value = 660),
                    (l.Q.value = 0.4));
                  const h = n.createBiquadFilter();
                  ((h.type = "highpass"), (h.frequency.value = 1500));
                  const m = n.createGain();
                  m.gain.value = 0.66;
                  const u = n.createGain();
                  ((u.gain.value = 0.3),
                    i.connect(l),
                    l.connect(m),
                    m.connect(o),
                    i.connect(h),
                    h.connect(u),
                    u.connect(o),
                    l.frequency.setValueAtTime(450, n.currentTime),
                    l.frequency.exponentialRampToValueAtTime(
                      1600,
                      n.currentTime + 4.8,
                    ),
                    i.start());
                  const f = n.createOscillator(),
                    p = n.createGain();
                  ((f.type = "sawtooth"),
                    f.frequency.setValueAtTime(45, n.currentTime),
                    f.frequency.exponentialRampToValueAtTime(
                      150,
                      n.currentTime + 4.7,
                    ),
                    (p.gain.value = 0.036),
                    f.connect(p),
                    p.connect(o),
                    f.start());
                  const g = n.createOscillator(),
                    M = n.createGain();
                  ((g.type = "sine"),
                    (g.frequency.value = 7),
                    (M.gain.value = 170),
                    g.connect(M),
                    M.connect(l.frequency),
                    g.start());
                  const w = window.setInterval(() => {
                    if (!t.u19 || t.u20 || "closed" === n.state) return;
                    const e = y((performance.now() - d) / 5e3);
                    if (Math.random() > 0.21 + 0.71 * e) return;
                    const a = n.createBuffer(
                        1,
                        Math.ceil(0.034 * n.sampleRate),
                        n.sampleRate,
                      ),
                      r = a.getChannelData(0);
                    for (let t = 0; t < r.length; t++)
                      r[t] =
                        (2 * Math.random() - 1) * Math.pow(1 - t / r.length, 3);
                    const c = n.createBufferSource(),
                      i = n.createGain();
                    ((c.buffer = a),
                      (i.gain.value = 0.2 + 0.6 * e),
                      c.connect(i),
                      i.connect(o),
                      c.start(),
                      (c.onended = () => {
                        try {
                          (c.disconnect(), i.disconnect());
                        } catch (t) {}
                      }));
                  }, 45);
                  s = { ac: n, source: i, howl: f, trem: g, crackleTimer: w };
                } catch (t) {}
              })(),
              b(performance.now()),
              (m = window.setTimeout(() => {
                ((m = null), t.u19 && v());
              }, 5e3)))));
      }));
  })());
