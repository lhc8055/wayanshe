#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""patch_front.py — 在线上 index.html 基线上打增量补丁

用法: python3 patch_front.py <base.html> <out.html>

当前补丁：
  P1 评论实名：拦截 /spots/:id/comments 的 403 NEED_REALNAME，弹窗实名后自动重发
  P2 头像兜底：ppInit 的默认字从「瓦」改成「玩」，避免作者名无字母时冒充官方
"""
import sys, re

BASE = sys.argv[1] if len(sys.argv) > 1 else 'fe_base/index.html'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'dist/index.html'

html = open(BASE, encoding='utf-8').read()
orig_len = len(html)
applied = []

# ---------- P2 头像兜底 ----------
OLD_INIT = 'const ppInit=t=>[...String(t||"")].find(c=>/[\\p{L}\\p{N}]/u.test(c))||"瓦";'
NEW_INIT = 'const ppInit=t=>[...String(t||"")].find(c=>/[\\p{L}\\p{N}]/u.test(c))||"玩";'
if OLD_INIT in html:
    html = html.replace(OLD_INIT, NEW_INIT, 1)
    applied.append('P2 ppInit 兜底字 瓦→玩')
elif NEW_INIT in html:
    applied.append('P2 已打过')
else:
    raise SystemExit('P2 锚点未找到，中止')

# ---------- P1 评论实名 ----------
ANCHOR = '</body>'
if ANCHOR not in html:
    raise SystemExit('找不到 </body>')

PATCH = r'''
<style id="wys-rn-css">
#wys-rn{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;
  background:rgba(0,0,0,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:18px}
#wys-rn.on{display:flex}
#wys-rn .rn-b{width:100%;max-width:360px;background:#14161c;color:#eef1f6;border-radius:18px;
  border:1px solid rgba(255,255,255,.08);padding:22px 20px 18px;box-shadow:0 24px 60px rgba(0,0,0,.5);
  font:15px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}
#wys-rn h3{margin:0 0 6px;font-size:17px;font-weight:700;letter-spacing:.2px}
#wys-rn .rn-t{margin:0 0 16px;font-size:12.5px;color:#8d94a6;line-height:1.6}
#wys-rn .rn-f{margin-bottom:11px}
#wys-rn .rn-f label{display:block;font-size:12px;color:#8d94a6;margin-bottom:5px}
#wys-rn .rn-f input{width:100%;box-sizing:border-box;background:#0e1015;border:1px solid rgba(255,255,255,.1);
  border-radius:11px;padding:11px 12px;color:#eef1f6;font-size:15px;outline:none;transition:border-color .15s}
#wys-rn .rn-f input:focus{border-color:#3b82f6}
#wys-rn .rn-e{min-height:18px;font-size:12.5px;color:#f2726b;margin:2px 0 10px}
#wys-rn .rn-a{display:flex;gap:10px;margin-top:4px}
#wys-rn button{flex:1;border:0;border-radius:11px;padding:12px;font-size:15px;font-weight:600;
  cursor:pointer;font-family:inherit}
#wys-rn .rn-c{background:rgba(255,255,255,.09);color:#c9cedb}
#wys-rn .rn-s{background:#3b82f6;color:#fff}
#wys-rn .rn-s[disabled]{opacity:.55;cursor:default}
</style>
<div id="wys-rn" role="dialog" aria-modal="true" aria-labelledby="wys-rn-h">
  <div class="rn-b">
    <h3 id="wys-rn-h">发布评论需实名</h3>
    <p class="rn-t">姓名、身份证号、手机号<b>必须是同一人</b>；手机号须为该身份证<b>本人实名办理</b>的号码，填别人的号码会核验不通过。<br>信息只提交给实名核验服务，本站仅保存掩码（如 测** / 110101********1237），通过一次后永久有效，后续评论不再要求。</p>
    <div class="rn-f"><label for="rn-name">真实姓名</label>
      <input id="rn-name" autocomplete="name" placeholder="与身份证一致"></div>
    <div class="rn-f"><label for="rn-id">身份证号</label>
      <input id="rn-id" inputmode="text" maxlength="18" placeholder="18 位身份证号"></div>
    <div class="rn-f"><label for="rn-phone">手机号</label>
      <input id="rn-phone" inputmode="numeric" maxlength="11" placeholder="该身份证本人办理的手机号"></div>
    <div class="rn-e" id="rn-err"></div>
    <div class="rn-a">
      <button type="button" class="rn-c" id="rn-cancel">取消</button>
      <button type="button" class="rn-s" id="rn-ok">提交核验</button>
    </div>
  </div>
</div>
<script id="wys-rn-js">
(function () {
  if (window.__WYS_RN) return;
  if (typeof SubAPI === 'undefined' || !SubAPI || typeof SubAPI.call !== 'function') return;
  window.__WYS_RN = 1;

  var box = document.getElementById('wys-rn');
  var elName = document.getElementById('rn-name');
  var elId = document.getElementById('rn-id');
  var elPhone = document.getElementById('rn-phone');
  var elErr = document.getElementById('rn-err');
  var btnOk = document.getElementById('rn-ok');
  var btnCancel = document.getElementById('rn-cancel');
  var waiting = null, resolver = null, rejecter = null, busy = false;

  function show() { box.classList.add('on'); setTimeout(function () { elName.focus(); }, 60); }
  function hide() { box.classList.remove('on'); elErr.textContent = ''; }
  function err(t) { elErr.textContent = t || ''; }

  function done(ok) {
    hide();
    if (ok) { var r = resolver; resolver = null; rejecter = null; r && r(); }
    else {
      var j = rejecter; resolver = null; rejecter = null;
      if (j) { var e = new Error('已取消实名'); e.status = 499; j(e); }
    }
  }

  btnCancel.addEventListener('click', function () { if (!busy) done(false); });
  box.addEventListener('click', function (e) { if (e.target === box && !busy) done(false); });

  btnOk.addEventListener('click', async function () {
    if (busy) return;
    var name = String(elName.value || '').replace(/\s+/g, '');
    var id = String(elId.value || '').replace(/\s+/g, '').toUpperCase();
    var phone = String(elPhone.value || '').replace(/\D/g, '');
    if (name.length < 2) return err('请填写与身份证一致的姓名');
    if (!/^\d{17}[\dX]$/.test(id)) return err('身份证号需 18 位');
    if (!/^1[3-9]\d{9}$/.test(phone)) return err('手机号格式不正确');

    busy = true; btnOk.disabled = true; btnOk.textContent = '核验中…'; err('');
    try {
      var r = await window.__wysRawCall('/realname/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, id: id, phone: phone })
      });
      elName.value = elId.value = elPhone.value = '';
      busy = false; btnOk.disabled = false; btnOk.textContent = '提交核验';
      if (r && r.ok) {
        if (window.toast) toast('实名通过' + (r.name ? '：' + r.name : ''));
        done(true);
      } else {
        err((r && r.msg) || '核验未通过，请检查后重试');
      }
    } catch (e) {
      busy = false; btnOk.disabled = false; btnOk.textContent = '提交核验';
      err((e && e.message) || '网络异常，请稍后再试');
    }
  });

  function ask() {
    if (waiting) return waiting;
    waiting = new Promise(function (res, rej) {
      resolver = res; rejecter = rej;
      elErr.textContent = '';
      show();
    });
    waiting.then(function () { waiting = null; }, function () { waiting = null; });
    return waiting;
  }

  // 原始调用（不经过包装，避免死循环）
  var COMMENT_RE = /^\/spots\/[^/]+\/comments$/;
  var origCall = SubAPI.call.bind(SubAPI);
  window.__wysRawCall = function (p, o) { return origCall(p, o); };

  SubAPI.call = function (path, opt) {
    opt = opt || {};
    return origCall(path, opt).catch(function (e) {
      var needRN = e && e.status === 403 && COMMENT_RE.test(String(path || '')) && !opt.__rn;
      if (!needRN) throw e;
      return ask().then(function () {
        var o2 = Object.assign({}, opt, { __rn: 1 });
        return origCall(path, o2);
      });
    });
  };
})();
</script>
'''


if 'id="wys-rn-js"' in html:
    applied.append('P1 已打过')
else:
    idx = html.rindex(ANCHOR)
    html = html[:idx] + PATCH + html[idx:]
    applied.append('P1 评论实名弹窗 + 403 拦截重发')

open(OUT, 'w', encoding='utf-8').write(html)
print('基线 %s (%d bytes)' % (BASE, orig_len))
print('输出 %s (%d bytes, +%d)' % (OUT, len(html), len(html) - orig_len))
for a in applied:
    print('  ✓', a)
