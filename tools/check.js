// データ整合性チェック: node tools/check.js
global.window = global; const path = require('path'), J = f => require(path.join(__dirname, '../js', f));
J('sources.js'); [1,2,3,4].forEach(i => J(`data-${i}.js`));
const ids = new Set(), err = []; let n = 0; const used = new Set();
for (const e of ENTRIES) { if (ids.has(e.id)) err.push('重複 ' + e.id); ids.add(e.id); if (!e.q || !e.v || e.p.length < 3) err.push('不足 ' + e.id); }
for (const g of ['setsubi','hissu']) for (const y in SOURCES[g]) for (const k in SOURCES[g][y]) { n++; const id = SOURCES[g][y][k]; used.add(id); if (!ids.has(id)) err.push(`未定義 ${y}:${k}→${id}`); }
for (const e of ENTRIES) { if (!used.has(e.id)) err.push('出典なし ' + e.id); for (const r of e.r) if (!ids.has(r)) err.push(`関連なし ${e.id}→${r}`); }
let D = {}; try { J('diagrams.js'); J('diagrams-2.js'); D = window.DIAGRAMS || {}; for (const e of ENTRIES) if (e.g && !D[e.g.split(':')[0]]) err.push(`図解なし ${e.id}→${e.g}`); } catch (x) { err.push('図解読込 ' + x.message); }
console.log(`項目 ${ENTRIES.length} / 出典キーワード ${n} / 図解 ${Object.keys(D).length}`); if (err.length) { console.log(err.join('\n')); process.exit(1); }
