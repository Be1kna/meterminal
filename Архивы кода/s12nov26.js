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
        input: n,
        shell: i,
        sceneUi: o,
        miAmbientStop: a,
        setGearPosition: s,
        miRememberAction: l,
      } = e,
      c = document.createElement("div");
    ((c.className = "p2z s3p"),
      (c.id = "d59"),
      (c.hidden = !0),
      (c.innerHTML = '<canvas id="d3b" width="360" height="460"></canvas>'),
      t("f22").append(c));
    const r = new Image(),
      d = new Image(),
      u = t("d3b"),
      f = u.getContext("2d");
    let p = 360;
    function h() {
      const { width: e, height: n } = t("d59").getBoundingClientRect();
      e &&
        n &&
        ((p = Math.round((460 * e) / n)), u.width !== p && (u.width = p));
    }
    new ResizeObserver(() => {
      e.u24 && (h(), b());
    }).observe(t("d59"));
    const m = {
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
      v = [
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
    function y(e, t, n, i, o) {
      ((f.fillStyle = o),
        f.fillRect(Math.round(e), Math.round(t), Math.ceil(n), Math.ceil(i)));
    }
    function g() {
      ((m.active = !0),
        (m.over = !1),
        (m.elapsed = 0),
        (m.distance = 0),
        (m.score = 0),
        (m.vy = 0),
        (m.lift = 0),
        (m.jumpTime = 0),
        (m.speed = 168),
        (m.spawn = 1.25),
        (m.u25 = []),
        (m.dust = []),
        (m.step = 0),
        (m.last = 0));
    }
    function w(e) {
      try {
        const t = window.AudioContext || window.webkitAudioContext;
        if (!t) return;
        const n = new t(),
          i = n.createOscillator(),
          o = n.createGain();
        ((i.type = "square"), i.connect(o), o.connect(n.destination));
        const a = n.currentTime,
          s = "jump" === e,
          l = s ? 430 : 120;
        (i.frequency.setValueAtTime(l, a),
          i.frequency.exponentialRampToValueAtTime(s ? 700 : 58, a + 0.13),
          o.gain.setValueAtTime(0.045, a),
          o.gain.exponentialRampToValueAtTime(0.001, a + 0.18),
          i.start(a),
          i.stop(a + 0.19),
          setTimeout(() => n.close().catch(() => {}), 400));
      } catch (e) {}
    }
    function M() {
      if (m.over) return 0;
      if (m.lift > 1 || 0 !== m.vy) {
        const e = m.jumpTime;
        return e < 0.07
          ? 1
          : e < 0.13
            ? 2
            : m.vy > 180
              ? 3
              : m.vy > -90
                ? 4
                : 5;
      }
      return Math.floor(13 * m.elapsed) % 6;
    }
    function x(e) {
      const t = v[e.type],
        n = e.scale;
      for (let i = 0; i < t.length; i++)
        for (let o = 0; o < t[i].length; o++) {
          const a = Number(t[i][o]);
          if (!a) continue;
          const s =
            (5 === i && [4, 9].includes(o)) || (6 === i && [4, 9].includes(o))
              ? "#e9e2c5"
              : 1 === a
                ? "#667276"
                : "#181a21";
          y(e.x + o * n, e.y + i * n, n, n, s);
        }
    }
    function b() {
      if (!e.u24) return;
      const t = f;
      (t.clearRect(0, 0, p, 460),
        (t.imageSmoothingEnabled = !1),
        (t.fillStyle = "#18211e"),
        t.fillRect(0, 0, p, 460));
      const n = Math.floor(0.11 * m.distance);
      for (let e = -1; e <= Math.ceil(p / 62) + 1; e++) {
        const t = 62 * e - (n % 62) - 24,
          i = [38, 65, 24, 49, 77, 40, 55, 31, 64][(e + 9) % 9];
        (y(t, 329 - i, 35, i, "#232e29"),
          y(t + 5, 329 - i + 8, 3, 3, "#28312d"),
          y(t + 21, 329 - i + 21, 3, 3, "#25312d"));
      }
      (y(0, 374, p, 3, "#c8c5b0"),
        y(0, 378, p, 5, "#333f3b"),
        y(0, 384, p, 76, "#151d19"));
      const i = Math.floor(m.distance) % 24;
      for (let e = 0; e <= Math.ceil(p / 24); e++)
        y(24 * e - i, 398, 12, 2, "#5c695a");
      for (const e of m.u25) x(e);
      const a =
          m.lift > 1 || m.over ? 0 : Math.round(1.2 * Math.sin(20 * m.elapsed)),
        s = 256 - Math.round(m.lift) - a,
        [l, c, u, h] =
          m.lift > 1 || 0 !== m.vy ? [d, 296, 428, M()] : [r, 341, 453, M()],
        v = (118 * c) / u;
      if (
        ((function (e, t, n, i, o, a, s) {
          if (!e.complete || !e.naturalWidth) return !1;
          const l =
            ((i % Math.max(1, Math.floor(e.naturalWidth / t))) +
              Math.max(1, Math.floor(e.naturalWidth / t))) %
            Math.max(1, Math.floor(e.naturalWidth / t));
          return (
            f.drawImage(
              e,
              l * t,
              0,
              t,
              n,
              Math.round(o),
              Math.round(a),
              Math.round(s),
              Math.round(118),
            ),
            !0
          );
        })(l, c, u, h, 36 + (84 - v) / 2, s, v) ||
          y(48, 294 - m.lift, 25, 70, "#f4e6c8"),
        m.active && m.lift < 1 && !m.over)
      ) {
        const e = Math.floor(12 * m.elapsed) % 4;
        (y(31 - 3 * e, 371, 3, 2, "#7d8d84"),
          y(40 - 2 * e, 373, 2, 1, "#607066"));
      }
      ((t.textBaseline = "top"),
        (t.textAlign = "left"),
        (t.font = "bold 17px monospace"),
        (t.fillStyle = "#eee9d7"),
        t.fillText("МИНИ-ИГРА", 15, 17),
        (t.font = "bold 15px monospace"),
        (t.textAlign = "right"),
        t.fillText(String(m.score).padStart(5, "0"), p - 15, 18),
        (t.font = "bold 12px monospace"),
        (t.textAlign = "left"),
        (t.fillStyle = "#899f95"),
        t.fillText(o.s12?.prompt || "", 15, 420),
        m.over &&
          ((t.fillStyle = "rgba(6,11,10,.87)"),
          t.fillRect(27, 157, p - 54, 114),
          (t.strokeStyle = "#c1baa2"),
          (t.lineWidth = 2),
          t.strokeRect(27, 157, p - 54, 114),
          (t.textAlign = "center"),
          (t.fillStyle = "#f2e9cf"),
          (t.font = "bold 28px monospace"),
          t.fillText(o.s12?.end || "", p / 2, 175),
          (t.font = "bold 13px monospace"),
          (t.fillStyle = "#a9c9bb"),
          t.fillText(o.s12?.retry || "", p / 2, 224)));
    }
    (e.scene("s12", {
      frame: function (t) {
        if (!e.u24) return;
        const n = m.last ? Math.min(0.045, (t - m.last) / 1e3) : 0;
        if (((m.last = t), m.active && !m.over && n > 0)) {
          ((m.elapsed += n),
            (m.distance += m.speed * n),
            (m.score = Math.floor(m.distance / 12)),
            (m.best = Math.max(m.score, m.best)),
            (m.speed = Math.min(290, 168 + 0.25 * m.score)),
            m.lift > 0 || m.vy > 0
              ? ((m.jumpTime += n),
                (m.lift += m.vy * n),
                (m.vy -= 1620 * n),
                m.lift <= 0 && ((m.lift = 0), (m.vy = 0), (m.jumpTime = 0)))
              : (m.jumpTime = 0),
            (m.spawn -= n),
            m.spawn <= 0 &&
              (function () {
                const e = Math.floor(3 * Math.random()),
                  t = Math.random() < 0.2 ? 4 : 3,
                  n = v[e],
                  i = Math.round(n[0].length * t),
                  o = Math.round(n.length * t);
                (m.u25.push({
                  x: p + 8,
                  y: 374 - o + 2,
                  w: i,
                  h: o,
                  type: e,
                  scale: t,
                }),
                  (m.spawn =
                    Math.max(1.03, 1.55 - m.score / 1e3) +
                    0.38 * Math.random()));
              })());
          for (const e of m.u25) e.x -= m.speed * n;
          m.u25 = m.u25.filter((e) => e.x + e.w > -10);
          const e = 36,
            t = 256 - m.lift,
            i = e + 16,
            o = e + 60,
            a = t + 12,
            s = t + 112;
          for (const e of m.u25) {
            const t = e.x + 5,
              n = e.x + e.w - 5,
              l = e.y + 4,
              c = e.y + e.h - 2;
            if (o > t && i < n && s > l && a < c) {
              ((m.active = !1), (m.over = !0), w("hit"));
              break;
            }
          }
        }
        b();
      },
      gear(t) {
        e.u24 &&
          "up" === t &&
          ((m.over || (m.active && m.lift <= 0.1 && 0 === m.vy)) && l(),
          e.u24 &&
            (m.over && g(),
            m.active &&
              m.lift <= 0.1 &&
              0 === m.vy &&
              ((m.vy = 590), (m.lift = 0.2), (m.jumpTime = 0), w("jump"))));
      },
      spring: () => e.u24,
      quiet: () => e.u24,
      capture: () => ({
        hidden: c.hidden,
        on: i.classList.contains("s4c"),
        state: {
          ...m,
          u25: m.u25.map((e) => ({ ...e })),
          dust: m.dust.map((e) => ({ ...e })),
        },
      }),
      restore(t) {
        ((c.hidden = !t || t.hidden),
          i.classList.toggle("s4c", !!t?.on),
          t &&
            (Object.assign(m, t.state),
            (m.u25 = t.state.u25.map((e) => ({ ...e }))),
            (m.dust = t.state.dust.map((e) => ({ ...e })))),
          (m.last = 0),
          e.u24 && b());
      },
    }),
      window.addEventListener("keydown", (t) => {
        e.u24 &&
          !t.repeat &&
          ["ArrowUp", " ", "w", "W"].includes(t.key) &&
          (t.preventDefault(), s("up"));
      }),
      window.addEventListener("keyup", (t) => {
        e.u24 &&
          ["ArrowUp", " ", "w", "W"].includes(t.key) &&
          (t.preventDefault(), s("center"));
      }),
      document.addEventListener("mi:unlock", (o) => {
        const c = o.detail || {};
        (c.data,
          "s12" === c.scene &&
            e.u13 &&
            !e.busy() &&
            (l(),
            (r.src = "/api/asset/12-a"),
            (d.src = "/api/asset/12-b"),
            (e.u24 = !0),
            (e.u13 = !1),
            (e.unlocked = !0),
            a(),
            (t("p2c").hidden = !0),
            (t("d59").hidden = !1),
            n.blur(),
            i.classList.add("s4c"),
            h(),
            g(),
            s("center"),
            b()));
      }));
  })());
