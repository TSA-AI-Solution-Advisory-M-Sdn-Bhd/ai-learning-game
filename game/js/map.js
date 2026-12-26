/* 长卷地图：程序生成的青绿山水 + 关卡路径 */
const MAP_H = 640;
const layoutMap = () => {
  let x = 90; const nodes = [], titles = [];
  WORLDS.forEach(w => {
    titles.push({ w, x: x + 30 }); x += 170;
    w.levels.forEach((l, i) => {
      nodes.push({ kind: 'level', l, w, x, y: 380 + Math.sin(i * 1.35 + w.no) * 46 }); x += 128;
    });
    nodes.push({ kind: 'boss', w, x: x + 24, y: 372 }); x += 200;
  });
  return { nodes, titles, width: x + 60 };
};
const mountain = (rnd, cx, base, w, ht, grad, op) => {
  const n = 22, pts = [], lean = (rnd() - .5) * .28, sh = [];
  const bumps = [0, 1, 2].map(() => [rnd() * .7 + .15, rnd() * .16 + .06, rnd() * .2 + .08]);
  for (let i = 0; i <= n; i++) {
    const t = i / n, c = .5 + lean;
    let y = Math.pow(Math.max(0, 1 - Math.abs(t - c) / (t < c ? c : 1 - c)), .92);
    bumps.forEach(([bc, bh, bw]) => { y += bh * Math.max(0, 1 - Math.abs(t - bc) / bw) * (y > .05 ? 1 : 0); });
    y += (rnd() - .5) * .035 * (i % n ? 1 : 0);
    pts.push([cx - w / 2 + t * w, base - Math.max(0, y) * ht]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${base}`;
  for (let i = 1; i < pts.length - 1; i++) d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1)} ${((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1)}`;
  d += `L${pts[n][0].toFixed(1)} ${base}Z`;
  for (let k = 0; k < 7; k++) {
    const i = 3 + Math.floor(rnd() * (n - 6)), [px, py] = pts[i], len = (base - py) * (.25 + rnd() * .35), dir = (px - cx) / w * 40;
    sh.push(`M${px.toFixed(1)} ${(py + 6).toFixed(1)}q${(dir * .3 + rnd() * 8 - 4).toFixed(1)} ${(len * .4).toFixed(1)} ${dir.toFixed(1)} ${len.toFixed(1)}`);
  }
  return `<g opacity="${op}"><path d="${d}" fill="url(#${grad})"/><path d="${sh.join('')}" fill="none" stroke="#0d3a4a" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round"/></g>`;
};
const paintScroll = width => {
  const rnd = seeded(20260728); let far = '', mid = '', near = '', water = '', birds = '';
  for (let x = -60; x < width; x += 120 + rnd() * 120) far += mountain(rnd, x, 400, 260 + rnd() * 220, 120 + rnd() * 130, 'gFar', .5);
  for (let x = -40; x < width; x += 150 + rnd() * 150) mid += mountain(rnd, x, 520, 230 + rnd() * 210, 210 + rnd() * 190, rnd() > .45 ? 'gBlue' : 'gGreen', .96);
  for (let x = -40; x < width; x += 170 + rnd() * 190) near += mountain(rnd, x, 640, 260 + rnd() * 240, 70 + rnd() * 80, rnd() > .5 ? 'gGreen2' : 'gBlue2', 1);
  for (let y = 512; y < 640; y += 13) {
    let d = `M0 ${y}`; for (let x = 0; x < width; x += 48) d += `q12 ${-3 - rnd() * 3} 24 0t24 0`;
    water += `<path d="${d}"/>`;
  }
  for (let i = 0; i < WORLDS.length * 2; i++) {
    const x = rnd() * width, y = 60 + rnd() * 90;
    for (let k = 0; k < 4; k++) birds += `<path d="M${(x + k * 19 + rnd() * 6).toFixed(0)} ${(y + k * 7 + rnd() * 8).toFixed(0)}q5 -6 9 0q5 -5 9 1"/>`;
  }
  const g = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
  return `<svg viewBox="0 0 ${width} ${MAP_H}" preserveAspectRatio="none" aria-hidden="true"><defs>
  ${g('gSky', [[0, '#c9a35a'], [.55, '#dcc083'], [1, '#c2b27a']])}
  ${g('gFar', [[0, '#5d8f9c'], [.7, '#a9b48a', .7], [1, '#dcc083', 0]])}
  ${g('gBlue', [[0, '#124a86'], [.32, '#1f6f93'], [.62, '#3d8f83'], [.88, '#b3a765', .85], [1, '#cdb473', 0]])}
  ${g('gGreen', [[0, '#17685f'], [.4, '#3c9079'], [.7, '#86aa78'], [.92, '#c4b06c', .8], [1, '#cdb473', 0]])}
  ${g('gGreen2', [[0, '#1c6d60'], [.6, '#2f7f6c'], [1, '#22584f']])}
  ${g('gBlue2', [[0, '#17558c'], [.5, '#1f6c80'], [1, '#1d4f56']])}
  </defs><rect width="${width}" height="${MAP_H}" fill="url(#gSky)"/>
  <g fill="none" stroke="#2a3f3c" stroke-width="1.6" stroke-linecap="round" opacity=".6">${birds}</g>
  ${far}${mid}<rect y="505" width="${width}" height="135" fill="#5b9a8c" opacity=".55"/><g fill="none" stroke="#eaf2ea" stroke-opacity=".34" stroke-width="1.1">${water}</g>${near}</svg>`;
};
const gateSVG = open => `<svg viewBox="0 0 120 104" aria-hidden="true"><path d="M8 40Q60 26 112 40L104 46H16Z" fill="#12343f"/><path d="M22 18Q60 4 98 18L90 25H30Z" fill="#12343f"/><rect x="32" y="25" width="56" height="16" fill="${open ? '#b8321f' : '#6f7f78'}"/><rect x="14" y="46" width="92" height="56" fill="${open ? '#8d9f98' : '#7d8c86'}"/><path d="M14 58h92M14 72h92M14 86h92M34 46v12M62 46v12M86 46v12M24 58v14M92 58v14M34 72v14M86 72v14M24 86v16M94 86v16" stroke="#5a6d67" stroke-width="1.2"/><path d="M42 102V76a18 18 0 0 1 36 0v26Z" fill="${open ? '#12242e' : '#46554f'}"/></svg>`;

const viewMap = app => {
  const { nodes, titles, width } = layoutMap();
  const next = nextLevel();
  const box = h('div.scroll', { tabindex: '0', role: 'region', 'aria-label': '闯关长卷，可左右滚动' });
  const inner = h('div.scroll-in');
  box.append(inner); app.append(box);
  const paint = () => {
    const k = box.clientHeight / MAP_H;
    inner.style.width = width * k + 'px';
    inner.style.setProperty('--k', k);
    inner.replaceChildren(h('div.paint', { html: paintScroll(width) }));
    let d = ''; nodes.forEach((n, i) => {
      const p = nodes[i - 1]; d += i ? `C${(p.x + n.x) / 2} ${p.y} ${(p.x + n.x) / 2} ${n.y} ${n.x} ${n.y}` : `M${n.x} ${n.y}`;
    });
    inner.append(h('div.paint', { html: `<svg viewBox="0 0 ${width} ${MAP_H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#12242e" stroke-opacity=".35" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f6ecd0" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/></svg>` }));
    titles.forEach(({ w, x }) => inner.append(h('div.inscribe', { style: { left: x * k + 'px' } }, h('h2', {}, w.name), h('p', {}, w.sub))));
    nodes.forEach(n => {
      const boss = n.kind === 'boss', id = boss ? n.w.boss.id : n.l.id;
      const won = boss ? state.boss[n.w.no] : state.stars[id], open = boss ? bossOpen(n.w) && worldOpen(n.w) : levelOpen(n.l);
      const cur = next && next.id === id;
      const name = boss ? `关主：${n.w.boss.name}` : n.l.t;
      const el = h('a.node' + (boss ? '.boss' : '') + (won ? '.won' : '') + (cur ? '.cur' : '') + (open ? '' : '.locked'), {
        href: open ? (boss ? `#/boss/${n.w.no}` : `#/level/${id}`) : null, role: open ? null : 'link', 'aria-disabled': open ? null : 'true', tabindex: '0',
        'aria-label': `${boss ? '' : id + ' '}${name}${won ? '，已通关' : open ? '' : '，未解锁'}`,
        style: { left: n.x * k + 'px', top: n.y * k + 'px' },
        onclick: e => { if (!open) { e.preventDefault(); toast(boss ? '先通过本境所有关卡，才能挑战关主' : '先通过前一关，这里才会解锁'); } }
      },
        boss ? h('span.gate', { html: gateSVG(open) }) : h('span.mark', {}, won ? n.l.seal : id.split('-')[1]),
        h('span.tag', {}, name, won && !boss ? h('i', {}, '★'.repeat(state.stars[id])) : null));
      inner.append(el);
    });
    const focus = nodes.find(n => next && (n.kind === 'boss' ? n.w.boss.id : n.l.id) === next.id) || nodes[nodes.length - 1];
    box.scrollLeft = Math.max(0, focus.x * k - box.clientWidth * .42);
  };
  requestAnimationFrame(paint);
  box.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { box.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  let seen = 0;
  new ResizeObserver(() => { const now = box.clientHeight; if (seen && now !== seen) paint(); seen = now; }).observe(box);
  const total = Object.keys(LEVELS).length, cleared = Object.keys(state.stars).length;
  app.append(h('div.launch', {},
    h('div', {}, h('h1', {}, 'AI 通关文牒'),
      h('p', {}, cleared ? `已过 ${cleared} / ${total} 关，拿下 ${Object.keys(state.boss).length} 位关主。` : `${WORLDS.length} 境 ${total} 关，从“什么是 AI”走到亲手搭出一个能上线的项目。左右滑动可以看完整张长卷。`)),
    next ? h('a.btn', { href: next.hash }, cleared ? `继续：${next.label}` : '从第一关出发') : h('a.btn', { href: '#/passport' }, '查看完整文牒')));
};
