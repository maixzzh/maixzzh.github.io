/* 用户上传曲目的 IndexedDB 存储封装
   ---------------------------------------------------------------
   记录 { id, title, type, blob, size, addedAt } 存于库 blog-media /
   store tracks（keyPath id，自增）。API 全部回调风格（与全站 ES5
   一致），不引入 Promise：

     window.UserTracksStore.supported      布尔：浏览器是否提供 IndexedDB
     put(record, cb)          cb(err)；成功后 record.id 已回填
     remove(id, cb)           cb(err)
     all(cb)                  cb(err, records[])（按 addedAt 升序）

   无依赖、defer 加载；music-menu.js / music-upload.js 通过全局对象
   访问，加载顺序必须排在这两个文件之前（head.html 已保证）。
   为什么不用 localStorage：MP3 动辄 3–5MB，localStorage 每源站约 5MB
   且要 base64（体积 ×1.33），IndexedDB 直接存 Blob、配额数百 MB 级。 */
(function () {
  'use strict';

  var DB_NAME = 'blog-media';
  var DB_VERSION = 1;
  var STORE = 'tracks';

  var supported = !!(typeof window !== 'undefined' && window.indexedDB);

  var db = null;        /* 已打开的连接；null = 尚未打开 */
  var pending = null;   /* 打开期间的等待队列：[[cb, cb, …], 完成时清空] */

  /* 打开连接（幂等，调用方无需关心是否已打开）。失败时不缓存失败态，
     下次调用会重新尝试打开（隐私模式中途授权等场景可恢复） */
  function open(cb) {
    if (db) { cb(null); return; }
    if (pending) { pending.push(cb); return; }
    pending = [cb];
    var req;
    try {
      req = window.indexedDB.open(DB_NAME, DB_VERSION);
    } catch (e) {
      flush(e);   /* 个别安全上下文会同步抛错（如禁用存储的 iframe） */
      return;
    }
    req.onupgradeneeded = function () {
      var d = req.result;
      if (!d.objectStoreNames.contains(STORE)) {
        d.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = function () {
      db = req.result;
      flush(null);
    };
    req.onerror = function () {
      flush(req.error || new Error('IndexedDB open failed'));
    };
    req.onblocked = function () {
      /* 旧连接未释放（通常来自其它标签页）：本次放弃，让调用方提示 */
      flush(new Error('IndexedDB open blocked'));
    };
  }

  function flush(err) {
    var q = pending;
    pending = null;
    for (var i = 0; i < q.length; i++) { q[i](err); }
  }

  /* 打开 → 事务 → 请求，统一收口；getAll 不带 query 参数（老内核不吃 null） */
  function run(mode, method, arg, cb) {
    open(function (err) {
      if (err) { cb(err); return; }
      var tx, req;
      try {
        tx = db.transaction(STORE, mode);
        req = method === 'getAll' ? tx.objectStore(STORE).getAll()
                                  : tx.objectStore(STORE)[method](arg);
      } catch (e) {
        cb(e);
        return;
      }
      tx.oncomplete = function () { cb(null, req.result); };
      tx.onerror = function () { cb(tx.error || new Error('transaction failed')); };
      tx.onabort = function () { cb(tx.error || new Error('transaction aborted')); };
    });
  }

  window.UserTracksStore = {
    supported: supported,

    put: function (record, cb) {
      if (!supported) { cb(new Error('IndexedDB unavailable')); return; }
      run('readwrite', 'put', record, function (err, key) {
        if (!err && record.id == null) { record.id = key; }   /* 回填自增主键，删除时要用 */
        cb(err);
      });
    },

    remove: function (id, cb) {
      if (!supported) { cb(new Error('IndexedDB unavailable')); return; }
      run('readwrite', 'delete', id, cb);
    },

    all: function (cb) {
      if (!supported) { cb(null, []); return; }
      run('readonly', 'getAll', null, function (err, records) {
        if (err) { cb(err); return; }
        var list = records || [];
        list.sort(function (a, b) { return (a.addedAt || 0) - (b.addedAt || 0); });
        cb(null, list);
      });
    }
  };
})();
