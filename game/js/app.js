/* 页面与流程：顶栏、关卡、试炼、关主、图鉴、工坊、文牒、温故 */
const app = document.getElementById('app'), bar = document.getElementById('bar');
const sealEl = (ch, cls = '') => h('span.seal' + cls, { 'aria-hidden': 'true' }, ch);

const drawBar = () => {
  const r = rank(), n = nextRank(), from = r[0], to = n ? n[0] : state.xp || 1, here = location.hash.split('/')[1] || 'map';
  const link = (k, t, badge) => h('a' + (here === k ? '.on' : ''), { href: `#/${k}`, 'aria-current': here === k ? 'page' : null }, t, badge ? h('b', {}, badge) : null);
  bar.replaceChildren(
    h('a.brand', { href: '#/map', 'aria-label': 'AI 通关文牒，回到长卷' }, sealEl('通', '.sm'), 'AI 通关文牒'),
    h('nav', { 'aria-label': '主导航' }, link('map', '长卷'), link('workshop', '工坊'), link('codex', '图鉴'), link('review', '温故', state.wrong.length || null), link('passport', '文牒')),
    h('div.rank', { title: n ? `再得 ${n[0] - state.xp} 修为升为${n[1]}` : '已是最高品级' }, h('span', {}, r[1]),
      h('span.meter', { role: 'progressbar', 'aria-label': '修为进度', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round((state.xp - from) / Math.max(1, to - from) * 100) }, h('i', { style: { width: clamp((state.xp - from) / Math.max(1, to - from) * 100, 0, 100) + '%' } })),
      h('span.num', {}, `${state.xp} 修为`)));
};
const gain = n => { const before = rank()[1]; state.xp += n; save(); drawBar(); if (rank()[1] !== before) setTimeout(() => toast(`品级晋升：${rank()[1]}`), 1500); };

const stampShow = (ch, line) => new Promise(done => {
  const s = document.getElementById('stamp');
  s.replaceChildren(sealEl(ch, '.big'), h('p', {}, line)); s.className = 'show'; sfx.stamp();
  setTimeout(() => { s.className = ''; done(); }, calm() ? 900 : 1700);
});

/* ---------- 出题器 ---------- */
const askOne = (box, item, head, onDone) => {
  const { q } = item; let locked = false;
  const why = h('div.why', { 'aria-live': 'polite' }), foot = h('div.foot');
  const settle = ok => {
    locked = true; (ok ? sfx.ok : sfx.no)();
    why.className = 'why show ' + (ok ? 'ok' : 'no');
    why.append(h('b', {}, ok ? '答对了' : '这题没过'), h('p', { html: inline(q.why) }));
    if (item.lv && !ok && !state.wrong.some(w => w[0] === item.lv && w[1] === item.n)) { state.wrong.push([item.lv, item.n]); save(); }
    const go = h('button.btn', { onclick: () => { go.disabled = true; onDone(ok); } }, '继续'); foot.replaceChildren(go); go.focus({ preventScroll: true });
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
      if (!btns.some(b => b.getAttribute('aria-pressed') === 'true')) return toast('先选出你认为对的选项');
      let ok = true;
      btns.forEach((b, j) => { const on = b.getAttribute('aria-pressed') === 'true'; if (on !== opts[j].ok) { ok = false; if (on) b.classList.add('bad'); } if (opts[j].ok) b.classList.add('right'); b.disabled = true; });
      settle(ok);
    } }, '确认选择'));
  } else {
    let pool = shuffle(q.steps); if (pool.every((s, i) => s === q.steps[i])) pool = pool.slice().reverse();
    const picked = [];
    const draw = () => {
      zone.replaceChildren(
        h('ol.lineup', {}, picked.map((s, i) => h('li', {}, h('button', { onclick: () => { if (!locked) { picked.splice(i, 1); draw(); } }, title: '点一下放回去' }, s))),
          picked.length < q.steps.length ? h('li.slot', {}, picked.length ? '接下来是？' : '按顺序点下面的卡片') : null),
        h('div.chips', {}, pool.filter(s => !picked.includes(s)).map(s => h('button.chip', { onclick: () => { if (!locked) { picked.push(s); draw(); } } }, s))));
    };
    zone = h('div.order'); draw();
    foot.append(h('button.btn', { onclick: () => {
      if (locked) return; if (picked.length < q.steps.length) return toast('还有卡片没排进去');
      const ok = picked.every((s, i) => s === q.steps[i]);
      [...zone.querySelectorAll('.lineup button')].forEach((b, i) => { b.classList.add(picked[i] === q.steps[i] ? 'right' : 'bad'); b.disabled = true; });
      if (!ok) zone.append(h('p.fix', {}, '正确顺序：' + q.steps.join(' → ')));
      settle(ok);
    } }, '确认顺序'));
  }
  const kind = { S: '单选', M: '多选', O: '排序' }[q.type];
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
  if (!levelOpen(l)) { toast('这一关还没解锁'); return go('#/map'); }
  state.last = id; save();
  const trial = h('section.trial', { id: 'trial', 'aria-label': '试炼' });
  const lab = l.lab ? h('section.lab', { 'aria-label': '动手实验' }) : null;
  const all = Object.keys(LEVELS), at = all.indexOf(id);
  app.append(h('div.level', {},
    h('aside.strip', {}, h('div.strip-in', {}, h('span.lid', {}, id), h('h1', {}, l.t), h('p', {}, l.world.name), state.stars[id] ? sealEl(l.seal) : h('span.sealslot', {}, '待盖印'))),
    h('article.read', {}, h('p.hook', { html: inline(l.hook) }), h('div.body', { html: md(l.body) }), lab,
      l.terms && l.terms.length ? h('section.terms', {}, h('h2', {}, '本关术语'), h('dl', {}, l.terms.map(([t, d]) => [h('dt', {}, t), h('dd', { html: inline(d) })]))) : null,
      l.more ? h('p.more', {}, '配套实战：', h('a', { href: '#/workshop' }, l.more)) : null,
      trial,
      h('div.pager', {}, at > 0 ? h('a', { href: `#/level/${all[at - 1]}` }, `上一关 ${LEVELS[all[at - 1]].t}`) : h('span'), h('a', { href: '#/map' }, '回到长卷')))));
  if (lab) mountLab(lab, l.lab);
  const intro = () => trial.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, state.stars[id] ? '再试一次' : '试炼'), h('p', {}, `${l.q.length} 道题，答对 ${Math.ceil(l.q.length * .6)} 道就能盖印过关。全对得三星。`)), h('button.btn', { onclick: run }, '开始试炼')));
  const run = () => {
    const items = shuffle(itemsOf(l)); let i = 0, good = 0;
    const step = () => {
      if (i >= items.length) return finish(good, items.length);
      askOne(trial, items[i], h('div.prog', {}, `第 ${i + 1} 题，共 ${items.length} 题`), ok => { if (ok) good++; i++; step(); });
      trial.scrollIntoView({ block: 'nearest' });
    };
    step();
  };
  const finish = async (good, n) => {
    if (good < Math.ceil(n * .6)) {
      trial.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, '还差一点'), h('p', {}, `答对 ${good} / ${n}。错的题已收进“温故”，回看上面的讲解再来一次。`)), h('button.btn', { onclick: run }, '重新试炼')));
      return;
    }
    const stars = good === n ? 3 : good / n >= .75 ? 2 : 1, old = state.stars[id] || 0;
    state.stars[id] = Math.max(old, stars);
    const add = old ? Math.max(0, stars - old) * 40 : 80 + stars * 40; save();
    await stampShow(l.seal, old ? '再过此关' : '准予通关');
    if (add) gain(add);
    const nx = nextLevel();
    const slot = app.querySelector('.sealslot'); if (slot) slot.replaceWith(sealEl(l.seal));
    trial.replaceChildren(h('div.ready.done', {}, h('div', {}, h('h2', {}, `过关 ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`), h('p', {}, `答对 ${good} / ${n}${add ? `，修为 +${add}` : ''}。本关术语已收入图鉴。`)),
      nx ? h('a.btn', { href: nx.hash }, nx.id[0] === 'b' ? `挑战${nx.label}` : `下一关：${nx.label}`) : h('a.btn', { href: '#/passport' }, '查看文牒')));
  };
  intro();
};

/* ---------- 关主 ---------- */
const viewBoss = no => {
  const w = WORLDS[no - 1]; if (!w) return go('#/map');
  if (!(bossOpen(w) && worldOpen(w))) { toast('先通过本境所有关卡'); return go('#/map'); }
  const HP = 8, box = h('div.arena'); let hp, life, combo;
  const stage = h('div.gatebox', { html: gateSVG(true) });
  const hud = h('div.hud');
  app.append(h('div.bossview', {}, h('div.bosshead', {}, stage, h('div', {}, h('h1', {}, w.boss.name), h('p', {}, w.boss.say), hud)), box));
  const drawHud = () => hud.replaceChildren(
    h('div.hp', { role: 'img', 'aria-label': `城门耐久 ${hp} / ${HP}` }, h('span', {}, '城门耐久'), h('span.bricks', {}, Array.from({ length: HP }, (_, i) => h('i' + (i < hp ? '.on' : ''))))),
    h('div.hp', { role: 'img', 'aria-label': `剩余灯笼 ${life} / 3` }, h('span', {}, '你的灯笼'), h('span.lamps', {}, Array.from({ length: 3 }, (_, i) => h('i' + (i < life ? '.on' : ''))))));
  const ready = (title, text, btn) => box.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, title), h('p', {}, text)), h('button.btn', { onclick: fight }, btn)));
  const fight = () => {
    hp = HP; life = 3; combo = 0; drawHud();
    const own = shuffle(w.boss.qs.map(q => ({ q }))), pool = shuffle(w.levels.flatMap(itemsOf));
    const deck = []; while (own.length || pool.length) { if (own.length) deck.push(own.pop()); if (pool.length) deck.push(pool.pop()); if (pool.length) deck.push(pool.pop()); }
    let i = 0;
    const step = () => {
      if (hp <= 0) return win(); if (life <= 0 || i >= deck.length) return ready('灯笼灭了', '三次失误，暂且退回。去“温故”里把错题过一遍，再来叩关。', '重新叩关');
      askOne(box, deck[i++], h('div.prog', {}, combo > 1 ? `连胜 ${combo}` : `城门还剩 ${hp} 层`), ok => {
        if (ok) { hp--; combo++; if (combo % 3 === 0 && hp > 0) { hp--; toast('三连胜，多破一层'); } if (!calm()) stage.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 260); }
        else { life--; combo = 0; }
        drawHud(); step();
      });
    };
    step();
  };
  const win = async () => {
    const first = !state.boss[no]; state.boss[no] = Date.now(); save();
    await stampShow(w.seal, `${w.name}  通关`);
    if (first) gain(300);
    const nw = WORLDS[no];
    box.replaceChildren(h('div.ready.done', {}, h('div', {}, h('h2', {}, `${w.name}，通关`), h('p', {}, w.boss.win)), h('a.btn', { href: nw ? `#/level/${nw.levels[0].id}` : '#/passport' }, nw ? `进入${nw.name}` : '领取完整文牒')));
  };
  hp = HP; life = 3; drawHud();
  ready('叩关', `答对一题破一层城门，三连胜多破一层。答错灭一盏灯笼，三盏全灭就要重来。`, '开始叩关');
};

/* ---------- 图鉴 ---------- */
const viewCodex = () => {
  const list = h('div.cards'), all = Object.values(LEVELS).flatMap(l => (l.terms || []).map(([t, d]) => ({ t, d, l })));
  const own = all.filter(x => state.free || state.stars[x.l.id]);
  const draw = q => {
    const hit = own.filter(x => !q || (x.t + x.d).toLowerCase().includes(q.toLowerCase()));
    list.replaceChildren(...(hit.length ? hit.map(x => h('div.term', {}, h('h3', {}, x.t), h('p', { html: inline(x.d) }), h('a', { href: `#/level/${x.l.id}` }, `出自 ${x.l.id} ${x.l.t}`)))
      : [h('p.empty', {}, own.length ? `没有找到“${q}”。换个词，或继续闯关收集更多术语。` : '还没有收集到术语。通过第一关，这里就会出现第一批。')]));
  };
  app.append(h('div.page', {}, h('h1', {}, '术语图鉴'), h('p.lead', {}, `已收集 ${own.length} / ${all.length} 条。每过一关，解锁那一关的术语。`),
    h('input.search', { type: 'search', placeholder: '搜术语，例如 token、过拟合、RAG', 'aria-label': '搜索术语', oninput: e => draw(e.target.value.trim()) }), list));
  draw('');
};

/* ---------- 工坊 ---------- */
const copyBtn = text => h('button.copy', { onclick: async e => {
  const b = e.currentTarget; try { await navigator.clipboard.writeText(text); b.textContent = '已复制'; } catch (err) { b.textContent = '请手动选中复制'; } setTimeout(() => b.textContent = '复制', 1500);
} }, '复制');
const viewWorkshop = () => {
  app.append(h('div.page', {}, h('h1', {}, '实战工坊'), h('div.lead', { html: md(WORKSHOP_INTRO) }),
    h('div.projs', {}, PROJECTS.map((p, i) => {
      const chk = h('input', { type: 'checkbox', checked: !!state.done[p.dir], onchange: e => { const on = e.target.checked, had = state.done[p.dir]; state.done[p.dir] = on; save(); if (on && had === undefined) { gain(60); sfx.ok(); } } });
      return h('article.proj', {}, h('div.pno', {}, i + 1), h('div', {}, h('h2', {}, p.name), h('p', {}, p.what),
        h('p.learn', {}, '学到：', p.learn), h('p.after', {}, '建议在通过 ', h('a', { href: `#/level/${p.after}` }, `${p.after} ${LEVELS[p.after].t}`), ' 之后做'),
        p.cmds.map(c => h('div.cmd', {}, h('code', {}, c), copyBtn(c))), h('p.try', {}, h('b', {}, '改一改：'), p.tweak),
        h('label.did', {}, chk, '我跑通了这个项目')));
    }))));
};

/* ---------- 文牒 ---------- */
const viewPassport = () => {
  const total = Object.keys(LEVELS).length, got = Object.keys(state.stars).length, bosses = Object.keys(state.boss).length, full = bosses === WORLDS.length;
  app.append(h('div.page.pass', {}, h('div.passhead', {}, h('h1', {}, '通关文牒'),
    h('p', {}, '持牒人 ', h('input.name', { value: state.name, placeholder: '写下你的名字', 'aria-label': '你的名字', maxlength: 12, oninput: e => { state.name = e.target.value; save(); } })),
    h('p', {}, full ? `已历 ${WORLDS.length} 境 ${total} 关，全部通过，品级${rank()[1]}。` : `已过 ${got} / ${total} 关、${bosses} / ${WORLDS.length} 境，品级${rank()[1]}。`)),
    h('div.folds', {}, WORLDS.map(w => h('section.fold', {}, h('h2', {}, w.name),
      h('div.seals', {}, w.levels.map(l => state.stars[l.id] ? h('a', { href: `#/level/${l.id}`, title: `${l.id} ${l.t}`, 'aria-label': `${l.t}，已通关` }, sealEl(l.seal)) : h('span.sealslot.mini', { title: `${l.id} ${l.t}` }, l.id))),
      state.boss[w.no] ? h('div.worldseal', {}, sealEl(w.seal, '.wide'), h('time', {}, new Date(state.boss[w.no]).toLocaleDateString('zh-CN'))) : h('div.worldseal.none', {}, '关主印待取')))),
    installCard(), h('div.settings', {}, h('button.ghost', { onclick: () => print() }, '打印或存成 PDF'),
      h('button.ghost', { onclick: exportSave }, '导出存档'), h('button.ghost', { onclick: importSave }, '导入存档'),
      h('label', {}, h('input', { type: 'checkbox', checked: state.free, onchange: e => { state.free = e.target.checked; save(); toast(state.free ? '自由模式：所有关卡已解锁' : '恢复按顺序解锁'); } }), '自由模式（解锁全部关卡）'),
      h('label', {}, h('input', { type: 'checkbox', checked: state.mute, onchange: e => { state.mute = e.target.checked; save(); } }), '静音'),
      h('button.ghost.danger', { onclick: () => { if (confirm('清空全部进度，从头开始？这一步无法撤销。')) { state = blank(); save(); drawBar(); go('#/map'); route(); } } }, '清空进度'))));
};

/* ---------- 温故 ---------- */
const viewReview = () => {
  const box = h('div.arena'), page = h('div.page', {}, h('h1', {}, '温故'), box); app.append(page);
  const start = () => {
    const items = shuffle(state.wrong.filter(([a, n]) => LEVELS[a] && LEVELS[a].q[n]).map(([a, n]) => ({ q: LEVELS[a].q[n], lv: a, n })));
    if (!items.length) { box.replaceChildren(h('p.empty', {}, '没有待复习的错题。答错的题会自动收进来，答对一次就移出。')); return; }
    let i = 0, good = 0;
    const step = () => {
      if (i >= items.length) { drawBar(); box.replaceChildren(h('div.ready', {}, h('div', {}, h('h2', {}, `掌握了 ${good} 题`), h('p', {}, state.wrong.length ? `还有 ${state.wrong.length} 题需要再看看。` : '错题已全部清空。')), state.wrong.length ? h('button.btn', { onclick: start }, '再来一轮') : h('a.btn', { href: '#/map' }, '回到长卷'))); return; }
      const it = items[i++];
      askOne(box, it, h('div.prog', {}, `第 ${i} / ${items.length} 题，出自 `, h('a', { href: `#/level/${it.lv}` }, `${it.lv} ${LEVELS[it.lv].t}`)), ok => {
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
  const t = app.querySelector('h1'); document.title = t && page !== 'map' && page ? `${t.textContent} | AI 通关文牒` : 'AI 通关文牒';
};
addEventListener('hashchange', route);
route();
