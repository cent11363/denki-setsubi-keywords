// 全図解を、操作できる条件の端から端まで描き、NaN・undefined・Infinity がないか調べる
global.window = global; ['diagrams.js','diagrams-2.js'].forEach(f => require('../js/' + f)); let n = 0, bad = 0;
for (const [id, D] of Object.entries(DIAGRAMS)) { let S = [{}]; for (const c of D.ctl) { const v = c.type === 'seg' ? c.opts.map(o => o[0]) : [c.min, c.v, (c.min + c.max) / 2, c.max]; S = S.flatMap(s => v.map(x => ({ ...s, [c.k]: x }))); }
  for (const s of S) { n++; const t = D.svg(s, 'あ|い|う|え') + (D.note ? D.note(s) : ''); if (/NaN|undefined|Infinity/.test(t)) { bad++; console.log('NG', id, JSON.stringify(s), t.match(/.{30}(NaN|undefined|Infinity).{10}/)?.[0]); } } }
console.log(`${n}状態を描画 / 異常 ${bad}`); process.exit(bad ? 1 : 0);
