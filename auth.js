// Google Giriş & Neon DB Konuşma Geçmişi + Sayfa Yönlendirici
const AUTH_KEY = 'sohbet-kurgu-user';
const LOCAL_HIST_KEY = 'sohbet-kurgu-history';

let googleClientId = window.GOOGLE_CLIENT_ID || '';
let apiAvailable = false;
let dbEnabled = false;
let currentUser = JSON.parse(localStorage.getItem(AUTH_KEY) ?? 'null');
let pendingTemplate = null;
let afterLoginHash = '#/uygulama';
let saveTimer = 0;
let historyItems = [];

function setUser(user) {
  currentUser = user;
  if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  else localStorage.removeItem(AUTH_KEY);
  syncNav();
}

function syncNav() {
  const loggedIn = !!currentUser;
  $('userChip').hidden = !loggedIn;
  $('navLoginBtn').hidden = loggedIn;
  if (loggedIn) {
    $('userName').textContent = currentUser.name;
    $('userAvatar').src = currentUser.picture || avatarSvg(currentUser.name.slice(0, 2).toUpperCase(), '#171a2e');
  }
}

function showOnly(id) {
  for (const el of ['landing', 'faq', 'blog', 'login', 'setup', 'editor']) {
    $(el).hidden = el !== id;
  }
  document.querySelectorAll('.nav-links a[data-route]').forEach(a => {
    const active = (id === 'landing' && a.dataset.route === 'landing') ||
      (id === 'faq' && a.dataset.route === 'faq') ||
      (id === 'blog' && a.dataset.route === 'blog');
    a.classList.toggle('active', active);
  });
}

function navigate() {
  const raw = location.hash || '#/';
  if (raw === '#/ozellikler' || raw === '#/ornekler') {
    showOnly('landing');
    initShowcase();
    window.initSeoContent?.();
    const target = $(raw.slice(2));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }));
    return;
  }
  if (raw === '#/blog') {
    showOnly('blog');
    window.initBlog?.();
    window.scrollTo(0, 0);
    return;
  }
  if (raw === '#/sss') {
    showOnly('faq');
    initFaq();
    window.scrollTo(0, 0);
    return;
  }
  if (raw === '#/giris') {
    if (currentUser) { location.hash = '#/uygulama'; return; }
    showOnly('login');
    initGoogleSignIn();
    window.scrollTo(0, 0);
    return;
  }
  if (raw === '#/uygulama') {
    if (!currentUser) {
      afterLoginHash = '#/uygulama';
      location.hash = '#/giris';
      return;
    }
    $('landing').hidden = true;
    $('faq').hidden = true;
    $('blog').hidden = true;
    $('login').hidden = true;
    if (pendingTemplate) {
      const tpl = pendingTemplate;
      pendingTemplate = null;
      window.loadTemplateProject(tpl);
    } else {
      window.launchApp();
    }
    return;
  }
  showOnly('landing');
  initShowcase();
  window.initSeoContent?.();
  window.scrollTo(0, 0);
}

window.openTemplateWithAuth = tpl => {
  pendingTemplate = tpl;
  if (!currentUser) {
    afterLoginHash = '#/uygulama';
    location.hash = '#/giris';
  } else {
    location.hash = '#/uygulama';
    if (location.hash === '#/uygulama') navigate();
  }
};

// ---------- Konuşma Geçmişi (Neon DB) ----------
function formatTrDate(iso) {
  const d = new Date(iso);
  const diffDays = Math.floor((Date.now() - d.getTime()) / 86400000);
  const rel = diffDays <= 0 ? 'Bugün' : diffDays === 1 ? 'Dün' : `${diffDays} gün önce`;
  const exact = d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  return `${rel} · ${exact}`;
}

function renderHistoryLists() {
  const activeId = window.getCurrentProjectId?.();
  const buildList = container => {
    if (!container) return;
    container.replaceChildren(
      ...historyItems.map(item => {
        const row = document.createElement('div');
        row.className = 'history-item' + (item.id === activeId ? ' active' : '');

        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'history-open';
        const kindLabel = item.kind === 'group' ? 'Grup' : 'İkili';
        openBtn.innerHTML = `<strong></strong><small></small>`;
        openBtn.firstChild.textContent = item.title;
        openBtn.lastChild.textContent = `${kindLabel} · ${item.messageCount} mesaj · ${formatTrDate(item.updatedAt)}`;
        openBtn.onclick = () => openConversation(item.id);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'history-del';
        delBtn.title = 'Geçmişten sil';
        delBtn.setAttribute('aria-label', `${item.title} konuşmasını sil`);
        delBtn.textContent = '×';
        delBtn.onclick = () => deleteConversation(item.id);

        row.append(openBtn, delBtn);
        return row;
      })
    );
  };

  $('setupHistory').hidden = historyItems.length === 0;
  $('historyEmpty').hidden = historyItems.length > 0;
  buildList($('setupHistoryList'));
  buildList($('editorHistoryList'));
}

function readLocalHistory() {
  try { return JSON.parse(localStorage.getItem(LOCAL_HIST_KEY) || '[]'); } catch { return []; }
}

function writeLocalHistory(items) {
  try { localStorage.setItem(LOCAL_HIST_KEY, JSON.stringify(items.slice(0, 50))); } catch {}
}

async function fetchHistory() {
  if (!currentUser) return;
  if (!apiAvailable || !dbEnabled) {
    historyItems = readLocalHistory().map(({ id, title, kind, messageCount, updatedAt }) => ({ id, title, kind, messageCount, updatedAt }));
    renderHistoryLists();
    return;
  }
  try {
    const r = await fetch('/api/conversations');
    if (r.ok) {
      const data = await r.json();
      historyItems = data.conversations || [];
      renderHistoryLists();
    }
  } catch {}
}

window.refreshHistoryUI = () => {
  renderHistoryLists();
  fetchHistory();
};

async function openConversation(id) {
  if (!apiAvailable || !dbEnabled) {
    const found = readLocalHistory().find(x => x.id === id);
    if (found?.data) window.openLoadedConversation?.(found.id, found.data);
    return;
  }
  try {
    const r = await fetch(`/api/conversations/${encodeURIComponent(id)}`);
    if (!r.ok) return;
    const { conversation } = await r.json();
    if (conversation?.data) {
      window.openLoadedConversation?.(conversation.id, conversation.data);
    }
  } catch {}
}

async function deleteConversation(id) {
  if (!confirm('Bu konuşma geçmişten kalıcı olarak silinsin mi?')) return;
  if (!apiAvailable || !dbEnabled) {
    writeLocalHistory(readLocalHistory().filter(x => x.id !== id));
    historyItems = historyItems.filter(x => x.id !== id);
    renderHistoryLists();
    return;
  }
  try {
    const r = await fetch(`/api/conversations/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (r.ok) {
      historyItems = historyItems.filter(x => x.id !== id);
      renderHistoryLists();
    }
  } catch {}
}

window.saveProjectToCloud = (project, projectId) => {
  if (!currentUser || !project || !projectId) return;
  if (!apiAvailable || !dbEnabled) {
    const kind = project.type === 'group' ? 'group' : 'dm';
    const title = (kind === 'group' ? project.group?.name : project.people?.[0]?.name)?.trim() || 'İsimsiz sohbet';
    const entry = {
      id: projectId,
      title,
      kind,
      messageCount: Array.isArray(project.messages) ? project.messages.length : 0,
      updatedAt: new Date().toISOString(),
      data: project,
    };
    const next = [entry, ...readLocalHistory().filter(x => x.id !== projectId)];
    writeLocalHistory(next);
    historyItems = next.map(({ id, title, kind, messageCount, updatedAt }) => ({ id, title, kind, messageCount, updatedAt }));
    renderHistoryLists();
    return;
  }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const r = await fetch(`/api/conversations/${encodeURIComponent(projectId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project }),
      });
      if (r.ok) fetchHistory();
    } catch {}
  }, 500);
};

async function pullLatestFromCloud() {
  if (!apiAvailable || !dbEnabled || !currentUser) return;
  await fetchHistory();
  if (historyItems.length && !localStorage.getItem('sohbet-kurgu')) {
    const r = await fetch(`/api/conversations/${encodeURIComponent(historyItems[0].id)}`);
    if (r.ok) {
      const { conversation } = await r.json();
      if (conversation?.data) window.syncProjectFromCloud?.(conversation.data, conversation.id);
    }
  }
}

async function completeSignIn(user) {
  setUser(user);
  await pullLatestFromCloud();
  location.hash = afterLoginHash || '#/uygulama';
  navigate();
}

function initGoogleSignIn() {
  const hint = $('loginHint');
  const wrap = $('googleBtnWrap');
  const fallback = $('googleFallbackBtn');

  if (googleClientId) {
    hint.textContent = dbEnabled
      ? 'Google hesabınla giriş yap; tüm konuşma geçmişin Neon veritabanında saklanır.'
      : 'Google Identity Services ile güvenli giriş.';
    fallback.hidden = true;
    if (!window.google?.accounts?.id) {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.onload = () => renderGsiButton(wrap);
      document.head.append(s);
    } else {
      renderGsiButton(wrap);
    }
  } else {
    fallback.hidden = false;
    wrap.replaceChildren();
    hint.textContent = apiAvailable
      ? 'Önizleme modu: Gerçek Google girişi için .env dosyasına GOOGLE_CLIENT_ID ekleyin.'
      : 'Anında erişim: Hızlı girişle hemen editöre geçebilir, sohbetlerinizi ve geçmişinizi tarayıcınızda saklayabilirsiniz.';
  }
}

function renderGsiButton(wrap) {
  if (!window.google?.accounts?.id || wrap.children.length) return;
  window.google.accounts.id.initialize({
    client_id: googleClientId,
    callback: async res => {
      try {
        const r = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential: res.credential }),
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || 'Giriş başarısız.');
        await completeSignIn(data.user);
      } catch (err) {
        $('loginHint').textContent = `Giriş hatası: ${err.message}`;
      }
    },
  });
  window.google.accounts.id.renderButton(wrap, {
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    locale: 'tr',
    width: 300,
  });
}

$('googleFallbackBtn').onclick = () => {
  completeSignIn({
    id: 'demo-google-user',
    name: 'Misafir Kullanıcı',
    email: 'demo@sohbetkurgu.app',
    picture: avatarSvg('MK', '#171a2e'),
  });
};

$('logoutBtn').onclick = async () => {
  if (apiAvailable) await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
  historyItems = [];
  setUser(null);
  location.hash = '#/';
  navigate();
};

document.querySelectorAll('[data-go-app]').forEach(el => {
  el.addEventListener('click', e => {
    if (!currentUser) {
      e.preventDefault();
      afterLoginHash = '#/uygulama';
      location.hash = '#/giris';
    }
  });
});

async function bootstrap() {
  try {
    const cfgRes = await fetch('/api/config');
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      apiAvailable = true;
      googleClientId = cfg.googleClientId || googleClientId;
      dbEnabled = !!cfg.dbEnabled;
      const meRes = await fetch('/api/auth/me');
      if (meRes.ok) {
        const { user } = await meRes.json();
        setUser(user);
        await pullLatestFromCloud();
      } else if (googleClientId) {
        setUser(null);
      }
    }
  } catch {}
  syncNav();
  navigate();
}

window.addEventListener('hashchange', navigate);
bootstrap();
