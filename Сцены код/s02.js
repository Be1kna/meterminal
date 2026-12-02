if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const t = document.createElement("style");
  ((t.textContent =
    "#k5fz{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483645;pointer-events:none;display:none;image-rendering:pixelated;image-rendering:crisp-edges}body.l63 #k5fz{display:block}#h24{position:fixed;inset:0;z-index:2147483646;background:#000;display:none;pointer-events:none}body.s1r #h24{display:block;pointer-events:auto}body.l63 .k2v{animation:u4 .34s steps(7) 1}@keyframes u4{0%{transform:none}15%{transform:translate(-7px,5px)}35%{transform:translate(6px,-4px)}55%{transform:translate(-4px,2px)}75%{transform:translate(2px,-1px)}100%{transform:none}}"),
    document.head.append(t));
})(),
  (function () {
    "use strict";
    const t = document.createElement("canvas");
    ((t.id = "k5fz"), document.body.appendChild(t));
    const n = document.createElement("div");
    ((n.id = "h24"), document.body.appendChild(n));
    const a = [
      [176, 18, 24, 140],
      [156, 10, 18, 200],
      [128, 5, 13, 236],
      [101, 2, 10, 252],
      [80, 0, 8, 255],
      [60, 0, 6, 255],
    ];
    let o = !1;
    function e(t, n) {
      return t + Math.random() * (n - t);
    }
    function i() {
      return (
        (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2
      );
    }
    window.MI_CORE?.scene("s02", {
      close: function (n) {
        !o &&
          n &&
          n.live() &&
          ((o = !0),
          window.setTimeout(function () {
            n.live() &&
              (function (n) {
                const o = Math.max(
                    2,
                    Math.round(
                      Math.min(window.innerWidth, window.innerHeight) / 210,
                    ),
                  ),
                  r = Math.max(1, Math.ceil(window.innerWidth / o)),
                  h = Math.max(1, Math.ceil(window.innerHeight / o));
                ((t.width = r), (t.height = h));
                const s = t.getContext("2d"),
                  c = s.createImageData(r, h),
                  d = c.data,
                  M = new Float32Array(r * h),
                  l = new Float32Array(r * h),
                  m = new Uint8Array(r * h);
                for (let t = 0; t < l.length; t++) l[t] = Math.random() - 0.5;
                const f = Math.min(r, h),
                  u = Math.max(r, h),
                  p = document.querySelector(".k2v"),
                  x = p ? p.getBoundingClientRect() : null,
                  w =
                    x && x.width
                      ? (x.left + x.width / 2) / window.innerWidth
                      : 0.5,
                  g =
                    x && x.height
                      ? (x.top + 0.55 * x.height) / window.innerHeight
                      : 0.42,
                  y = r * Math.min(0.8, Math.max(0.2, w + e(-0.08, 0.08))),
                  b = h * Math.min(0.75, Math.max(0.2, g + e(-0.05, 0.05))),
                  v = [],
                  k = [];
                function I(t, n, a, o, e, i, r) {
                  v.push({ x: t, y: n, r: a, s: o, a: e, m: i, d: r });
                }
                for (let t = 0; t < 40; t++) {
                  const t = Math.random() * Math.PI * 2,
                    n = Math.abs(i()) * f * 0.11;
                  I(
                    y + Math.cos(t) * n,
                    b + Math.sin(t) * n * 0.85,
                    f * e(0.025, 0.085),
                    1,
                    0,
                    e(0.6, 1),
                    0,
                  );
                }
                const C = 64 + ((20 * Math.random()) | 0);
                for (let t = 0; t < C; t++) {
                  const t = Math.random() * Math.PI * 2,
                    n = u * (0.12 + 0.62 * Math.pow(Math.random(), 1.6)),
                    a = 3 + ((8 * Math.random()) | 0),
                    o = Math.random() < 0.35;
                  for (let r = 0; r < a; r++) {
                    const h = (r + e(0.2, 1)) / a,
                      s = 0.06 * f + h * n,
                      c =
                        f * (o ? 0.03 : 0.018) * (1 - 0.72 * h) * e(0.55, 1.25),
                      d = y + Math.cos(t) * s + i() * f * 0.012,
                      M = b + Math.sin(t) * s + i() * f * 0.012;
                    if (
                      (I(
                        d,
                        M,
                        Math.max(0.6, c),
                        1 + h * e(1.2, 3),
                        t,
                        e(0.55, 0.95),
                        s,
                      ),
                      c > 1.4 && Math.random() < 0.7)
                    )
                      for (let n = 1; n <= 3; n++)
                        I(
                          d + Math.cos(t) * c * (1 + 0.9 * n),
                          M + Math.sin(t) * c * (1 + 0.9 * n),
                          Math.max(0.5, c * (0.55 - 0.13 * n)),
                          1.4,
                          t,
                          0.6,
                          s + c * n,
                        );
                    o &&
                      r < 2 &&
                      c > 2.2 &&
                      Math.random() < 0.3 &&
                      k.push({ x: d, y: M + 0.6 * c, r: c, d: s });
                  }
                }
                for (let t = 0; t < 420; t++) {
                  const t = Math.random() * Math.PI * 2,
                    n = 0.05 * f + 0.75 * u * Math.pow(Math.random(), 1.8);
                  I(
                    y + Math.cos(t) * n,
                    b + Math.sin(t) * n,
                    e(0.45, 1.6) * (1 - (n / u) * 0.5),
                    e(1, 2.2),
                    t,
                    e(0.45, 0.85),
                    n,
                  );
                }
                for (let t = 0; t < 1100; t++) {
                  const t = Math.random() * Math.PI * 2,
                    n = Math.abs(i()) * f * 0.42;
                  I(
                    y + Math.cos(t) * n,
                    b + Math.sin(t) * n,
                    e(0.35, 0.7),
                    1,
                    0,
                    e(0.15, 0.45),
                    n,
                  );
                }
                for (let t = 0; t < 6; t++) {
                  const t = Math.random() * Math.PI * 2,
                    n = Math.abs(i()) * f * 0.07;
                  k.push({
                    x: y + Math.cos(t) * n * 1.4,
                    y: b + 0.03 * f + Math.abs(Math.sin(t)) * n,
                    r: f * e(0.016, 0.03),
                    d: 0,
                  });
                }
                (k.sort(function (t, n) {
                  return n.r - t.r;
                }),
                  (k.length = Math.min(k.length, 16)),
                  k.forEach(function (t) {
                    ((t.w = Math.max(0.7, Math.min(2.2, t.r * e(0.22, 0.42)))),
                      (t.len = h * e(0.06, 0.5) * Math.min(1.2, t.w / 1.2)),
                      (t.t = e(120, 420)),
                      (t.tau = e(450, 1300)),
                      (t.ph = 9 * Math.random()),
                      (t.k = e(0.025, 0.06)),
                      (t.stops = [e(0.25, 0.45), e(0.55, 0.8)]));
                  }),
                  v.forEach(function (t) {
                    t.g = t.d > 0.2 * f && t.r >= 2.2 && Math.random() < 0.6;
                  }));
                for (let t = 0; t < 2; t++)
                  v.push({
                    x: y + e(-0.04, 0.02) * f,
                    y: b - e(0.02, 0.05) * f,
                    r: f * e(0.035, 0.05),
                    s: 1.3,
                    a: e(-0.6, 0.6),
                    m: 0.2,
                    d: 0,
                    g: !0,
                  });
                const E = v.reduce(function (t, n) {
                  return Math.max(t, n.d);
                }, 1);
                function z(t, n, a, o, e, i) {
                  const s = Math.max(a, o);
                  if (s < 0.75) {
                    const a = 0 | t,
                      o = 0 | n;
                    return void (
                      a >= 0 &&
                      o >= 0 &&
                      a < r &&
                      o < h &&
                      (M[o * r + a] += 0.9 * i)
                    );
                  }
                  const c = Math.cos(e),
                    d = Math.sin(e),
                    l = Math.max(0, Math.floor(t - s)),
                    m = Math.min(r - 1, Math.ceil(t + s)),
                    f = Math.max(0, Math.floor(n - s)),
                    u = Math.min(h - 1, Math.ceil(n + s));
                  for (let e = f; e <= u; e++)
                    for (let h = l; h <= m; h++) {
                      const s = h + 0.5 - t,
                        l = e + 0.5 - n,
                        m = (s * c + l * d) / a,
                        f = (l * c - s * d) / o,
                        u = m * m + f * f;
                      u < 1 && (M[e * r + h] += i * Math.sqrt(1 - u));
                    }
                }
                function A(t, n, a) {
                  const o = Math.max(0, Math.floor(t - a)),
                    e = Math.min(r - 1, Math.floor(t + a)),
                    i = Math.max(0, Math.floor(n - a)),
                    s = Math.min(h - 1, Math.floor(n + a));
                  for (let h = i; h <= s; h++)
                    for (let i = o; i <= e; i++) {
                      const o = i + 0.5 - t,
                        e = h + 0.5 - n;
                      o * o + e * e <= a * a + 0.3 && (m[h * r + i] = 1);
                    }
                }
                function P(t, n) {
                  if (n < t.t) return 0;
                  let a = 1 - Math.exp(-(n - t.t) / t.tau);
                  return (
                    a > t.stops[0] && a < t.stops[0] + 0.08 && (a = t.stops[0]),
                    a > t.stops[1] && a < t.stops[1] + 0.06 && (a = t.stops[1]),
                    t.len * a
                  );
                }
                function R(t) {
                  (M.fill(0), m.fill(0));
                  const n = (1 - Math.pow(1 - Math.min(1, t / 150), 3)) * E;
                  for (const t of v) {
                    if (t.d > n) continue;
                    const a = Math.min(1, 0.35 + (n - t.d) / (0.18 * E)),
                      o = t.r * a;
                    (z(t.x, t.y, o * t.s, o, t.a, t.m),
                      t.g &&
                        A(
                          t.x - 0.4 * o,
                          t.y - 0.45 * o,
                          Math.max(0.55, 0.16 * o),
                        ));
                  }
                  for (const a of k) {
                    if (a.d > n) continue;
                    const o = P(a, t);
                    if (o <= 0) continue;
                    for (let t = 0; t <= o; t += 0.5) {
                      const n = a.x + 0.9 * Math.sin(t * a.k + a.ph),
                        o = 1 - (0.35 * t) / (a.len + 1);
                      z(n, a.y + t, a.w * o, a.w * o, 0, 0.75);
                    }
                    const e = a.x + 0.9 * Math.sin(o * a.k + a.ph);
                    (z(e, a.y + o + 0.4 * a.w, 1.25 * a.w, 1.5 * a.w, 0, 0.9),
                      a.w >= 1.2 && A(e - 0.5 * a.w, a.y + o, 0.6));
                  }
                }
                function S(t) {
                  return 1 - Math.exp(-1.4 * t);
                }
                function q(t) {
                  const n = 0.15,
                    o = a.length - 1;
                  for (let t = 0; t < h; t++)
                    for (let e = 0; e < r; e++) {
                      const i = t * r + e,
                        s = S(M[i]),
                        c = 4 * i,
                        f = n + 0.06 * l[i];
                      if (s < f) {
                        d[c + 3] = 0;
                        continue;
                      }
                      const u = t > 0 ? S(M[i - r]) : 0,
                        p = e > 0 ? S(M[i - 1]) : 0,
                        x = t < h - 1 ? S(M[i + r]) : 0,
                        w = e < r - 1 ? S(M[i + 1]) : 0;
                      let g;
                      if (u < f || p < f || x < f || w < f)
                        g = s > 0.4 ? [70, 0, 7, 255] : [104, 3, 11, 205];
                      else if (m[i] && s > 0.45)
                        g = s > 0.6 ? [228, 128, 124, 255] : [196, 62, 62, 255];
                      else {
                        const t = Math.min(
                          o,
                          Math.max(
                            0,
                            Math.floor(((s - n) / 0.85) * (o + 1) + 0.5 * l[i]),
                          ),
                        );
                        g = a[t];
                        const e = s - (x + w) / 2;
                        s - (u + p) / 2 > 0.09 && s > 0.35
                          ? (g = [
                              Math.min(255, g[0] + 30),
                              g[1] + 4,
                              g[2] + 4,
                              g[3],
                            ])
                          : e > 0.09 &&
                            (g = [Math.max(36, g[0] - 24), 0, g[2], g[3]]);
                      }
                      ((d[c] = g[0]),
                        (d[c + 1] = g[1]),
                        (d[c + 2] = g[2]),
                        (d[c + 3] = g[3]));
                    }
                  (s.putImageData(c, 0, 0),
                    t < 90 &&
                      ((s.fillStyle =
                        "rgba(150,0,8," + 0.42 * (1 - t / 90) + ")"),
                      s.fillRect(0, 0, r, h)));
                  const e = Math.min(0.3, (t / 1850) * 0.3);
                  if (e > 0) {
                    const t = s.createRadialGradient(
                      r / 2,
                      h / 2,
                      0.2 * f,
                      r / 2,
                      h / 2,
                      0.75 * u,
                    );
                    (t.addColorStop(0, "rgba(12,0,1,0)"),
                      t.addColorStop(1, "rgba(12,0,1," + e + ")"),
                      (s.fillStyle = t),
                      s.fillRect(0, 0, r, h));
                  }
                }
                const F = performance.now();
                (document.body.classList.add("l63"),
                  R(0),
                  q(0),
                  requestAnimationFrame(function t(a) {
                    if (!n.live()) return;
                    const o = a - F;
                    if (o >= 1850)
                      return (
                        document.body.classList.add("s1r"),
                        void n.stop()
                      );
                    (R(o), q(o), requestAnimationFrame(t));
                  }));
              })(n);
          }, 410));
      },
    });
  })());
