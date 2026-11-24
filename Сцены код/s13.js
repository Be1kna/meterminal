if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#odb.o1n{width:auto;height:min(79%,395px);max-width:87%;aspect-ratio:375/685;margin:0 auto 6px;flex:none;filter:drop-shadow(0 0 5px #e4f4f012)}#odb.o1n #nzt{display:block;width:auto;max-width:100%;height:100%;aspect-ratio:375/685;image-rendering:pixelated;object-fit:contain}@media(max-width:700px){#odb.o1n{height:min(76%,315px);width:auto;max-width:87%;margin:0 auto 7px}}body[data-mi-rgb] #odb.o1n{filter:drop-shadow(0 0 5px #e4f4f012) drop-shadow(0 0 7px color-mix(in srgb,var(--mi-rgb-accent),transparent 60%))}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const {
        $: t,
        input: n,
        face: o,
        render: a,
        sceneUi: i,
        drawNameLabel: c,
        hideCalcResult: r,
      } = e,
      d = new Image();
    d.onload = () => {
      e.u13 && a();
    };
    const l = new Image();
    l.onload = () => {
      e.u13 && "idle" === u && a();
    };
    const s = new Image();
    s.onload = () => {
      e.u13 && "greeting" === u && a();
    };
    let u = "idle",
      m = null,
      h = performance.now();
    const p = {
      L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
      o: ["00000", "00000", "01110", "10001", "10001", "01110", "00000"],
      l: ["00110", "00010", "00010", "00010", "00010", "00010", "00111"],
      w: ["00000", "00000", "10001", "10001", "10101", "11011", "10001"],
      k: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
      a: ["00000", "00000", "01110", "00001", "01111", "10001", "01111"],
    };
    function g(e, t, n, o, a, i, c, r) {
      const d = 625 / r,
        l = Math.round(e.canvas.width / 2 - i * d),
        s = Math.round(666 - c * d);
      e.drawImage(t, n * o, 0, o, a, l, s, o * d, a * d);
    }
    function w() {
      (null !== m && clearTimeout(m), (m = null));
    }
    function f(t, n = 0) {
      (w(),
        (u = t),
        (h = performance.now()),
        e.u13 && !e.u24 && a(),
        n > 0 &&
          (m = window.setTimeout(() => {
            ((m = null),
              (u = "idle"),
              (h = performance.now()),
              e.u13 && !e.u24 && a());
          }, n)));
    }
    (e.scene("s13", {
      portrait: function (e, t) {
        const n = t || performance.now();
        (e.clearRect(0, 0, e.canvas.width, e.canvas.height),
          (e.imageSmoothingEnabled = !1));
        const o = Math.max(0, n - h);
        if ("greeting" === u && s.complete && s.naturalWidth) {
          const t = Math.min(5, Math.floor(o / 180));
          g(e, s, t, 112, 213, 64.5, 204, 201);
        } else if ("thinking" === u && d.complete && d.naturalWidth) {
          const t = Math.floor(o / 420) % 6;
          g(e, d, t, 335, 685, 163, 625, 590);
        } else if (l.complete && l.naturalWidth) {
          const t = o % 5300;
          g(
            e,
            l,
            t < 1100
              ? 0
              : t < 2300
                ? 1
                : t < 2440
                  ? 2
                  : t < 3450
                    ? 3
                    : t < 4800
                      ? 4
                      : t < 4940
                        ? 5
                        : 0,
            208,
            512,
            101,
            498,
            487,
          );
        }
      },
      think: function (t = 1800) {
        !e.u13 || e.u24 || e.unlocked || f("thinking", t);
      },
      greet: function () {
        !e.u13 || e.u24 || e.unlocked || e.showingError || f("greeting", 1080);
      },
      capture: () => ({ anim: u }),
      restore(n) {
        (w(),
          (u = n?.anim || "idle"),
          (h = performance.now()),
          o.classList.toggle("o1n", e.u13),
          (t("nzt").width = e.u13 ? 375 : 160),
          (t("nzt").height = e.u13 ? 685 : 120),
          c(e.u13 ? i.s13?.label || "" : "М.И.", p));
      },
    }),
      document.addEventListener("mi:unlock", (i) => {
        const u = i.detail || {},
          m = u.data || {};
        "s13" !== u.scene ||
          e.busy() ||
          (e.miRememberAction(),
          r(),
          (e.u13 = !0),
          (d.src = "/api/asset/13-a"),
          (l.src = "/api/asset/13-b"),
          (s.src = "/api/asset/13-c"),
          o.classList.add("o1n"),
          (t("nzt").width = 375),
          (t("nzt").height = 685),
          (e.mood = "smile"),
          f("idle"),
          c(m.ui?.label || "", p),
          (n.value = ""),
          n.focus({ preventScroll: !0 }),
          a());
      }));
  })());
