if (!document.getElementById("w35")) throw (location.reload(), 0);
(() => {
  "use strict";
  const e = window.MI_CORE;
  e &&
    document.addEventListener("mi:unlock", (t) => {
      "s07" !== (t.detail || {}).scene ||
        e.busy() ||
        (e.miRememberAction(),
        e.u13
          ? ((e.input.value = ""), e.run("greet"))
          : e.say("Приветствую вас, пользователь"));
    });
})();
