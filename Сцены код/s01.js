if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    'body.l3i #odb,body.l3i #x36,body.l3i #z38{display:none!important}body.l3i .f22j{height:auto;min-height:465px}body.l3i #p2c{height:auto;min-height:100%;padding-block:15px 17px;gap:8px}.a1az[hidden]{display:none!important}.a1az{display:block;width:min(620px,99%);margin:0 auto;color:#e6e6e3;font-family:"Courier New",monospace}.a1az>:not(.k2v){display:none!important}.c58,.d1d,.e3z{display:none!important}.k2v{position:relative;overflow:hidden;aspect-ratio:16/9;width:100%;border:3px solid #42494a;background:#101113;box-shadow:0 0 0 3px #070808}.k2v canvas{width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;display:block}.k2v:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,transparent 0 3px,#0005 3px 4px);opacity:.32}@media(max-width:600px){body.l3i .f22j{height:auto;min-height:405px}body.l3i #p2c{padding-block:12px 15px;gap:5px}.k2v{border-width:2px}}'),
    document.head.append(e));
})(),
  (function () {
    "use strict";
    const e = document.getElementById("p2c"),
      t = document.getElementById("ymc"),
      n = document.getElementById("w35"),
      a = document.getElementById("e5aw"),
      o = document.getElementById("l5g");
    if (!(e && t && n && a && o)) return;
    const i = document.createElement("div");
    ((i.id = "t1s"),
      (i.className = "a1az"),
      (i.hidden = !0),
      (i.innerHTML =
        '<div class="k2v"><canvas id="c5w" width="384" height="216"></canvas></div>'),
      e.insertBefore(i, t));
    const c = document.getElementById("c5w").getContext("2d", { alpha: !1 }),
      l = new Image(),
      r = [
        "/api/asset/01-q33y7x",
        "/api/asset/01-qdi6xy",
        "/api/asset/01-mdqfaj",
        "/api/asset/01-fry5sq",
      ].map((e) => ({ src: e, img: new Image() })),
      d = [
        [88, 70, 58, 136],
        [128, 34, 94, 178],
        [166, -28, 112, 250],
        [-19, -104, 420, 370],
      ];
    let s = 0,
      u = !1,
      m = null,
      f = null,
      p = null,
      g = null;
    function h() {
      if (!m)
        try {
          const e = window.AudioContext || window.webkitAudioContext;
          if (!e) return;
          m = new e();
          const t = Math.floor(1.5 * m.sampleRate),
            n = m.createBuffer(1, t, m.sampleRate),
            a = n.getChannelData(0);
          for (let e = 0; e < t; e++) a[e] = 2 * Math.random() - 1;
          ((f = m.createBufferSource()), (f.buffer = n), (f.loop = !0));
          const o = m.createBiquadFilter();
          ((o.type = "bandpass"),
            (o.frequency.value = 1800),
            (o.Q.value = 0.45),
            (p = m.createGain()),
            (p.gain.value = 0.012),
            f.connect(o),
            o.connect(p),
            p.connect(m.destination),
            f.start(),
            w(),
            (g = window.setInterval(function () {
              u && s < 6 && w();
            }, 2400)));
        } catch (e) {
          m = null;
        }
    }
    function w() {
      if (m && "closed" !== m.state)
        try {
          "suspended" === m.state && m.resume().catch(function () {});
          const e = m.currentTime + 0.015,
            t = m.createOscillator(),
            n = m.createGain();
          ((t.type = "sine"),
            (t.frequency.value = 930),
            n.gain.setValueAtTime(1e-5, e),
            n.gain.exponentialRampToValueAtTime(0.032, e + 0.008),
            n.gain.exponentialRampToValueAtTime(1e-5, e + 0.115),
            t.connect(n),
            n.connect(m.destination),
            t.start(e),
            t.stop(e + 0.125));
        } catch (e) {}
    }
    function y() {
      if (m && p)
        try {
          "suspended" === m.state && m.resume().catch(function () {});
          const e = [0.013, 0.035, 0.07, 0.145, 0.24, 0.24, 1e-4][s],
            t = m.currentTime;
          (p.gain.cancelScheduledValues(t), p.gain.setTargetAtTime(e, t, 0.18));
        } catch (e) {}
    }
    function v() {
      4 === s &&
        ((s = 6),
        (function () {
          if ((null !== g && (clearInterval(g), (g = null)), m)) {
            try {
              const e = m;
              (p && p.gain.setTargetAtTime(1e-4, e.currentTime, 0.065),
                window.setTimeout(function () {
                  e.close().catch(function () {});
                }, 500));
            } catch (e) {}
            ((m = null), (f = null), (p = null));
          }
        })());
    }
    function x(e) {
      if (!u) return;
      const t = n.value.normalize("NFKC").trim().toLowerCase();
      "off" !== t &&
        (e.preventDefault(),
        e.stopImmediatePropagation(),
        window.MI_SECURITY?.event("command", t),
        (n.value = ""));
    }
    function b() {
      if (u && 6 !== s) {
        ((c.imageSmoothingEnabled = !1),
          (c.fillStyle = "#8a8a8a"),
          c.fillRect(0, 0, 384, 216),
          l.complete &&
            l.naturalWidth &&
            ((c.filter = "grayscale(1) contrast(1.15)"),
            c.drawImage(l, 0, 0, 384, 216),
            (c.filter = "none")),
          c.save(),
          (c.filter = "grayscale(1) contrast(1.33)"),
          (function () {
            for (let e = Math.min(s, 4) - 1; e >= 0; e--) {
              const t = r[e].img;
              if (t.complete && t.naturalWidth)
                return void c.drawImage(t, 0, 0, 96, 164, ...d[e]);
            }
          })(),
          c.restore());
        for (let e = 0; e < 105; e++) {
          const e = (384 * Math.random()) | 0,
            t = (216 * Math.random()) | 0;
          ((c.fillStyle = Math.random() > 0.5 ? "#ffffff23" : "#0000002c"),
            c.fillRect(e, t, Math.random() > 0.8 ? 3 : 1, 1));
        }
        ((c.fillStyle = "#f0f0f0"),
          (c.textBaseline = "top"),
          (c.textAlign = "right"),
          (c.font = "bold 12px monospace"),
          (c.shadowColor = "#000"),
          (c.shadowBlur = 3),
          c.fillText(
            (function () {
              const e = new Date(),
                t = function (e) {
                  return String(e).padStart(2, "0");
                };
              return (
                t(e.getDate()) +
                "." +
                t(e.getMonth() + 1) +
                "." +
                e.getFullYear() +
                " " +
                t(e.getHours()) +
                ":" +
                t(e.getMinutes()) +
                ":" +
                t(e.getSeconds())
              );
            })(),
            377,
            7,
          ),
          (c.shadowBlur = 0));
      }
    }
    (document.addEventListener("mi:unlock", (e) => {
      ("s01" === e.detail?.scene &&
        (function () {
          if (!u) {
            ((u = !0), (s = 0), (l.src = "/api/asset/01-pwcvbu"));
            for (const e of r) e.img = new Image();
            (delete document.body.dataset.miRgb,
              document.querySelectorAll(".w1v").forEach(function (e) {
                e.classList.remove("nza");
              }),
              (i.hidden = !1),
              document.body.classList.add("l3i"),
              document.dispatchEvent(new Event("u3")),
              (n.value = ""),
              h(),
              y(),
              n.focus({ preventScroll: !0 }),
              b());
          }
        })(),
        "s02" === e.detail?.scene &&
          (function () {
            if (u && !(s >= 6)) {
              if (s < 4) {
                s++;
                const e = r[s - 1];
                (e && !e.img.getAttribute("src") && (e.img.src = e.src),
                  (n.value = ""),
                  h(),
                  y(),
                  w(),
                  b());
              }
              4 === s &&
                window.MI_CORE?.run("close", {
                  live: function () {
                    return u && 4 === s;
                  },
                  stop: v,
                });
            }
          })());
    }),
      document.addEventListener(
        "keydown",
        function (e) {
          u && "Enter" === e.key && !e.isComposing && e.target === n && x(e);
        },
        !0,
      ),
      document.addEventListener(
        "submit",
        function (e) {
          u && e.target === t && x(e);
        },
        !0,
      ),
      requestAnimationFrame(function e(t) {
        (u && 6 !== s && t - (e.last || 0) > 95 && ((e.last = t), b()),
          requestAnimationFrame(e));
      }),
      window.MI_CORE?.scene("s01", { holdDial: () => u }));
  })());
