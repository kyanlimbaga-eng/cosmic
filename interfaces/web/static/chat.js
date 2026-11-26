const chatEl       = document.getElementById('chat');
const input        = document.getElementById('user-input');
const sendBtn      = document.getElementById('send-btn');
const emptyState   = document.getElementById('empty-state');
const historyList  = document.getElementById('history-list');
const historyLabel = document.getElementById('history-label');
const newChatBtn   = document.getElementById('new-chat-btn');
const toggleBtn    = document.getElementById('toggle-sidebar');
const mobileToggle = document.getElementById('mobile-toggle');
const sidebar      = document.querySelector('.sidebar');
const micBtn       = document.getElementById('mic-btn');

const STORAGE_KEY = 'library_ai_sessions';
let sessions       = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
let activeId       = null;
let activeMessages = [];

// ── Sidebar toggle ────────────────────────────────────────────────────────────
toggleBtn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => sidebar.classList.toggle('mobile-open'));
}

// ── Save sessions ─────────────────────────────────────────────────────────────
function saveSessions() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

// ── Render sidebar history ────────────────────────────────────────────────────
function renderHistory() {
  historyList.innerHTML = '';
  if (sessions.length === 0) { historyLabel.style.display = 'none'; return; }
  historyLabel.style.display = 'block';
  [...sessions].reverse().forEach(session => {
    const item = document.createElement('div');
    item.className = 'history-item' + (session.id === activeId ? ' active' : '');
    item.textContent = session.title;
    item.title = session.title;
    item.addEventListener('click', () => loadSession(session.id));
    historyList.appendChild(item);
  });
}

// ── Load a past session ───────────────────────────────────────────────────────
function loadSession(id) {
  const session = sessions.find(s => s.id === id);
  if (!session) return;
  activeId       = id;
  activeMessages = [...session.messages];
  chatEl.innerHTML = '';
  session.messages.forEach(m => renderBubble(m.role, m.text));
  renderHistory();
}

// ── New session ───────────────────────────────────────────────────────────────
function newSession() {
  activeId       = null;
  activeMessages = [];
  chatEl.innerHTML = '';
  chatEl.appendChild(emptyState);
  emptyState.style.display = '';
  renderHistory();
  input.focus();
  fetch('/reset', { method: 'POST' }).catch(() => {});
}
newChatBtn.addEventListener('click', newSession);

// ── Fill input from chip ──────────────────────────────────────────────────────
function fillInput(btn) {
  input.value = btn.textContent;
  input.focus();
  updateSendBtn();
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 160) + 'px';
}

// ── Format bot text ───────────────────────────────────────────────────────────
function formatText(text) {
  const lines = text.split('\n');
  let html   = '';
  let inList = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (/^[\*\-\u2022]\s+/.test(trimmed)) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += '<li>' + trimmed.replace(/^[\*\-\u2022]\s+/, '') + '</li>';
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      if (trimmed !== '') html += '<p>' + trimmed + '</p>';
    }
  });

  if (inList) html += '</ul>';
  return html;
}

// ── Render bubble ─────────────────────────────────────────────────────────────
function renderBubble(role, text) {
  if (emptyState) emptyState.style.display = 'none';

  const wrap = document.createElement('div');
  wrap.className = 'msg ' + role;

  const label = document.createElement('div');
  label.className = 'msg-label';
  label.textContent = role === 'user' ? 'You' : 'Library AI';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';

  if (role === 'bot') {
    label.innerHTML = '<span style="display:flex;align-items:center;gap:5px">Library AI <span style="background:var(--accent-light);color:#9a7200;padding:2px 6px;border-radius:8px;font-size:.62rem;font-weight:700;letter-spacing:.04em">AI</span></span>';
    bubble.innerHTML = formatText(text);
  } else {
    bubble.textContent = text;
  }

  wrap.appendChild(label);
  wrap.appendChild(bubble);
  chatEl.appendChild(wrap);
  chatEl.scrollTop = chatEl.scrollHeight;
}

// ── Add message ───────────────────────────────────────────────────────────────
function addMessage(role, text) {
  if (!activeId) {
    activeId = Date.now().toString();
    sessions.push({ id: activeId, title: '', messages: [] });
  }
  const session = sessions.find(s => s.id === activeId);
  if (role === 'user' && !session.title) {
    session.title = text.length > 36 ? text.slice(0, 36) + '\u2026' : text;
  }
  session.messages.push({ role, text });
  activeMessages.push({ role, text });
  saveSessions();
  renderHistory();
  renderBubble(role, text);
}

// ── Typing indicator ──────────────────────────────────────────────────────────
function showTyping() {
  if (emptyState) emptyState.style.display = 'none';
  const wrap   = document.createElement('div');
  wrap.className = 'msg bot';
  wrap.id = 'typing-indicator';
  const label  = document.createElement('div');
  label.className = 'msg-label';
  label.innerHTML = '<span style="display:flex;align-items:center;gap:5px">Library AI <span style="background:var(--accent-light);color:#9a7200;padding:2px 6px;border-radius:8px;font-size:.62rem;font-weight:700;letter-spacing:.04em">AI</span></span>';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  wrap.appendChild(label);
  wrap.appendChild(bubble);
  chatEl.appendChild(wrap);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function hideTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

// ── Send button enable/disable ────────────────────────────────────────────────
function updateSendBtn() {
  sendBtn.disabled = input.value.trim() === '';
}

// ── Auto-grow textarea ────────────────────────────────────────────────────────
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 160) + 'px';
  updateSendBtn();
});

// ── Send ──────────────────────────────────────────────────────────────────────
async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  input.style.height = 'auto';
  input.disabled   = true;
  sendBtn.disabled = true;
  micBtn.disabled  = true;

  addMessage('user', text);
  showTyping();

  let fullReply = '';
  let streamWrap = null;
  let streamCursor = null;
  let pendingReply = '';
  let renderPending = null;
  try {
    const res  = await fetch('/chat/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const payload = JSON.parse(line.slice(6));
        if (payload.done) continue;
        fullReply += payload.delta;

        // Show text as it arrives (typing indicator replaced on first token)
        if (!streamWrap) {
          hideTyping();
          const created = createBotBubble('');
          streamWrap = created.wrap;
          streamCursor = created.cursor;
        }
        // Coalesce rendering to once per animation frame (no layout thrash)
        pendingReply = fullReply;
        if (!renderPending) {
          renderPending = requestAnimationFrame(() => {
            renderPending = null;
            if (streamWrap) {
              const bubble = streamWrap.querySelector('.bubble');
              bubble.textContent = pendingReply;
              bubble.appendChild(streamCursor);
              scrollIfNearBottom();
            }
          });
        }
      }
    }

    hideTyping();
    if (renderPending) { cancelAnimationFrame(renderPending); renderPending = null; }
    if (streamWrap) {
      streamWrap.classList.remove('streaming');
      streamWrap.querySelector('.bubble').innerHTML = formatText(fullReply);
      scrollIfNearBottom();
    }
    if (fullReply.trim()) {
      storeMessage('bot', fullReply);
    }
  } catch {
    hideTyping();
    addMessage('bot', 'Could not reach the server. Is it running?');
  }

  input.disabled   = false;
  sendBtn.disabled = true;
  micBtn.disabled  = false;
  input.focus();
}

function createBotBubble(text) {
  if (emptyState) emptyState.style.display = 'none';

  const wrap = document.createElement('div');
  wrap.className = 'msg bot streaming';

  const label = document.createElement('div');
  label.className = 'msg-label';
  label.innerHTML = '<span style="display:flex;align-items:center;gap:5px">Library AI <span style="background:var(--accent-light);color:#9a7200;padding:2px 6px;border-radius:8px;font-size:.62rem;font-weight:700;letter-spacing:.04em">AI</span></span>';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  const cursor = document.createElement('span');
  cursor.className = 'stream-cursor';
  bubble.appendChild(cursor);

  wrap.appendChild(label);
  wrap.appendChild(bubble);
  chatEl.appendChild(wrap);
  chatEl.scrollTop = chatEl.scrollHeight;
  return { wrap, cursor };
}

function scrollIfNearBottom() {
  const distance = chatEl.scrollHeight - chatEl.scrollTop - chatEl.clientHeight;
  if (distance < 120) chatEl.scrollTop = chatEl.scrollHeight;
}

function storeMessage(role, text) {
  if (!activeId) {
    activeId = Date.now().toString();
    sessions.push({ id: activeId, title: '', messages: [] });
  }
  const session = sessions.find(s => s.id === activeId);
  session.messages.push({ role, text });
  activeMessages.push({ role, text });
  saveSessions();
  renderHistory();
}

sendBtn.addEventListener('click', sendMessage);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});

// ── Speech Recognition (mic) ──────────────────────────────────────────────────
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.continuous     = false;
  recognition.lang           = 'en-US';
  recognition.interimResults = false;

  let isListening = false;

  micBtn.addEventListener('click', () => {
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  });

  recognition.onstart = () => {
    isListening = true;
    micBtn.classList.add('recording');
    input.placeholder = 'Listening…';
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 160) + 'px';
    updateSendBtn();
  };

  recognition.onspeechend = () => {
    recognition.stop();
  };

  recognition.onend = () => {
    isListening = false;
    micBtn.classList.remove('recording');
    input.placeholder = 'Ask about any book…';
    if (input.value.trim()) sendMessage();
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    isListening = false;
    micBtn.classList.remove('recording');
    input.placeholder = 'Ask about any book…';
  };

} else {
  micBtn.style.display = 'none';
}

// ── Init ──────────────────────────────────────────────────────────────────────
renderHistory();
updateSendBtn();