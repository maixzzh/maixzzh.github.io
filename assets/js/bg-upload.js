/* /setting/ 背景图片上传
   ---------------------------------------------------------------
   读入 → canvas 压缩（最长边 1920px、JPEG 0.82；结果超 1.5MB 字符时
   降质量 0.65 重试一次，仍超则报错）→ localStorage('custom-bg') →
   写 <html> 内联 --body-bg-image + data-custom-bg（内联样式压过
   :root / html[data-theme] 的默认背景）。
   「恢复默认」清存储并摘除内联覆盖，回落 bg.jpg / bg-dark.jpg。
   与 head.html 内联脚本共用同一键名与注入方式（它负责刷新时提前
   注入防闪）；元素缺失即退出。无依赖、defer 加载。
   为什么不用 Cookie：单条约 4KB 且随每次请求发送，图片放不下。 */
(function () {
  'use strict';

  var KEY = 'custom-bg';
  var MAX_SRC_BYTES = 20 * 1024 * 1024;   /* 源文件上限 20MB */
  var MAX_EDGE = 1920;                    /* 压缩后最长边 */
  var TARGET_CHARS = 1.5 * 1024 * 1024;   /* 压缩结果字符串长度上限（约 1.5MB） */

  var input = document.getElementById('custom-bg-input');
  var resetBtn = document.getElementById('custom-bg-reset');
  var note = document.getElementById('custom-bg-note');
  if (!input || !note) { return; }   /* 非设置页静默退出 */

  var op = 0;   /* 操作序号：过期异步结果（压缩完成前点了恢复默认/又选了新图）直接丢弃 */

  function setNote(text) { note.textContent = text; }

  /* 注入与撤销（与 head.html 内联脚本同一套逻辑） */
  function apply(url) {
    document.documentElement.style.setProperty('--body-bg-image', 'url("' + url + '")');
    document.documentElement.dataset.customBg = 'on';
  }

  function clearApply() {
    document.documentElement.style.removeProperty('--body-bg-image');
    delete document.documentElement.dataset.customBg;
  }

  function kb(chars) {
    return Math.max(1, Math.round(chars / 1024));
  }

  function compress(img, cb) {
    var url = null;
    try {
      var scale = Math.min(1, MAX_EDGE / Math.max(img.width, img.height));
      var w = Math.max(1, Math.round(img.width * scale));
      var h = Math.max(1, Math.round(img.height * scale));
      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';   /* JPEG 无 alpha：透明区域落白底，与设置页说明一致 */
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      url = canvas.toDataURL('image/jpeg', 0.82);
      if (url.length > TARGET_CHARS) { url = canvas.toDataURL('image/jpeg', 0.65); }
      if (url.length > TARGET_CHARS) { url = null; }
    } catch (e) {
      /* 超大尺寸图（个别浏览器 canvas 上限）或编码失败：统一按失败处理 */
      url = null;
    }
    cb(url);
  }

  function handleFile(file) {
    if (!file) { return; }
    /* 个别系统对图片报空 MIME：类型不认时用扩展名兜底 */
    var isImage = file.type.indexOf('image/') === 0 ||
      /\.(jpe?g|png|webp|gif|bmp|avif|heic)$/i.test(file.name);
    if (!isImage) {
      setNote('请选择图片文件（JPG / PNG / WebP 等）。');
      return;
    }
    if (file.size > MAX_SRC_BYTES) {
      setNote('图片超过 20MB，无法处理，请先压缩或换一张。');
      return;
    }
    setNote('正在处理图片…');

    var myOp = ++op;
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      URL.revokeObjectURL(url);
      if (myOp !== op) { return; }   /* 期间点了恢复默认 / 换了新图：丢弃这次结果 */
      compress(img, function (dataUrl) {
        if (!dataUrl) {
          setNote('图片压缩后仍然过大，保存失败，请换一张更小的图片。');
          return;
        }
        try {
          localStorage.setItem(KEY, dataUrl);
        } catch (e) {
          /* QuotaExceededError / 隐私模式 */
          setNote('保存失败：本机存储空间不足或不可用。');
          return;
        }
        apply(dataUrl);
        setNote('已保存并应用（压缩后约 ' + kb(dataUrl.length) + ' KB，仅本机浏览器可见）。');
      });
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      setNote('图片读取失败，请换一张再试。');
    };
    img.src = url;
  }

  input.addEventListener('change', function () {
    handleFile(input.files && input.files[0]);
    input.value = '';   /* 允许连续选择同一张 */
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      op++;   /* 使进行中的压缩结果失效 */
      try { localStorage.removeItem(KEY); } catch (e) { /* 隐私模式：本来也读不到 */ }
      clearApply();
      setNote('已恢复默认背景。');
    });
  }

  /* 隐藏 input 无法聚焦：给 label 补 tabindex 与 Enter/空格激活，键盘可达 */
  var label = input.labels && input.labels[0];
  if (label) {
    label.setAttribute('tabindex', '0');
    label.setAttribute('role', 'button');
    label.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        input.click();
      }
    });
  }
})();
