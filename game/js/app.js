/* 页面与流程：导航、关卡、答题、Boss、术语、项目、我的、复习 */
const app = document.getElementById('app'), bar = document.getElementById('bar');
const progress = () => { const n = nextRank(), from = rank()[0]; return n ? clamp((state.xp - from) / (n[0] - from) * 100, 0, 100) : 100; };

const drawBar = () => {
  const n = nextRank(), here = location.hash.split('/')[1] || 'map', light = state.theme === 'light';
  const link = (k, t, badge) => h('a' + (here === k || (k === 'map' && /level|boss/.test(here)) ? '.on' : ''), { href: `#/${k}`, 'aria-current': here === k ? 'page' : null }, icon(k), t, badge ? h('b', { 'aria-label': _('{0} 题待复习', badge) }, badge) : null);
  bar.replaceChildren(
    h('a.brand', { href: '#/map', 'aria-label': _('AI 通关，回到地图'), html: logoSVG + _('<span>AI 通关</span>') }),
    h('nav', { 'aria-label': _('主导航') }, link('map', _('地图')), link('workshop', _('项目')), link('codex', _('术语')), link('review', _('复习'), state.wrong.length || null), link('passport', _('我的'))),
    h('div.rank', {}, h('strong', {}, h('b', {}, _('{0} 级', rankNo()), h('i', {}, ' ' + rankName())), h('span', {}, `${state.xp} XP`)),
      h('span.meter', { role: 'progressbar', 'aria-label': _('经验进度'), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(progress()) }, h('i', { style: { width: progress() + '%' } })),
      h('small', {}, n ? _('再得 {0} XP 升到“{1}”', n[0] - state.xp, _(n[1])) : _('已经是最高等级'))),
    h('div.tools', {},
      h('label.lang', { title: 'Language' }, icon('globe'), h('span', {}, LANGS[state.lang][0]), h('select', { 'aria-label': 'Language / 语言 / Bahasa', onchange: e => setLang(e.target.value) }, Object.entries(LANGS).map(([k, [name, tag]]) => h('option', { value: k, lang: tag, selected: k === state.lang }, name)))),
      h('button', { type: 'button', 'aria-label': light ? _('换成深色') : _('换成亮色'), title: light ? _('换成深色') : _('换成亮色'), onclick: () => { state.theme = light ? 'dark' : 'light'; save(); applyTheme(); drawBar(); } }, icon(light ? 'moon' : 'sun'), h('span', {}, light ? _('深色') : _('亮色'))),
      h('button', { type: 'button', 'aria-label': state.mute ? _('打开声音') : _('静音'), title: state.mute ? _('打开声音') : _('静音'), onclick: () => { state.mute = !state.mute; save(); drawBar(); if (!state.mute) sfx.ok(); } }, icon(state.mute ? 'mute' : 'sound'), h('span', {}, state.mute ? _('已静音') : _('声音')))));
};
const gain = n => { const before = rankNo(); state.xp += n; save(); drawBar(); if (rankNo() !== before) setTimeout(() => toast(_('升级了：{0} 级 {1}', rankNo(), rankName())), 1500); };

/* 过关时，一个神经元被点亮 */
const litShow = (no, title, line) => new Promise(done => {
  const s = document.getElementById('burst'), n = 12;
  const rays = Array.from({ length: n }, (x0, i) => { const a = i / n * 2 * Math.PI, at = d => `${(100 + Math.cos(a) * d).toFixed(1)}`, up = d => `${(100 + Math.sin(a) * d).toFixed(1)}`, e = i % 2 ? 84 : 96; return `<line class="ray" x1="${at(42)}" y1="${up(42)}" x2="${at(e)}" y2="${up(e)}"/><circle class="tip" cx="${at(e)}" cy="${up(e)}" r="${i % 2 ? 3 : 4.5}"/>`; }).join('');
  s.style.setProperty('--h', hue(no)['--h']);
  s.replaceChildren(h('div', { html: `<svg viewBox="0 0 200 200"><circle class="halo" cx="100" cy="100" r="52"/>${rays}<circle class="core" cx="100" cy="100" r="30"/></svg>` }), h('p', {}, title), h('small', {}, line)); s.classList.add('show'); sfx.lit();
  setTimeout(() => { s.classList.remove('show'); done(); }, calm() ? 900 : 1700);
});
const segs = (marks, at, n) => h('span.segs', { 'aria-hidden': 'true' }, Array.from({ length: n }, (x0, i) => h('i' + (i < marks.length ? (marks[i] ? '.ok' : '.no') : i === at ? '.at' : ''))));

/* ---------- 出题器 ---------- */
const askOne = (box, item, head, onDone) => {
  const { q } = item; let locked = false;
  const why = h('div.why', { 'aria-live': 'polite' }), foot = h('div.foot');
  const settle = ok => {
    locked = true; (ok ? sfx.ok : sfx.no)();
    why.className = 'why show ' + (ok ? 'ok' : 'no');
    why.append(h('b', {}, ok ? _('答对了') : _('答错了')), h('p', { html: inline(q.why) }));
    if (item.lv && !ok && !state.wrong.some(w => w[0] === item.lv && w[1] === item.n)) { state.wrong.push([item.lv, item.n]); save(); drawBar(); }
    const go = h('button.btn', { onclick: () => { go.disabled = true; onDone(ok); } }, _('继续'), icon('arrow')); foot.replaceChildren(go); go.focus({ preventScroll: true });
    why.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
  };
  let zone;
  if (q.type === 'S') {
    const opts = shuffle(q.opts.map((t, i) => ({ t, ok: i === 0 })));
    zone = h('div.opts', {}, opts.map((o, i) => h('button.opt', { 'data-k': i + 1, onclick: e => {
      if (locked) return;
      [...zone.children].forEach((b, j) => { b.disabled = true; if (opts[j].ok) b.classList.add('right'); });
      if (!o.ok) e.currentTarget.classList.add('bad'); settle(o.ok);
    } }, h('kbd', {}, i + 1), h('span', { html: inline(o.t) }))));
  } else if (q.type === 'M') {
    const opts = shuffle([...q.right.map(t => ({ t, ok: true })), ...q.wrong.map(t => ({ t, ok: false }))]);
    zone = h('div.opts', {}, opts.map((o, i) => h('button.opt.multi', { 'data-k': i + 1, 'aria-pressed': 'false', onclick: e => {
      if (locked) return; const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    } }, h('kbd', {}, i + 1), h('span', { html: inline(o.t) }))));
    foot.append(h('button.btn', { onclick: () => {
      if (locked) return; const btns = [...zone.children];
      if (!btns.some(b => b.getAttribute('aria-pressed') === 'true')) return toast(_('先选出你认为对的选项'));
      let ok = true;
      btns.forEach((b, j) => { const on = b.getAttribute('aria-pressed') === 'true'; if (on !== opts[j].ok) { ok = false; if (on) b.classList.add('bad'); } if (opts[j].ok) b.classList.add('right'); b.disabled = true; });
      settle(ok);
    } }, _('确认选择')));
  } else {
    let pool = shuffle(q.steps); if (pool.every((s, i) => s === q.steps[i])) pool = pool.slice().reverse();
    const picked = [];
    const draw = () => {
      zone.replaceChildren(
        h('ol.lineup', {}, picked.map((s, i) => h('li', {}, h('button', { onclick: () => { if (!locked) { picked.splice(i, 1); draw(); } }, title: _('点一下放回去') }, s))),
          picked.length < q.steps.length ? h('li.slot', {}, picked.length ? _('接下来是？') : _('按顺序点下面的卡片')) : null),
        h('div.chips', {}, pool.filter(s => !picked.includes(s)).map(s => h('button.chip', { onclick: () => { if (!locked) { picked.push(s); draw(); } } }, s))));
    };
    zone = h('div.order'); draw();
    foot.append(h('button.btn', { onclick: () => {
      if (locked) return; if (picked.length < q.steps.length) return toast(_('还有卡片没排进去'));
      const ok = picked.every((s, i) => s === q.steps[i]);
      [...zone.querySelectorAll('.lineup button')].forEach((b, i) => { b.classList.add(picked[i] === q.steps[i] ? 'right' : 'bad'); b.disabled = true; });
      if (!ok) zone.append(h('p.fix', {}, _('正确顺序：') + q.steps.join(' → ')));
      settle(ok);
    } }, _('确认顺序')));
  }
  const kind = { S: _('单选'), M: _('多选'), O: _('排序') }[q.type];
  box.replaceChildren(h('div.ask', {}, head, h('h3', {}, h('em', {}, kind), h('span', { html: inline(q.q) })), zone, why, foot));
};
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const b = document.querySelector(`.ask .opt[data-k="${e.key}"]`); if (b && !b.disabled) b.click();
});
const itemsOf = l => l.q.map((q, n) => ({ q, lv: l.id, n }));

/* ---------- 关卡 ---------- */
const viewLevel = id => {
  const l = LEVELS[id]; if (!l) return go('#/map');
  if (!levelOpen(l)) { toast(_('这一关还没解锁')); return go('#/map'); }
  state.last = id; save();
  const trial = h('section.trial', { id: 'trial', 'aria-label': _('答题') });
  const lab = l.lab ? h('section.lab', { 'aria-label': _('动手实验') }, h('div.tagline', {}, icon('flask'), _('动手实验'))) : null;
  const all = Object.keys(LEVELS), at = all.indexOf(id), w = l.world;
  const lit = h('span.lit'), drawLit = () => { const n = state.stars[id]; lit.className = 'lit' + (n ? ' on' : ''); lit.textContent = n ? _('已点亮 {0}', '★'.repeat(n)) : _('未点亮'); }; drawLit();
  const toc = h('nav.toc', { 'aria-label': _('本章关卡') });
  const drawToc = () => toc.replaceChildren(h('h2', {}, w.name), ...w.levels.map(x => h('a' + (state.stars[x.id] ? '.won' : '') + (x === l ? '.here' : ''), { href: levelOpen(x) ? `#/level/${x.id}` : null, 'aria-current': x === l ? 'page' : null }, x.t)),
    h('a' + (state.boss[w.no] ? '.won' : ''), { href: bossOpen(w) && worldOpen(w) ? `#/boss/${w.no}` : null }, `Boss ${w.boss.name}`)); drawToc();
  app.append(h('div.level.hue', { style: hue(w.no) },
    h('article.read', {}, h('header.lhead', {}, h('div.crumbs', {}, h('a', { href: '#/map' }, icon('back'), _('地图')), h('i', {}, w.name), h('span', {}, id), lit), h('h1', {}, l.t), h('p.hook', { html: inline(l.hook) })),
      h('div.body', { html: md(l.body) }), lab,
      l.terms && l.terms.length ? h('section.terms', {}, h('h2', {}, _('本关术语')), h('dl', {}, l.terms.map(([t, d]) => [h('dt', {}, t), h('dd', { html: inline(d) })]))) : null,
      l.more ? h('p.more', {}, _('配套实战：'), h('a', { href: '#/workshop' }, l.more)) : null,
      trial,
      h('div.pager', {}, at > 0 ? h('a', { href: `#/level/${all[at - 1]}` }, icon('back'), LEVELS[all[at - 1]].t) : h('span'), h('a', { href: '#/map' }, _('回到地图')))), toc));
  if (lab) mountLab(lab, l.lab);
  const intro = () => trial.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, state.stars[id] ? _('再答一次') : _('来答题吧')), h('p', {}, _('{0} 道题，答对 {1} 道就过关，全对得三星。', l.q.length, Math.ceil(l.q.length * .6)))), h('button.btn', { onclick: run }, _('开始答题'))));
  const run = () => {
    const items = shuffle(itemsOf(l)), marks = []; let i = 0, good = 0;
    const step = () => {
      if (i >= items.length) return finish(good, items.length);
      askOne(trial, items[i], h('div.prog', {}, segs(marks, i, items.length), _('第 {0} 题，共 {1} 题', i + 1, items.length)), ok => { marks.push(ok); if (ok) good++; i++; step(); });
      trial.scrollIntoView({ block: 'nearest' });
    };
    step();
  };
  const finish = async (good, n) => {
    if (good < Math.ceil(n * .6)) {
      trial.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, _('还差一点')), h('p', {}, _('答对 {0} / {1}。错的题已收进“复习”。回看上面的讲解，再来一次。', good, n))), h('button.btn', { onclick: run }, _('重新答题'))));
      return;
    }
    const stars = good === n ? 3 : good / n >= .75 ? 2 : 1, old = state.stars[id] || 0;
    state.stars[id] = Math.max(old, stars);
    const add = old ? Math.max(0, stars - old) * 40 : 80 + stars * 40; save();
    await litShow(w.no, l.t, old ? _('再次通过') : _('已点亮，{0} / {1}', Object.keys(state.stars).length, all.length));
    if (add) gain(add);
    const nx = nextLevel();
    drawLit(); drawToc();
    trial.replaceChildren(h('div.ready.done', {}, h('div', {}, h('h2', {}, _('过关'), h('em', {}, '★'.repeat(stars) + '☆'.repeat(3 - stars))), h('p', {}, _('答对 {0} / {1}{2}。本关的术语已经收进“术语”页。', good, n, add ? _('，经验 +{0}', add) : ''))),
      nx ? h('a.btn', { href: nx.hash }, nx.id[0] === 'b' ? _('挑战 {0}', nx.label) : _('下一关 {0}', nx.label), icon('arrow')) : h('a.btn', { href: '#/passport' }, _('查看我的成绩'))));
  };
  intro();
};

/* ---------- Boss ---------- */
const viewBoss = no => {
  const w = WORLDS[no - 1]; if (!w) return go('#/map');
  if (!(bossOpen(w) && worldOpen(w))) { toast(_('先点亮这一章的所有关卡')); return go('#/map'); }
  const HP = 8, box = h('div.arena'); let hp, life, combo;
  const stage = h('div.foe');
  const hud = h('div.hud');
  app.append(h('div.bossview', {}, h('div.crumbs.hue', { style: hue(no) }, h('a', { href: '#/map' }, icon('back'), _('地图')), h('i', {}, w.name), h('span', {}, _('Boss 战'))), h('div.bosshead', {}, stage, h('div', {}, h('h1', {}, w.boss.name), h('p', {}, w.boss.say), hud)), box));
  const drawHud = () => { stage.innerHTML = bossSVG(no, hp); hud.replaceChildren(
    h('div.hp', { role: 'img', 'aria-label': _('Boss 生命 {0} / {1}', hp, HP) }, h('span', {}, _('Boss 生命')), h('span.bricks', {}, Array.from({ length: HP }, (x0, i) => h('i' + (i < hp ? '.on' : ''))))),
    h('div.hp', { role: 'img', 'aria-label': _('你还有 {0} / 3 次机会', life) }, h('span', {}, _('你的机会')), h('span.lives', {}, Array.from({ length: 3 }, (x0, i) => h('span' + (i < life ? '.on' : ''), { html: svg('heart') }))))); };
  const ready = (title, text, btn) => box.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, title), h('p', {}, text)), h('button.btn', { onclick: fight }, btn)));
  const fight = () => {
    hp = HP; life = 3; combo = 0; drawHud();
    const own = shuffle(w.boss.qs.map(q => ({ q }))), pool = shuffle(w.levels.flatMap(itemsOf));
    const deck = []; while (own.length || pool.length) { if (own.length) deck.push(own.pop()); if (pool.length) deck.push(pool.pop()); if (pool.length) deck.push(pool.pop()); }
    let i = 0;
    const step = () => {
      if (hp <= 0) return win(); if (life <= 0 || i >= deck.length) { return ready(_('这次没赢'), _('三次机会用完了。先去“复习”把错题过一遍，再来挑战。'), _('再战一次')); }
      askOne(box, deck[i++], h('div.prog', {}, combo > 1 ? _('连对 {0} 题', combo) : _('再答对 {0} 题就赢', hp)), ok => {
        if (ok) { hp--; combo++; if (combo % 3 === 0 && hp > 0) { hp--; toast(_('连对三题，多打掉一格')); } if (!calm()) stage.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 260); }
        else { life--; combo = 0; }
        drawHud(); step();
      });
    };
    step();
  };
  const win = async () => {
    const first = !state.boss[no]; state.boss[no] = Date.now(); save();
    await litShow(no, _('击败 {0}', w.boss.name), _('{0}，全部完成', w.name));
    if (first) gain(300);
    const nw = WORLDS[no];
    box.replaceChildren(h('div.ready.done', {}, h('div', {}, h('h2', {}, _('{0}，完成', w.name)), h('p', {}, w.boss.win)), h('a.btn', { href: nw ? `#/level/${nw.levels[0].id}` : '#/passport' }, nw ? _('进入 {0}', nw.name) : _('查看我的成绩'))));
  };
  hp = HP; life = 3; drawHud();
  ready(_('准备好了吗？'), _('答对一题打掉一格生命，连对三题多打掉一格。答错三次就要重来。'), _('开始挑战'));
};

/* ---------- 术语 ---------- */
const viewCodex = () => {
  const list = h('div.cards'), all = Object.values(LEVELS).flatMap(l => (l.terms || []).map(([t, d]) => ({ t, d, l })));
  const own = all.filter(x => state.free || state.stars[x.l.id]);
  const draw = q => {
    const hit = own.filter(x => !q || (x.t + x.d).toLowerCase().includes(q.toLowerCase()));
    list.replaceChildren(...(hit.length ? hit.map(x => h('div.term.hue', { style: hue(x.l.world.no) }, h('h3', {}, x.t), h('p', { html: inline(x.d) }), h('a', { href: `#/level/${x.l.id}` }, `${x.l.id} ${x.l.t}`)))
      : [h('p.empty', {}, own.length ? _('没有找到“{0}”。换个词，或继续闯关，解锁更多术语。', q) : _('这里还是空的。通过第一关，就会出现第一批术语。'))]));
  };
  app.append(h('div.page', {}, h('h1', {}, _('术语')), h('p.lead', {}, _('已解锁 {0} / {1} 条。每过一关，解锁那一关的术语。', own.length, all.length)),
    h('input.search', { type: 'search', placeholder: _('搜术语，例如 token、过拟合、RAG'), 'aria-label': _('搜索术语'), oninput: e => draw(e.target.value.trim()) }), list));
  draw('');
};

/* ---------- 项目 ---------- */
const copyBtn = text => h('button.copy', { onclick: async e => {
  const b = e.currentTarget; try { await navigator.clipboard.writeText(text); b.textContent = _('已复制'); } catch (err) { b.textContent = _('请手动选中复制'); } setTimeout(() => b.textContent = _('复制'), 1500);
} }, _('复制'));
const viewWorkshop = () => {
  app.append(h('div.page', {}, h('h1', {}, _('实战项目')), h('div.lead', { html: md(_(WORKSHOP_INTRO)) }),
    h('div.projs', {}, PROJECTS.map((p, i) => {
      const chk = h('input', { type: 'checkbox', checked: !!state.done[p.dir], onchange: e => { const on = e.target.checked, had = state.done[p.dir]; state.done[p.dir] = on; save(); card.classList.toggle('fin', on); if (on && had === undefined) { gain(60); sfx.ok(); } } });
      const card = h('article.proj.hue' + (state.done[p.dir] ? '.fin' : ''), { style: hue(+p.after[0]) }, h('div.pno', {}, i + 1), h('div', {}, h('h2', {}, _(p.name)), h('p', {}, _(p.what)),
        h('p.learn', {}, _('学到：'), _(p.learn)), h('p.after', {}, _('建议在通过 '), h('a', { href: `#/level/${p.after}` }, `${p.after} ${LEVELS[p.after].t}`), _(' 之后做')),
        p.cmds.map(c => h('div.cmd', {}, h('code', {}, c), copyBtn(c))), h('p.try', {}, h('b', {}, _('改一改：')), _(p.tweak)),
        h('label.did', {}, chk, _('我跑通了这个项目'))));
      return card;
    }))));
};

/* ---------- 我的 ---------- */
const viewPassport = () => {
  const total = Object.keys(LEVELS).length, vals = Object.values(state.stars), n = nextRank(), full = Object.keys(state.boss).length === WORLDS.length;
  const stat = (v, of, t) => h('div', {}, h('b', {}, v, of ? h('small', {}, ` / ${of}`) : null), t);
  const cell = (w, l) => { const s = state.stars[l.id] || 0, t = `${l.id} ${l.t}`; return h((levelOpen(l) ? 'a' : 'span') + '.cell' + (s ? `.s${s}` : ''), { href: levelOpen(l) ? `#/level/${l.id}` : null, title: t, 'aria-label': _('{0}，{1}', t, s ? s + _(' 星') : _('未点亮')) }, l.idx + 1); };
  app.append(h('div.page', {},
    h('div.me', {}, h('div.ring', { style: { '--p': progress() + '%' }, role: 'img', 'aria-label': _('{0} 级', rankNo()) }, h('div', {}, h('b', {}, rankNo()), h('span', {}, _('级')))),
      h('div', {}, h('h1', {}, full ? _('已完成全部课程') : _('学习进度')), h('input.name', { value: state.name, placeholder: _('写下你的名字'), 'aria-label': _('你的名字'), maxlength: 12, oninput: e => { state.name = e.target.value; save(); } }),
        h('p', {}, _('{0}，{1} XP', rankName(), state.xp), n ? _('，再得 {0} 升到“{1}”', n[0] - state.xp, _(n[1])) : ''))),
    h('div.stats', {}, stat(vals.length, total, _('点亮的神经元')), stat(vals.filter(v => v === 3).length, total, _('三星关卡')), stat(Object.keys(state.boss).length, WORLDS.length, _('击败的 Boss')), stat(Object.values(state.done).filter(Boolean).length, PROJECTS.length, _('跑通的项目'))),
    h('section.heat', {}, h('h2', {}, _('激活图')), h('p', {}, _('颜色越亮，星数越高。点格子可以直接进入那一关。')),
      WORLDS.map(w => h('div.hrow.hue', { style: hue(w.no) }, h('span', {}, w.title), h('div', {}, w.levels.map(l => cell(w, l)),
        h('span.cell.bs' + (state.boss[w.no] ? '.s3' : ''), { title: `Boss ${w.boss.name}${state.boss[w.no] ? _('，击败于 ') + new Date(state.boss[w.no]).toLocaleDateString(locale()) : ''}` }, 'Boss'))))),
    installCard(),
    h('section.setbox', {}, h('h2', {}, _('设置')), h('div.settings', {},
      h('label', {}, h('input', { type: 'checkbox', checked: state.free, onchange: e => { state.free = e.target.checked; save(); route(); toast(state.free ? _('所有关卡已解锁') : _('恢复按顺序解锁')); } }), _('自由模式（解锁全部关卡）')),
      h('button.ghost', { onclick: exportSave }, _('导出存档')), h('button.ghost', { onclick: importSave }, _('导入存档')), h('button.ghost', { onclick: () => print() }, _('打印或存成 PDF')),
      h('button.ghost.danger', { onclick: () => { if (confirm(_('清空全部进度，从头开始？这一步无法撤销。'))) { state = Object.assign(blank(), { theme: state.theme, lang: state.lang }); save(); go('#/map'); route(); } } }, _('清空进度'))))));
};

/* ---------- 复习 ---------- */
const viewReview = () => {
  const box = h('div.arena'), page = h('div.page', {}, h('h1', {}, _('复习错题')), h('p.lead', {}, _('答对一次就移出，每题得 5 XP。')), box); app.append(page);
  const start = () => {
    const items = shuffle(state.wrong.filter(([a, n]) => LEVELS[a] && LEVELS[a].q[n]).map(([a, n]) => ({ q: LEVELS[a].q[n], lv: a, n })));
    if (!items.length) { box.replaceChildren(h('p.empty', {}, _('没有待复习的题。以后答错的题会自动收进来。'))); return; }
    let i = 0, good = 0;
    const step = () => {
      if (i >= items.length) { drawBar(); box.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, _('掌握了 {0} 题', good)), h('p', {}, state.wrong.length ? _('还有 {0} 题需要再看看。', state.wrong.length) : _('错题已全部清空。'))), state.wrong.length ? h('button.btn', { onclick: start }, _('再来一轮')) : h('a.btn', { href: '#/map' }, _('回到地图')))); return; }
      const it = items[i++];
      askOne(box, it, h('div.prog', {}, _('第 {0} 题，共 {1} 题，出自', i, items.length), h('a', { href: `#/level/${it.lv}` }, `${it.lv} ${LEVELS[it.lv].t}`)), ok => {
        if (ok) { good++; state.wrong = state.wrong.filter(w => !(w[0] === it.lv && w[1] === it.n)); state.xp += 5; save(); } step();
      });
    };
    step();
  };
  start();
};

/* ---------- 路由 ---------- */
const go = hash => { location.hash = hash; };
const route = () => {
  const [, page = 'map', arg] = location.hash.split('/');
  app.replaceChildren(); app.className = 'v-' + (page || 'map'); stopLabs(); drawBar(); window.scrollTo(0, 0);
  const v = { level: () => viewLevel(arg), boss: () => viewBoss(+arg), codex: viewCodex, workshop: viewWorkshop, passport: viewPassport, review: viewReview }[page] || (() => viewMap(app));
  v();
  const t = app.querySelector('h1'); document.title = t && page !== 'map' && page ? _('{0} | AI 通关', t.textContent) : _('AI 通关');
};
addEventListener('hashchange', route);

/* 换语言：先把那种语言的关卡取回来，再重画当前页面；进度与语言无关，不受影响 */
let wantLang = state.lang;
const showLang = () => {
  useLang();
  if (!installed()) document.querySelector('link[rel=manifest]').setAttribute('href', state.lang === 'zh' ? 'manifest.webmanifest' : `manifest.${state.lang}.webmanifest`);
};
const setLang = async lang => {
  wantLang = lang;
  try { await loadLang(lang); } catch (e) { if (wantLang === lang) { toast(_('这种语言没有下载成功，联网后再试一次')); drawBar(); } return; }
  if (wantLang !== lang) return;
  const y = scrollY; state.lang = lang; save(); showLang(); route(); scrollTo(0, y);
  const s = bar.querySelector('.lang select'); if (s) s.focus({ preventScroll: true });
};
loadLang(state.lang).catch(() => { state.lang = wantLang = 'zh'; }).then(() => { showLang(); route(); });
