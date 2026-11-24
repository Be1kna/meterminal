if (!document.getElementById("w35")) throw (location.reload(), 0);
(() => {
  "use strict";
  const e = window.MI_CORE;
  if (!e) return;
  const {
    facectx: t,
    sceneUi: n,
    COLORS: i,
    render: o,
    hideCalcResult: c,
    stopMiSpeech: r,
    input: s,
  } = e;
  (e.scene("s06", {
    draw: function (o, c, r, s) {
      if (!e.u16 || o !== t) return;
      const l = (e, t, n, i, s) => {
          ((o.fillStyle = s),
            o.fillRect(c + Math.round(e), r + Math.round(t), n, i));
        },
        a =
          {
            surprised: -3,
            heart: -2,
            grin: -1,
            smile: 0,
            wink: 0,
            skeptic: 1,
            sad: 2,
            angry: 2,
            u17: -3,
          }[s] || 0;
      for (const [e, t, i, o, c] of n.s06?.cap || []) l(e, t + a, i, o, c);
      "angry" !== s &&
        "u17" !== s &&
        (l(19, 10, 20, 2, i.light), l(61, 10, 20, 2, i.light));
      const u = !e.blink && "wink" !== s && "u17" !== s,
        d = 28 + (u ? e.eyeX : 0),
        f = ("u17" === s ? 28 : 24) + (u ? e.eyeY : 0),
        m = n.s06?.rim || [];
      for (const [e, t, n, i] of m) l(d + e, f + t, n, i, "#d2a55c");
      (l(d - 9, f - 7, 2, 3, "#a7adb0"),
        l(d - 10, f - 3, 2, 2, "#737d80"),
        (o.fillStyle = i.light));
    },
  }),
    document.addEventListener("mi:unlock", (t) => {
      const n = t.detail || {};
      (n.data,
        "s06" !== n.scene ||
          e.u13 ||
          e.busy() ||
          (e.miRememberAction(),
          e.speechActive && r(),
          c(),
          (e.u16 = !0),
          (e.mood = "smile"),
          (e.eyeX = 0),
          (e.eyeY = 0),
          (e.blink = !1),
          (e.modeTime = performance.now() + 2400),
          (e.lastInteraction = performance.now()),
          (s.value = ""),
          o(),
          s.focus({ preventScroll: !0 })));
    }));
})();
