/* 地图：一张神经网络。每章是一层，每关是一个神经元，两端都点亮，连线才会亮 */
const logoSVG = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><g stroke="#061019" stroke-width="1.7"><path d="M9 10l7-2.500M9 10l7 8M9 22l7-14.500M9 22l7-4M16 7.5 23.5 16M16 18l7.5-2M9 22l7 3M16 25l7.5-9"/></g><g fill="#061019"><circle cx="9" cy="10" r="2.7"/><circle cx="9" cy="22" r="2.7"/><circle cx="16" cy="7.5" r="2.5"/><circle cx="16" cy="17.5" r="2.5"/><circle cx="16" cy="25" r="2.3"/><circle cx="23.5" cy="16" r="3.3"/></g></svg>`;

/* Boss：一团出了毛病的小网络，剩几点生命就亮几个节点 */
const bossSVG = (no, hp = 8) => {
  const r = seeded(no * 97 + 5), N = 8, c = 120, f = v => v.toFixed(1), id = `f${no}-${hp}-${bossSVG.n = (bossSVG.n || 0) + 1}`;
  const P = Array.from({ length: N }, (x0, i) => { const a = i / N * 2 * Math.PI - Math.PI / 2 + (r() - .5) * .5, d = 80 + r() * 26; return [c + Math.cos(a) * d, c + Math.sin(a) * d, 7 + r() * 5]; });
  const line = (i, x, y, on) => `<line x1="${f(P[i][0])}" y1="${f(P[i][1])}" x2="${f(x)}" y2="${f(y)}" ${on ? `stroke="url(#${id})" stroke-width="2.2"` : 'stroke="var(--line2)" stroke-width="1.2" stroke-dasharray="3 5"'}/>`;
  let L = ''; P.forEach((p, i) => { const j = (i + 1) % N, k = (i + 3) % N; L += line(i, c, c, i < hp) + line(i, P[j][0], P[j][1], i < hp && j < hp); if ((i + no) % 3 === 0) L += line(i, P[k][0], P[k][1], i < hp && k < hp); });
  const m = 14 + no % 3 * 4, spike = [.02, .16, .08][no % 3];
  const core = Array.from({ length: m * 2 }, (x0, i) => { const a = i / m * Math.PI, d = 45 * (1 + (i % 2 ? -spike : spike)); return `${f(c + Math.cos(a) * d)},${f(c + Math.sin(a) * d)}`; }).join(' ');
  const eyes = [1, 2, 3][(no + 1) % 3], E = Array.from({ length: eyes }, (x0, i) => {
    const x = c + (i - (eyes - 1) / 2) * (eyes === 3 ? 21 : 28), w = [19, 11, 8][eyes - 1], ht = hp ? w * [.62, 1, .8][no % 3] : 0;
    return hp ? `<ellipse cx="${x}" cy="${c - 2}" rx="${w}" ry="${f(ht)}" fill="#fff"/><circle cx="${x + 2}" cy="${c}" r="${f(Math.min(ht, w) * .5)}" fill="#1a0710"/>` : `<path d="M${x - w} ${c - 2}h${w * 2}" stroke="var(--bg)" stroke-width="4" stroke-linecap="round"/>`;
  }).join('');
  return `<svg viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="220" y2="220"><stop stop-color="#fb5575"/><stop offset="1" stop-color="#9b5cf6"/></linearGradient></defs>${L}${P.map((p, i) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(p[2])}" ${i < hp ? `fill="url(#${id})"` : 'fill="var(--bg)" stroke="var(--line2)" stroke-width="2"'}/>`).join('')}<polygon points="${core}" fill="${hp ? `url(#${id})` : 'var(--line2)'}" stroke-linejoin="round"/>${E}</svg>`;
};

const viewMap = app => {
  const next = nextLevel(), total = Object.keys(LEVELS).length, cleared = Object.keys(state.stars).length;
  const net = h('div.net');
  const nodeEl = (n, w, boss) => {
    const id = boss ? w.boss.id : n.id, won = boss ? state.boss[w.no] : state.stars[id], open = boss ? bossOpen(w) && worldOpen(w) : levelOpen(n), name = boss ? w.boss.name : n.t;
    const el = h('a.node' + (boss ? '.boss' : '') + (won ? '.won' : '') + (next && next.id === id ? '.cur' : '') + (open ? '.open' : '.locked'), {
      href: open ? (boss ? `#/boss/${w.no}` : `#/level/${id}`) : null, role: open ? null : 'link', 'aria-disabled': open ? null : 'true', tabindex: '0',
      'aria-label': `${boss ? 'Boss ' : id + ' '}${name}${won ? _('，已通关') : open ? '' : _('，未解锁')}`,
      onclick: e => { if (!open) { e.preventDefault(); toast(boss ? _('先点亮这一章的所有关卡，才能挑战 Boss') : _('先通过前一关，这里才会解锁')); } }
    }, h('span.dot', boss ? { html: bossSVG(w.no, won ? 0 : 8) } : {}, boss ? null : String(n.idx + 1)), h('span.nm', {}, name, won && !boss ? h('i.st', {}, '★'.repeat(state.stars[id])) : null));
    el.lit = !!won; return el;
  };
  WORLDS.forEach(w => {
    const got = w.levels.filter(l => state.stars[l.id]).length;
    net.append(h('section.layer.hue', { style: hue(w.no) }, h('div.ltitle', {}, h('span', {}, w.chap), h('h2', {}, w.title), h('p', {}, w.sub),
      h('span.meter', { role: 'img', 'aria-label': _('已点亮 {0} / {1}', got, w.levels.length) }, h('i', { style: { width: got / w.levels.length * 100 + '%' } }))),
      h('div.nodes', {}, w.levels.map(l => nodeEl(l, w)), nodeEl(null, w, true))));
  });
  const page = h('div.netpage', {}, h('header.nethead', {}, h('h1', {}, _('每过一关，点亮一个神经元')), h('p', {}, _('{0} 章 {1} 关，从“什么是 AI”走到亲手搭出能上线的项目。整张网络亮起来，你就学完了。', WORLDS.length, total))), net,
    h('div.launch', {}, h('div', {}, h('b', {}, `${cleared} / ${total}`), _(' 已点亮')), next ? h('a.btn', { href: next.hash }, h('span', {}, cleared ? _('继续 {0}', next.label) : _('从第一关开始')), icon('arrow')) : h('a.btn', { href: '#/passport' }, _('查看我的成绩'))));
  app.append(page);

  /* 连线：按实际排出来的行，把上一行和下一行全部相连 */
  let lit = [], hints = [];
  const wire = () => {
    const box = net.getBoundingClientRect(); if (!box.width) return;
    const rows = []; net.querySelectorAll('.node:not(.boss)').forEach(el => {
      const b = el.querySelector('.dot').getBoundingClientRect(), m = el.querySelector('.nm').getBoundingClientRect(), n = { el, x: b.left - box.left + b.width / 2, y: b.top - box.top, end: m.bottom - box.top, h: getComputedStyle(el).getPropertyValue('--h') }, r = rows[rows.length - 1];
      r && Math.abs(r[0].y - n.y) < 8 ? r.push(n) : rows.push([n]);
    });
    rows.forEach(row => { const end = Math.max(...row.map(n => n.end)) + 7; row.forEach(n => { n.end = end; }); });   // 从名字下方出发，不穿过文字
    lit = []; hints = []; let out = '';
    rows.slice(1).forEach((row, i) => rows[i].forEach(a => row.forEach(b => {
      const on = a.el.lit && b.el.lit; if (on) lit.push([a, b]); else if (a.el.classList.contains('cur')) hints.push([a, b]);
      out += `<line x1="${a.x.toFixed(1)}" y1="${a.end.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${(b.y - 3).toFixed(1)}"${on ? ` class="on hue" style="--h:${a.h}"` : ''}/>`;
    })));
    const old = net.querySelector('.edges'); if (old) old.remove();
    net.insertAdjacentHTML('afterbegin', `<svg class="edges" aria-hidden="true">${out}</svg>`);
  };
  /* 信号沿着亮起的连线跑；减少动态效果时不播放 */
  let alive = true; onStop(() => { alive = false; watch.disconnect(); });
  const fire = () => {
    if (!alive || calm()) return; const pool = lit.length ? lit : hints;
    if (pool.length && !document.hidden) {
      const [a, b] = pool[Math.floor(Math.random() * pool.length)], p = h('span.pulse.hue', { style: { '--h': a.h } }); net.append(p);
      p.animate([{ transform: `translate(${a.x}px, ${a.end}px)`, opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { transform: `translate(${b.x}px, ${b.y}px)`, opacity: 0 }], { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.4, 0, .6, 1)' }).onfinish = () => p.remove();
    }
    setTimeout(fire, lit.length ? 160 : 420);
  };
  const watch = new ResizeObserver(wire); watch.observe(net); wire(); fire();
  const cur = net.querySelector('.cur'); if (cleared && cur) requestAnimationFrame(() => cur.scrollIntoView({ block: 'center' }));
};
