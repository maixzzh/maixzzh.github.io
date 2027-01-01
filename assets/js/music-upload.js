/* /setting/ 上传音乐
   ---------------------------------------------------------------
   - 扩展名白名单与 music.json / audio-player.js 的 AUDIO_EXT 同源；
     单曲 ≤ 30MB（IndexedDB 直存 Blob，不走 base64）
   - FileReader 读入（进度条）→ UserTracksStore.put（IndexedDB）→ 渲染列表
   - 列表行：标题 / 大小 / 试听 / 删除；增删后派发 'user-tracks-change'，
     music-menu.js 监听后重混曲目面板的「本地上传」分组（灵动岛入口）
   - 试听直接驱动 #nav-music-audio：顶栏灵动岛经 audio-player.js 的
     事件中枢自动点亮，无需与 music-menu.js 的函数级耦合
   元素缺失即退出；不支持 IndexedDB 时禁用控件并说明。
   无依赖（仅读 window.UserTracksStore）、defer 加载。 */
(function () {
  'use strict';

  var AUDIO_EXT = /\.(mp3|m4a|m4b|aac|ogg|oga|opus|wav|flac|weba)$/i;
  var MAX_BYTES = 30 * 1024 * 1024;

  var input = document.getElementById('custom-music-input');
  var listEl = document.getElementById('custom-music-list');
  var note = document.getElementById('custom-music-note');
  var progress = document.getElementById('custom-music-progress');
  var store = window.UserTracksStore;
  if (!input || !listEl) { return; }   /* 非设置页静默退出 */
  if (!store || !store.supported) {
    input.disabled = true;
    if (note) { note.textContent = '当前浏览器不支持 IndexedDB，无法保存上传的音乐。'; }
    return;
  }

  var records = [];   /* 内存副本：{id, title, type, blob, size, addedAt} */

  function setNote(text) { if (note) { note.textContent = text || ''; } }

  function notify() {
    document.dispatchEvent(new CustomEvent('user-tracks-change'));
  }

  function fmtSize(bytes) {
    if (bytes >= 1048576) { return (bytes / 1048576).toFixed(1) + ' MB'; }
    return Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }

  /* 去扩展名走白名单而非贪婪正则，与 audio-player.js 的 basename 同源思路 */
  function titleOf(name) {
    return String(name || '').replace(AUDIO_EXT, '') || '未命名';
  }

  function render() {
    listEl.innerHTML = '';
    if (!records.length) {
      setNote('还没有上传过音乐。上传后会保存在本机浏览器（IndexedDB）、出现在顶栏「背景音乐」面板的「本地上传」分组；单曲上限 30MB。');
      return;
    }
    for (var i = 0; i < records.length; i++) {
      listEl.appendChild(buildRow(records[i]));
    }
  }

  function buildRow(rec) {
    var li = document.createElement('li');

    var title = document.createElement('span');
    title.className = 'music-upload-item-title';
    title.textContent = rec.title;
    title.setAttribute('title', rec.title);

    var size = document.createElement('span');
    size.className = 'music-upload-item-size';
    size.textContent = fmtSize(rec.size || 0);

    var playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.textContent = '试听';
    playBtn.addEventListener('click', function () { preview(rec); });

    var delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'music-upload-delete';
    delBtn.textContent = '删除';
    delBtn.addEventListener('click', function () { removeTrack(rec); });

    li.appendChild(title);
    li.appendChild(size);
    li.appendChild(playBtn);
    li.appendChild(delBtn);
    return li;
  }

  /* 试听：直接驱动背景音乐宿主。不写入 music-menu.js 的当前下标 ——
     播完后若曲目面板已加载，它的 ended 续播链会接第一首（index 找不到
     时的既有降级行为）；未加载过则自然停止，无异常路径 */
  function preview(rec) {
    var audio = document.getElementById('nav-music-audio');
    if (!audio) { return; }
    audio.setAttribute('data-title', rec.title);
    audio.setAttribute('src', URL.createObjectURL(rec.blob));
    var pr = audio.play();
    if (pr && pr.catch) {
      pr.catch(function () { /* 自动播放被拒：留给用户点灵动岛的 ▶ */ });
    }
  }

  function removeTrack(rec) {
    store.remove(rec.id, function (err) {
      if (err) { setNote('删除失败，请重试。'); return; }
      for (var i = 0; i < records.length; i++) {
        if (records[i].id === rec.id) { records.splice(i, 1); break; }
      }
      render();
      notify();
    });
  }

  function handleFile(file) {
    if (!file) { return; }
    if (!AUDIO_EXT.test(file.name)) {
      setNote('不支持的文件类型，请选择 MP3 / M4A / OGG / OPUS / WAV / FLAC 等音频文件。');
      return;
    }
    if (file.size > MAX_BYTES) {
      setNote('音频超过 30MB，无法保存。');
      return;
    }
    setNote('正在导入「' + titleOf(file.name) + '」…');
    if (progress) {
      progress.hidden = false;
      progress.value = 0;
    }
    input.disabled = true;   /* 导入期间锁定，防止误触重复提交 */

    var reader = new FileReader();
    reader.onprogress = function (e) {
      if (progress && e.lengthComputable) {
        progress.value = Math.round(e.loaded / e.total * 100);
      }
    };
    reader.onload = function () {
      var record = {
        title: titleOf(file.name),
        type: file.type || 'audio/mpeg',
        blob: new Blob([reader.result], { type: file.type || 'audio/mpeg' }),
        size: file.size,
        addedAt: Date.now()
      };
      store.put(record, function (err) {
        input.disabled = false;
        if (progress) { progress.hidden = true; progress.value = 0; }
        if (err) { setNote('保存失败：本机存储不可用或空间不足。'); return; }
        records.push(record);
        render();
        notify();
        setNote('「' + record.title + '」已保存，可在顶栏「背景音乐」面板播放。');
      });
    };
    reader.onerror = function () {
      input.disabled = false;
      if (progress) { progress.hidden = true; progress.value = 0; }
      setNote('读取文件失败，请重试。');
    };
    reader.readAsArrayBuffer(file);
  }

  input.addEventListener('change', function () {
    handleFile(input.files && input.files[0]);
    input.value = '';   /* 允许连续选择同一首 */
  });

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

  /* 启动：读出已有曲目并渲染 */
  store.all(function (err, list) {
    if (err) { setNote('读取已上传的音乐失败，请刷新页面重试。'); return; }
    records = list || [];
    render();
  });
})();
