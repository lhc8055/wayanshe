/* 从 index.html 提取**运行时真实结构**的静态数据，写进 src/seed.js。
   关键：必须抓到完整表达式（含 .map() 等链式转换），并按依赖顺序在同一个 VM 里求值，
   否则像 AG30 这种「二维数组 → .map() → 对象数组」的数据会被抓成转换前的样子，
   覆盖到前端就把页面搞坏。 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = process.argv[2];
if (!htmlPath) { console.error('usage: node extract-seed.js <index.html>'); process.exit(1); }
const html = fs.readFileSync(htmlPath, 'utf8');
const m = html.match(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g);
if (!m) { console.error('no inline scripts'); process.exit(1); }
const main = m.map(x => x.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '')).join('\n;\n');

/** 从 start 开始扫描到「顶层分号」为止，返回表达式文本（不含分号）。
 *  感知字符串 / 模板字符串 / 括号嵌套，能正确包含 .map() 之类的后续链式调用。 */
function scanStatement(src, start) {
  const open = { '(': ')', '[': ']', '{': '}' };
  let stack = [], i = start, inStr = null, esc = false, tplDepth = [];
  while (i < src.length) {
    const ch = src[i];
    if (inStr) {
      if (esc) { esc = false; i++; continue; }
      if (ch === '\\') { esc = true; i++; continue; }
      if (inStr === '`' && ch === '$' && src[i + 1] === '{') { stack.push('}'); i += 2; inStr = null; tplDepth.push('`'); continue; }
      if (ch === inStr) inStr = null;
      i++; continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; i++; continue; }
    if (open[ch]) { stack.push(open[ch]); i++; continue; }
    if (stack.length && ch === stack[stack.length - 1]) {
      stack.pop();
      if (tplDepth.length && stack.length === 0 && ch === '}') { inStr = tplDepth.pop(); i++; continue; }
      i++; continue;
    }
    if (!stack.length && ch === ';') break;
    i++;
  }
  return src.slice(start, i);
}

/** 抓 `const NAME = <完整表达式>` */
function matchDecl(src, name) {
  const re = new RegExp(`(?:const|let|var)\\s+${name}\\s*=`);
  const p = src.search(re);
  if (p < 0) return null;
  let j = p; while (j < src.length && src[j] !== '=') j++;
  j++;
  while (j < src.length && /\s/.test(src[j])) j++;
  return scanStatement(src, j);
}

/** 抓以 marker 开头的语句（例如 AG30.forEach(...)） */
function matchStmt(src, marker) {
  const p = src.indexOf(marker);
  if (p < 0) return null;
  return scanStatement(src, p);
}

const ctx = vm.createContext({});
function run(label, code) {
  if (!code) { console.log('SKIP', label); return false; }
  try { vm.runInContext(code, ctx, { timeout: 5000 }); console.log('eval', label); return true; }
  catch (e) { console.log('ERR ', label, e.message.slice(0, 120)); return false; }
}

// 依赖顺序：角色描述 → AG30(含.map) → AGENTS → AGENTS 扩充 → 其余
run('VA', (d => d && 'var VA=' + d + ';')(matchDecl(main, 'VA')));
run('AGENT_ROLE_DESC', matchDecl(main, 'AGENT_ROLE_DESC') && 'var AGENT_ROLE_DESC=' + matchDecl(main, 'AGENT_ROLE_DESC') + ';');
run('AG30', (d => d && 'var AG30=' + d + ';')(matchDecl(main, 'AG30')));
run('AGENTS', (d => d && 'var AGENTS=' + d + ';')(matchDecl(main, 'AGENTS')));
run('AGENTS.extend', matchStmt(main, 'AG30.forEach('));
run('POSTER_SPOTS', (d => d && 'var POSTER_SPOTS=' + d + ';')(matchDecl(main, 'POSTER_SPOTS')));

const TARGETS = ['MAPS', 'WEAPONS', 'SKINRANK', 'MINIMAPS', 'AGIMG', 'HERO_IMAGES',
  'POSTER_IMGS', 'POSTER_HREFS', 'UTILS', 'ECO', 'ARTICLES', 'HERO'];
for (const name of TARGETS) {
  const d = matchDecl(main, name);
  run(name, d && 'var ' + name + '=' + d + ';');
}

const KEYS = ['AGENTS', 'AG30', 'AGIMG', 'MAPS', 'WEAPONS', 'SKINRANK', 'MINIMAPS', 'HERO_IMAGES',
  'POSTER_IMGS', 'POSTER_HREFS', 'UTILS', 'ECO', 'ARTICLES', 'HERO'];
const SEED = {};
for (const k of KEYS) {
  const v = ctx[k];
  if (v === undefined) { console.log('MISS', k); continue; }
  SEED[k.toLowerCase()] = v;
  const a0 = Array.isArray(v) ? v[0] : null;
  console.log('OK  ', k,
    Array.isArray(v) ? `array[${v.length}] first=${a0 && typeof a0 === 'object' ? (Array.isArray(a0) ? 'array' : 'object:' + Object.keys(a0).slice(0, 7).join(',')) : typeof a0}`
                     : `object{${Object.keys(v).length}}`);
}

const out = '// 由 extract-seed.js 从 index.html 自动生成；禁止手改\n' +
  '// 灌库：curl -X POST "https://wys-subs.pages.dev/admin/content/seed" -H "X-Admin-Token: $TOKEN" -H "Content-Type: application/json" -d "{}"\n' +
  'export const SEED = ' + JSON.stringify(SEED, null, 2) + ';\n';
const outPath = path.join(__dirname, 'src', 'seed.js');
fs.writeFileSync(outPath, out);
console.log('\nwritten', outPath, '(' + Buffer.byteLength(out, 'utf8') + ' bytes, ' + Object.keys(SEED).length + ' keys)');
