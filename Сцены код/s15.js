if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#r30{position:absolute;inset:0;z-index:9;width:100%;height:100%;object-fit:contain;background:#0d0b08;pointer-events:none;user-select:none}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const { $: t, input: n } = e,
      i = new Image();
    ((i.id = "r30"),
      (i.hidden = !0),
      (i.draggable = !1),
      (i.decoding = "async"),
      t("f22").append(i));
    let o = !1;
    (document.addEventListener("mi:unlock", (t) => {
      "s15" === t.detail?.scene &&
        (async function () {
          if (!o && !e.busy()) {
            ((o = !0), (n.value = ""), n.blur(), (i.src = "/api/asset/15-a"));
            try {
              await i.decode();
            } catch {
              return ((o = !1), void i.removeAttribute("src"));
            }
            ((i.hidden = !1),
              window.setTimeout(() => {
                ((i.hidden = !0), i.removeAttribute("src"), (o = !1));
              }, 5e3));
          }
        })();
    }),
      e.scene("s15", {
        owns: () => o,
        submit() {
          n.value = "";
        },
      }));
  })());
