/* 把 HTML 里内嵌的静态数组/对象提取出来，注入到 worker/seed.js 作为默认种子数据，
   后端 /admin/content/seed 一键灌库；同时在脚本末尾导出 SEED 给 index.js 引用。 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = process.argv[2];
if (!htmlPath) { console.error('usage: node extract-seed.js <index.html>'); process.exit(1); }
const html = fs.readFileSync(htmlPath, 'utf8');
const m = html.match(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g);
if (!m) { console.error('no inline scripts'); process.exit(1); }
const main = m.map(x => x.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '')).join('\n;\n');

// 匹配顶层 const NAME = <balanced expression>
function matchConst(src, name) {
  const re = new RegExp(`(?:const|let|var)\\s+${name}\\s*=`);
  let p = src.search(re);
  if (p < 0) return null;
  // 移动到 '='
  let j = p; while (j < src.length && src[j] !== '=') j++;
  if (j >= src.length) return null;
  j++;
  while (j < src.length && /\s/.test(src[j])) j++;
  const open = { '(': ')', '[': ']', '{': '}' };
  let stack = [], i = j, inStr = null, esc = false;
  while (i < src.length) {
    const ch = src[i];
    if (inStr) {
      if (esc) { esc = false; i++; continue; }
      if (ch === '\\') { esc = true; i++; continue; }
      if (ch === inStr) { inStr = null; }
      i++; continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; i++; continue; }
    if (open[ch]) { stack.push(open[ch]); i++; continue; }
    if (stack.length && ch === stack[stack.length - 1]) {
      stack.pop();
      if (stack.length === 0) { i++; break; }
    }
    i++;
  }
  return src.slice(j, i);
}

const TARGETS = ['AGENTS', 'MAPS', 'WEAPONS', 'SKINRANK', 'MINIMAPS', 'AG30', 'AGIMG',
  'HERO_IMAGES', 'POSTER_HREFS', 'UTILS', 'ECO', 'ARTICLES', 'HERO', 'POSTER_IMGS'];

const ctx = vm.createContext({});
const SEED = {};
for (const name of TARGETS) {
  let expr = matchConst(main, name);
  if (!expr) { console.log('SKIP', name, '(not found)'); continue; }
  // 特殊处理：POSTER_IMGS 里直接引用了 POSTER_SPOTS 字符串
  if (name === 'POSTER_IMGS') {
    const m = main.match(/POSTER_SPOTS\s*=\s*"([^"]*)"/);
    if (m) expr = expr.replace(/POSTER_SPOTS/g, JSON.stringify(m[1]));
  }
  try {
    const val = vm.runInContext('(' + expr + ')', ctx);
    SEED[name.toLowerCase()] = val;
    console.log('OK  ', name, typeof val === 'object' ? ('len=' + (Array.isArray(val) ? val.length : Object.keys(val).length)) : '');
  } catch (e) {
    console.log('ERR ', name, e.message.slice(0, 80));
  }
}

// 写 seed.js
const out = '// 由 extract-seed.js 从 index.html 自动生成；禁止手改\n' +
            '// 前端自己部署后用 `curl -X POST ' +
            '"https://wys-subs.pages.dev/admin/content/seed" ' +
            '-H "X-Admin-Token: $TOKEN" -H "Content-Type: application/json" -d "{}"` 一键灌库\n' +
            'export const SEED = ' + JSON.stringify(SEED, null, 2) + ';\n';
const outPath = path.join(__dirname, 'src', 'seed.js');
fs.writeFileSync(outPath, out);
console.log('\nwritten', outPath, '(' + Buffer.byteLength(out, 'utf8') + ' bytes, ' + Object.keys(SEED).length + ' keys)');
