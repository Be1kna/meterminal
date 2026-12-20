(function () {
  'use strict';

  // Stop a previous copy of this standalone snippet, if pasted twice.
  if (typeof window._s03PreviewStop === 'function') window._s03PreviewStop();

  var STYLE_ID = 'mi-preview-style';
  var PANEL_ID = 'mi-p';
  var CANVAS_ID = 'mi-pc';
  var LABEL_ID = 'mi-pl';
  var PREVIEW_W = 218;
  var PREVIEW_H = 81;
  var SCENE_CHECK_MS = 250;

  var panel = null;
  var canvas = null;
  var label = null;
  var lastDoor = null;
  var sceneTimer = null;
  var stopped = false;

  function inS03() {
    try {
      return !!(window.MI && typeof window.MI.get === 'function' && window.MI.get('s03'));
    } catch (e) {
      return false;
    }
  }

  function fileName(src) {
    return String(src || '').split('/').pop().split('?')[0] || '—';
  }

  function getDoors() {
    return Array.prototype.slice.call(document.querySelectorAll('.j5f'))
      .filter(function (e) {
        return !e.hidden && e.getBoundingClientRect().width > 0;
      })
      .sort(function (a, b) {
        var ar = a.getBoundingClientRect();
        var br = b.getBoundingClientRect();
        var ax = ar.left + ar.width / 2;
        var bx = br.left + br.width / 2;
        if (ax !== bx) return ax - bx;
        return (ar.top + ar.height / 2) - (br.top + br.height / 2);
      });
  }

  function hidePreview() {
    lastDoor = null;
    if (panel) panel.style.display = 'none';
  }

  function renderPreview(door) {
    // The preview belongs exclusively to the s03 scene.
    if (!inS03()) {
      hidePreview();
      return;
    }

    if (door === lastDoor) return;
    lastDoor = door;

    if (!door) {
      panel.style.display = 'none';
      return;
    }

    var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx || !door.complete || door.naturalWidth < 259 || door.naturalHeight < 278) {
      panel.style.display = 'none';
      return;
    }

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, PREVIEW_W, PREVIEW_H);
    ctx.drawImage(door, 41, 197, PREVIEW_W, PREVIEW_H, 0, 0, PREVIEW_W, PREVIEW_H);
    label.textContent = 'Дверь ' + (getDoors().indexOf(door) + 1) + ' (' + fileName(door.src) + ')';
    panel.style.display = 'block';
  }

  function onMouseMove(e) {
    // Cheap scene gate first: outside s03, make sure a stale preview from
    // the previous scene can never remain visible.
    if (!inS03()) {
      hidePreview();
      return;
    }

    var door = e.target && e.target.closest ? e.target.closest('.j5f') : null;
    renderPreview(door);
  }

  function checkScene() {
    if (stopped) return;
    if (!inS03()) hidePreview();
  }

  function build() {
    var oldStyle = document.getElementById(STYLE_ID);
    if (oldStyle) oldStyle.remove();
    var oldPanel = document.getElementById(PANEL_ID);
    if (oldPanel) oldPanel.remove();

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent =
      '#mi-p{position:fixed;left:14px;bottom:14px;z-index:2147483646;display:none;' +
      'background:linear-gradient(180deg,rgba(24,14,8,.95),rgba(12,7,4,.96));' +
      'border:1px solid rgba(212,175,55,.65);border-radius:12px;padding:8px;' +
      'box-shadow:0 12px 36px #000;pointer-events:none;text-align:center}';
    document.head.appendChild(style);

    panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.innerHTML =
      '<canvas id="mi-pc" width="218" height="81" ' +
      'style="width:218px;height:81px;display:block;border-radius:6px;image-rendering:pixelated"></canvas>' +
      '<div id="mi-pl" style="margin-top:6px;font:600 11.5px monospace;color:#ffd54f;letter-spacing:.5px"></div>';
    document.body.appendChild(panel);

    canvas = document.getElementById(CANVAS_ID);
    label = document.getElementById(LABEL_ID);

    document.addEventListener('mousemove', onMouseMove);
    sceneTimer = setInterval(checkScene, SCENE_CHECK_MS);
    checkScene();
  }

  function stop() {
    stopped = true;
    document.removeEventListener('mousemove', onMouseMove);
    if (sceneTimer) clearInterval(sceneTimer);
    if (panel) panel.remove();
    var style = document.getElementById(STYLE_ID);
    if (style) style.remove();
    if (window._s03PreviewStop === stop) delete window._s03PreviewStop;
  }

  window._s03PreviewStop = stop;

  if (document.body) {
    build();
  } else {
    document.addEventListener('DOMContentLoaded', build, { once: true });
  }
})();

