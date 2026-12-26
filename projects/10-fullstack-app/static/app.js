const $ = id => document.getElementById(id);
const log = $('log'), form = $('form'), text = $('text'), send = $('send');
let busy = false;

function add(role, content = '') {
  log.querySelector('.empty')?.remove();
  const el = document.createElement('div');
  el.className = `msg ${role}`;
  el.textContent = content;               // 用 textContent，不用 innerHTML，防止内容里混入恶意代码
  log.append(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

function empty() {
  log.replaceChildren();
  const el = document.createElement('p');
  el.className = 'empty';
  el.textContent = '问点什么吧。例如：你好';
  log.append(el);
}

function setBusy(value) {
  busy = value;
  send.disabled = $('clear').disabled = value;
  send.textContent = value ? '回答中' : '发送';
}

const post = (url, data) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

async function ask(message) {
  setBusy(true);
  const mine = add('user', message), reply = add('assistant');
  const fail = why => { reply.className = 'msg error'; reply.textContent = why; if (!text.value) text.value = message; };
  try {
    const res = await post('/api/chat', { message });
    if (!res.ok) return fail((await res.json().catch(() => ({}))).error || '出错了，请稍后再试。');
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '', finished = false;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += value;
      const events = buffer.split('\n\n');
      buffer = events.pop();              // 最后一段可能不完整，留到下一次
      for (const e of events) {
        const data = JSON.parse(e.replace(/^data: /, ''));
        const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
        if (data.text) reply.textContent += data.text;
        if (data.error) { finished = true; fail(data.error); }
        if (data.done) { finished = true; if (data.truncated) reply.textContent += '\n（回答太长，被截断了）'; }
        if (atBottom) log.scrollTop = log.scrollHeight;   // 用户往上翻看时，不强行拉回底部
      }
    }
    if (!finished) fail('连接中断了，请再试一次。');
  } catch {
    fail('连不上服务器，请检查网络后再试。');
  } finally {
    setBusy(false);
    text.focus();
  }
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const message = text.value.trim();
  if (!message || busy) return;
  text.value = '';
  text.style.height = '';
  ask(message);
});
text.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }   // isComposing：正在用输入法选字时不发送
});
text.addEventListener('input', () => { text.style.height = ''; text.style.height = `${text.scrollHeight + 2}px`; });
$('clear').addEventListener('click', async () => {
  if (busy || !confirm('清空全部对话？清空后无法恢复。')) return;
  const res = await post('/api/clear', {}).catch(() => null);
  if (res?.ok) empty(); else add('error', '没有清空成功，请稍后再试。');
});

fetch('/api/history').then(r => r.json()).then(({ messages, mode }) => {
  $('mode').textContent = mode === 'claude' ? '' : '离线模拟模式';
  if (messages.length) messages.forEach(m => add(m.role, m.content)); else empty();
}).catch(() => add('error', '读不到历史对话，请刷新页面。'));
