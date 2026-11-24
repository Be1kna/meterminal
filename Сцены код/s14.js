if (!document.getElementById("w35")) throw (location.reload(), 0);
(() => {
  "use strict";
  const e = window.MI_CORE;
  e &&
    document.addEventListener("mi:unlock", (t) => {
      const s = t.detail || {},
        n = s.data || {};
      "s14" !== s.scene ||
        "string" != typeof n.message ||
        e.busy() ||
        (e.miRememberAction(), e.say(n.message));
    });
})();
