/* 玻璃不透明度：写 <html data-glass-opacity>，CSS 再映射为 --glass-alpha
   ---------------------------------------------------------------
   允许值 5/20/30/40/50/60/70/80/90/99（%），持久化为 localStorage('glass-opacity')。
   仅 liquid / frost 生效；liquid 范围 5–90，frost 范围 70–99；solid 控件禁用。
   与 glass-style.js 通过 'glass-style-change' 事件联动：切换风格后重新
   计算上下限、档位禁用态与下拉值（低于下限 / 高于上限都钳回并写回存储）。
   无依赖、defer 加载；head 内联脚本已预置 data-glass-opacity 防闪动 */
(function () {
  'use strict';

  var VALUES = [5, 20, 30, 40, 50, 60, 70, 80, 90, 99];   /* 合法档位，与 head.html 内联脚本一致 */
  var DEFAULTS = { liquid: 40, frost: 80, solid: 40 };
  var MINS = { liquid: 5, frost: 70, solid: 0 };
  var CAPS = { liquid: 90, frost: 99, solid: 99 };
  var KEY = 'glass-opacity';

  var root = document.documentElement;
  var select = document.getElementById('glass-opacity');
  var note = document.getElementById('glass-opacity-note');
  var preference = readPreference();   /* 用户显式选择；null = 使用当前风格默认值 */

  function normalize(value) {
    var n = parseInt(value, 10);
    return VALUES.indexOf(n) === -1 ? null : n;
  }

  function readPreference() {
    try {
      return normalize(localStorage.getItem(KEY));
    } catch (e) {
      return null;   /* 隐私模式 / 禁用存储 */
    }
  }

  function savePreference(value) {
    try { localStorage.setItem(KEY, String(value)); } catch (e) { /* 忽略 */ }
  }

  function currentStyle() {
    var style = root.dataset.glass;
    return (style === 'liquid' || style === 'frost' || style === 'solid') ? style : 'liquid';
  }

  function noteFor(style) {
    if (style === 'solid') {
      return '纯色模式不使用玻璃不透明度，切换到液态或模糊模式后生效。';
    }
    if (style === 'liquid') {
      return 'Liquid Glass 可选 5%–90%（99% 不可用）；高斯模糊最低 70%。';
    }
    return '高斯模糊可选 70%–99%；Liquid Glass 最低 5%。';
  }

  function apply() {
    var style = currentStyle();
    var value = preference == null ? DEFAULTS[style] : preference;

    /* 切换风格后可能超出新区间：双向钳制并写回，保证存储值与下拉一致 */
    if (value < MINS[style] || value > CAPS[style]) {
      value = Math.min(Math.max(value, MINS[style]), CAPS[style]);
      if (preference != null) {
        preference = value;
        savePreference(value);
      }
    }

    root.dataset.glassOpacity = String(value);

    if (!select) { return; }   /* 其余页面只需要 data 属性 */

    select.disabled = style === 'solid';
    /* 选项级禁用：落在 [MINS, CAPS] 之外的档位不可选（liquid 禁 99，
       frost 禁 5–60；solid 时整条 select 已禁用，选项态无影响） */
    for (var i = 0; i < select.options.length; i++) {
      var v = normalize(select.options[i].value);
      select.options[i].disabled = (v == null || v < MINS[style] || v > CAPS[style]);
    }
    select.value = String(value);
    if (note) { note.textContent = noteFor(style); }
  }

  if (select) {
    select.addEventListener('change', function () {
      var picked = normalize(select.value);
      if (picked == null) { return; }
      preference = picked;
      savePreference(picked);
      apply();
    });
  }

  /* glass-style.js 在 setStyle() 里派发；切换风格立即重算 */
  document.addEventListener('glass-style-change', apply);

  apply();
})();
