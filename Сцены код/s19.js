if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const e = document.createElement("style");
  ((e.textContent =
    '#y19{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:var(--u26,#65d4ec);color:#17151c;isolation:isolate;overflow:hidden}#y19::after{content:"";position:absolute;inset:-10px;pointer-events:none;background:repeating-linear-gradient(0deg,#0004 0 2px,transparent 2px 5px);animation:u27 .18s steps(3) infinite}@keyframes u27{to{transform:translateY(5px)}}#y19 canvas{width:46px;height:auto;image-rendering:pixelated}#y19 output{display:none;padding:14px;text-align:center}#y19.r3oc output{display:block;color:#000;font:700 clamp(30px,9vw,100px)/1 system-ui,sans-serif}#y19.j88{background:#07120a;color:#83f294}#y19.j88 output{display:block;box-sizing:border-box;font:700 15px/1.16 "Courier New",monospace;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;width:min(100%,690px);max-height:100%;overflow:hidden;padding:8px 12px;text-shadow:1px 0 #397847}#y19.j88::after{opacity:.22}#y19.b57{background:repeating-linear-gradient(0deg,#222 0 2px,#aaa 2px 3px,#131313 3px 7px)}#y19.b57::after{background:repeating-linear-gradient(0deg,transparent 0 3px,#fff9 3px 5px,#000 5px 7px)}body.i61{--mi-rgb-accent:var(--u28);--mi-rgb-opacity:.49}@media(prefers-reduced-motion:reduce){#y19::after{animation:none}}'),
    document.head.append(e));
})(),
  (() => {
    "use strict";
    const e = window.MI_CORE;
    if (!e) return;
    const { $: t, input: n, face: o } = e,
      a = t("l5g"),
      i = t("e5a"),
      s = t("ymc"),
      r = ["#65d4ec", "#ef8ec1", "#f4dd70", "#b389e1", "#83d582"],
      c = document.createElement("div");
    ((c.id = "y19"),
      (c.hidden = !0),
      (c.innerHTML =
        '<canvas id="y1w" hidden></canvas><output id="boz"></output>'),
      t("f22").append(c));
    const l = t("y1w"),
      d = t("boz"),
      p = {
        active: !1,
        phase: 0,
        step: 0,
        presses: [],
        shown: "",
        from: 0,
        last: null,
        rest: null,
        cycle: null,
        flash: null,
        end: null,
        tone: null,
        toneTimer: null,
      },
      u = () => parseFloat(a.style.getPropertyValue("--rotation")) || 0;
    function h(e) {
      ((p.phase = e),
        c.classList.toggle("r3oc", 2 === e),
        c.classList.toggle("j88", 3 === e),
        c.classList.toggle("b57", 4 === e));
    }
    function m() {
      const e = r[p.step];
      (c.style.setProperty("--u26", e),
        document.body.style.setProperty("--u28", e));
      const t = 1 === p.phase ? p.shown : "";
      if (((l.hidden = !t), !t)) return;
      ((l.width = 7 * t.length), (l.height = 10));
      const n = l.getContext("2d");
      ((n.font = "bold 11px monospace"),
        (n.textBaseline = "middle"),
        (n.textAlign = "center"),
        (n.fillStyle = "#17151c"),
        n.fillText(t, l.width / 2, 5));
      const o = n.getImageData(0, 0, l.width, l.height);
      for (let e = 3; e < o.data.length; e += 4)
        o.data[e] = o.data[e] >= 110 ? 255 : 0;
      n.putImageData(o, 0, 0);
    }
    function g() {
      if (!p.active || 3 !== p.phase) return;
      const e = c.clientHeight;
      for (
        let t = 16;
        t >= 6 && ((d.style.fontSize = t + "px"), !(d.scrollHeight <= e));
        t -= 0.25
      );
    }
    function f() {
      (clearInterval(p.toneTimer), (p.toneTimer = null));
      const e = p.tone;
      ((p.tone = null),
        e &&
          (e.out.gain.setTargetAtTime(0, e.ctx.currentTime, 0.03),
          setTimeout(() => {
            for (const { o: t, g: n } of e.voices) {
              try {
                t.stop();
              } catch (e) {}
              (t.disconnect(), n.disconnect());
            }
            e.out.disconnect();
          }, 200)));
    }
    function y(t = !0) {
      p.active &&
        ((p.active = !1),
        clearInterval(p.cycle),
        clearTimeout(p.rest),
        clearTimeout(p.end),
        clearTimeout(p.flash),
        f(),
        t && window.MI_SECURITY?.event("lux", "off"),
        document.body.classList.remove("i61"),
        document.body.style.removeProperty("--u28"),
        (d.textContent = ""),
        d.style.removeProperty("font-size"),
        (c.hidden = !0),
        h(0),
        e.setDial(p.from),
        (s.hidden = !1),
        (o.hidden = !1),
        e.wake());
    }
    function v() {
      (clearTimeout(p.rest),
        (1 !== p.phase && 2 !== p.phase) ||
          (p.rest = setTimeout(() => {
            p.active &&
              u() !== p.last &&
              ((p.last = u()),
              window.MI_SECURITY?.event(
                "dial",
                String(((Math.round(u() / 30) % 12) + 12) % 12 || 12),
              ));
          }, 500)));
    }
    (new ResizeObserver(g).observe(c),
      i.addEventListener("pointerdown", () => {
        p.active && clearTimeout(p.rest);
      }),
      i.addEventListener("pointercancel", () => {
        p.active && v();
      }),
      window.addEventListener("keydown", (e) => {
        "Escape" === e.key && p.active && y();
      }),
      document.addEventListener("mi:unlock", (t) => {
        const a = t.detail || {},
          i = a.data || {};
        var l;
        if ("s19" === a.scene)
          if ("command" !== a.sent?.kind) {
            if (
              p.active &&
              "dial" === a.sent?.kind &&
              "string" == typeof i.text
            )
              return 2 === p.phase
                ? ((l = i.text),
                  clearInterval(p.cycle),
                  clearTimeout(p.rest),
                  document.body.classList.remove("i61"),
                  f(),
                  h(3),
                  (d.textContent = l),
                  m(),
                  g(),
                  void (p.end = setTimeout(() => {
                    (h(4),
                      (d.textContent = ""),
                      (p.end = setTimeout(() => {
                        (y(!1), e.fail());
                      }, 650)));
                  }, 1e4)))
                : void (
                    1 === p.phase &&
                    (h(2), (p.shown = ""), (d.textContent = i.text), m())
                  );
          } else
            p.active ||
              e.busy() ||
              (Object.assign(p, {
                active: !0,
                step: 0,
                presses: [],
                shown: "",
                from: u(),
                last: u(),
              }),
              h(1),
              e.stopMiSpeech(),
              e.hideCalcResult(),
              (n.value = ""),
              n.blur(),
              (s.hidden = !0),
              (o.hidden = !0),
              document.body.classList.add("i61"),
              (c.hidden = !1),
              m(),
              (p.cycle = setInterval(() => {
                ((p.presses = []),
                  (p.shown = ""),
                  clearTimeout(p.flash),
                  (p.step = (p.step + 1) % r.length),
                  m());
              }, 3e3)),
              e.miAmbientStop(),
              (function () {
                const t = e.audio();
                if (t)
                  try {
                    const e = t.createGain();
                    ((e.gain.value = 1), e.connect(t.destination));
                    const n = Array.from({ length: 6 }, () => {
                        const n = t.createOscillator(),
                          o = t.createGain();
                        return (
                          (o.gain.value = 0),
                          n.connect(o),
                          o.connect(e),
                          n.start(),
                          { o: n, g: o }
                        );
                      }),
                      o = () => {
                        const e = t.currentTime;
                        n.forEach(({ o: t, g: o }, a) => {
                          const i = (a + e / 11) % n.length;
                          (t.frequency.setTargetAtTime(46 * 2 ** i, e, 0.025),
                            o.gain.setTargetAtTime(
                              0.024 *
                                Math.pow(Math.sin((Math.PI * i) / n.length), 4),
                              e,
                              0.025,
                            ));
                        });
                      };
                    ((p.tone = { ctx: t, out: e, voices: n }),
                      o(),
                      (p.toneTimer = setInterval(o, 45)),
                      "running" !== t.state && t.resume().catch(() => {}));
                  } catch (e) {}
              })());
      }),
      e.scene("s19", {
        owns: () => p.active,
        submit() {
          n.value = "";
        },
        quiet: () => p.active,
        holdColor: (e) =>
          !!p.active &&
          (1 === p.phase &&
            (async function (e) {
              const t = p.step;
              p.presses = [...p.presses, e].slice(-3);
              const n = await window.MI_SECURITY?.event(
                "lux",
                t + ":" + p.presses.join("."),
              );
              p.active &&
                1 === p.phase &&
                p.step === t &&
                n?.ok &&
                "string" == typeof n.text &&
                ((p.presses = []),
                (p.shown = n.text),
                m(),
                clearTimeout(p.flash),
                (p.flash = setTimeout(() => {
                  ((p.shown = ""), m());
                }, 350)));
            })(e),
          !0),
        holdDial: () => !!p.active && (v(), !0),
        holdLever: () => p.active,
        undo: () => !!p.active && ((1 !== p.phase && 2 !== p.phase) || y(), !0),
      }));
  })());
