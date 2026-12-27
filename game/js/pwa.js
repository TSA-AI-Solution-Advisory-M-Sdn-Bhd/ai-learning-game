/* 安装成应用、离线、存档的导出和导入 */
let installEvent = null, offlineReady = false;
const onWeb = location.protocol.startsWith('http');
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const refreshInstall = () => { const old = document.querySelector('.install'); if (old) old.replaceWith(installCard()); };

if (onWeb && 'serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(e => console.warn('离线功能没有开启：', e.message)));
  navigator.serviceWorker.ready.then(() => { offlineReady = true; refreshInstall(); });
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; refreshInstall(); });
addEventListener('appinstalled', () => { installEvent = null; toast(_('安装好了，以后从图标打开')); refreshInstall(); });

const installCard = () => {
  const ua = navigator.userAgent, ios = /iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1), safari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|CriOS|FxiOS/.test(ua);
  let how;
  if (installed()) how = _('你正在使用安装好的应用版。');
  else if (!onWeb) how = _('现在是双击打开的网页版。想装成应用，请双击文件夹里的“启动PWA.command”，再回到这一页安装。装之前先导出存档，到那边再导入。');
  else if (installEvent) how = _('装好后会有自己的图标和窗口，点图标就能玩。');
  else if (ios) how = _('点浏览器的分享按钮，选“添加到主屏幕”。');
  else if (safari) how = _('在菜单栏选“文件”，再选“添加到程序坞”。');
  else how = _('点地址栏右侧的安装图标，或在浏览器菜单里选“安装”。找不到的话，换用 Chrome、Edge 或 Safari 打开。');
  return h('section.install', {}, h('h2', {}, _('装成应用')), h('p', {}, how, offlineReady ? _(' 全部内容已存到本机，断网也能玩。') : ''),
    installEvent && !installed() ? h('button.btn', { type: 'button', onclick: async () => { const e = installEvent; installEvent = null; await e.prompt(); refreshInstall(); } }, _('安装')) : null);
};

const exportSave = () => {
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ app: 'ai-tongguan', state }, null, 1)], { type: 'application/json' })), download: _('AI通关存档.json') });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast(_('存档已导出'));
};
/* 存档来自文件，每一项都检查过才采用 */
const readSave = raw => {
  const d = JSON.parse(raw), s = d && d.app === 'ai-tongguan' && d.state; if (!s || typeof s !== 'object') throw 0;
  const out = blank(), obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, num = v => typeof v === 'number' && isFinite(v) && v >= 0;
  if (num(s.xp)) out.xp = Math.floor(s.xp);
  out.name = String(s.name || '').slice(0, 12); out.free = !!s.free; out.mute = !!s.mute; out.theme = s.theme === 'light' ? 'light' : 'dark'; out.lang = state.lang;
  for (const [k, v] of Object.entries(obj(s.stars))) if (LEVELS[k] && num(v)) out.stars[k] = Math.min(3, v);
  for (const [k, v] of Object.entries(obj(s.boss))) if (WORLDS.some(w => String(w.no) === k) && num(v)) out.boss[k] = v;
  for (const [k, v] of Object.entries(obj(s.done))) if (PROJECTS.some(p => p.dir === k)) out.done[k] = !!v;
  if (LEVELS[s.last]) out.last = s.last;
  if (Array.isArray(s.wrong)) out.wrong = s.wrong.filter(w => Array.isArray(w) && LEVELS[w[0]] && LEVELS[w[0]].q[w[1]]).map(w => [w[0], w[1]]);
  return out;
};
const importSave = () => {
  const i = h('input', { type: 'file', accept: '.json,application/json', onchange: async () => {
    if (!i.files[0]) return;
    let next; try { next = readSave(await i.files[0].text()); } catch { toast(_('这不是本游戏的存档文件')); return; }
    if (state.xp && !confirm(_('导入的存档会替换现在的进度，继续吗？'))) return;
    state = next; save(); applyTheme(); route(); toast(_('存档已导入'));
  } }); i.click();
};
