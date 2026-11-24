if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    "#iva{padding:8px;gap:0;overflow:hidden}#iva .g23{width:auto;height:100%;max-width:100%;aspect-ratio:9/16;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#050606;border:0}#iva iframe{display:block;width:100%;height:100%;border:0;background:#050606}#iva .n5i{display:none;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:18px;text-align:center;padding:16px;color:#ece6d5;font:700 clamp(13px,2.5vw,19px)/1.35 'Courier New',monospace}#iva.m1l .g23{display:none}#iva.m1l .n5i{display:flex}.n5i .u51{font:700 56px/1 'Courier New',monospace;color:#e9dfc5;text-shadow:4px 4px #49372a}.n5i .f2q{font-weight:400;opacity:.85;max-width:320px}.n5i a{display:inline-block;max-width:100%;background:#262e29;color:#fff4ce;text-decoration:none;overflow-wrap:anywhere;font:700 clamp(12px,2vw,17px)/1.2 'Courier New',monospace;padding:12px 16px;border:3px solid #cab98d;box-shadow:4px 4px 0 #191b19}.n5i a:focus-visible{outline:3px solid #fff;outline-offset:4px}"),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const { $: t, miAmbientStop: i } = e,
      n = document.createElement("div");
    ((n.className = "p2z"),
      (n.id = "iva"),
      (n.hidden = !0),
      (n.innerHTML =
        '<div class="g23"><iframe id="a5uu" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="eager"></iframe></div><div class="n5i"><span class="u51">▶</span><span id="i7a"></span><a id="t1r" target="_blank" rel="noopener noreferrer"></a></div>'),
      t("f22").append(n));
    const o = t("a5uu"),
      r = t("t1r");
    (e.scene("s11", {
      capture: () => ({
        hidden: n.hidden,
        src: o.getAttribute("src"),
        href: r.getAttribute("href"),
        local: n.classList.contains("m1l"),
      }),
      restore(e) {
        ((n.hidden = !e || e.hidden),
          n.classList.toggle("m1l", !!e?.local),
          e && null !== e.src
            ? o.setAttribute("src", e.src)
            : o.removeAttribute("src"),
          e && null !== e.href && r.setAttribute("href", e.href));
      },
      quiet: () => !n.hidden,
    }),
      document.addEventListener("mi:unlock", (a) => {
        const c = a.detail || {},
          d = c.data || {};
        if (
          "s11" === c.scene &&
          "string" == typeof d.id &&
          "string" == typeof d.url &&
          !e.busy()
        )
          if (
            (e.miRememberAction(),
            (e.unlocked = !0),
            (t("p2c").hidden = !0),
            (t("i7a").textContent = d.ui?.ready || ""),
            (r.textContent = d.ui?.open || ""),
            (n.hidden = !1),
            i(),
            (r.href = d.url),
            "http:" !== location.protocol && "https:" !== location.protocol)
          )
            (n.classList.add("m1l"), o.removeAttribute("src"));
          else {
            n.classList.remove("m1l");
            const e =
              "https://www.youtube.com/embed/" +
              encodeURIComponent(d.id) +
              "?autoplay=1&mute=1&playsinline=1&controls=1&rel=0";
            o.src =
              e +
              (location.origin
                ? "&origin=" + encodeURIComponent(location.origin)
                : "");
          }
      }));
  })());
