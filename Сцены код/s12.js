if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#d59.s3p{padding:0;overflow:hidden;justify-content:stretch;align-items:stretch;background:#0a0e0d}#d3b{display:block;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const {
        $: t,
        input: a,
        face: n,
        shell: i,
        sceneUi: o,
        render: s,
        drawNameLabel: c,
        miAmbientStop: r,
        setGearPosition: l,
        miRememberAction: d,
      } = e,
      h = document.createElement("div");
    ((h.className = "p2z s3p"),
      (h.id = "d59"),
      (h.hidden = !0),
      (h.innerHTML = '<canvas id="d3b" width="360" height="460"></canvas>'),
      t("f22").append(h));
    const f = { phase: "run", heroX: 36, cakeX: 256, time: 0, effect: 0 },
      u = new Image(),
      p = new Image(),
      m = {
        stop: {
          image: new Image(),
          src: "/api/asset/12-e",
          offset: 0,
          width: 85,
          height: 112,
        },
        reach: {
          image: new Image(),
          src: "/api/asset/12-f",
          offset: 10,
          width: 86,
          height: 103,
        },
        hold: {
          image: new Image(),
          src: "/api/asset/12-g",
          offset: 9,
          width: 70,
          height: 119,
          palm: [59, 59],
          cakeOffset: -4,
        },
        hop: {
          image: new Image(),
          src: "/api/asset/12-h",
          offset: 7,
          width: 84,
          height: 114,
          palm: [73, 35],
          cakeOffset: -5,
        },
      },
      g = new Image(),
      w = new Image(),
      v = t("d3b"),
      M = v.getContext("2d");
    let y = 360;
    function b() {
      const { width: e, height: a } = t("d59").getBoundingClientRect();
      e &&
        a &&
        ((y = Math.round((460 * e) / a)), v.width !== y && (v.width = y));
    }
    new ResizeObserver(() => {
      e.u24 && (b(), S());
    }).observe(t("d59"));
    const x = {
        active: !1,
        over: !1,
        elapsed: 0,
        distance: 0,
        score: 0,
        best: 0,
        vy: 0,
        lift: 0,
        jumpTime: 0,
        speed: 168,
        spawn: 1.4,
        u25: [],
        last: 0,
        dust: [],
        step: 0,
      },
      k = [
        [
          "00011111111000",
          "00122222222100",
          "01222222222210",
          "12212222212221",
          "12222222222221",
          "12220222202221",
          "12220122102221",
          "12222222222221",
          "01222111122210",
          "01222222222210",
          "00122222222100",
          "00112222221100",
          "00011111111000",
        ],
        [
          "0000011100000",
          "0001122211000",
          "0012222222100",
          "0122222222210",
          "1222222222221",
          "1222022202221",
          "1222012201221",
          "1222222222221",
          "1222222222221",
          "1221221221221",
          "0121221221210",
          "0011111111100",
        ],
        [
          "0011000001100",
          "0122100012210",
          "1222211122221",
          "1222222222221",
          "1222222222221",
          "1222022220221",
          "1222012210221",
          "1222222222221",
          "1222222222221",
          "0122222222210",
          "0012222222100",
          "0001111111000",
        ],
      ];
    function T(e, t, a, n, i) {
      ((M.fillStyle = i),
        M.fillRect(Math.round(e), Math.round(t), Math.ceil(a), Math.ceil(n)));
    }
    function X() {
      ((x.active = !0),
        (x.over = !1),
        (x.elapsed = 0),
        (x.distance = 0),
        (x.score = 0),
        (x.vy = 0),
        (x.lift = 0),
        (x.jumpTime = 0),
        (x.speed = 168),
        (x.spawn = 1.25),
        (x.u25 = []),
        (x.dust = []),
        (x.step = 0),
        (x.last = 0),
        E());
    }
    function j(e) {
      try {
        const t = window.AudioContext || window.webkitAudioContext;
        if (!t) return;
        const a = new t(),
          n = a.createOscillator(),
          i = a.createGain();
        ((n.type = "square"), n.connect(i), i.connect(a.destination));
        const o = a.currentTime,
          s = "jump" === e,
          c = s ? 430 : 120;
        (n.frequency.setValueAtTime(c, o),
          n.frequency.exponentialRampToValueAtTime(s ? 700 : 58, o + 0.13),
          i.gain.setValueAtTime(0.045, o),
          i.gain.exponentialRampToValueAtTime(0.001, o + 0.18),
          n.start(o),
          n.stop(o + 0.19),
          setTimeout(() => a.close().catch(() => {}), 400));
      } catch (e) {}
    }
    function A() {
      if (x.over) return 0;
      if (x.lift > 1 || 0 !== x.vy) {
        const e = x.jumpTime;
        return e < 0.07
          ? 1
          : e < 0.13
            ? 2
            : x.vy > 180
              ? 3
              : x.vy > -90
                ? 4
                : 5;
      }
      return Math.floor(13 * x.elapsed) % 6;
    }
    function I(e) {
      const t = k[e.type],
        a = e.scale;
      for (let n = 0; n < t.length; n++)
        for (let i = 0; i < t[n].length; i++) {
          const o = Number(t[n][i]);
          if (!o) continue;
          const s =
            (5 === n && [4, 9].includes(i)) || (6 === n && [4, 9].includes(i))
              ? "#e9e2c5"
              : 1 === o
                ? "#667276"
                : "#181a21";
          T(e.x + i * a, e.y + n * a, a, a, s);
        }
    }
    function S() {
      if (!e.u24) return;
      const t = M;
      (t.clearRect(0, 0, y, 460),
        (t.imageSmoothingEnabled = !1),
        (t.fillStyle = "#18211e"),
        t.fillRect(0, 0, y, 460));
      const a = Math.floor(0.11 * x.distance);
      for (let e = -1; e <= Math.ceil(y / 62) + 1; e++) {
        const t = 62 * e - (a % 62) - 24,
          n = [38, 65, 24, 49, 77, 40, 55, 31, 64][(e + 9) % 9];
        (T(t, 329 - n, 35, n, "#232e29"),
          T(t + 5, 329 - n + 8, 3, 3, "#28312d"),
          T(t + 21, 329 - n + 21, 3, 3, "#25312d"));
      }
      (T(0, 374, y, 3, "#c8c5b0"),
        T(0, 378, y, 5, "#333f3b"),
        T(0, 384, y, 76, "#151d19"));
      const n = Math.floor(x.distance) % 24;
      for (let e = 0; e <= Math.ceil(y / 24); e++)
        T(24 * e - n, 398, 12, 2, "#5c695a");
      for (const e of x.u25) I(e);
      const i = f.heroX,
        s =
          x.lift > 1 || x.over || !x.active
            ? 0
            : Math.round(1.2 * Math.sin(20 * x.elapsed)),
        c = 256 - Math.round(x.lift) - s,
        [r, l, d, h] =
          x.lift > 1 || 0 !== x.vy ? [w, 296, 428, A()] : [g, 341, 453, A()],
        u = (118 * l) / d;
      if (
        ((function (e) {
          const t = m["won" === f.phase ? "hold" : f.phase];
          if (!t) return !1;
          const a = e + t.offset,
            n = 374 - Math.round(x.lift) - t.height;
          (M.save(), (M.filter = "brightness(0.76)"));
          const i = R(M, t.image, a, n, t.width, t.height);
          return (
            M.restore(),
            i &&
              t.palm &&
              L(M, a + t.palm[0] + t.cakeOffset, n + t.palm[1] - 36),
            i
          );
        })(i) ||
          (function (e, t, a, n, i, o, s) {
            if (!e.complete || !e.naturalWidth) return !1;
            const c =
              ((n % Math.max(1, Math.floor(e.naturalWidth / t))) +
                Math.max(1, Math.floor(e.naturalWidth / t))) %
              Math.max(1, Math.floor(e.naturalWidth / t));
            return (
              M.drawImage(
                e,
                c * t,
                0,
                t,
                a,
                Math.round(i),
                Math.round(o),
                Math.round(s),
                Math.round(118),
              ),
              !0
            );
          })(r, l, d, h, i + (84 - u) / 2, c, u) ||
          T(i + 12, 294 - x.lift, 25, 70, "#f4e6c8"),
        x.active && x.lift < 1 && !x.over)
      ) {
        const e = Math.floor(12 * x.elapsed) % 4;
        (T(i - 5 - 3 * e, 371, 3, 2, "#7d8d84"),
          T(i + 4 - 2 * e, 373, 2, 1, "#607066"));
      }
      if (
        ((t.textBaseline = "top"),
        (t.textAlign = "left"),
        (t.font = "bold 17px monospace"),
        (t.fillStyle = "#eee9d7"),
        t.fillText("МИНИ-ИГРА", 15, 17),
        (t.font = "bold 15px monospace"),
        (t.textAlign = "right"),
        t.fillText(String(x.score).padStart(5, "0"), y - 15, 18),
        (t.font = "bold 12px monospace"),
        (t.textAlign = "left"),
        (t.fillStyle = "#899f95"),
        t.fillText(o.s12?.prompt || "", 15, 420),
        ["approach", "stop", "reach"].includes(f.phase))
      ) {
        const e = 291;
        if ("approach" === f.phase) {
          const a = f.cakeX - 108 - f.heroX;
          ((t.globalAlpha = Math.min(1, f.effect / 0.18, Math.max(0, a / 75))),
            R(t, p, f.cakeX - 46, e - 25, 132, 88),
            (t.globalAlpha = 1));
        }
        L(t, f.cakeX, e);
      }
      if (x.over || "won" === f.phase) {
        const e = "won" === f.phase;
        if (
          ((t.fillStyle = "rgba(6,11,10,.87)"),
          t.fillRect(27, 157, y - 54, 114),
          (t.strokeStyle = "#c1baa2"),
          (t.lineWidth = 2),
          t.strokeRect(27, 157, y - 54, 114),
          (t.textAlign = "center"),
          (t.fillStyle = e ? "#ef534a" : "#f2e9cf"),
          (t.font = "bold 28px monospace"),
          t.fillText(o.s12?.end || "", y / 2, 175),
          e)
        ) {
          const e = Math.round(y / 2);
          (L(t, e - 20, 216),
            (t.fillStyle = "#e6c2a0"),
            t.fillRect(e - 1, 217, 2, 6),
            (t.fillStyle = "#ff8b32"),
            t.fillRect(e - 2, 212, 4, 5),
            (t.fillStyle = "#ffe68a"),
            t.fillRect(e - 1, 213, 2, 3));
        } else
          ((t.font = "bold 13px monospace"),
            (t.fillStyle = "#a9c9bb"),
            t.fillText(o.s12?.retry || "", y / 2, 224));
      }
    }
    function R(e, t, a, n, i, o) {
      return !(
        !t.complete ||
        !t.naturalWidth ||
        (e.drawImage(t, Math.round(a), Math.round(n), i, o), 0)
      );
    }
    function L(e, t, a) {
      R(e, u, t, a, 40, 38);
    }
    function E() {
      Object.assign(f, { phase: "run", heroX: 36, time: 0, effect: 0 });
    }
    function O(t, a = 2e3) {
      e.item.claim("r12").then((e) => {
        !e && t > 1 && setTimeout(() => O(t - 1, 2 * a), a);
      });
    }
    (setInterval(() => {
      e.u24 && window.MI_SECURITY?.event("items", "");
    }, 24e4),
      e.scene("s12", {
        frame: function (o) {
          if (!e.u24) return;
          const r = x.last ? Math.min(0.045, (o - x.last) / 1e3) : 0;
          if (((x.last = o), "run" !== f.phase))
            return (
              (function (o) {
                switch (((f.effect += o), f.phase)) {
                  case "approach": {
                    x.elapsed += o;
                    const e = f.cakeX - 108,
                      t = e - f.heroX;
                    ((f.heroX = Math.min(
                      e,
                      f.heroX + Math.max(65, Math.min(168, 5 * t)) * o,
                    )),
                      f.heroX === e &&
                        ((f.phase = "stop"), (f.time = 0), (x.active = !1)));
                    break;
                  }
                  case "stop":
                    ((f.time += o),
                      f.time >= 0.24 && ((f.phase = "reach"), (f.time = 0)));
                    break;
                  case "reach":
                    ((f.time += o),
                      (f.heroX =
                        f.cakeX - 108 + 12 * Math.min(1, f.time / 0.32)),
                      f.time >= 0.32 &&
                        ((f.phase = "hold"), (f.time = 0), j("jump")));
                    break;
                  case "hold":
                    ((f.time += o),
                      f.time >= 0.22 && ((f.phase = "hop"), (f.time = 0)));
                    break;
                  case "hop": {
                    f.time = Math.min(0.58, f.time + o);
                    const e = f.time / 0.58;
                    ((f.heroX = f.cakeX - 96 - 83 * e),
                      (x.lift = 62 * Math.sin(Math.PI * e)),
                      (x.vy = e < 0.5 ? 260 : -260),
                      (x.jumpTime = f.time),
                      1 === e &&
                        ((x.lift = x.vy = 0),
                        (f.phase = "won"),
                        (f.time = 0),
                        O(6)));
                    break;
                  }
                  case "won":
                    ((f.time += o),
                      f.time >= 2.5 &&
                        ((e.u24 = !1),
                        (e.unlocked = !1),
                        (e.u13 = !1),
                        (a.value = ""),
                        (h.hidden = !0),
                        (t("p2c").hidden = !1),
                        i.classList.remove("s4c"),
                        n.classList.remove("o1n"),
                        (t("nzt").width = 160),
                        (t("nzt").height = 120),
                        (e.mood = "smile"),
                        c("М.И."),
                        E(),
                        l("center"),
                        s(),
                        e.wake()));
                }
              })(r),
              void (e.u24 && S())
            );
          if (x.active && !x.over && r > 0) {
            if (
              ((x.elapsed += r),
              (x.distance += x.speed * r),
              (x.score = Math.min(1e4, Math.floor(x.distance / 12))),
              x.score >= 9e3 &&
                (function () {
                  if (!u.src) {
                    ((u.src = "/api/asset/12-c"), (p.src = "/api/asset/12-d"));
                    for (const e of Object.values(m)) e.image.src = e.src;
                  }
                })(),
              1e4 === x.score)
            )
              return (
                (f.phase = "approach"),
                (f.effect = 0),
                (x.u25 = []),
                (f.cakeX = Math.min(256, y - 55)),
                (x.lift = x.vy = x.jumpTime = 0),
                void S()
              );
            ((x.best = Math.max(x.score, x.best)),
              (x.speed = Math.min(290, 168 + 0.25 * x.score)),
              x.lift > 0 || x.vy > 0
                ? ((x.jumpTime += r),
                  (x.lift += x.vy * r),
                  (x.vy -= 1620 * r),
                  x.lift <= 0 && ((x.lift = 0), (x.vy = 0), (x.jumpTime = 0)))
                : (x.jumpTime = 0),
              (x.spawn -= r),
              x.spawn <= 0 &&
                (function () {
                  const e = Math.floor(3 * Math.random()),
                    t = Math.random() < 0.2 ? 4 : 3,
                    a = k[e],
                    n = Math.round(a[0].length * t),
                    i = Math.round(a.length * t);
                  (x.u25.push({
                    x: y + 8,
                    y: 374 - i + 2,
                    w: n,
                    h: i,
                    type: e,
                    scale: t,
                  }),
                    (x.spawn =
                      Math.max(1.03, 1.55 - x.score / 1e3) +
                      0.38 * Math.random()));
                })());
            for (const e of x.u25) e.x -= x.speed * r;
            x.u25 = x.u25.filter((e) => e.x + e.w > -10);
            const e = 36,
              t = 256 - x.lift,
              a = e + 16,
              n = e + 60,
              i = t + 12,
              o = t + 112;
            for (const e of x.u25) {
              const t = e.x + 5,
                s = e.x + e.w - 5,
                c = e.y + 4,
                r = e.y + e.h - 2;
              if (n > t && a < s && o > c && i < r) {
                ((x.active = !1), (x.over = !0), j("hit"));
                break;
              }
            }
          }
          S();
        },
        gear(t) {
          e.u24 &&
            "up" === t &&
            "run" === f.phase &&
            ((x.over || (x.active && x.lift <= 0.1 && 0 === x.vy)) && d(),
            e.u24 &&
              "run" === f.phase &&
              (x.over && X(),
              x.active &&
                x.lift <= 0.1 &&
                0 === x.vy &&
                ((x.vy = 590), (x.lift = 0.2), (x.jumpTime = 0), j("jump"))));
        },
        spring: () => e.u24,
        quiet: () => e.u24,
        capture: () => ({
          hidden: h.hidden,
          on: i.classList.contains("s4c"),
          state: {
            ...x,
            u25: x.u25.map((e) => ({ ...e })),
            dust: x.dust.map((e) => ({ ...e })),
          },
        }),
        restore(t) {
          ((h.hidden = !t || t.hidden),
            i.classList.toggle("s4c", !!t?.on),
            t &&
              (Object.assign(x, t.state),
              (x.u25 = t.state.u25.map((e) => ({ ...e }))),
              (x.dust = t.state.dust.map((e) => ({ ...e })))),
            (x.last = 0),
            E(),
            e.u24 && S());
        },
      }),
      window.addEventListener("keydown", (t) => {
        e.u24 &&
          !t.repeat &&
          ["ArrowUp", " ", "w", "W"].includes(t.key) &&
          (t.preventDefault(), l("up"));
      }),
      window.addEventListener("keyup", (t) => {
        e.u24 &&
          ["ArrowUp", " ", "w", "W"].includes(t.key) &&
          (t.preventDefault(), l("center"));
      }),
      document.addEventListener("mi:unlock", (n) => {
        const o = n.detail || {};
        (o.data,
          "s12" === o.scene &&
            e.u13 &&
            !e.busy() &&
            (d(),
            (g.src = "/api/asset/12-a"),
            (w.src = "/api/asset/12-b"),
            (e.u24 = !0),
            (e.u13 = !1),
            (e.unlocked = !0),
            r(),
            (t("p2c").hidden = !0),
            (t("d59").hidden = !1),
            a.blur(),
            i.classList.add("s4c"),
            b(),
            X(),
            l("center"),
            S()));
      }));
  })());
