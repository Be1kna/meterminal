if (!document.getElementById("w35")) throw (location.reload(), 0);
(() => {
  "use strict";
  const t = window.MI_CORE;
  if (!t) return;
  const e = t.$("l5g");
  let n = null,
    r = null,
    i = null,
    o = null,
    c = null;
  const u = () => parseFloat(e.style.getPropertyValue("--rotation")) || 0;
  function a() {
    return (
      !t.u16 ||
      t.u13 ||
      t.u24 ||
      t.unlocked ||
      t.speechActive ||
      t.showingError ||
      t.busy() ||
      document.hidden
    );
  }
  function s() {
    if (!i) return;
    const e = i.context,
      n = i,
      r = o;
    ((i = null),
      (o = null),
      (c = null),
      r.gain.setTargetAtTime(0, e.currentTime, 0.03),
      window.setTimeout(() => {
        try {
          n.stop();
        } catch (t) {}
        (n.disconnect(), r.disconnect());
      }, 200),
      t.wake());
  }
  (new MutationObserver(() => {
    i && u() !== c && s();
  }).observe(e, { attributes: !0, attributeFilter: ["style"] }),
    document.addEventListener("visibilitychange", () => {
      document.hidden && s();
    }),
    document.addEventListener("mi:unlock", (e) => {
      const s = e.detail || {};
      "s20" === s.scene &&
        s.sent?.value ===
          String(((Math.round(u() / 30) % 12) + 12) % 12 || 12) &&
        (async function () {
          if (i || a()) return;
          const e = t.audio();
          if (!e) return;
          const s = u(),
            l =
              n ||
              (await (function (t) {
                return (
                  (r ||= fetch("/api/asset/20-a", {
                    credentials: "same-origin",
                    cache: "no-store",
                  })
                    .then((t) => {
                      if (!t.ok) throw Error();
                      return t.arrayBuffer();
                    })
                    .then((e) => t.decodeAudioData(e))
                    .then((t) => ((n = t), t))
                    .catch(() => ((r = null), null))),
                  r
                );
              })(e));
          if (!l || i || a() || u() !== s) return;
          if ("running" !== e.state)
            try {
              await e.resume();
            } catch (t) {
              return;
            }
          const d = e.createBufferSource(),
            f = e.createGain();
          ((d.buffer = l),
            (d.loop = !0),
            (f.gain.value = 0),
            d.connect(f),
            f.connect(e.destination),
            d.start(),
            f.gain.setTargetAtTime(1, e.currentTime, 0.03),
            (i = d),
            (o = f),
            (c = s),
            t.miAmbientStop());
        })();
    }),
    t.scene("s20", {
      quiet: () => !!i,
      frame() {
        i && (a() || u() !== c) && s();
      },
      cancel: s,
    }));
})();
