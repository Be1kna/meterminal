if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#o4w{display:block;width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;image-rendering:pixelated;image-rendering:crisp-edges;filter:drop-shadow(0 0 3px #eddbae42)}#o4w{filter:drop-shadow(0 0 4px #eedbb738)}.t5o #nzt{visibility:hidden}.j62{position:absolute;top:0;left:50%;transform:translateX(-50%);height:100%;max-width:100%;aspect-ratio:1;pointer-events:none}#odb .j62 canvas{position:absolute;inset:0;display:block;width:100%;height:100%;aspect-ratio:1;image-rendering:pixelated}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const { $: t, input: n, face: i, shell: o } = e;
    let d = [];
    const a = document.createElement("span");
    function s() {
      i.tabIndex = a.hidden ? 0 : -1;
    }
    ((a.className = "j62"),
      (a.id = "x1v"),
      (a.hidden = !0),
      (a.innerHTML = '<canvas id="o4w" width="464" height="464"></canvas>'),
      i.append(a),
      e.scene("s10", {
        capture: () => ({ hidden: a.hidden, on: o.classList.contains("t5o") }),
        restore(e) {
          ((a.hidden = !e || e.hidden),
            s(),
            o.classList.toggle("t5o", !!e?.on));
        },
        owns: () => !a.hidden,
        holdLever: () => !a.hidden,
        async submit(e) {
          e && ((n.value = ""), await window.MI_SECURITY?.event("k01", e));
        },
      }),
      document.addEventListener("mi:unlock", (i) => {
        const c = i.detail || {},
          r = c.data || {};
        "s10" === c.scene &&
          Array.isArray(r.rows) &&
          r.rows.every((e) => "string" == typeof e) &&
          !e.busy() &&
          (e.miRememberAction(),
          (d = r.rows),
          (e.unlocked = !0),
          (a.hidden = !1),
          (n.value = ""),
          o.classList.add("t5o"),
          (function () {
            const e = t("o4w"),
              n = e.getContext("2d"),
              i = e.width / 29;
            (n.clearRect(0, 0, e.width, e.height),
              (n.textAlign = "center"),
              (n.textBaseline = "middle"),
              (n.fillStyle = "#ede6d4"),
              (n.font = 'bold 14px "Courier New",monospace'),
              d.forEach((e, t) =>
                [...e].forEach((e, o) =>
                  n.fillText(e, (o + 0.5) * i, (t + 0.5) * i),
                ),
              ));
          })(),
          s());
      }));
  })());
