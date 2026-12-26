/* 核心：内容注册、存档、文本渲染、通用小工具 */
const WORLDS = [];
const LEVELS = {};            // id -> level
const addWorld = w => {
  w.no = WORLDS.length + 1;
  w.levels.forEach((l, i) => { l.id = `${w.no}-${i + 1}`; l.world = w; l.idx = i; LEVELS[l.id] = l; });
  w.boss.id = `b${w.no}`;
  WORLDS.push(w);
};
const R = String.raw;
/* 出题：S 单选（第一个选项是正确答案，显示时会打乱）；M 多选；O 排序 */
const S = (q, opts, why) => ({ type: 'S', q, opts, why });
const M = (q, right, wrong, why) => ({ type: 'M', q, right, wrong, why });
const O = (q, steps, why) => ({ type: 'O', q, steps, why });

/* DOM 小工具 */
const h = (tag, attrs = {}, ...kids) => {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k in el && !['list', 'form', 'type'].includes(k) && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  kids.flat(9).forEach(c => { if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : document.createTextNode(c)); });
  return el;
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* 极简文本格式：## 标题  - 列表  1. 有序  > 打个比方  !! 易错  ~~~ 代码  | 表格  **粗**  ‹代码› */
const inline = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/‹(.+?)›/g, '<code>$1</code>');
const md = src => {
  const L = src.replace(/^\n+|\s+$/g, '').split('\n');
  let out = '', i = 0;
  const block = re => { const b = []; while (i < L.length && re.test(L[i])) b.push(L[i++].replace(re, '')); return b; };
  while (i < L.length) {
    const s = L[i];
    if (!s.trim()) { i++; continue; }
    if (s.startsWith('~~~')) {
      const code = []; i++;
      while (i < L.length && !L[i].startsWith('~~~')) code.push(L[i++]);
      i++;
      out += `<pre tabindex="0"><code>${esc(code.join('\n'))}</code></pre>`;
    } else if (s.startsWith('## ')) { out += `<h3>${inline(s.slice(3))}</h3>`; i++; }
    else if (/^- /.test(s)) out += '<ul>' + block(/^- /).map(x => `<li>${inline(x)}</li>`).join('') + '</ul>';
    else if (/^\d+\. /.test(s)) out += '<ol>' + block(/^\d+\. /).map(x => `<li>${inline(x)}</li>`).join('') + '</ol>';
    else if (/^> /.test(s)) out += `<div class="note like"><b>打个比方</b><p>${block(/^> /).map(inline).join('<br>')}</p></div>`;
    else if (/^!! /.test(s)) out += `<div class="note warn"><b>容易踩坑</b><p>${block(/^!! /).map(inline).join('<br>')}</p></div>`;
    else if (s.startsWith('|')) {
      const rows = []; while (i < L.length && L[i].startsWith('|')) rows.push(L[i++].slice(1).replace(/\|\s*$/, '').split('|').map(c => inline(c.trim())));
      out += '<div class="tbl" tabindex="0"><table><thead><tr>' + rows[0].map(c => `<th scope="col">${c}</th>`).join('') + '</tr></thead><tbody>' +
        rows.slice(1).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
    } else { out += `<p>${inline(s)}</p>`; i++; }
  }
  return out;
};

/* 存档（保存在本机浏览器里） */
const KEY = 'ai-tongguan-v1';
const blank = () => ({ name: '', stars: {}, boss: {}, xp: 0, wrong: [], done: {}, free: false, mute: false, last: '1-1' });
let state = blank();
try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* 存档损坏就从头开始 */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式下无法保存 */ } };

const RANKS = [[0, '书童'], [600, '童生'], [1800, '秀才'], [3600, '举人'], [6000, '贡士'], [8800, '进士'], [10600, '探花'], [12000, '榜眼'], [13200, '状元']];
const rank = () => RANKS.filter(r => state.xp >= r[0]).pop();
const nextRank = () => RANKS.find(r => state.xp < r[0]);

const worldOpen = w => state.free || w.no === 1 || !!state.boss[w.no - 1];
const levelOpen = l => state.free || (worldOpen(l.world) && (l.idx === 0 || !!state.stars[l.world.levels[l.idx - 1].id]));
const bossOpen = w => state.free || w.levels.every(l => state.stars[l.id]);
const nextLevel = () => {
  for (const w of WORLDS) {
    const l = w.levels.find(x => !state.stars[x.id]);
    if (l) return { hash: `#/level/${l.id}`, id: l.id, label: `${l.id} ${l.t}` };
    if (!state.boss[w.no]) return { hash: `#/boss/${w.no}`, id: w.boss.id, label: `${w.name}关主` };
  }
  return null;
};

/* 声音：只在玩家操作后响起，可静音 */
let ac = null;
const tone = (f, t = 0, d = .12, type = 'triangle', v = .12) => {
  if (state.mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + t;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.001, at + d);
    o.connect(g).connect(ac.destination); o.start(at); o.stop(at + d);
  } catch (e) { /* 浏览器不支持声音 */ }
};
const sfx = {
  ok: () => { tone(587); tone(784, .09, .18); },
  no: () => tone(165, 0, .22, 'sine', .16),
  stamp: () => { tone(82, 0, .25, 'sine', .4); tone(523, .3, .3); tone(659, .4, .3); tone(784, .5, .5); }
};
let toastT;
const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.className = 'show'; clearTimeout(toastT); toastT = setTimeout(() => t.className = '', 2600); };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
