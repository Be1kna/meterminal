if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#j3g[hidden]{display:none!important}#j3g{position:fixed;inset:0;width:100vw;height:100dvh;z-index:2147483642;background:#020502;overflow:hidden;touch-action:none;user-select:none;pointer-events:auto}#s6a{display:block;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges}body.c5v{overflow:hidden!important}@media(max-width:700px){#j3g{height:100dvh;min-height:100vh}}"),
    document.head.append(e));
})(),
  (function () {
    "use strict";
    const e = document.getElementById("ymc"),
      t = document.getElementById("w35"),
      n = document.getElementById("a5u");
    if (!e || !t || !n) return;
    let i = [];
    const o =
        "012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*+-=/|<>アイウエオカキクケコ",
      a = document.createElement("div");
    ((a.id = "j3g"), (a.hidden = !0));
    const r = document.createElement("canvas");
    ((r.id = "s6a"), a.appendChild(r), document.body.appendChild(a));
    const c = r.getContext("2d", { alpha: !1 }),
      s = new Image();
    s.decoding = "async";
    let d = !1,
      l = "idle",
      h = 0,
      m = 0,
      u = 0,
      f = 0,
      g = 1,
      p = 15,
      w = [],
      y = 0,
      v = 0,
      b = 0,
      S = 0,
      M = !1,
      E = 0,
      x = 0;
    const T = new Set();
    function k(e, t) {
      const n = setTimeout(() => {
        (T.delete(n), e());
      }, t);
      return (T.add(n), n);
    }
    function A(e) {
      return Math.max(0, Math.min(1, e));
    }
    function R(e, t) {
      return e + Math.random() * (t - e);
    }
    function I() {
      const e = a.getBoundingClientRect();
      ((u = Math.max(1, e.width || innerWidth)),
        (f = Math.max(1, e.height || innerHeight)),
        (g = Math.min(devicePixelRatio || 1, 1.5)),
        (r.width = Math.round(u * g)),
        (r.height = Math.round(f * g)),
        c.setTransform(g, 0, 0, g, 0, 0),
        (c.imageSmoothingEnabled = !1),
        (p = u < 620 ? 12 : u < 1080 ? 15 : 18),
        (w = Array.from({ length: Math.ceil(u / p) + 2 }, () => ({
          y: R(-f, 0),
          speed: R(55, 165),
          len: Math.floor(R(10, 29)),
          seed: (9e4 * Math.random()) | 0,
        }))));
    }
    function L(e, t) {
      if (!s.complete || !s.naturalWidth || t <= 0) return;
      const n = Math.min(0.91 * u, 0.88 * f, 750),
        i = (u - n) / 2,
        a = (f - n) / 2,
        r = s.naturalWidth / 2,
        d = s.naturalHeight / 2,
        l = M ? S : 0;
      if (
        (c.save(),
        (c.globalAlpha = 0.98 * A(t)),
        (c.imageSmoothingEnabled = !1),
        t < 0.985)
      ) {
        c.beginPath();
        for (let e = 0; e < 28; e++) {
          const o = A(1.23 * (t - ((17 * e) % 13) / 65));
          o > 0 &&
            c.rect(i + (e * n) / 28 - 1, a + (1 - o) * n, n / 28 + 2, o * n);
        }
        c.clip();
      }
      if (
        (c.drawImage(s, (l % 2) * r, Math.floor(l / 2) * d, r, d, i, a, n, n),
        c.restore(),
        t > 0.3)
      ) {
        (c.save(),
          (c.globalAlpha = 0.12 * t),
          (c.font = "bold " + p + "px monospace"),
          (c.fillStyle = "#a0ffa6"));
        for (let t = 0; t < n / p; t += 2)
          c.fillText(
            o[(t + ((e / 130) | 0)) % 58],
            i + t * p,
            a + ((0.08 * e + 41 * t) % (n + 180)) - 90,
          );
        c.restore();
      }
    }
    function B(e) {
      if (!d) return;
      if (e - y < 26) return void (m = requestAnimationFrame(B));
      const t = y ? Math.min(0.08, (e - y) / 1e3) : 0;
      if (
        ((y = e),
        (c.fillStyle = "#020502"),
        c.fillRect(0, 0, u, f),
        (function (e, t, n) {
          ((c.textAlign = "left"),
            (c.textBaseline = "top"),
            (c.font = "bold " + p + "px monospace"));
          for (let i = 0; i < w.length; i++) {
            const a = w[i];
            ((a.y += a.speed * e * (n ? 2.7 : 1)),
              a.y - a.len * p > f &&
                ((a.y = R(20 * -p, 0)),
                (a.speed = R(55, 165)),
                (a.len = Math.floor(R(10, 29))),
                (a.seed = (9e4 * Math.random()) | 0)));
            for (let e = 0; e < a.len; e++) {
              const n = a.y - e * p;
              if (n < -p || n > f) continue;
              const r = 1 - e / a.len;
              ((c.fillStyle =
                0 === e
                  ? "#c4ffb5"
                  : e < 3
                    ? "rgba(111,255,130," + 0.89 * r + ")"
                    : "rgba(18,195,61," + 0.6 * r + ")"),
                c.fillText(
                  o[
                    (a.seed + 13 * i + 17 * e + ((t / (105 + 7 * e)) | 0)) % 58
                  ],
                  i * p,
                  n,
                ));
            }
          }
        })(t, e, "disintegrating" === l),
        "forming" === l && L(e, A((e - h) / 4e3)),
        "speaking" === l &&
          (M
            ? ((S =
                Math.abs(
                  Math.floor(e / 145) + Math.floor(2 * Math.sin(e / 240)),
                ) % 4),
              e - E < 110 && (S = 2))
            : (S = 0),
          L(e, 1)),
        "disintegrating" === l)
      ) {
        const t = A((e - h) / 1800);
        (L(e, 1 - t), (c.fillStyle = "rgba(30,255,75," + 0.22 * t + ")"));
        for (let e = 0; e < 65 * t; e++)
          c.fillRect(0, 0 | R(0, f), u, 0 | R(1, 4));
      }
      m = requestAnimationFrame(B);
    }
    function U() {
      (b++, clearTimeout(x), (x = 0), (M = !1), (S = 0));
      try {
        window.speechSynthesis?.cancel();
      } catch (e) {}
    }
    function C() {
      if (!d || "speaking" !== l) return;
      if (v >= i.length)
        return void (
          d &&
          "speaking" === l &&
          (U(), (l = "disintegrating"), (h = performance.now()), k(F, 1900))
        );
      const e = i[v++],
        t = ++b;
      ((M = !0), (S = 1), (E = 0));
      let n = !1;
      const o = () => {
          !n &&
            d &&
            "speaking" === l &&
            t === b &&
            ((n = !0), clearTimeout(x), (x = 0), (M = !1), (S = 0), k(C, 620));
        },
        a = Math.max(3e3, Math.min(8500, 160 * e.length));
      if (
        ((x = setTimeout(() => {
          try {
            window.speechSynthesis?.cancel();
          } catch (e) {}
          o();
        }, a + 2500)),
        !("speechSynthesis" in window) ||
          !("SpeechSynthesisUtterance" in window))
      )
        return (clearTimeout(x), void (x = setTimeout(o, a)));
      try {
        const i = new SpeechSynthesisUtterance(e);
        ((i.lang = "ru-RU"), (i.rate = 0.88), (i.pitch = 0.82), (i.volume = 1));
        const a = window.speechSynthesis
            .getVoices()
            .filter((e) => /^ru(?:-|$)/i.test(e.lang || "")),
          r =
            a.find((e) =>
              /female|жен|milena|irina|elena|anna|google русский/i.test(e.name),
            ) ||
            a.find((e) => e.localService) ||
            a[0];
        (r && (i.voice = r),
          (i.onstart = () => {
            t === b && (M = !0);
          }),
          (i.onboundary = () => {
            t === b && (E = performance.now());
          }),
          (i.onend = o),
          (i.onerror = () => {
            t !== b || n || (clearTimeout(x), (x = setTimeout(o, 1800)));
          }),
          window.speechSynthesis.speak(i));
      } catch (e) {
        (clearTimeout(x), (x = setTimeout(o, a)));
      }
    }
    function F() {
      d &&
        ((d = !1),
        (l = "error"),
        cancelAnimationFrame(m),
        U(),
        (c.fillStyle = "#000"),
        c.fillRect(0, 0, u, f),
        (a.hidden = !0),
        document.body.classList.remove("c5v"),
        (t.value = ""),
        e.dispatchEvent(new Event("submit", { bubbles: !0, cancelable: !0 })),
        (t.value = ""),
        k(() => location.reload(), 2150));
    }
    function j(e) {
      d &&
        (("keydown" === e.type && "Enter" !== e.key) ||
          (e.preventDefault(), e.stopImmediatePropagation()));
    }
    (document.addEventListener("mi:unlock", (e) => {
      if ("s04" !== e.detail?.scene) return;
      const n = e.detail?.data?.lines;
      Array.isArray(n) &&
        4 === n.length &&
        !n.some((e) => "string" != typeof e || e.length > 180) &&
        ((i = n),
        (function () {
          if (!d) {
            ((d = !0),
              (l = "rain"),
              (h = performance.now()),
              (y = 0),
              (v = 0),
              (S = 0),
              (M = !1),
              (s.src = "/api/asset/04-a"),
              (t.value = ""),
              t.blur(),
              delete document.body.dataset.miRgb,
              document
                .querySelectorAll(".w1v")
                .forEach((e) => e.classList.remove("nza")),
              document.body.classList.add("c5v"),
              (a.hidden = !1),
              I(),
              document.dispatchEvent(new Event("u3")));
            try {
              if (
                "speechSynthesis" in window &&
                "SpeechSynthesisUtterance" in window
              ) {
                window.speechSynthesis.cancel();
                const e = new SpeechSynthesisUtterance(" ");
                ((e.lang = "ru-RU"),
                  (e.volume = 0),
                  window.speechSynthesis.speak(e));
              }
            } catch (e) {}
            ((m = requestAnimationFrame(B)),
              k(() => {
                d && ((l = "forming"), (h = performance.now()));
              }, 2e3),
              k(() => {
                d && ((l = "speaking"), (h = performance.now()), C());
              }, 6e3));
          }
        })());
    }),
      window.addEventListener("keydown", j, !0),
      window.addEventListener("submit", j, !0),
      window.addEventListener(
        "resize",
        () => {
          d && I();
        },
        { passive: !0 },
      ));
  })());
