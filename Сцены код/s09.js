if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#u16{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:99998;transition:opacity .55s steps(8,end)}body.h3f #u16{opacity:1;pointer-events:all}body.i3g .f22j::before{background:#000!important;opacity:1!important;inset:0!important;z-index:50!important}body.i3g .f22j::after{display:none!important}body.mat{margin:0!important;background:#f7f8fa!important;color:#202124!important;font-family:Arial,Helvetica,sans-serif!important;min-height:100vh!important;overflow:auto!important}.k2u{min-height:100vh;min-height:100dvh;display:flex;align-items:flex-start;justify-content:center;padding:clamp(60px,18vh,165px) 22px 48px;background:#f7f8fa;color:#202124;box-sizing:border-box}.r5m{width:min(100%,540px)}.e3c{font:bold 34px/1 monospace;color:#7c8187;margin-bottom:28px;letter-spacing:-4px}.r5m h1{font:500 clamp(22px,5vw,26px)/1.3 Arial,Helvetica,sans-serif;margin:0 0 16px}.r5m p{font:400 14px/1.65 Arial,Helvetica,sans-serif;margin:0 0 13px;color:#5f6368}.r5m code{display:block;font:12px/1.5 monospace;color:#777c82;margin:26px 0;letter-spacing:.025em}.r5m button{border:0;border-radius:5px;background:#1a73e8;color:#fff;font:500 14px Arial,Helvetica,sans-serif;padding:12px 23px;cursor:pointer}.r5m button:focus-visible{outline:3px solid #6ca3ff;outline-offset:3px}body.mat::after{display:none}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const { $: t, input: o, render: n, sceneUi: i, miAmbientStop: a } = e,
      r = document.createElement("div");
    function c() {
      if (!e.u21) return;
      document.body.className = "mat";
      const t = document.createElement("main");
      ((t.className = "k2u"),
        (t.innerHTML =
          '<div class="r5m"><div class="e3c">:(</div><h1></h1><p></p><code></code><button id="x2i" type="button"></button></div>'),
        (t.querySelector("h1").textContent = i.s09?.title || ""),
        (t.querySelector("p").textContent = i.s09?.message || ""),
        (t.querySelector("button").textContent = i.s09?.retry || ""),
        (t.querySelector("code").textContent = i.s09?.label || ""),
        document.body.replaceChildren(t),
        t
          .querySelector("button")
          .addEventListener("click", () => window.location.reload()));
    }
    ((r.id = "u16"),
      t("a5u").before(r),
      e.scene("s09", {
        face: (t, o, n, i) =>
          "u17" === n &&
          (o(18, 15, 21, 4),
          o(18, 19, 4, 17),
          o(35, 19, 4, 17),
          o(18, 36, 21, 4),
          (t.fillStyle = e.COLORS.dark),
          o(26, 23, 6, 10),
          (t.fillStyle = i),
          o(64, 26, 19, 4),
          o(43, 42, 14, 4),
          o(39, 46, 4, 15),
          o(57, 46, 4, 15),
          o(43, 61, 14, 4),
          !0),
        cancel() {
          e.u21 && ((e.u21 = !1), document.body.classList.remove("i3g", "h3f"));
        },
      }),
      document.addEventListener("mi:unlock", (t) => {
        const i = t.detail || {};
        (i.data,
          "s09" !== i.scene ||
            e.u13 ||
            e.busy() ||
            (e.miRememberAction(),
            e.u21 ||
              e.unlocked ||
              e.u13 ||
              ((e.u21 = !0),
              a(),
              (o.value = ""),
              o.blur(),
              (e.mood = "u17"),
              (e.blink = !1),
              (e.eyeX = 0),
              (e.eyeY = 0),
              n(),
              window.setTimeout(() => {
                e.u21 &&
                  (document.body.classList.add("i3g"),
                  window.setTimeout(
                    () => document.body.classList.add("h3f"),
                    180,
                  ),
                  window.setTimeout(c, 3e3));
              }, 1050))));
      }));
  })());
