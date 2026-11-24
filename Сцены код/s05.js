if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    '.q4x{display:flex;flex-direction:column;gap:7px;width:min(530px,96%);margin:0 auto 10px;color:#f0e7d5}.k5f{position:relative;width:100%;aspect-ratio:192/95;overflow:hidden;background:#143869;border:3px solid #476b86;box-shadow:0 0 0 3px #101c25;flex:none}.k5f canvas{display:block;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges}.k5f:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,#080d1a18 0 1px,transparent 1px 3px);opacity:.5}.f3d{display:block;width:100%;background:#0a1926;border:3px solid #4b677b;box-shadow:inset 0 0 0 3px #182c3b;padding:7px 8px;overflow:hidden}.f3d canvas{display:block;width:100%;height:auto;image-rendering:pixelated;image-rendering:crisp-edges}body.nz9 .f22j{height:auto;min-height:465px}body.nz9 #p2c{height:auto;min-height:100%;padding-block:12px 15px;gap:5px}@media(max-width:600px){.q4x{width:97%;gap:6px;margin-bottom:5px}.f3d{border-width:2px;padding:5px 5px}body.nz9 .f22j{height:auto;min-height:435px}body.nz9 #p2c{padding-block:10px 13px}}'),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const {
        $: t,
        input: n,
        face: i,
        sceneUi: o,
        stopMiSpeech: d,
        hideCalcResult: a,
      } = e,
      s = document.createElement("div");
    ((s.id = "z38"),
      (s.className = "q4x"),
      (s.hidden = !0),
      (s.innerHTML =
        '<div class="k5f"><canvas id="w4f" width="192" height="95"></canvas></div><div class="f3d"><canvas id="b2m" width="360" height="140"></canvas></div>'),
      t("ymc").before(s));
    const c = t("z38"),
      l = t("w4f").getContext("2d");
    let p = "",
      r = !1,
      h = 0;
    function g() {
      const e = t("b2m"),
        n = e.getContext("2d");
      n.font = 'bold 12px "Courier New",monospace';
      const i = [];
      for (const e of p.split("\n")) {
        let t = "";
        for (const o of e.split(" ")) {
          const e = t ? t + " " + o : o;
          t && n.measureText(e).width > 341 ? (i.push(t), (t = o)) : (t = e);
        }
        (t && i.push(t), e !== p.split("\n").at(-1) && i.push(""));
      }
      ((e.width = 360),
        (e.height = 17 * i.length + 14),
        n.clearRect(0, 0, e.width, e.height),
        (n.font = 'bold 12px "Courier New",monospace'),
        (n.textBaseline = "top"),
        (n.textAlign = "left"),
        (n.fillStyle = "#f3e9d7"),
        i.forEach((e, t) => n.fillText(e, 9, 7 + 17 * t)));
      const o = n.getImageData(0, 0, e.width, e.height);
      for (let e = 0; e < o.data.length; e += 4)
        o.data[e + 3] = o.data[e + 3] > 100 ? 255 : 0;
      n.putImageData(o, 0, 0);
    }
    function f() {
      ((r = !1),
        (c.hidden = !0),
        document.body.classList.remove("nz9"),
        e.unlocked ||
          e.u13 ||
          e.showingError ||
          !t("x36").hidden ||
          (i.hidden = !1));
    }
    function x() {
      if (!r) return;
      const e = l;
      (e.clearRect(0, 0, 192, 95), (e.imageSmoothingEnabled = !1));
      const t = e.createLinearGradient(0, 0, 0, 95);
      (t.addColorStop(0, "#11294e"),
        t.addColorStop(0.45, "#235287"),
        t.addColorStop(1, "#123560"),
        (e.fillStyle = t),
        e.fillRect(0, 0, 192, 95));
      for (const [t, n] of o.s05?.shapes || [])
        if (((e.fillStyle = t), "number" == typeof n[0])) e.fillRect(...n);
        else {
          (e.beginPath(), e.moveTo(...n[0]));
          for (const t of n.slice(1)) e.lineTo(...t);
          (e.closePath(), e.fill());
        }
      ((e.font = "bold 11px monospace"),
        (e.fillStyle = "#9b2921"),
        (e.textBaseline = "top"),
        (e.textAlign = "center"),
        e.fillText(o.s05?.sign || "", 96, 74, 53));
    }
    (e.scene("s05", {
      capture: () => ({ active: r, step: h }),
      restore(e) {
        ((r = !!e?.active),
          (h = e?.step || 0),
          (c.hidden = !r),
          document.body.classList.toggle("nz9", r),
          r && ((i.hidden = !0), g(), x(performance.now())));
      },
      cancel() {
        r && f();
      },
      command() {
        r && f();
      },
    }),
      document.addEventListener("mi:unlock", (t) => {
        const o = t.detail || {},
          s = o.data || {};
        "s05" !== o.scene ||
          e.u13 ||
          e.busy() ||
          (e.miRememberAction(),
          (p = "string" == typeof s.message ? s.message : ""),
          (r = !0),
          (h = 0),
          (c.hidden = !1),
          document.body.classList.add("nz9"),
          e.speechActive && d(),
          a(),
          (i.hidden = !0),
          (n.value = ""),
          g(),
          x(),
          n.focus({ preventScroll: !0 }));
      }));
  })());
