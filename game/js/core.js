/* 核心：内容注册、存档、文本渲染、通用小工具 */
const WORLDS = [];            // 当前语言的九章
const LEVELS = {};            // id -> level
/* 三种语言。中文是底稿，直接随页面加载；其他语言放在 js/<语言>/w1.js 到 w9.js，选到时才下载 */
const LANGS = { zh: ['中文', 'zh-CN'], en: ['English', 'en'], ms: ['Bahasa Melayu', 'ms'] };
const PACKS = { zh: [], en: [], ms: [] };
const addWorld = (w, lang = 'zh', no = PACKS[lang].length + 1) => {
  w.no = no; w.boss.id = `b${no}`; PACKS[lang][no - 1] = w;
  [, w.chap, w.title] = w.name.match(/^(第.章|\S+ \d+):? (.+)$/);
  w.levels.forEach((l, i) => { l.id = `${no}-${i + 1}`; l.world = w; l.idx = i; });
};
/* 界面文字：代码里写中文，_() 换成当前语言；译文集中在 ui.js，没有译文就显示中文。{0} {1} 是要填进去的值 */
const DICT = { en: {}, ms: {} };
const _ = (s, ...v) => ((DICT[state.lang] || {})[s] || s).replace(/\{(\d)\}/g, (m, i) => i in v ? v[i] : m);
const locale = () => LANGS[state.lang][1];
const useLang = () => {
  WORLDS.length = 0; Object.keys(LEVELS).forEach(k => delete LEVELS[k]);
  PACKS.zh.forEach((w, i) => WORLDS.push(PACKS[state.lang][i] || w));
  WORLDS.forEach(w => w.levels.forEach(l => { LEVELS[l.id] = l; }));
  document.documentElement.lang = locale();
};
const loadLang = lang => lang === 'zh' || PACKS[lang].filter(Boolean).length === 9 ? Promise.resolve() : Promise.all(Array.from({ length: 9 }, (x, i) => PACKS[lang][i] ? null : new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = `js/${lang}/w${i + 1}.js`; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(s.src)); }; document.head.append(s);
})));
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
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) p.startsWith('--') ? el.style.setProperty(p, x) : el.style[p] = x;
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

/* 线条图标 */
const ICONS = {
  map: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="m6.6 7.3 3.9 3.3M6.6 16.7l3.9-3.3M13.5 10.6l3.9-3.3M13.5 13.4l3.9 3.3"/>',
  workshop: '<rect x="3" y="4" width="18" height="16" rx="3.5"/><path d="m7.5 9.5 3 2.5-3 2.5M13 15h3.5"/>',
  codex: '<path d="M6.5 4H18a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5.5A1.5 1.5 0 0 1 6.5 4Z"/><path d="M5 18a2 2 0 0 1 2-2h12M9 8.5h6"/>',
  review: '<path d="M4 12.5a8 8 0 1 0 2.4-6"/><path d="M4 4v4.5h4.5M12 8.5v4l2.7 1.6"/>',
  passport: '<circle cx="12" cy="8" r="3.7"/><path d="M4.8 20c.9-3.5 3.7-5.3 7.2-5.3s6.3 1.8 7.2 5.3"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.500c2.6 2.500 3.800 5.300 3.800 8.500s-1.200 6-3.800 8.500c-2.600-2.500-3.800-5.300-3.800-8.500s1.200-6 3.800-8.500Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a7.8 7.8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM16 9.500l5 5M21 9.500l-5 5"/>',
  check: '<path d="m5.5 12.5 4.3 4.300L18.5 8"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  bulb: '<path d="M9 17.500h6M10 20.500h4M8.7 14.600A6 6 0 1 1 15.3 14.600c-.8.6-1.1 1.3-1.2 2.900H9.900c-.1-1.6-.4-2.3-1.2-2.900Z"/>',
  alert: '<path d="M12 4 2.8 19.500h18.400ZM12 10v4.200M12 16.900v.1"/>',
  flask: '<path d="M9.5 3.500h5M10.5 3.500v5.800L5.2 18a1.7 1.7 0 0 0 1.5 2.500h10.600a1.7 1.7 0 0 0 1.5-2.500l-5.3-8.700V3.500M8 14.500h8"/>',
  heart: '<path d="M12 19.500S4 15 4 9.300A4.2 4.2 0 0 1 12 7.500a4.2 4.2 0 0 1 8 1.800C20 15 12 19.5 12 19.500Z"/>'
};
const svg = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const icon = n => h('span.icw', { html: svg(n), 'aria-hidden': 'true' });
/* 九章从青到紫，每章一个色相 */
const hue = no => ({ '--h': 200 + (no - 1) * 13 });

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
    else if (/^> /.test(s)) out += _('<div class="note like"><b>{0}打个比方</b><p>{1}</p></div>', svg('bulb'), block(/^> /).map(inline).join('<br>'));
    else if (/^!! /.test(s)) out += _('<div class="note warn"><b>{0}容易踩坑</b><p>{1}</p></div>', svg('alert'), block(/^!! /).map(inline).join('<br>'));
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
const blank = () => ({ name: '', stars: {}, boss: {}, xp: 0, wrong: [], done: {}, free: false, mute: false, theme: 'dark', lang: 'zh', last: '1-1' });
let state = blank();
try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* 存档损坏就从头开始 */ }
if (!LANGS[state.lang]) state.lang = 'zh';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式下无法保存 */ } };

const RANKS = [[0, '新手'], [600, '入门'], [1800, '学徒'], [3600, '进阶'], [6000, '熟手'], [8800, '高手'], [10600, '专家'], [12000, '大师'], [13200, '全通']];
const rank = () => RANKS.filter(r => state.xp >= r[0]).pop();
const rankNo = () => RANKS.indexOf(rank()) + 1;
const nextRank = () => RANKS.find(r => state.xp < r[0]);
const rankName = () => _(rank()[1]);

const worldOpen = w => state.free || w.no === 1 || !!state.boss[w.no - 1];
const levelOpen = l => state.free || (worldOpen(l.world) && (l.idx === 0 || !!state.stars[l.world.levels[l.idx - 1].id]));
const bossOpen = w => state.free || w.levels.every(l => state.stars[l.id]);
const nextLevel = () => {
  for (const w of WORLDS) {
    const l = w.levels.find(x => !state.stars[x.id]);
    if (l) return { hash: `#/level/${l.id}`, id: l.id, label: `${l.id} ${l.t}` };
    if (!state.boss[w.no]) return { hash: `#/boss/${w.no}`, id: w.boss.id, label: `Boss ${w.boss.name}` };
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
  lit: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * .075, .34, 'sine', .13))
};
let toastT;
const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.className = 'show'; clearTimeout(toastT); toastT = setTimeout(() => t.className = '', 2600); };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 深色 / 亮色 */
const applyTheme = () => {
  document.documentElement.dataset.theme = state.theme === 'light' ? 'light' : 'dark';
  document.querySelector('meta[name=theme-color]').content = state.theme === 'light' ? '#f3f6fb' : '#07090d';
};
applyTheme();
