if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#y5t{position:absolute;left:0;top:0;z-index:2;background:#24211a;pointer-events:none;user-select:none}#y5t[hidden]{display:none}#y5t>img{display:block;width:100%;height:100%;image-rendering:pixelated}#y5t .l4t{position:absolute;left:calc(100% * 109 / 192);top:calc(100% * 57 / 108);width:calc(100% / 192);height:calc(100% / 108);background:#b2ffff;box-shadow:0 0 3px 1px #2dc5ee;animation:k21 3s ease-in-out infinite}@keyframes k21{0%,100%{opacity:.65}50%{opacity:1}}@media(prefers-reduced-motion:reduce){#y5t .l4t{animation:none}}body.e5a .f22j::after,body.e5a .f22j::before{display:none}body.e5a #p2c>*{visibility:hidden}body.e5a #p2c{z-index:3}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const t = e.$("f22"),
      n = document.createElement("div");
    ((n.id = "y5t"), (n.hidden = !0));
    const i = new Image();
    ((i.draggable = !1), (i.decoding = "async"));
    const a = document.createElement("i");
    ((a.className = "l4t"), n.append(i, a), t.append(n));
    let d = !1;
    function o() {
      const e = t.clientWidth,
        i = t.clientHeight,
        a = Math.max(e / 192, i / 108),
        d = Math.min(0, Math.max(e - 192 * a, e / 2 - 110.5 * a)),
        o = Math.min(0, Math.max(i - 108 * a, i / 2 - 42.5 * a));
      ((n.style.width = 192 * a + "px"),
        (n.style.height = 108 * a + "px"),
        (n.style.transform =
          "translate(" + Math.round(d) + "px," + Math.round(o) + "px)"));
    }
    (new ResizeObserver(() => {
      d && o();
    }).observe(t),
      document.addEventListener("mi:unlock", (e) => {
        "s21" === e.detail?.scene &&
          (async function () {
            if (!d) {
              ((d = !0), i.getAttribute("src") || (i.src = "/api/asset/21-a"));
              try {
                await i.decode();
              } catch {
                return ((d = !1), void i.removeAttribute("src"));
              }
              d && (o(), (n.hidden = !1), document.body.classList.add("e5a"));
            }
          })();
      }),
      document.addEventListener("mi:item", (e) => {
        0 === e.detail?.n &&
          ((d = !1), (n.hidden = !0), document.body.classList.remove("e5a"));
      }),
      e.scene("s21", {}));
  })());
