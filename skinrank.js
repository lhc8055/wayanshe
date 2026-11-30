/**
 * skinrank.js —— 站内皮肤榜单查询（供影崽直接答）
 *
 * <script src="./skinrank.js?v=g"></script>
 * SkinRank.load('./skins.json')
 * SkinRank.answer('狂怒皮肤排名')  → 直接一句话榜单
 * SkinRank.context(q)              → 给模型的参考资料
 */
(function (g) {
  'use strict';
  var DB = null, LIST = [];

  function load(url) {
    return fetch(url, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { DB = d || null; LIST = (d && d.weapons) || []; return LIST.length; })
      .catch(function () { DB = null; LIST = []; return 0; });
  }

  function ready() { return !!DB && LIST.length > 0; }

  function findWeapon(q) {
    if (!DB) return null;
    var s = String(q || '');
    var best = null;
    for (var i = 0; i < LIST.length; i++) {
      var w = LIST[i];
      if (!w.name) continue;
      if (s.indexOf(w.name) >= 0) {
        // 名字越长越精确，防止“短炮/炮”之类误配
        if (!best || w.name.length > best.name.length) best = w;
      }
    }
    return best;
  }

  function wantsRank(q) {
    var t = String(q || '');
    if (/(排名|排行|榜单|榜|排第|第几|top\s*\d+|皮肤|好看|值得买|值不值|评分|最贵|最好)/i.test(t)) return true;
    // 短追问也算：「鬼魅呢」「鬼魅哪个好」「狂怒推荐」
    if (t.length <= 12 && /(呢|哪个|哪把|哪款|推荐)/.test(t)) return true;
    return false;
  }

  function catLines() {
    var m = {};
    LIST.forEach(function (w) { (m[w.cat] = m[w.cat] || []).push(w.name); });
    return Object.keys(m).map(function (c) { return c + '：' + m[c].join('、'); });
  }

  /** 直接可用的回答；不相关返回 null */
  function answer(q) {
    if (!ready()) return null;
    var text = String(q || '');
    var w = findWeapon(text);

    if (!w) {
      if (!wantsRank(text)) return null;
      return '你想查哪件武器呀？站内收录了这些～\n' + catLines().join('\n') +
        '\n直接说武器名就行，比如「狂怒皮肤排名」「幻影哪个皮肤好看」。';
    }

    if (!wantsRank(text)) return null;   // 只是提到武器名，不算查榜单

    if (!w.count) return '【' + w.name + '】的榜单还在整理中，等我补上再告诉你～';

    var top = w.skins.slice(0, 5).map(function (s, i) {
      var tier = s.tier ? '（' + s.tier + '）' : '';
      var note = s.note ? ' · ' + s.note.replace(/^第\s*\d+\s*名\s*·\s*/, '') : '';
      return (i + 1) + '. ' + s.n + tier + note;
    });
    return '【' + w.name + '】' + w.cat + ' · 收录 ' + w.count + ' 款皮肤，榜单前 5：\n' + top.join('\n') +
      '\n完整榜单在「皮肤排名 → ' + w.cat + ' → ' + w.name + '」页～';
  }

  /** 给模型当参考资料（提到武器名但没问榜时用） */
  function context(q) {
    if (!ready()) return '';
    var w = findWeapon(q);
    if (!w || !w.count) return '';
    return '【站内榜单】' + w.name + '（' + w.cat + '，收录 ' + w.count + ' 款）排名前三：' +
      w.skins.slice(0, 3).map(function (s, i) {
        return (i + 1) + '. ' + s.n + (s.tier ? '（' + s.tier + '）' : '') + (s.note ? ' · ' + s.note : '');
      }).join('；') + '。完整榜单在「皮肤排名」页。';
  }

  var API = { load: load, ready: ready, answer: answer, context: context, findWeapon: findWeapon, _db: function () { return DB; } };
  g.SkinRank = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
