if (!document.getElementById("w35")) throw (location.reload(), 0);
((() => {
  const t = document.createElement("style");
  ((t.textContent =
    "#vj7{pointer-events:none}#t5oi{width:100%;justify-content:center;color:#f4e6c9;background:0 0;border-color:transparent;box-shadow:none;outline:0}#t5oi:focus-visible canvas{outline:1px dashed currentColor;outline-offset:4px}#t5oi canvas{display:block;width:166px;max-width:85%;height:auto;margin:auto;image-rendering:pixelated}#t6b:empty{display:none}#t6b{position:absolute;top:100%;left:0;width:100%;font-size:13px;color:#f4e6c9;text-align:center}"),
    document.head.append(t));
})(),
  (() => {
    "use strict";
    const t = window.MI_CORE;
    if (!t) return;
    const { $: e, input: n } = t,
      o = e("x1v");
    if (!o) return;
    const i = document.createElement("canvas");
    ((i.id = "vj7"), (i.width = 464), (i.height = 464), o.append(i));
    const a = document.createElement("template");
    ((a.innerHTML =
      '<button type="button" class="g2r" id="t5oi" hidden><canvas id="m2w" width="83" height="7"></canvas></button><input id="e21" type="file" accept="image/*" multiple hidden><span id="t6b"></span>'),
      e("ymc").append(a.content));
    const d = e("t5oi"),
      c = n.closest(".g2r"),
      l = e("e21"),
      s = e("t6b"),
      r = [];
    let h = !1;
    function u() {
      const t = !o.hidden && h;
      ((c.hidden = t), (d.hidden = !t), o.hidden && (s.textContent = ""));
    }
    function p() {
      const t = i.getContext("2d");
      t.clearRect(0, 0, i.width, i.height);
      for (const e of r) t.drawImage(e, 0, 0);
    }
    (d.addEventListener("click", () => l.click()),
      l.addEventListener("change", async () => {
        const t = [...l.files];
        if (((l.value = ""), !t.length)) return;
        if (r.length + t.length > 12 || t.some((t) => t.size > 16777216))
          return void (s.textContent =
            "Выберите до 12 изображений размером до 16 МБ каждое.");
        ((d.disabled = !0), (s.textContent = ""));
        const e = [];
        try {
          for (const n of t) {
            const t = document.createElement("canvas");
            ((t.width = i.width), (t.height = i.height));
            const o = t.getContext("2d", { willReadFrequently: !0 }),
              a = await createImageBitmap(n);
            try {
              ((o.imageSmoothingEnabled = !1),
                o.drawImage(a, 0, 0, t.width, t.height));
            } finally {
              a.close();
            }
            const d = o.getImageData(0, 0, t.width, t.height);
            for (let t = 0; t < d.data.length; t += 4)
              Math.min(d.data[t], d.data[t + 1], d.data[t + 2]) >= 245 &&
                (d.data[t + 3] = 0);
            (o.putImageData(d, 0, 0), e.push(t));
          }
          (r.push(...e), p());
        } catch {
          s.textContent =
            "Не удалось прочитать изображение. Попробуйте PNG, JPEG или WebP.";
        } finally {
          d.disabled = !1;
        }
      }),
      t.scene("k01", {
        restore() {
          u();
        },
        undo: function () {
          return !(
            o.hidden ||
            (!d.disabled &&
              (!r.length || (r.pop(), (s.textContent = ""), p(), 0)))
          );
        },
      }),
      document.addEventListener("mi:unlock", (t) => {
        const n = t.detail || {},
          i = n.data || {};
        "k01" !== n.scene ||
          o.hidden ||
          h ||
          (!(function (t) {
            const n = {
                З: "11110 00001 00001 01110 00001 00001 11110",
                А: "01110 10001 10001 11111 10001 10001 10001",
                Г: "11111 10000 10000 10000 10000 10000 10000",
                Р: "11110 10001 10001 11110 10000 10000 10000",
                У: "10001 10001 10001 01111 00001 00001 11110",
                И: "10001 10001 10011 10101 11001 10001 10001",
                Т: "11111 00100 00100 00100 00100 00100 00100",
                Е: "11111 10000 10000 11110 10000 10000 11111",
                К: "10001 10010 10100 11000 10100 10010 10001",
                Л: "00111 01001 01001 01001 01001 01001 10001",
                Ю: "10110 11001 11001 11001 11001 11001 10110",
                Ч: "10001 10001 10001 01111 00001 00001 00001",
              },
              o = e("m2w"),
              i = o.getContext("2d");
            (i.clearRect(0, 0, o.width, o.height),
              (i.fillStyle = "#f4e6c9"),
              [...t.toUpperCase()].forEach((t, e) =>
                n[t]?.split(" ").forEach((t, n) =>
                  [...t].forEach((t, o) => {
                    "1" === t && i.fillRect(6 * e + o, n, 1, 1);
                  }),
                ),
              ));
          })("string" == typeof i.label ? i.label : ""),
          (h = !0),
          u(),
          d.focus({ preventScroll: !0 }));
      }));
  })());
