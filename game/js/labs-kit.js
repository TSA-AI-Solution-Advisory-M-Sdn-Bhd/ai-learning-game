/* 实验通用零件 */
const LABS = {};
let labStops = [];
const stopLabs = () => { labStops.forEach(f => f()); labStops = []; };
const onStop = f => labStops.push(f);
const loop = fn => { let id, on = true; const t = () => { if (!on) return; fn(); id = requestAnimationFrame(t); }; id = requestAnimationFrame(t); const stop = () => { on = false; cancelAnimationFrame(id); }; onStop(stop); return stop; };
const mountLab = (box, spec) => {
  const body = h('div');
  box.append(h('h2', {}, spec.title), h('p.ask-line', {}, spec.ask), body);
  LABS[spec.k](body, spec);
};
const rng = (label, min, max, step, val, fmt, cb) => {
  const o = h('output', {}, fmt(val)), i = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(val), 'aria-label': label, oninput: e => { const v = +e.target.value; o.textContent = fmt(v); cb(v); } });
  const el = h('label.rng', {}, h('span', {}, label, o), i);
  el.set = v => { i.value = v; o.textContent = fmt(v); };
  return el;
};
const btn = (t, cb, cls = '') => h('button.b' + cls, { type: 'button', onclick: cb }, t);
const pick = (opts, cb, at = 0) => { const el = h('div.btns', { role: 'group' }); opts.forEach((o, i) => el.append(btn(o, e => { [...el.children].forEach(c => { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); }); e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true'); cb(i); }, i === at ? '.on' : ''))); return el; };
const canvas = (w, ht, label) => {
  const c = h('canvas', { role: 'img', 'aria-label': label, style: { width: w + 'px', aspectRatio: `${w}/${ht}` } }), r = Math.min(2, devicePixelRatio || 1);
  c.setAttribute('width', w * r); c.setAttribute('height', ht * r); const g = c.getContext('2d'); g.scale(r, r); c.lw = w;
  c.pos = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * w, (e.clientY - b.top) / b.height * ht]; };
  return [c, g];
};
/* 画布在两种主题下都是深色“屏幕”，所以颜色固定；bg 结尾的是同色的暗底 */
const C = { gold: '#fbbf24', blue: '#38bdf8', green: '#34d399', ink: '#e6edf3', soft: '#2a3646', red: '#fb7185', bg: '#0b1017', goldBg: '#33290f', blueBg: '#0f2c40', greenBg: '#0e2f27' };
const dot = (g, x, y, r, c, ring) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); if (ring) { g.strokeStyle = ring; g.lineWidth = 1.5; g.stroke(); } };
const txt = (g, s, x, y, c = C.ink, size = 13, align = 'left', halo) => { /* 手机上画布会缩小，字跟着放大，免得看不清 */ size = Math.min(size * 1.6, Math.max(size, 11 * g.canvas.lw / (innerWidth - 62))); g.fillStyle = c; g.font = `${size}px "PingFang SC","Microsoft YaHei",sans-serif`; g.textAlign = align; if (halo) { g.strokeStyle = halo; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillText(s, x, y); };
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

/* 分类归堆 */
LABS.sorter = (b, s) => {
  let i = 0, good = 0; const items = shuffle(s.items), got = s.bins.map(() => []);
  const top = h('div', { 'aria-live': 'polite' }), bins = h('div.bins');
  const draw = msg => {
    top.replaceChildren(...(i < items.length ? [h('span.card', {}, items[i][0])] : [h('p.say', {}, _('分完了，{0} / {1} 一次放对。', good, items.length)), h('div.btns', { style: { marginTop: '10px' } }, btn(_('再来一次'), () => { b.replaceChildren(); LABS.sorter(b, s); }))]), msg ? h('p.say', { style: { marginTop: '12px' } }, msg) : '');
    bins.replaceChildren(...s.bins.map((n, k) => h('button.bin', { type: 'button', disabled: i >= items.length, onclick: () => put(k) }, h('b', {}, n), h('ul', {}, got[k].map(x => h('li', {}, x))))));
  };
  const put = k => {
    const [name, ans, why] = items[i], ok = k === ans; if (ok) good++; (ok ? sfx.ok : sfx.no)();
    got[ans].push(name); i++; draw((ok ? _('放对了。') : _('应该放进“{0}”。', s.bins[ans])) + why);
    if (i < items.length) bins.children[0].focus({ preventScroll: true });
  };
  b.append(top, bins); draw();
};
/* 标签页 */
LABS.tabs = (b, s) => {
  const say = h('p.say', { 'aria-live': 'polite', style: { minHeight: '7em', marginTop: '14px' } }, s.tabs[0][1]);
  b.append(pick(s.tabs.map(t => t[0]), i => { say.textContent = s.tabs[i][1]; }), say);
};
/* 分步演示 */
LABS.steps = (b, s) => {
  let i = 0; const list = h('div', { 'aria-live': 'polite', style: { display: 'grid', gap: '10px' } }), go = btn(_('下一步'), () => { i++; draw(); });
  const draw = () => {
    const [who, what] = s.steps[i]; if (!i) list.replaceChildren();
    list.append(h('div', {}, h('b', {}, `${i + 1}. ${who}`), h('p.say', { style: { minHeight: '0', fontFamily: /[{}]/.test(what) ? 'var(--mono)' : '', fontSize: /[{}]/.test(what) ? '14px' : '' } }, what)));
    go.textContent = i < s.steps.length - 1 ? _('下一步（{0} / {1}）', i + 1, s.steps.length) : _('从头再看'); if (i === s.steps.length - 1) i = -1;
  };
  b.append(list, h('div.btns', { style: { marginTop: '14px' } }, go)); draw();
};
/* 模拟终端 */
const TERMS = {
  env: { prompt: '~', tasks: [
    ['看看现在在哪个文件夹', /^pwd$/, 'pwd', '/Users/你'],
    ['新建文件夹 my-ai-app', /^mkdir my-ai-app\/?$/, 'mkdir my-ai-app', ''],
    ['进入这个文件夹', /^cd (\.\/)?my-ai-app\/?$/, 'cd my-ai-app', '', { prompt: '~/my-ai-app' }],
    ['创建虚拟环境 .venv', /^python3? -m venv \.venv\/?$/, 'python3 -m venv .venv', '（建好了，多出一个 .venv 文件夹）'],
    ['激活虚拟环境', /^(source|\.) \.venv\/bin\/activate$/, 'source .venv/bin/activate', '', { prompt: '(.venv) ~/my-ai-app' }],
    ['安装 requests 库', /^(python3? -m )?pip3? install requests$/, 'pip install requests', 'Collecting requests\nSuccessfully installed requests'],
    ['把依赖写进 requirements.txt', /^(python3? -m )?pip3? freeze > ?requirements\.txt$/, 'pip freeze > requirements.txt', ''] ], ls: ['Desktop  Documents  Downloads', 'Desktop  Documents  Downloads  my-ai-app', '', '', '', '', ''], end: '环境搭好了。命令行前面的 (.venv) 说明你正在虚拟环境里。' },
  git: { prompt: '~/my-ai-app', tasks: [
    ['让 Git 开始管理这个文件夹', /^git init$/, 'git init', 'Initialized empty Git repository in ~/my-ai-app/.git/'],
    ['查看当前状态', /^git status$/, 'git status', 'On branch main\nUntracked files:\n  .gitignore\n  main.py'],
    ['把所有改动放进暂存区', /^git add (\.|-A|--all|\.gitignore main\.py|main\.py \.gitignore)$/, 'git add .', ''],
    ['提交，并写上说明', /^git commit -m\s*(["'“”]).+(["'“”])$/, 'git commit -m "第一个版本"', '[main (root-commit) 3f2a91c] 第一个版本\n 2 files changed, 24 insertions(+)'],
    ['新建并切换到分支 add-rag', /^git (switch -c|checkout -b) add-rag$/, 'git switch -c add-rag', "Switched to a new branch 'add-rag'"],
    ['（假设你已改好并提交）回到主线 main', /^git (switch|checkout) main$/, 'git switch main', "Switched to branch 'main'"],
    ['把 add-rag 合并进来', /^git merge add-rag$/, 'git merge add-rag', 'Updating 3f2a91c..8bd40e7\nFast-forward\n rag.py | 41 +++++++++++++++++'] ], ls: Array(7).fill('main.py'), end: '你走完了一次完整的分支开发流程。' },
  docker: { prompt: '~/my-ai-app', tasks: [
    ['看看文件夹里有没有 Dockerfile', /^ls( -a| -la| -al| -l)?$/, 'ls', 'Dockerfile  README.md  requirements.txt  server.py  static  tests'],
    ['构建镜像，取名 my-app', /^docker build (-t|--tag) my-app \.$/, 'docker build -t my-app .', '[+] Building 12.4s (9/9) FINISHED\n => naming to docker.io/library/my-app'],
    ['运行容器，把 8000 端口接出来，并读取 .env', /^docker run (?=.*-p 8000:8000)(?=.*--env-file \.env).*my-app$/, 'docker run -p 8000:8000 --env-file .env my-app', '服务已启动：http://localhost:8000'],
    ['检查服务是否健康', /^curl (http:\/\/)?(localhost|127\.0\.0\.1):8000\/health$/, 'curl localhost:8000/health', '{"ok": true}'],
    ['查看正在运行的容器', /^docker ps$/, 'docker ps', 'CONTAINER ID   IMAGE    STATUS         PORTS\n9c1f0e2ab7d4   my-app   Up 40 seconds  0.0.0.0:8000->8000/tcp'],
    ['停掉它', /^docker stop (9c1f0e2ab7d4|9c1f\w*)$/, 'docker stop 9c1f0e2ab7d4', '9c1f0e2ab7d4'] ], ls: [], end: '同一个镜像，换到任何一台装有 Docker 的机器都能这样运行。' }
};
LABS.terminal = (b, s) => {
  const T0 = TERMS[s.set], T = { prompt: T0.prompt, tasks: T0.tasks.map(([t, re, cmd, out, x]) => [_(t), re, _(cmd), _(out), x]), ls: T0.ls, end: _(T0.end) }; let at = 0, prompt = T.prompt;
  const out = h('div.term-sim', { role: 'log', tabindex: '0', 'aria-label': _('终端输出') }), tasks = h('ul.tasks');
  const inp = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': _('输入命令'), placeholder: _('在这里输入命令，按回车') });
  const print = (t, c = '') => { if (t) { out.append(h('div' + c, {}, t)); out.scrollTop = out.scrollHeight; } };
  const draw = () => tasks.replaceChildren(...T.tasks.map(([t], i) => h('li' + (i < at ? '.ok' : i === at ? '.now' : ''), {}, t)));
  const run = raw => {
    const c = raw.trim().replace(/\s+/g, ' '); if (!c) return; print(`${prompt} $ ${c}`, '.cmdline');
    const t = T.tasks[at];
    if (t && t[1].test(c)) { print(t[3]); if (t[4]) prompt = t[4].prompt; at++; sfx.ok(); draw(); if (at === T.tasks.length) print(T.end); return; }
    if (c === 'clear') { out.replaceChildren(); return; }
    if (c === 'help') { print(_('按上面的任务输入命令。卡住了就点“给我提示”。')); return; }
    if (c === 'pwd') { print(_('/Users/你') + prompt.replace(/^.*~/, '')); return; }
    if (/^ls\b/.test(c)) { print(T.ls[at] || _('（没有要显示的文件）')); return; }
    if (T.tasks.slice(0, at).some(x => x[1].test(c))) { print(_('这一步已经完成了，看看下一个任务。')); return; }
    if (T.tasks.slice(at + 1).some(x => x[1].test(c))) { print(_('命令是对的，但先完成前面标着 ▸ 的任务。'), '.err'); return; }
    print(/^(git|docker|pip3?|python3?|cd|mkdir|curl|source|\.)( |$)/.test(c) ? _('这条命令和当前任务不一致。检查拼写、空格和名字。') : `command not found: ${c.split(' ')[0]}`, '.err');
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { run(inp.value); inp.value = ''; } });
  b.append(tasks, out, h('div.term-in', {}, inp, btn(_('运行'), () => { run(inp.value); inp.value = ''; inp.focus(); }), btn(_('给我提示'), () => { if (T.tasks[at]) { inp.value = T.tasks[at][2]; inp.focus(); } })));
  draw(); print(_('照着上面的任务输入命令，按回车运行。'), '.sys');
};
