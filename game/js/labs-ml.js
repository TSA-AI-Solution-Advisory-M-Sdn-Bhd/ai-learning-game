/* 机器学习与深度学习实验 */
LABS.rule = b => {
  const r = seeded(7), pts = []; for (let i = 0; i < 26; i++) { pts.push([150 + gauss(r) * 38, 0, r()]); pts.push([285 + gauss(r) * 52, 1, r()]); }
  const [c, g] = canvas(560, 200, _('橘子和柚子的重量分布')); let t = 320, searching = 0, best = null;
  const X = v => 20 + (v - 50) / 400 * 520, acc = t => pts.filter(p => (p[0] > t) === !!p[1]).length / pts.length;
  const say = h('p.say'), ctl = rng(_('你的分界线'), 60, 440, 1, t, v => v + _(' 克'), v => { t = v; draw(); });
  const draw = () => {
    g.clearRect(0, 0, 560, 200); g.fillStyle = C.goldBg; g.fillRect(20, 20, X(t) - 20, 140); g.fillStyle = C.greenBg; g.fillRect(X(t), 20, 540 - X(t), 140);
    pts.forEach(p => { const wrong = (p[0] > t) !== !!p[1]; dot(g, clamp(X(p[0]), 22, 538), 34 + p[2] * 112, 6, p[1] ? C.green : C.gold, wrong ? C.red : null); });
    g.fillStyle = C.ink; g.fillRect(X(t) - 1.5, 12, 3, 156); txt(g, _('轻，判为橘子'), 20, 186); txt(g, _('重，判为柚子'), 540, 186, C.ink, 13, 'right');
    say.textContent = _('分界线 {0} 克，准确率 {1}%。红圈是判错的。', Math.round(t), (acc(t) * 100).toFixed(1)) + (best ? _('\n机器试遍了所有可能的位置，最好的成绩是 {0}%。没有人告诉它该是多少克，数字是从数据里来的。两种水果的重量有重叠，所以很难到 100%。', (best * 100).toFixed(1)) : '');
  };
  b.append(c, h('div.ctl', { style: { marginTop: '14px' } }, ctl, h('div.btns', {}, btn(_('让机器自己学'), () => {
    if (searching) return; let v = 60, bv = 60, ba = 0; searching = 1; const stop = loop(() => { for (let k = 0; k < 5; k++) { const a = acc(v); if (a > ba) { ba = a; bv = v; } v++; } t = v; if (v >= 440) { stop(); searching = 0; t = bv; best = ba; ctl.set(bv); } draw(); });
  })), say)); draw();
};
LABS.vec = b => {
  const [c, g] = canvas(360, 320, _('两个可以拖动的向量')); const o = [180, 160], u = 28; let A = [4, 1.5], B = [2, 3.5], drag = null; const say = h('p.say');
  const arrow = (v, col, n) => { const x = o[0] + v[0] * u, y = o[1] - v[1] * u, a = Math.atan2(o[1] - y, x - o[0]); g.strokeStyle = g.fillStyle = col; g.lineWidth = 3.5; g.beginPath(); g.moveTo(...o); g.lineTo(x, y); g.stroke(); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 13 * Math.cos(a - .4), y + 13 * Math.sin(a - .4)); g.lineTo(x - 13 * Math.cos(a + .4), y + 13 * Math.sin(a + .4)); g.fill(); dot(g, x, y, 7, col); txt(g, n, x + 10, y - 9, col, 16); };
  const draw = () => {
    g.clearRect(0, 0, 360, 320); g.strokeStyle = '#182130'; g.lineWidth = 1; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(o[0] + i * u, 0); g.lineTo(o[0] + i * u, 320); g.moveTo(0, o[1] + i * u); g.lineTo(360, o[1] + i * u); g.stroke(); }
    arrow(A, C.gold, 'A'); arrow(B, C.blue, 'B'); const d = A[0] * B[0] + A[1] * B[1], la = Math.hypot(...A), lb = Math.hypot(...B), cos = d / (la * lb || 1);
    say.textContent = _('A = [{0}]，长度 {1}\nB = [{2}]，长度 {3}\n点积 = {4}\n余弦相似度 = {5}\n\n{6}', A.map(x => x.toFixed(1)), la.toFixed(2), B.map(x => x.toFixed(1)), lb.toFixed(2), d.toFixed(2), cos.toFixed(2), cos > .9 ? _('方向几乎一致：很像。') : cos > .3 ? _('方向相近：有些像。') : cos > -.3 ? _('接近垂直：没什么关系。') : _('方向相反。'));
  };
  c.style.cursor = 'grab';
  c.addEventListener('pointerdown', e => { const [x, y] = c.pos(e), d = v => Math.hypot(o[0] + v[0] * u - x, o[1] - v[1] * u - y); drag = d(A) < d(B) ? A : B; c.setPointerCapture(e.pointerId); move(e); });
  const move = e => { if (!drag) return; const [x, y] = c.pos(e); drag[0] = clamp((x - o[0]) / u, -6, 6); drag[1] = clamp((o[1] - y) / u, -5.4, 5.4); draw(); };
  c.addEventListener('pointermove', move); c.addEventListener('pointerup', () => drag = null);
  const set = (a, d) => { A = a; B = d; draw(); };
  b.append(h('div.cols', {}, c, h('div.ctl', {}, say, h('div.btns', {}, btn(_('方向相同'), () => set([4, 2], [2, 1])), btn(_('垂直'), () => set([3, 1], [-1, 3])), btn(_('相反'), () => set([3, 2], [-3, -2])), btn(_('只加长 A'), () => { const l = Math.hypot(...A); if (l < 5) { A[0] *= 1.25; A[1] *= 1.25; draw(); } }))))); draw();
};
LABS.kmeans = b => {
  const [c, g] = canvas(420, 320, _('K 均值聚类散点图')), cols = [C.gold, C.blue, C.green, '#a78bfa', '#f472b6']; let K = 3, pts, cen, phase, step; const say = h('p.say');
  const reset = () => { const cs = Array.from({ length: 3 + Math.floor(Math.random() * 2) }, () => [70 + Math.random() * 280, 60 + Math.random() * 200]); pts = Array.from({ length: 110 }, (x0, i) => { const q = cs[i % cs.length]; return [clamp(q[0] + gauss(Math.random) * 26, 8, 412), clamp(q[1] + gauss(Math.random) * 26, 8, 312), -1]; }); init(); };
  const init = () => { cen = shuffle(pts).slice(0, K).map(p => [p[0] + 9, p[1] - 9]); pts.forEach(p => p[2] = -1); phase = 0; step = 0; draw(_('中心点已随机放好。')); };
  const draw = m => { g.clearRect(0, 0, 420, 320); pts.forEach(p => dot(g, p[0], p[1], 4.5, p[2] < 0 ? '#5f6f82' : cols[p[2]])); cen.forEach((q, i) => { g.fillStyle = '#fff'; g.strokeStyle = cols[i]; g.lineWidth = 4; g.beginPath(); g.rect(q[0] - 8, q[1] - 8, 16, 16); g.fill(); g.stroke(); }); say.textContent = m; };
  const next = () => {
    step++; if (!phase) { let ch = 0; pts.forEach(p => { const k = cen.map(q => Math.hypot(q[0] - p[0], q[1] - p[1])); const n = k.indexOf(Math.min(...k)); if (n !== p[2]) ch++; p[2] = n; }); phase = 1; draw(ch ? _('第 {0} 步，归队：{1} 个点换了组。', step, ch) : _('第 {0} 步：没有点再换组，聚类完成。', step)); return !ch; }
    cen = cen.map((q, i) => { const m = pts.filter(p => p[2] === i); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] : q; }); phase = 0; draw(_('第 {0} 步，移动：每个方块走到自己那组的平均位置。', step)); return false;
  };
  b.append(h('div.cols', {}, c, h('div.ctl', {}, rng(_('K（分成几组）'), 2, 5, 1, K, v => v, v => { K = v; init(); }), h('div.btns', {}, btn(_('走一步'), next), btn(_('一直走完'), () => { let n = 0; while (!next() && n++ < 60); }), btn(_('重放中心'), init), btn(_('重新撒点'), reset)), say))); reset();
};
LABS.gd = b => {
  const [c, g] = canvas(460, 300, _('损失曲线上的小球')); let lr = .1, x, hist, stop; const f = x => x * x, X = v => 230 + v * 44, Y = v => 270 - v * 9.6; const say = h('p.say');
  const reset = () => { if (stop) stop(); stop = null; x = -4.4; hist = [x]; draw(); };
  const draw = () => {
    g.clearRect(0, 0, 460, 300); g.strokeStyle = C.blue; g.lineWidth = 3; g.beginPath(); for (let v = -5.2; v <= 5.2; v += .1) g[v === -5.2 ? 'moveTo' : 'lineTo'](X(v), Y(f(v))); g.stroke();
    g.strokeStyle = C.gold; g.lineWidth = 1.8; g.beginPath(); hist.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](X(v), Y(f(v)))); g.stroke(); hist.forEach(v => dot(g, X(v), Y(f(v)), 3.5, C.gold)); dot(g, X(x), Y(f(x)), 9, C.green, '#fff'); txt(g, _('谷底：损失最小'), 230, 292, C.ink, 13, 'center');
    const n = hist.length - 1, l = f(x); say.textContent = _('第 {0} 步，位置 {1}，损失 {2}\n', n, Math.abs(x) > 999 ? _('飞出画面') : x.toFixed(3), l > 9999 ? _('太大了') : l.toFixed(3)) + (n < 2 ? _('点“走一步”开始。') : l > f(hist[0]) ? _('发散了：步子太大，越走越高。') : l < .01 ? _('到谷底了，用了 {0} 步。', n) : lr > .5 ? _('在谷底两边来回跳。') : lr < .03 ? _('方向对，但走得很慢。') : _('稳稳地往下走。'));
  };
  const step = () => { x -= lr * 2 * x; hist.push(x); draw(); };
  b.append(h('div.cols', {}, c, h('div.ctl', {}, rng(_('学习率'), .01, 1.1, .01, lr, v => v.toFixed(2), v => { lr = v; reset(); }), h('div.btns', {}, btn(_('走一步'), step), btn(_('自动走'), () => { if (stop) return; let k = 0; stop = loop(() => { if (++k % 9) return; step(); if (f(x) < .002 || Math.abs(x) > 60 || hist.length > 90) { stop(); stop = null; } }); }), btn(_('重来'), reset)), say))); reset();
};
LABS.knn = b => {
  const [c, g] = canvas(400, 320, _('K 近邻的分界区域')); let K = 1, cls = 0; const r = seeded(11), pts = []; const say = h('p.say');
  for (let i = 0; i < 26; i++) { pts.push([130 + gauss(r) * 46, 175 + gauss(r) * 52, 0]); pts.push([265 + gauss(r) * 48, 140 + gauss(r) * 50, 1]); }
  pts.push([285, 120, 0], [120, 190, 1]);
  const vote = (x, y) => { const d = pts.map(p => [(p[0] - x) ** 2 + (p[1] - y) ** 2, p[2]]).sort((a, z) => a[0] - z[0]).slice(0, K); return d.filter(q => q[1]).length / d.length; };
  const draw = () => { for (let y = 0; y < 320; y += 8) for (let x = 0; x < 400; x += 8) { g.fillStyle = vote(x + 4, y + 4) > .5 ? C.blueBg : C.goldBg; g.fillRect(x, y, 8, 8); } pts.forEach(p => dot(g, p[0], p[1], 5.5, p[2] ? C.blue : C.gold, C.bg)); say.textContent = K === 1 ? _('K = 1：每个噪声点都圈出一小块地盘，这是过拟合。') : K < 8 ? _('K = {0}：个别噪声的影响变小了。', K) : K < 22 ? _('K = {0}：分界线很平滑。', K) : _('K = {0}：看得太宽，局部细节开始被忽略。', K); };
  c.addEventListener('pointerdown', e => { const [x, y] = c.pos(e); pts.push([x, y, cls]); draw(); });
  b.append(h('div.cols', {}, c, h('div.ctl', {}, rng(_('K（看几个邻居）'), 1, 31, 2, K, v => v, v => { K = v; draw(); }), h('div', {}, _('点画布时添加：'), pick([_('金点'), _('蓝点')], i => cls = i)), say))); draw();
};
LABS.poly = b => {
  const [c, g] = canvas(440, 300, _('多项式拟合曲线')), [c2, g2] = canvas(440, 150, _('训练误差与新数据误差')); const r = seeded(5), f = x => Math.sin(x * 5.2) * .55 + x * .5, mk = (n, o) => Array.from({ length: n }, (x0, i) => { const x = (i + o) / n; return [x, f(x) + gauss(r) * .13]; });
  const tr = mk(13, .35), te = mk(26, .6); const X = v => 24 + v * 392, Y = v => 175 - v * 105; let D = 1; const say = h('p.say');
  const fit = d => { const n = d + 1, B = x => { const t = [1, 2 * x - 1]; for (let i = 2; i < n; i++) t.push(2 * (2 * x - 1) * t[i - 1] - t[i - 2]); return t.slice(0, n); }; const M = Array.from({ length: n }, () => Array(n + 1).fill(0)); tr.forEach(([x, y]) => { const t = B(x); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += t[i] * t[j]; M[i][n] += t[i] * y; } }); for (let i = 0; i < n; i++) M[i][i] += 1e-9;
    for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; for (let k = 0; k < n; k++) if (k !== i) { const q = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= q * M[i][j]; } } const w = M.map((m, i) => m[n] / m[i]); return x => B(x).reduce((s, t, i) => s + t * w[i], 0); };
  const err = (m, s) => Math.sqrt(s.reduce((a, [x, y]) => a + (m(x) - y) ** 2, 0) / s.length), all = Array.from({ length: 12 }, (x0, i) => { const m = fit(i + 1); return [err(m, tr), err(m, te), m]; }), bestD = all.reduce((q, e, i) => e[1] < all[q][1] ? i : q, 0) + 1;
  const draw = () => { const [a, z, m] = all[D - 1]; g.clearRect(0, 0, 440, 300); g.save(); g.beginPath(); g.rect(0, 0, 440, 300); g.clip(); g.strokeStyle = C.green; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 1.0001; x += .004) g[x ? 'lineTo' : 'moveTo'](X(x), clamp(Y(m(x)), -50, 350)); g.stroke(); g.restore(); te.forEach(p => dot(g, X(p[0]), Y(p[1]), 4.5, C.gold)); tr.forEach(p => dot(g, X(p[0]), Y(p[1]), 6, C.blue, '#fff'));
    g2.clearRect(0, 0, 440, 150); const EX = i => 40 + i * 34, EY = v => 128 - clamp(v, 0, .6) * 190; [[0, C.blue], [1, C.gold]].forEach(([k, col]) => { g2.strokeStyle = col; g2.lineWidth = 3; g2.beginPath(); all.forEach((e, i) => g2[i ? 'lineTo' : 'moveTo'](EX(i), EY(e[k]))); g2.stroke(); }); g2.fillStyle = '#ffffff1f'; g2.fillRect(EX(D - 1) - 9, 8, 18, 122); txt(g2, _('次数 1'), 40, 146, C.ink, 12, 'center'); txt(g2, '12', EX(11), 146, C.ink, 12, 'center'); txt(g2, _('蓝：训练误差　金：新数据误差'), 70, 20, C.ink, 12, 'left', C.bg);
    say.textContent = _('次数 {0}\n训练误差 {1}\n新数据误差 {2}\n\n', D, a.toFixed(3), z.toFixed(3)) + (D < bestD - 1 ? _('欠拟合：曲线太僵硬。') : D <= bestD + 1 ? _('就在最佳点附近（最低在 {0} 次）。', bestD) : z < all[bestD - 1][1] * 2 ? _('开始过拟合：训练误差还在降，新数据误差却回升了。') : _('严重过拟合：为了穿过每个蓝点而剧烈扭动。')); };
  b.append(h('div.cols', {}, h('div', { style: { display: 'grid', gap: '8px' } }, c, c2), h('div.ctl', {}, rng(_('曲线的次数（复杂度）'), 1, 12, 1, D, v => v, v => { D = v; draw(); }), say))); draw();
};
LABS.threshold = b => {
  const [c, g] = canvas(560, 210, _('健康与患病两组人的分数分布')); const r = seeded(3), pts = []; for (let i = 0; i < 90; i++) pts.push([clamp(.34 + gauss(r) * .13, .02, .98), 0, r()]); for (let i = 0; i < 30; i++) pts.push([clamp(.66 + gauss(r) * .14, .02, .98), 1, r()]);
  let t = .5; const tab = h('div'), X = v => 20 + v * 520;
  const draw = () => { let tp = 0, fp = 0, fn = 0, tn = 0; pts.forEach(p => { p[0] >= t ? (p[1] ? tp++ : fp++) : (p[1] ? fn++ : tn++); }); g.clearRect(0, 0, 560, 210); g.fillStyle = C.goldBg; g.fillRect(X(t), 10, 540 - X(t), 170); pts.forEach(p => dot(g, X(p[0]), p[1] ? 24 + p[2] * 62 : 104 + p[2] * 66, 5, p[1] ? C.red : C.green)); g.fillStyle = C.ink; g.fillRect(X(t) - 1.5, 6, 3, 178); txt(g, _('上：真的患病'), 22, 26, C.red, 13, 'left', C.bg); txt(g, _('下：健康'), 22, 172, C.green, 13, 'left', C.bg); txt(g, _('模型给出的患病概率'), 280, 203, C.ink, 13, 'center');
    const P = tp / (tp + fp || 1), R1 = tp / (tp + fn), F = 2 * P * R1 / (P + R1 || 1), pc = v => (v * 100).toFixed(0) + '%';
    tab.innerHTML = md(_('| | 实际患病 | 实际健康 |\n| 判为患病 | {0}（找对了） | {1}（误报） |\n| 判为健康 | {2}（漏掉了） | {3} |', tp, fp, fn, tn)) + _('<p class="say">准确率 {0}　精确率 {1}　召回率 {2}　F1 {3}\n{4}</p>', pc((tp + tn) / 120), tp + fp ? pc(P) : _('无'), pc(R1), F.toFixed(2), fn === 0 ? _('一个病人都没漏，代价是 {0} 位健康的人要做进一步检查。', fp) : fp === 0 ? _('没有误报，但漏掉了 {0} 位病人。', fn) : _('漏掉 {0} 位病人，误报 {1} 位健康的人。', fn, fp)); };
  b.append(c, h('div.ctl', { style: { marginTop: '14px' } }, rng(_('阈值'), .05, .95, .01, t, v => v.toFixed(2), v => { t = v; draw(); }), tab)); draw();
};
LABS.neuron = b => {
  const [c, g] = canvas(320, 320, _('神经元的输出区域')); const sets = [[0, 0, 0, 1], [0, 1, 1, 1], [0, 1, 1, 0]], P = [[0, 0], [0, 1], [1, 0], [1, 1]]; let w1 = 1, w2 = -1, bb = 0, mode = 0; const say = h('p.say'), sg = z => 1 / (1 + Math.exp(-z * 4)), X = v => 70 + v * 180, Y = v => 250 - v * 180;
  const draw = () => { for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const x = (i * 8 + 4 - 70) / 180, y = (250 - j * 8 - 4) / 180, v = sg(w1 * x + w2 * y + bb); g.fillStyle = `rgb(${14 + 8 * v},${21 + 77 * v},${31 + 62 * v})`; g.fillRect(i * 8, j * 8, 8, 8); } let ok = 0; P.forEach((p, i) => { const want = sets[mode][i], out = sg(w1 * p[0] + w2 * p[1] + bb) > .5 ? 1 : 0; if (want === out) ok++; dot(g, X(p[0]), Y(p[1]), 12, want ? C.gold : C.blue, '#fff'); txt(g, want === out ? '✓' : '✗', X(p[0]) + 17, Y(p[1]) + 5, want === out ? C.green : C.red, 18); });
    say.textContent = _('z = {0}·x1 + {1}·x2 + {2}\n答对 {3} / 4\n', w1.toFixed(1), w2.toFixed(1), bb.toFixed(1), ok) + (ok === 4 ? _('完成！一条直线就分开了。') : mode === 2 ? _('最多只能对 3 个。一条直线分不开异或，需要再加一层。') : _('继续调整，让四个点都对。')); };
  b.append(h('div.cols', {}, c, h('div.ctl', {}, pick([_('与'), _('或'), _('异或')], i => { mode = i; draw(); }), rng(_('权重 w1'), -3, 3, .1, w1, v => v.toFixed(1), v => { w1 = v; draw(); }), rng(_('权重 w2'), -3, 3, .1, w2, v => v.toFixed(1), v => { w2 = v; draw(); }), rng(_('偏置 b'), -4, 4, .1, bb, v => v.toFixed(1), v => { bb = v; draw(); }), say))); draw();
};
LABS.nn = b => {
  const [c, g] = canvas(340, 340, _('网络学到的分界线')), [c2, g2] = canvas(260, 90, _('损失曲线')); let H = 6, kind = 0, pts, L, stop, ep, hist; const say = h('p.say'), S1 = 340 / 2.6, X = v => 170 + v * S1, Y = v => 170 - v * S1;
  const data = () => { pts = []; for (let i = 0; i < 160; i++) { const y = i % 2; let x, z; if (kind === 0) { const a = Math.random() * 6.283, r = y ? .15 + Math.random() * .3 : .72 + Math.random() * .35; x = r * Math.cos(a); z = r * Math.sin(a); } else if (kind === 1) { x = (Math.random() * .85 + .12) * (Math.random() < .5 ? 1 : -1); z = (Math.random() * .85 + .12) * Math.sign(x) * (y ? 1 : -1); } else { const t = (i >> 1) / 80, a = t * 7.5 + (y ? Math.PI : 0), r = .12 + t * .95; x = r * Math.cos(a) + gauss(Math.random) * .025; z = r * Math.sin(a) + gauss(Math.random) * .025; } pts.push([x, z, y]); } };
  const init = () => { const dims = [2, H, H, 1]; L = [0, 1, 2].map(k => ({ w: Array.from({ length: dims[k + 1] }, () => Array.from({ length: dims[k] + 1 }, () => gauss(Math.random) * Math.sqrt(1 / dims[k]))), m: null, v: null })); L.forEach(l => { l.m = l.w.map(r => r.map(() => 0)); l.v = l.w.map(r => r.map(() => 0)); }); ep = 0; hist = []; };
  const fwd = x => { const a = [x]; L.forEach((l, k) => { const p = a[k]; a.push(l.w.map(r => { let s = r[p.length]; for (let i = 0; i < p.length; i++) s += r[i] * p[i]; return k === 2 ? 1 / (1 + Math.exp(-s)) : Math.tanh(s); })); }); return a; };
  const train = () => { const G = L.map(l => l.w.map(r => r.map(() => 0))); let loss = 0; pts.forEach(([x, y, t]) => { const a = fwd([x, y]), o = a[3][0]; loss -= t ? Math.log(o + 1e-9) : Math.log(1 - o + 1e-9); let d = [o - t]; for (let k = 2; k >= 0; k--) { const p = a[k], nd = Array(p.length).fill(0); d.forEach((dv, j) => { for (let i = 0; i < p.length; i++) { G[k][j][i] += dv * p[i]; nd[i] += dv * L[k].w[j][i]; } G[k][j][p.length] += dv; }); d = nd.map((v, i) => v * (1 - p[i] * p[i])); } }); ep++; L.forEach((l, k) => l.w.forEach((r, j) => r.forEach((x0, i) => { const q = G[k][j][i] / pts.length; l.m[j][i] = .9 * l.m[j][i] + .1 * q; l.v[j][i] = .999 * l.v[j][i] + .001 * q * q; r[i] -= .03 * (l.m[j][i] / (1 - .9 ** ep)) / (Math.sqrt(l.v[j][i] / (1 - .999 ** ep)) + 1e-8); }))); return loss / pts.length; };
  const draw = () => { for (let i = 0; i < 43; i++) for (let j = 0; j < 43; j++) { const v = fwd([(i * 8 + 4 - 170) / S1, (170 - j * 8 - 4) / S1])[3][0]; g.fillStyle = `rgb(${13 + 46 * v},${42 + 4 * v},${62 - 48 * v})`; g.fillRect(i * 8, j * 8, 8, 8); } pts.forEach(p => dot(g, X(p[0]), Y(p[1]), 4.2, p[2] ? C.gold : C.blue, C.bg)); const ok = pts.filter(p => (fwd([p[0], p[1]])[3][0] > .5) === !!p[2]).length; g2.clearRect(0, 0, 260, 90); g2.strokeStyle = C.green; g2.lineWidth = 2; g2.beginPath(); hist.forEach((v, i) => g2[i ? 'lineTo' : 'moveTo'](8 + i / Math.max(60, hist.length) * 244, 82 - clamp(v, 0, .9) * 80)); g2.stroke(); say.textContent = _('训练了 {0} 轮，损失 {1}\n分对 {2}%，网络共有 {3} 个参数', ep, hist.length ? hist[hist.length - 1].toFixed(3) : _('（未开始）'), (ok / pts.length * 100).toFixed(0), L.reduce((s, l) => s + l.w.length * l.w[0].length, 0)); };
  const go = btn(_('开始训练'), () => { if (stop) { stop(); stop = null; go.textContent = _('继续训练'); return; } go.textContent = _('暂停'); stop = loop(() => { let l; for (let i = 0; i < 6; i++) l = train(); hist.push(l); draw(); if (ep >= 3600) { stop(); stop = null; go.textContent = _('继续训练'); } }); });
  const reset = nd => { if (stop) { stop(); stop = null; } go.textContent = _('开始训练'); if (nd) data(); init(); draw(); };
  b.append(h('div.cols', {}, c, h('div.ctl', {}, pick([_('圆环'), _('异或'), _('螺旋')], i => { kind = i; reset(1); }), rng(_('每层隐藏神经元'), 1, 12, 1, H, v => v, v => { H = v; reset(); }), h('div.btns', {}, go, btn(_('重置'), () => reset(1))), c2, say))); reset(1);
};
LABS.optim = b => {
  const [c, g] = canvas(520, 280, _('三种优化器的路线')); const f = (x, y) => .06 * x * x + 1.5 * y * y, gr = (x, y) => [.12 * x, 3 * y], X = v => 260 + v * 26, Y = v => 140 - v * 50; let R, stop; const say = h('p.say');
  const reset = () => { if (stop) stop(); stop = null; R = [['SGD', C.blue], [_('动量'), C.gold], ['Adam', C.green]].map(([n, col]) => ({ n, col, p: [[-9, 2.1]], m: [0, 0], v: [0, 0], done: 0 })); draw(0); };
  const step = k => R.forEach((o, i) => { const [x, y] = o.p[o.p.length - 1], q = gr(x, y); let n; if (i === 0) n = [x - .6 * q[0], y - .6 * q[1]]; else if (i === 1) { o.m = o.m.map((m, j) => .8 * m + q[j]); n = [x - .12 * o.m[0], y - .12 * o.m[1]]; } else { o.m = o.m.map((m, j) => .8 * m + .2 * q[j]); o.v = o.v.map((v, j) => .95 * v + .05 * q[j] * q[j]); const a = o.m.map(m => m / (1 - .8 ** k)), z = o.v.map(v => v / (1 - .95 ** k)); n = [x - .45 * a[0] / (Math.sqrt(z[0]) + 1e-6), y - .45 * a[1] / (Math.sqrt(z[1]) + 1e-6)]; } o.p.push(n); if (!o.done && f(...n) < .06) o.done = k; });
  const draw = k => { g.clearRect(0, 0, 520, 280); for (let l = 1; l < 9; l++) { g.strokeStyle = C.soft; g.lineWidth = 1.2; g.beginPath(); g.ellipse(260, 140, Math.sqrt(l * .9 / .06) * 26, Math.sqrt(l * .9 / 1.5) * 50, 0, 0, 7); g.stroke(); } dot(g, 260, 140, 4, C.ink); R.forEach(o => { g.strokeStyle = o.col; g.lineWidth = 2.4; g.beginPath(); o.p.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); g.stroke(); const e = o.p[o.p.length - 1]; dot(g, X(e[0]), Y(e[1]), 6.5, o.col, '#fff'); }); R.forEach((o, i) => { dot(g, 502, 20 + i * 20, 5, o.col); txt(g, o.n, 491, 25 + i * 20, C.ink, 13, 'right', C.bg); }); say.textContent = _('第 {0} 步　', k) + R.map(o => _('{0}：{1}', o.n, o.done ? _('第 {0} 步到达', o.done) : _('还在路上'))).join(_('　')) + (k > 119 ? _('\nSGD 在窄的方向来回摆动，长的方向走得慢。动量攒下惯性。Adam 给两个方向各自配步长。换一种地形，名次可能不同。') : ''); };
  b.append(c, h('div.ctl', { style: { marginTop: '14px' } }, h('div.btns', {}, btn(_('开跑'), () => { reset(); let k = 0, t = 0; stop = loop(() => { if (++t % 4) return; step(++k); draw(k); if (k >= 120) { stop(); stop = null; } }); }), btn(_('重置'), reset)), say)); reset();
};
LABS.conv = b => {
  const N = 14, Z = 18, [c, g] = canvas(N * Z, N * Z, _('输入图案')), [d, q] = canvas((N - 2) * Z, (N - 2) * Z, _('特征图')); let img = Array.from({ length: N }, () => Array(N).fill(0)), k = 0, down = 0, val = 1; const say = h('p.say');
  const KS = [[_('竖线'), [[-1, 2, -1], [-1, 2, -1], [-1, 2, -1]]], [_('横线'), [[-1, -1, -1], [2, 2, 2], [-1, -1, -1]]], [_('斜线'), [[-1, -1, 2], [-1, 2, -1], [2, -1, -1]]], [_('轮廓'), [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]]], [_('模糊'), [[1, 1, 1], [1, 1, 1], [1, 1, 1]]]];
  const pre = [[_('方框'), (x, y) => (x > 2 && x < 11 && y > 2 && y < 11 && (x === 3 || x === 10 || y === 3 || y === 10))], [_('十字'), (x, y) => x === 7 || y === 7], [_('斜线'), (x, y) => x + y === 13], [_('实心圆'), (x, y) => Math.hypot(x - 6.5, y - 6.5) < 4.6]];
  const draw = () => { g.fillStyle = C.bg; g.fillRect(0, 0, 999, 999); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { g.fillStyle = img[y][x] ? C.blue : '#18212e'; g.fillRect(x * Z + .5, y * Z + .5, Z - 1, Z - 1); } const K = KS[k][1], mx = K.flat().filter(v => v > 0).reduce((a, v) => a + v, 0); q.fillStyle = C.bg; q.fillRect(0, 0, 999, 999); for (let y = 0; y < N - 2; y++) for (let x = 0; x < N - 2; x++) { let s = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) s += K[j][i] * img[y + j][x + i]; const v = clamp(s / mx, 0, 1); q.fillStyle = `rgb(${24 + 227 * v},${33 + 158 * v},${46 - 10 * v})`; q.fillRect(x * Z + .5, y * Z + .5, Z - 1, Z - 1); } say.textContent = _('“{0}”卷积核：\n{1}\n金色越亮，说明这里越符合它要找的图案。', KS[k][0], K.map(r => r.map(v => String(v).padStart(3)).join(' ')).join('\n')); };
  const at = e => { const [x, y] = c.pos(e), i = Math.floor(x / Z), j = Math.floor(y / Z); return i >= 0 && j >= 0 && i < N && j < N ? [i, j] : null; };
  c.addEventListener('pointerdown', e => { const p = at(e); if (!p) return; down = 1; val = img[p[1]][p[0]] ? 0 : 1; img[p[1]][p[0]] = val; c.setPointerCapture(e.pointerId); draw(); }); c.addEventListener('pointermove', e => { const p = down && at(e); if (p) { img[p[1]][p[0]] = val; draw(); } }); c.addEventListener('pointerup', () => down = 0);
  const load = i => { img = img.map((r, y) => r.map((x0, x) => pre[i][1](x, y) ? 1 : 0)); draw(); };
  b.append(h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'end' } }, h('div', {}, _('你的图案'), c), h('div', {}, _('特征图'), d)), h('div.ctl', { style: { marginTop: '16px' } }, h('div', {}, _('卷积核：'), pick(KS.map(x => x[0]), i => { k = i; draw(); })), h('div', {}, _('现成图案：'), h('div.btns', {}, pre.map((p, i) => btn(p[0], () => load(i))), btn(_('清空'), () => { img = img.map(r => r.map(() => 0)); draw(); }))), say)); say.style.fontFamily = 'var(--mono)'; load(0);
};
LABS.memory = b => {
  let n = 12; const bars = h('div.bars'), say = h('p.say'); const draw = () => { const rows = [['RNN', .82 ** n], ['LSTM', .975 ** n], [_('注意力'), .96]]; bars.replaceChildren(...rows.map(([t, v]) => h('div', {}, h('span', {}, t), h('i', { style: { width: v * 100 + '%' } }), h('span', {}, (v * 100).toFixed(0) + '%')))); say.textContent = n < 8 ? _('句子很短，大家都记得住。') : n < 40 ? _('RNN 对开头的印象已经很淡，LSTM 靠门控撑住了。') : _('句子很长时，LSTM 也开始模糊。注意力可以直接回头看，与距离无关，代价是计算量随长度的平方增长。'); };
  b.append(h('div.ctl', {}, rng(_('句子长度（词）'), 2, 100, 1, n, v => v, v => { n = v; draw(); }), bars, say)); draw();
};
LABS.diffuse = b => {
  const N = 40, Z = 8, [c, g] = canvas(N * Z, N * Z, _('加噪与去噪的图案')), noise = Array.from({ length: N * N }, () => gauss(Math.random)); let t = 1, stop; const say = h('p.say');
  const pics = [(x, y) => { const m = Math.max(28 - Math.abs(x - 14) * 1.35, 21 - Math.abs(x - 29) * 1.2); const gy = 39 - y; return gy < 6 ? .15 : gy < m ? .95 - gy / 60 : Math.hypot(x - 31, y - 8) < 4 ? .8 : -.85; }, (x, y) => { const a = (x - 19.5) / 13, q = -(y - 18) / 13; return (a * a + q * q - 1) ** 3 - a * a * q ** 3 < 0 ? 1 : -.85; }]; let k = 0;
  const draw = () => { const a = Math.sqrt(1 - t), s = Math.sqrt(t); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = clamp((a * pics[k](x, y) + s * noise[y * N + x] * .75 + 1) / 2, 0, 1); g.fillStyle = `rgb(${11 + 23 * v},${16 + 195 * v},${23 + 215 * v})`; g.fillRect(x * Z, y * Z, Z, Z); } say.textContent = _('噪声比例 {0}%\n', (t * 100).toFixed(0)) + (t > .95 ? _('几乎是纯噪声。生成就从这里开始。') : t > .5 ? _('大轮廓先出现：模型先决定构图。') : t > .1 ? _('细节逐渐清楚。') : _('得到清晰的图案。')); };
  const s = rng(_('噪声比例'), 0, 1, .01, t, v => (v * 100).toFixed(0) + '%', v => { t = v; draw(); });
  const run = dir => { if (stop) stop(); stop = loop(() => { t = clamp(t + dir * .009, 0, 1); s.set(t); draw(); if (t <= 0 || t >= 1) { stop(); stop = null; } }); };
  b.append(h('div.cols', {}, c, h('div.ctl', {}, pick([_('山与月'), _('心形')], i => { k = i; draw(); }), s, h('div.btns', {}, btn(_('从噪声生成'), () => { t = 1; run(-1); }), btn(_('慢慢加噪'), () => { t = 0; run(1); })), say))); draw();
};
