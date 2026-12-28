{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const CATS = [
  ['rx', '受変電・保護', '電気を受け、変え、事故を切り離す。建物の電源の心臓部。'],
  ['gd', '接地・雷・感電', '人と機器を守るために、電気の逃げ道をつくる。'],
  ['cb', 'ケーブル・試験', '電気を運ぶ道と、その健全さを確かめる方法。'],
  ['ps', '電源・蓄電池', '停電に備え、電気をつくり、ためる設備。'],
  ['re', '再エネ・系統', '太陽光をつくり、電力網とつなぐ。'],
  ['ee', '省エネ・照明・動力', '使うエネルギーを減らし、快適さを保つ。'],
  ['co', '通信・監視制御', '建物の状態を集め、伝え、動かす神経。'],
  ['bp', '防災・BCP', '火災、地震、浸水でも止まらない建物へ。'],
  ['fa', '用途別の計画', 'データセンター、駅、オフィスなど施設ごとの要点。'],
  ['lw', '法規・保全', '守るべき基準と、長く安全に使うための仕組み。'],
  ['so', '必須科目Ⅰ・社会課題', '部門全体の課題を、電気設備の技術者として論じる。']];
const cat = Object.fromEntries(CATS.map(c => [c[0], c])), by = Object.fromEntries(ENTRIES.map(e => [e.id, e]));
const yr = y => y == 0 ? 'H30以前' : 'R' + (y == 1 ? '元' : y);
for (const e of ENTRIES) { e.ys = []; e.yh = []; e.src = new Set(); }
for (const [g, k] of [['setsubi', 'ys'], ['hissu', 'yh']]) for (const y of Object.keys(SOURCES[g]).sort((a, b) => b - a)) for (const [w, id] of Object.entries(SOURCES[g][y])) { if (!by[id][k].includes(y)) by[id][k].push(y); by[id].src.add(w); }
for (const e of ENTRIES) { const [d] = e.g.split(':'); e.ix = DIAGRAMS[d].ctl.length > 0; e.hay = [e.t, e.y, e.s, e.d, e.p.join(), e.v, [...e.src].join()].join(' ').toLowerCase(); }
ENTRIES.sort((a, b) => CATS.findIndex(c => c[0] === a.c) - CATS.findIndex(c => c[0] === b.c));

/* 学習状況 */
const KEY = 'denki-kw-v1'; let st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { } };
const ST = ['未学習', '学習中', '習得'];
const prog = () => { $('#prog').innerHTML = `${ENTRIES.filter(e => st[e.id] === 2).length}<small>/ ${ENTRIES.length}</small>`; };

/* 冒頭の建物断面 */
{
  const n = c => ENTRIES.filter(e => e.c === c).length;
  const hot = (c, x, y, w, l) => `<a href="#c-${c}" data-c="${c}" aria-label="${cat[c][1]} ${n(c)}項目"><rect class="hot" x="${x}" y="${y}" width="${w}" height="50" rx="6"/><text class="lab" x="${x + 13}" y="${y + 32}">${l}</text><text class="num" x="${x + w - 12}" y="${y + 32}" text-anchor="end">${n(c)}</text></a>`;
  const win = (x, y, k, on) => Array.from({ length: k }, (_, i) => `<rect x="${x + i * 34}" y="${y}" width="22" height="26" fill="${(i * 7 + y) % on ? '#ffdf7e' : '#6f9bf5'}"/>`).join('');
  $('#building').innerHTML = `<svg viewBox="0 0 700 560" role="group" aria-label="建物の断面図。各部分から分野へ移動できます">
  <path d="M0 440V300H50V240H110V330H150V440ZM590 440V210H640V170H700V440Z" fill="#2b5fdc"/>
  <circle cx="86" cy="86" r="34" fill="#ffd964"/>
  <rect x="0" y="440" width="700" height="120" fill="#0b2f86"/>
  <path d="M170 130H550V440H170Z" fill="#3c70ea"/><path d="M500 130H550V440H500Z" fill="#2c5fd8"/>
  <path d="M170 440H550V548H170Z" fill="#2453c6"/>
  <g fill="#9fbefc"><rect x="162" y="122" width="396" height="10"/><rect x="170" y="204" width="380" height="7"/><rect x="170" y="284" width="380" height="7"/><rect x="170" y="364" width="380" height="7"/><rect x="170" y="438" width="380" height="8"/></g>
  <path d="M362 122V34" stroke="#fff" stroke-width="5"/><path d="M362 6L354 24H361L356 40" fill="none" stroke="#ffd964" stroke-width="4"/>
  <g fill="#0a2870" stroke="#9fbefc" stroke-width="2"><path d="M190 118L214 82H262L238 118ZM250 118L274 82H322L298 118Z"/><path d="M202 100H250M262 100H310"/></g>
  ${win(186, 144, 1, 3)}${win(490, 144, 1, 5)}${win(490, 224, 1, 3)}${win(490, 304, 1, 4)}${win(186, 304, 1, 5)}
  <path class="wire" d="M0 500H150V560M150 500H528V122"/>
  <path d="M556 122V500" stroke="#57d39b" stroke-width="4"/><path d="M536 548H576M544 555H568" stroke="#57d39b" stroke-width="4"/>
  <g transform="translate(590 392)"><path d="M0 40V22Q0 14 10 13L22 0H62L78 13Q92 14 92 24V40Z" fill="#fff"/><path d="M26 5H40V14H18ZM46 5H60L70 14H46Z" fill="#2c5fd8"/><circle cx="20" cy="41" r="9" fill="#0a2870"/><circle cx="72" cy="41" r="9" fill="#0a2870"/></g>
  ${hot('re', 128, 34, 172, '再エネ・系統')}${hot('gd', 386, 34, 190, '接地・雷・感電')}
  ${hot('ee', 224, 143, 240, '省エネ・照明・動力')}${hot('co', 224, 223, 240, '通信・監視制御')}${hot('bp', 224, 303, 240, '防災・BCP')}
  ${hot('fa', 224, 380, 240, '用途別の計画')}${hot('rx', 184, 474, 184, '受変電・保護')}${hot('ps', 378, 474, 140, '電源')}
  ${hot('cb', 6, 474, 160, 'ケーブル')}${hot('lw', 570, 474, 124, '法規')}${hot('so', 6, 372, 148, '社会課題')}</svg>`;
}

/* 一覧 */
let fc = '', shown = ENTRIES;
const YS = [8, 7, 6, 5, 4, 3, 2, 1, 0];
$('#fy').innerHTML += YS.map(y => `<option value="${y}">${y ? '令和' + (y === 1 ? '元' : y) + '年度' : '平成30年度以前'}</option>`).join('');
$('#cats').innerHTML = [['', 'すべて'], ...CATS].map(c => `<button type="button" data-c="${c[0]}">${c[1]}</button>`).join('');
const hl = (s, q) => { s = esc(s); if (!q) return s; const w = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return s.replace(new RegExp(w, 'gi'), m => `<mark>${m}</mark>`); };
const years = e => [...e.ys.map(yr), ...e.yh.map(y => '必須' + yr(y))];
function draw() {
  const q = $('#q').value.trim().toLowerCase(), y = $('#fy').value, s = $('#fs').value, kata = q.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
  shown = ENTRIES.filter(e => (!fc || e.c === fc) && (!y || e.ys.includes(y) || e.yh.includes(y)) && (s === '' || (st[e.id] || 0) == s) && (!q || q.split(/\s+/).every(w => e.hay.includes(w)) || e.y.includes(kata)));
  $('#groups').innerHTML = CATS.map(c => { const g = shown.filter(e => e.c === c[0]); return g.length ? `<section class="group" id="c-${c[0]}"><div><h2>${c[1]}</h2><p>${c[2]}</p><p>${g.length}項目</p></div><ul class="grid">${g.map(e => { const v = st[e.id] || 0, yy = years(e); return `<li><button type="button" class="card" data-id="${e.id}"><h3>${hl(e.t, q)}</h3><p>${hl(e.s, q)}</p><span class="meta"><span>${yy.slice(0, 3).join('・')}${yy.length > 3 ? ' ほか' : ''}</span>${e.ix ? '<b>操作できる図</b>' : ''}${v ? `<span class="st s${v}">${ST[v]}</span>` : ''}</span></button></li>`; }).join('')}</ul></section>` : ''; }).join('');
  $('#count').textContent = `${shown.length}項目を表示`; $('#none').hidden = shown.length > 0;
  document.querySelectorAll('#cats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === fc));
}
const toList = () => scrollTo({ top: $('.hero').offsetHeight });
$('#cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; fc = b.dataset.c; draw(); b.scrollIntoView({ inline: 'center', block: 'nearest' }); if ($('#bar').getBoundingClientRect().top <= 1) toList(); };
$('#building').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); fc = a.dataset.c; $('#q').value = $('#fy').value = $('#fs').value = ''; draw(); toList(); $(`#cats [data-c=${fc}]`).scrollIntoView({ inline: 'center', block: 'nearest' }); };
$('#q').oninput = $('#fy').onchange = $('#fs').onchange = draw;
$('#hide').onchange = e => $('#groups').classList.toggle('hide', e.target.checked);
$('#reset').onclick = () => { fc = ''; $('#q').value = $('#fy').value = $('#fs').value = ''; draw(); };
$('#groups').onclick = e => { const b = e.target.closest('.card'); if (b) go(b.dataset.id); };
$('#rand').onclick = () => { const p = ENTRIES.filter(e => st[e.id] !== 2), a = p.length ? p : ENTRIES; go(a[Math.random() * a.length | 0].id); };

/* 詳細 */
const dlg = $('#dlg'); let cur, pushed = false, paused = matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(id, rep) { if (rep) history.replaceState(history.state, '', '#k-' + id); else { history.pushState({ k: 1 }, '', '#k-' + id); pushed = true; } route(); }
function route() { const m = location.hash.match(/^#k-([\w-]+)$/), e = m && by[m[1]]; if (e) { show(e); if (!dlg.open) dlg.showModal(); $('.db').scrollTop = 0; } else if (dlg.open) dlg.close(); }
function shut() { if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', location.pathname + location.search); route(); } }
addEventListener('popstate', () => { if (!/^#k-/.test(location.hash)) pushed = false; route(); }); addEventListener('hashchange', route);
dlg.addEventListener('cancel', e => { e.preventDefault(); shut(); });
dlg.onclose = () => { draw(); prog(); if (cur) document.querySelector(`.card[data-id="${cur.id}"]`)?.focus({ preventScroll: true }); };
dlg.onclick = e => { if (e.target === dlg) shut(); };
function show(e) {
  cur = e; const list = shown.includes(e) ? shown : ENTRIES, i = list.indexOf(e), pv = list[(i - 1 + list.length) % list.length], nx = list[(i + 1) % list.length];
  const [did, arg] = [e.g.split(':')[0], e.g.split(':').slice(1).join(':')], D = DIAGRAMS[did], s = {}; D.ctl.forEach(c => s[c.k] = c.v);
  $('#sheet').innerHTML = `<div class="dh"><p>${cat[e.c][1]}　${e.y}</p><h2 id="d-t" tabindex="-1">${esc(e.t)}</h2><p>掲載：${years(e).join('、')}</p><button type="button" class="x" aria-label="閉じる"><svg viewBox="0 0 20 20" fill="none"><path d="M3 3L17 17M17 3L3 17"/></svg></button></div>
  <div class="db" tabindex="-1"><figure><div class="stage"><div id="svg"></div><button type="button" class="play"></button></div><div class="ctl">${D.ctl.map(c => c.type === 'seg' ? `<div class="seg" role="group" aria-label="図の条件">${c.opts.map(o => `<button type="button" data-k="${c.k}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>` : `<label class="rg"><span>${c.l}</span><input type="range" id="r-${c.k}" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}"><output></output></label>`).join('')}</div>${D.note ? '<p class="note" role="status"></p>' : ''}<figcaption>${D.cap}</figcaption></figure>
  <div><p class="sum">${esc(e.s)}</p><h3>解説</h3><p>${esc(e.d)}</p><h3>押さえる要点</h3><ul class="pt">${e.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="view"><h3>設計・施工管理の視点</h3><p>${esc(e.v)}</p><h3>出題の切り口</h3><p>${esc(e.q)}</p></div><h3>関連するキーワード</h3><div class="rel">${e.r.map(r => `<button type="button" data-go="${r}">${esc(by[r].t)}</button>`).join('')}</div><h3>統合した元のキーワード</h3><p class="src">${[...e.src].map(esc).join('／')}</p></div></div>
  <div class="df"><button type="button" class="btn nav" data-go="${pv.id}" aria-label="前の項目 ${esc(pv.t)}">←<span>　前へ</span></button><div class="seg" role="group" aria-label="学習状況">${ST.map((x, n) => `<button type="button" data-st="${n}">${x}</button>`).join('')}</div><button type="button" class="btn nav" data-go="${nx.id}" aria-label="次の項目 ${esc(nx.t)}"><span>次へ　</span>→</button></div>`;
  const root = $('#sheet'), play = root.querySelector('.play');
  const mot = () => { const v = root.querySelector('#svg svg'); root.querySelector('#svg').classList.toggle('paused', paused); paused ? v.pauseAnimations() : v.unpauseAnimations(); play.textContent = paused ? '動きを再生' : '動きを停止'; };
  const fig = () => { root.querySelector('#svg').innerHTML = DG.wrap(D.svg(s, arg), esc(D.cap)); D.ctl.forEach(c => { if (c.type === 'seg') root.querySelectorAll(`[data-k="${c.k}"]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === s[c.k])); else { const o = root.querySelector(`#r-${c.k}`); o.nextElementSibling.textContent = did === 'coordination' ? Math.round(10 ** (s.i / 50) * 10) * 10 + 'A' : did === 'flood' ? (s.w / 10).toFixed(1) + 'm' : s[c.k] + c.u; } }); if (D.note) root.querySelector('.note').textContent = D.note(s); mot(); };
  const stat = () => root.querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.st === (st[e.id] || 0)));
  root.oninput = ev => { const k = ev.target.dataset.k; if (k) { s[k] = +ev.target.value; fig(); } };
  root.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; if (b.classList.contains('x')) shut(); else if (b.dataset.go) go(b.dataset.go, true); else if (b.dataset.st) { st[e.id] = +b.dataset.st; if (!st[e.id]) delete st[e.id]; save(); stat(); prog(); } else if (b.dataset.k) { s[b.dataset.k] = b.dataset.v; fig(); } else if (b === play) { paused = !paused; mot(); } };
  fig(); stat(); document.title = `${e.t}｜電気設備キーワード図解`;
}
dlg.addEventListener('close', () => document.title = '電気設備キーワード図解｜技術士第二次試験');
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const inp = /INPUT|SELECT/.test(e.target.tagName); if (dlg.open && !inp && /^Arrow(Left|Right)$/.test(e.key)) document.querySelectorAll('.df .nav')[e.key === 'ArrowLeft' ? 0 : 1].click(); else if (!dlg.open && !inp && e.key === '/') { e.preventDefault(); $('#q').focus(); } });

/* 起動 */
{ const t = new Date(), d = Math.round((new Date(2027, 6, 19) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); $('#days').innerHTML = d > 0 ? `${d}<small>日</small>` : d === 0 ? '本日' : '終了'; $('#n-all').textContent = ENTRIES.length; }
prog(); draw(); route();
}
