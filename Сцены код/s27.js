if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    ".v6d{display:flex;justify-content:center;align-items:center;min-height:70px;margin-top:6px}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    let t = null,
      n = null,
      l = null,
      r = null,
      c = null,
      i = !1;
    function a() {
      if (null !== r) {
        try {
          window.turnstile?.remove(r);
        } catch {}
        r = null;
      }
      (n?.remove(), l?.remove(), (n = l = null), (t = null), (i = !1));
    }
    e.scene("s27", {
      rscEnter: (e, o, s) =>
        "captcha" === e &&
        ((async function (e, o) {
          if ((a(), "string" != typeof o?.k || "string" != typeof o?.c))
            return void e.shut();
          var s;
          ((t = e),
            (i = !1),
            ((s = document.createElement("p")).className = "zn3p"),
            (n = s),
            (n.textContent = "Проверка безопасности"),
            t.mid().prepend(n),
            (l = ((e) => ((e.className = "v6d"), e))(
              document.createElement("div"),
            )),
            (l.dataset.own = "1"),
            t.mid().append(l));
          const u = t;
          if (
            (await new Promise((e) => setTimeout(e, 950)), t !== u || !u.live())
          )
            return;
          let d = null;
          try {
            d = await (window.turnstile
              ? Promise.resolve(window.turnstile)
              : (c ||
                  (c = new Promise((e, t) => {
                    const n = document.createElement("script");
                    ((n.src =
                      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"),
                      (n.async = !0),
                      (n.onload = () =>
                        window.turnstile ? e(window.turnstile) : t()),
                      (n.onerror = () => {
                        ((c = null), n.remove(), t());
                      }),
                      document.head.append(n));
                  })),
                c));
          } catch {}
          t === u &&
            u.live() &&
            (d
              ? (u.sound()?.chirp(),
                (r = d.render(l, {
                  sitekey: o.k,
                  action: "rsc",
                  cData: o.c,
                  theme: "dark",
                  language: "ru",
                  callback: (e) =>
                    (async function (e, n) {
                      if (i || t !== n || !n.live()) return;
                      i = !0;
                      let l = null;
                      try {
                        l = await window.MI_SECURITY?.event("captcha", e);
                      } catch {}
                      if (((i = !1), t === n && n.live()))
                        if (l?.ok && "s24" !== l.scene) n.pass();
                        else if (l?.ok) n.sound()?.chirp();
                        else {
                          try {
                            window.turnstile?.reset(r);
                          } catch {}
                          (n.heat(1.6), n.sound()?.buzz());
                        }
                    })(e, u),
                  "expired-callback": () => {
                    try {
                      d.reset(r);
                    } catch {}
                  },
                  "error-callback": () => {},
                })))
              : u.shut());
        })(o, s),
        !0),
      rscLeave() {
        (t || l || n) && a();
      },
    });
  })());
