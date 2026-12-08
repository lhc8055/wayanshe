#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""adapt.py — 瓦研社前端「适配」体检器

用法:
    python3 adapt.py <新版 index.html> [--against /tmp/live.html]

检查项:
    1. 四个必查补丁（丢失即报 FAULT）
    2. 内联 <script> 段数与语法（node --check）
    3. 与线上版本的大小/段落差异
    4. 关键常量是否还在（WEAPONS / SKINCOUNT / CONFIG / SMS_API）
    5. 退出码: 0=全通过, 1=有缺失, 2=语法错
"""
import sys, re, os, json, subprocess, tempfile, hashlib

PATCHES = [
    ("补丁1 提交后刷新列表",
     r'SUBD=null;\s*try\{await SubAPI\.loadAll\(true\)\}catch\(e\)\{\}',
     'SUBD=null;try{await SubAPI.loadAll(true)}catch(e){}'),
    ("补丁2 下架失败报错",
     r'下架失败，请刷新后重试',
     'if(r.ok===false)throw new Error("下架失败，请刷新后重试");'),
    ("补丁3 编辑页返回目标",
     r'mh-b"\s+data-go="\$\{d\.editId\?"mysubs":"items"\}"',
     '<button class="mh-b" data-go="${d.editId?"mysubs":"items"}"'),
    ("补丁4 昵称规则",
     r'nm===u\.accountId\|\|nm===\(u\.id\|\|""\)\|\|/\^\(qq\|wx\)\\d\{6,\}\$/i\.test\(nm\)',
     'if(!nm||nm===u.accountId||nm===(u.id||"")||/^(qq|wx)\\d{6,}$/i.test(nm)||/^1\\d{10}$/.test(nm))'),
]

CONSTS = ['WEAPONS', 'SKINCOUNT', 'CONFIG', 'SMS_API', 'SUB_API', 'API_BASE']


def read(p):
    with open(p, 'rb') as f:
        return f.read()


def inline_scripts(html):
    """返回 [(起始行号, 代码)]，跳过带 src 的外链脚本与非 JS 类型。"""
    out = []
    for m in re.finditer(r'<script\b([^>]*)>(.*?)</script>', html, re.S | re.I):
        attrs, body = m.group(1), m.group(2)
        if re.search(r'\bsrc\s*=', attrs, re.I):
            continue
        if re.search(r'type\s*=\s*"?(?!text/javascript|module|application/javascript)', attrs, re.I):
            continue
        if not body.strip():
            continue
        line = html.count('\n', 0, m.start(2)) + 1
        out.append((line, body))
    return out


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    path = sys.argv[1]
    against = None
    if '--against' in sys.argv:
        against = sys.argv[sys.argv.index('--against') + 1]

    raw = read(path)
    html = raw.decode('utf-8', 'replace')
    print(f'▶ 文件      {path}')
    print(f'▶ 大小      {len(raw):,} bytes  md5={hashlib.md5(raw).hexdigest()[:12]}')
    print(f'▶ 行数      {html.count(chr(10)) + 1:,}')
    if against and os.path.exists(against):
        b = read(against)
        print(f'▶ 对比线上  {against}  {len(b):,} bytes  差异 {len(raw) - len(b):+,} bytes')
    print()

    faults = []
    print('── 四个必查补丁 ──────────────────────────────')
    for name, rx, _ in PATCHES:
        hit = re.search(rx, html) is not None
        print(f'  {"OK  " if hit else "缺失"}  {name}')
        if not hit:
            faults.append(name)
    print()

    print('── 关键常量 ──────────────────────────────────')
    for c in CONSTS:
        n = len(re.findall(r'\b' + re.escape(c) + r'\b', html))
        print(f'  {"OK  " if n else "缺失"}  {c:12} 出现 {n} 次')
        if not n:
            faults.append('常量 ' + c)
    print()

    print('── 内联脚本语法检查 ──────────────────────────')
    scripts = inline_scripts(html)
    print(f'  共 {len(scripts)} 段（线上为 5 段）')
    syn_err = 0
    for idx, (line, body) in enumerate(scripts, 1):
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as tf:
            tf.write(body)
            tmp = tf.name
        r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
        ok = r.returncode == 0
        print(f'  段{idx}  行{line:<7} {len(body):>8,} 字节  {"OK" if ok else "语法错"}')
        if not ok:
            syn_err += 1
            print('        ' + (r.stderr.strip().splitlines() or [''])[0][:160])
        os.unlink(tmp)
    print()

    print('── 结论 ──────────────────────────────────────')
    if syn_err:
        print(f'  ❌ {syn_err} 段语法错，禁止部署')
        return 2
    if faults:
        print(f'  ⚠️  缺 {len(faults)} 项: ' + '、'.join(faults))
        print('  补齐后再部署，否则线上会丢既有修复。')
        return 1
    print('  ✅ 四项补丁齐全、常量齐全、语法全通，可以部署')
    return 0


if __name__ == '__main__':
    sys.exit(main())
