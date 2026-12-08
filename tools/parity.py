#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""parity.py — 两个 worker 部署的行为对撞

用法: python3 parity.py <hostA> <hostB>
把同一批请求打到 A/B，规范化时间戳后逐条比对。
"""
import sys, json, re, ssl, urllib.request, urllib.error

CTX = ssl.create_default_context()
UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')


def hit(host, method, path, body=None, headers=None):
    h = {'User-Agent': UA, 'Accept': '*/*', 'Origin': 'https://wayanshe.xyz'}
    h.update(headers or {})
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        h['Content-Type'] = 'application/json'
    req = urllib.request.Request(host.rstrip('/') + path, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30, context=CTX) as r:
            return r.status, r.read().decode('utf-8', 'replace'), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace'), dict(e.headers)
    except Exception as e:
        return 0, 'EXC ' + str(e), {}


def norm(s):
    s = re.sub(r'"(ts|at|reviewed_at|created_at)":\s*\d+', r'"\1":0', s)
    s = re.sub(r'\b1[6-9]\d{11}\b', '0', s)
    s = re.sub(r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}', 'UUID', s)
    s = re.sub(r'"(id|uid)":"[^"]*"', r'"\1":"X"', s)
    return s.strip()


CASES = [
    ('GET', '/', None),
    ('GET', '/health', None),
    ('GET', '/public/spots', None),
    ('GET', '/public/content', None),
    ('GET', '/public/bloggers', None),
    ('GET', '/subs', None),
    ('GET', '/subs/mine', None),
    ('GET', '/apps', None),
    ('GET', '/apps/mine', None),
    ('GET', '/msgs', None),
    ('GET', '/upload', None),
    ('GET', '/xp/me', None),
    ('GET', '/xp/sync', None),
    ('POST', '/xp/sync', {'xp': 1}),
    ('GET', '/admin/ping', None),
    ('GET', '/admin/entry', None),
    ('GET', '/admin/pending', None),
    ('GET', '/admin/content', None),
    ('POST', '/admin/review', {'id': 'x', 'status': 'ok'}),
    ('GET', '/no-such-route-xyz', None),
    ('OPTIONS', '/subs', None),
    ('OPTIONS', '/admin/ping', None),
]


def main():
    a, b = sys.argv[1], sys.argv[2]
    same = diff = 0
    for m, p, body in CASES:
        sa, ba, ha = hit(a, m, p, body)
        sb, bb, hb = hit(b, m, p, body)
        na, nb = norm(ba), norm(bb)
        cors_a = ha.get('Access-Control-Allow-Origin') or ha.get('access-control-allow-origin')
        cors_b = hb.get('Access-Control-Allow-Origin') or hb.get('access-control-allow-origin')
        ok = (sa == sb and na == nb and cors_a == cors_b)
        if ok:
            same += 1
            print(f'  同  {m:7} {p:22} {sa}  {na[:60]}')
        else:
            diff += 1
            print(f'  异  {m:7} {p:22}')
            print(f'        A: {sa} cors={cors_a} {na[:180]}')
            print(f'        B: {sb} cors={cors_b} {nb[:180]}')
    print()
    print(f'合计 {len(CASES)} 条：一致 {same}，差异 {diff}')
    return 0 if diff == 0 else 1


if __name__ == '__main__':
    sys.exit(main())
