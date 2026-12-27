const $ = id => document.getElementById(id);
const svg = name => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${ICON[name]}"/></svg>`;
const KEY = 'sohbet-kurgu';
const ID_KEY = 'sohbet-kurgu-id';

// { type:'dm'|'group', group:{name,photo}, people:[{name,photo}], start:dakika, messages:[{who,text,time}] }
// who: 0 = ben, n = people[n-1]. time: null = otomatik.
let project = JSON.parse(localStorage.getItem(KEY) ?? 'null');
let projectId = localStorage.getItem(ID_KEY) || crypto.randomUUID();
localStorage.setItem(ID_KEY, projectId);

// ---------- Kurulum ----------
let draft;

function showSetup() {
  const now = new Date();
  draft = project ? structuredClone(project)
    : { type: null, group: { name: '', photo: '' }, people: [], start: now.getHours() * 60 + now.getMinutes(), messages: [] };
  $('setupForm').reset();
  if (draft.type) $('setupForm').elements.type.value = draft.type;
  if (draft.type === 'group') $('count').value = draft.people.length;
  $('start').value = fmt(draft.start);
  $('editor').hidden = true;
  $('setup').hidden = false;
  renderSetup();
  window.refreshHistoryUI?.();
}

const headcount = () => draft.type === 'dm' ? 1 : Math.min(30, Math.max(2, $('count').valueAsNumber || 2));

function personRow(who, label) {
  const row = document.createElement('div');
  row.className = 'person';
  row.innerHTML = `<label class="photo">${svg('camera')}<input type="file" accept="image/*"></label><input type="text" required maxlength="60">`;
  const [file, name] = row.querySelectorAll('input'), photo = row.firstChild;
  const paint = () => { if (who.photo) photo.style.backgroundImage = `url(${who.photo})`; };
  file.setAttribute('aria-label', `${label}: profil fotoğrafı seç`);
  file.title = 'Profil fotoğrafı seç';
  name.placeholder = label;
  name.setAttribute('aria-label', label);
  name.value = who.name;
  name.oninput = () => { who.name = name.value; name.setCustomValidity(name.value.trim() ? '' : 'Bir isim yaz.'); };
  file.onchange = async () => {
    if (!file.files[0]) return;
    try { who.photo = await toPhoto(file.files[0]); file.setCustomValidity(''); }
    catch { file.setCustomValidity('Bu dosya görsel olarak açılamadı. JPG ya da PNG dene.'); file.reportValidity(); file.value = ''; }
    paint();
  };
  file.onclick = () => file.setCustomValidity('');
  paint();
  return row;
}

async function toPhoto(file) { // kare kırp, 256 px'e küçült: localStorage'a sığsın
  const img = await createImageBitmap(file), s = Math.min(img.width, img.height), c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 256, 256);
  x.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
  return c.toDataURL('image/jpeg', 0.88);
}

function renderSetup() {
  $('details').hidden = !draft.type;
  if (!draft.type) return;
  const group = draft.type === 'group', n = headcount();
  $('groupBox').hidden = !group;
  $('count').disabled = !group;
  $('groupRow').replaceChildren(...group ? [personRow(draft.group, 'Grup adı')] : []);
  $('peopleTitle').textContent = group ? 'Gruptakiler' : 'Karşı taraf';
  while (draft.people.length < n) draft.people.push({ name: '', photo: '' });
  $('people').replaceChildren(...draft.people.slice(0, n).map((x, i) => personRow(x, group ? `${i + 1}. kişinin adı` : 'Adı')));
}

$('setupForm').onchange = e => {
  if (e.target.name === 'type') { draft.type = e.target.value; renderSetup(); }
  if (e.target.id === 'count') renderSetup();
};

$('setupForm').onsubmit = e => {
  e.preventDefault();
  const n = headcount(), lost = draft.messages.filter(m => m.who > n).length;
  if (lost && !confirm(`Çıkardığın kişilerin ${lost} mesajı da silinecek. Devam edilsin mi?`)) return;
  draft.people.length = n;
  for (const x of [draft.group, ...draft.people]) x.name = x.name.trim();
  draft.messages = draft.messages.filter(m => m.who <= n);
  draft.start = parse($('start').value);
  project = draft;
  showEditor();
};

// ---------- Kurgu ----------
let L, mode = {}; // mode: {} ekle | {insert:i} i. sıraya ekle | {edit:i, shown:dakika}
const measure = new OffscreenCanvas(1, 1).getContext('2d'), view = $('view'), scroller = $('scroller');
const frameH = () => 1920, speed = () => +$('speed').value;
const u = px => `${px / 10.8}cqw`; // 1080'lik çizim ölçüsünü telefon genişliğine oranlar

function defaultProject() {
  const now = new Date();
  return {
    type: 'dm',
    group: { name: 'Sohbet Grubu', photo: '' },
    people: [{ name: 'Ahmet', photo: '' }],
    start: now.getHours() * 60 + now.getMinutes(),
    messages: [],
  };
}

function syncHeaderAndWho() {
  const chat = project.type === 'group' ? project.group : project.people[0];
  $('title').textContent = (chat?.name || '').trim() || 'Sohbet Kurgu';
  const curWho = $('who').value || '0';
  $('who').replaceChildren(new Option('Ben', 0), ...project.people.map((x, i) => new Option(x.name || `Kişi ${i + 1}`, i + 1)));
  $('who').value = +curWho <= project.people.length ? curWho : '0';
  renderSpeakerPills();
}

function renderSpeakerPills() {
  const box = $('speakerPills');
  if (!box) return;
  const active = +$('who').value || 0;
  const opts = [{ val: 0, label: 'Ben' }, ...project.people.map((p, i) => ({ val: i + 1, label: p.name || `Kişi ${i + 1}` }))];
  box.replaceChildren(
    ...opts.map(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'speaker-pill' + (o.val === active ? ' active' : '');
      b.textContent = o.val === 0 ? 'Ben (Sağ)' : o.label;
      b.onclick = () => {
        $('who').value = String(o.val);
        renderSpeakerPills();
        $('text').focus();
      };
      return b;
    })
  );
}

function makeQuickChip(person, placeholder, onRemove) {
  const chip = document.createElement('div');
  chip.className = 'qp-chip';
  const photo = document.createElement('label');
  photo.className = 'photo';
  photo.title = 'Profil fotoğrafı seç';
  photo.innerHTML = `${svg('camera')}<input type="file" accept="image/*">`;
  const file = photo.querySelector('input');
  const paint = () => { if (person.photo) photo.style.backgroundImage = `url(${person.photo})`; };
  file.onchange = async () => {
    if (!file.files[0]) return;
    try {
      person.photo = await toPhoto(file.files[0]);
      paint();
      await loadPhotos(project);
      commit();
    } catch { alert('Bu dosya görsel olarak açılamadı.'); }
  };
  paint();

  const input = document.createElement('input');
  input.type = 'text';
  input.maxLength = 60;
  input.placeholder = placeholder;
  input.value = person.name;
  input.oninput = () => {
    person.name = input.value;
    syncHeaderAndWho();
    commit();
  };

  chip.append(photo, input);
  if (onRemove) {
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'qp-del';
    del.title = 'Kişiyi çıkar';
    del.textContent = '×';
    del.onclick = onRemove;
    chip.append(del);
  }
  return chip;
}

function renderQuickParticipants() {
  const isGroup = project.type === 'group';
  $('quickStart').value = fmt(project.start);
  $('quickGroupRow').hidden = !isGroup;
  $('quickGroupRow').replaceChildren(...(isGroup ? [makeQuickChip(project.group, 'Grup adı')] : []));
  $('quickPeople').replaceChildren(
    ...project.people.map((p, i) =>
      makeQuickChip(p, isGroup ? `${i + 1}. kişi` : 'Karşı taraf adı', project.people.length > 1 ? () => {
        const idx = i + 1;
        const lost = project.messages.filter(m => m.who === idx).length;
        if (lost && !confirm(`Bu kişinin ${lost} mesajı da silinecek. Çıkarılsın mı?`)) return;
        project.people.splice(i, 1);
        project.messages = project.messages.filter(m => m.who !== idx).map(m => ({ ...m, who: m.who > idx ? m.who - 1 : m.who }));
        if (project.people.length === 1) project.type = 'dm';
        syncHeaderAndWho();
        renderQuickParticipants();
        commit();
      } : null)
    )
  );
}

async function showEditor() {
  stopPreviewPlayback();
  $('setup').hidden = true;
  $('editor').hidden = false;
  syncHeaderAndWho();
  renderQuickParticipants();
  clearResult();
  setMode();
  await Promise.all([loadPhotos(project), document.fonts.load('48px "Roboto Variable"', 'ağ'), document.fonts.load('500 48px "Roboto Variable"', 'ağ')]);
  commit();
  scroller.scrollTop = scroller.scrollHeight;
  $('text').focus();
  window.refreshHistoryUI?.();
}

function commit() {
  $('toast').hidden = true;
  $('error').textContent = '';
  try {
    localStorage.setItem(ID_KEY, projectId);
    localStorage.setItem(KEY, JSON.stringify(project));
  }
  catch { $('error').textContent = 'Tarayıcı kaydedemedi (depolama dolu). Bu sekmeyi kapatırsan son değişiklikler kaybolur.'; }
  window.saveProjectToCloud?.(project, projectId);
  L = layout(measure, project);
  document.documentElement.style.setProperty('--view', frameH());
  const viewH = viewHeight(frameH()), pad = Math.max(0, viewH - L.total);
  $('empty').hidden = L.items.length > 0;
  $('hits').style.height = u(Math.max(viewH, L.total));
  $('hits').replaceChildren(...L.items.map((it, i) => {
    const li = document.createElement('li'), sr = document.createElement('span'), tools = document.createElement('div');
    li.style.cssText = `top:${u(it.top + pad)};height:${u(it.bottom - it.top)}`;
    li.tabIndex = -1;
    li.dataset.i = i;
    li.classList.toggle('target', mode.edit === i);
    li.classList.toggle('after', mode.insert === i + 1);
    sr.className = 'vh';
    sr.textContent = `${it.me ? 'Ben' : it.person.name}, ${it.time}: ${it.text}`;
    tools.className = 'tools';
    tools.style[it.me ? 'left' : 'right'] = '6px';
    tools.innerHTML = [['edit', 'Düzenle'], ['clock', 'Saati değiştir'], ['plus', 'Altına mesaj ekle'], ['trash', 'Sil']]
      .map(([a, t]) => `<button type="button" data-act="${a}" title="${t}" aria-label="${t}">${svg(a)}</button>`).join('');
    li.append(sr, tools);
    return li;
  }));
  paintView();
  estimate();
}

function paintView() {
  if (!L || $('editor').hidden) return;
  const H = frameH(), dpr = devicePixelRatio || 1, k = view.clientWidth * dpr / W;
  if (!k) return;
  view.width = Math.round(W * k);
  view.height = Math.round(H * k);
  const ctx = view.getContext('2d');
  ctx.setTransform(k, 0, 0, k, 0, 0);
  const scroll = scroller.scrollTop / view.clientWidth * W - Math.max(0, viewHeight(H) - L.total);
  drawChat(ctx, project, L, { H, scroll, clock: L.items.at(-1)?.time ?? fmt(project.start) });
}
scroller.onscroll = () => requestAnimationFrame(paintView);
new ResizeObserver(paintView).observe($('phone'));

function setMode(next = {}) {
  mode = next;
  const label = mode.edit != null ? 'Mesajı düzenliyorsun' : mode.insert != null ? 'Araya ekliyorsun' : '';
  $('mode').classList.toggle('on', !!label);
  $('mode').firstChild.textContent = label || 'Enter gönderir, Shift+Enter alt satıra geçer.';
  $('cancelMode').hidden = !label;
  $('cancelMode').textContent = mode.insert != null ? 'Bitti' : 'Vazgeç';
  $('text').value = $('time').value = '';
  $('send').textContent = mode.edit != null ? 'Kaydet' : 'Mesaj Ekle';
  $('send').setAttribute('aria-label', mode.edit != null ? 'Kaydet' : 'Mesaj Ekle');
}

$('hits').onclick = e => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (!act) return e.target.closest('li')?.focus({ preventScroll: true }); // iOS dokunuşta kendisi odaklamayabilir
  const i = +e.target.closest('li').dataset.i, m = project.messages[i];
  if (act === 'trash') {
    const before = project.messages;
    project.messages = removeAt(before, i);
    setMode();
    commit();
    $('toast').hidden = false;
    $('undo').onclick = () => { project.messages = before; commit(); };
    return;
  }
  if (act === 'plus') setMode({ insert: i + 1 });
  else {
    const shown = parse(L.items[i].time);
    setMode({ edit: i, shown });
    $('who').value = m.who;
    renderSpeakerPills();
    $('text').value = m.text;
    $('time').value = fmt(shown);
  }
  commit();
  $(act === 'clock' ? 'time' : 'text').focus();
};

$('composer').onsubmit = e => {
  e.preventDefault();
  const text = $('text').value.trim(), who = +$('who').value, time = $('time').value ? parse($('time').value) : null;
  if (!text) return $('text').focus();
  let at;
  if (mode.edit != null) {
    at = mode.edit;
    const m = project.messages[at];
    // Saate dokunulmadıysa otomatik kalsın; boşaltıldıysa otomatiğe dönsün.
    project.messages = project.messages.with(at, { who, text, time: time === mode.shown ? m.time : time });
    setMode();
  } else {
    at = mode.insert ?? project.messages.length;
    project.messages = project.messages.toSpliced(at, 0, { who, text, time });
    setMode(mode.insert != null ? { insert: at + 1 } : {});
  }
  commit();
  if (at === project.messages.length - 1)
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  else $('hits').children[at].scrollIntoView({ block: 'nearest' });
  $('text').focus();
};

$('text').onkeydown = e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('composer').requestSubmit(); }
};
$('composer').addEventListener('keydown', e => { if (e.key === 'Escape') $('cancelMode').click(); });
$('cancelMode').onclick = () => { setMode(); commit(); $('text').focus(); };
$('editSetup').onclick = showSetup;
$('reset').onclick = () => {
  if (project.messages.length && !confirm('Yeni bir sohbete başlansın mı? Mevcut konuşman geçmişte saklanır.')) return;
  projectId = crypto.randomUUID();
  localStorage.setItem(ID_KEY, projectId);
  project = defaultProject();
  showEditor();
};
$('speed').onchange = commit;

$('quickStart').onchange = e => {
  if (!e.target.value) return;
  project.start = parse(e.target.value);
  commit();
};

$('addPersonBtn').onclick = () => {
  if (project.people.length >= 30) return;
  project.type = 'group';
  if (!project.group?.name) project.group = { name: 'Sohbet Grubu', photo: '' };
  project.people.push({ name: `Kişi ${project.people.length + 1}`, photo: '' });
  syncHeaderAndWho();
  renderQuickParticipants();
  commit();
};

$('toggleImport').onclick = () => { $('importBox').hidden = !$('importBox').hidden; if (!$('importBox').hidden) $('importText').focus(); };
$('closeImport').onclick = () => { $('importBox').hidden = true; };
$('copyAiPrompt').onclick = async () => {
  const prompt = 'Komik ve akıcı bir Türkçe WhatsApp sohbeti yaz. En fazla 8 kısa mesaj olsun. Her satırı tam olarak "Ben: ..." veya "Ahmet: ..." biçiminde yaz, başka açıklama ekleme.';
  await navigator.clipboard?.writeText(prompt).catch(() => {});
  $('copyAiPrompt').textContent = 'Kopyalandı ✓';
  setTimeout(() => { $('copyAiPrompt').textContent = 'ChatGPT İstemi Kopyala'; }, 1800);
};
$('runImport').onclick = () => {
  const lines = $('importText').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (!lines.length) return;
  const imported = [];
  for (const line of lines) {
    const m = line.match(/^([^:]{1,40}):\s*(.+)$/);
    if (!m) { imported.push({ who: 0, text: line, time: null }); continue; }
    const speaker = m[1].trim(), text = m[2].trim();
    if (!text) continue;
    if (/^(ben|me|siz)$/i.test(speaker)) {
      imported.push({ who: 0, text, time: null });
    } else {
      let idx = project.people.findIndex(p => p.name.toLocaleLowerCase('tr') === speaker.toLocaleLowerCase('tr'));
      if (idx === -1) {
        if (project.people.length === 1 && !project.messages.length && project.people[0].name === 'Ahmet') {
          project.people[0].name = speaker;
          idx = 0;
        } else if (project.people.length < 30) {
          project.people.push({ name: speaker, photo: '' });
          if (project.people.length > 1) project.type = 'group';
          idx = project.people.length - 1;
        } else idx = 0;
      }
      imported.push({ who: idx + 1, text, time: null });
    }
  }
  if (!imported.length) return;
  project.messages.push(...imported);
  $('importText').value = '';
  $('importBox').hidden = true;
  syncHeaderAndWho();
  renderQuickParticipants();
  commit();
  scroller.scrollTop = scroller.scrollHeight;
};

let previewRaf = 0;
function stopPreviewPlayback() {
  if (!previewRaf) return;
  cancelAnimationFrame(previewRaf);
  previewRaf = 0;
  $('playPreview').hidden = false;
  $('stopPreview').hidden = true;
  paintView();
}

$('playPreview').onclick = () => {
  if (!L?.items.length) return;
  stopPreviewPlayback();
  const H = frameH(), plan = PLANS.live(project, L, viewHeight(H), speed());
  const dpr = devicePixelRatio || 1, k = view.clientWidth * dpr / W;
  if (!k) return;
  view.width = Math.round(W * k);
  view.height = Math.round(H * k);
  const ctx = view.getContext('2d');
  const start = performance.now();
  $('playPreview').hidden = true;
  $('stopPreview').hidden = false;
  const step = now => {
    const t = (now - start) / 1000;
    if (t >= plan.dur || $('editor').hidden) { stopPreviewPlayback(); return; }
    ctx.setTransform(k, 0, 0, k, 0, 0);
    drawChat(ctx, project, L, { H, ...plan.at(t) });
    previewRaf = requestAnimationFrame(step);
  };
  previewRaf = requestAnimationFrame(step);
};
$('stopPreview').onclick = stopPreviewPlayback;
$('quickExportLive').onclick = () => $('exports').querySelector('[data-kind="live"]').click();

// ---------- Çıktı ----------
const PLANS = {
  scroll(p, L, viewH, speed) {
    const tl = scrollTimeline(L.items, L.total, viewH, speed), clock = L.items.at(-1).time;
    return { dur: tl.dur, at: t => ({ scroll: scrollAt(tl, t), clock }) };
  },
  live(p, L, viewH, speed) {
    const { appear, dur } = liveTimeline(L.items.map(it => it.text), speed);
    const bottom = i => i < 0 ? FIRST : L.items[i].bottom + PAD;
    return {
      dur,
      at(t) {
        const n = appear.findLastIndex(a => a <= t) + 1, next = L.items[n];
        const x = n ? Math.min(1, (t - appear[n - 1]) / 0.35) : 1, ease = 1 - (1 - x) ** 3;
        const soon = next && !next.me && appear[n] - t < 1.1 && (!n || t - appear[n - 1] > 0.5);
        return {
          upto: n,
          scroll: bottom(n - 2) + (bottom(n - 1) - bottom(n - 2)) * ease - viewH,
          clock: (L.items[n - 1] ?? L.items[0]).time,
          typing: soon && (L.group ? `${next.person.name} yazıyor…` : 'yazıyor…'),
        };
      },
    };
  },
};

const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
function estimate() {
  const viewH = viewHeight(frameH()), none = !L.items.length;
  for (const b of $('exports').children) {
    const k = b.dataset.kind;
    b.disabled = none || !!job;
    b.lastElementChild.textContent = none ? '' : k === 'shots' ? `${paginate(L.items, L.total, viewH).length} sayfa` : mmss(PLANS[k](project, L, viewH, speed()).dur);
  }
}

function exportCanvas(H) {
  const c = new OffscreenCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#171a2e';
  ctx.fillRect(0, 0, c.width, c.height);
  return [c, ctx];
}

let job = null, urls = [];
const breathe = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); }); // arka sekmede setTimeout gibi yavaşlamaz

function clearResult() {
  urls.forEach(URL.revokeObjectURL);
  urls = [];
  $('result').replaceChildren();
}

function link(blob, name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  urls.push(a.href);
  a.download = name;
  a.append(text);
  return a;
}

$('exports').onclick = async e => {
  const kind = e.target.closest('button')?.dataset.kind;
  if (!kind || job) return;
  job = { stop: false };
  clearResult();
  commit(); // düğmeleri kilitler
  $('bar').value = 0;
  $('busy').hidden = false;
  try {
    // Dışa aktarma sürerken düzenleme yapılabilsin diye kopya üzerinde çalışır.
    const p = structuredClone(project), H = frameH(), base = $('title').textContent.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'sohbet';
    await (kind === 'shots' ? exportShots(p, H, base) : exportVideo(p, H, base, kind));
  } catch (err) {
    console.error(err);
    $('error').textContent = `Çıktı alınamadı: ${err.message}`;
  }
  job = null;
  $('busy').hidden = true;
  estimate();
};
$('stop').onclick = () => { if (job) job.stop = true; };

async function exportShots(p, H, base) {
  const L = layout(measure, p), pages = paginate(L.items, L.total, viewHeight(H)), box = document.createElement('div'), links = [];
  for (const [i, { start, end }] of pages.entries()) {
    if (job.stop) return;
    const [c, ctx] = exportCanvas(H), shown = L.items.findLast(it => it.bottom <= end) ?? L.items[0];
    drawChat(ctx, p, L, { H, scroll: start, clip: end, clock: shown.time });
    const blob = await c.convertToBlob();
    const img = new Image(), a = link(blob, `${base}-${String(i + 1).padStart(2, '0')}.png`, img);
    img.src = a.href;
    img.alt = `${i + 1}. sayfayı indir`;
    a.append(`${i + 1}. sayfa`);
    links.push(a);
    $('bar').value = (i + 1) / pages.length;
  }
  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'primary';
  all.textContent = links.length > 1 ? `${links.length} sayfayı indir` : 'İndir';
  // Tarayıcı ilk seferde "birden çok dosya indirilsin mi" diye sorar.
  all.onclick = async () => { for (const a of links) { a.click(); await new Promise(r => setTimeout(r, 250)); } };
  box.className = 'shots';
  box.append(...links);
  $('result').append(all, box);
}

async function exportVideo(p, H, base, kind) {
  const { Output, Mp4OutputFormat, BufferTarget, CanvasSource, QUALITY_HIGH, canEncodeVideo } = Mediabunny;
  const [c, ctx] = exportCanvas(H), fps = +$('fps').value;
  if (!await canEncodeVideo('avc', { width: c.width, height: c.height, quality: QUALITY_HIGH }))
    throw new Error('Bu tarayıcı Full HD MP4 üretemiyor. Güncel Chrome ya da Edge ile aç.');
  const L = layout(measure, p), plan = PLANS[kind](p, L, viewHeight(H), speed()), frames = Math.ceil(plan.dur * fps);
  const output = new Output({ format: new Mp4OutputFormat(), target: new BufferTarget() });
  const source = new CanvasSource(c, { codec: 'avc', quality: QUALITY_HIGH });
  output.addVideoTrack(source, { frameRate: fps });
  await output.start();
  try {
    for (let f = 0, last = 0; f < frames; f++) {
      if (job.stop) return void await output.cancel();
      drawChat(ctx, p, L, { H, ...plan.at(f / fps) });
      await source.add(f / fps, 1 / fps);
      if (performance.now() - last > 50) { $('bar').value = f / frames; await breathe(); last = performance.now(); }
    }
    await output.finalize();
  } catch (err) { await output.cancel().catch(() => {}); throw err; }
  const a = link(new Blob([output.target.buffer], { type: 'video/mp4' }), `${base}-${kind === 'live' ? 'yazisma' : 'kaydirma'}.mp4`, 'MP4 indir'), v = document.createElement('video');
  a.className = 'primary';
  v.controls = true;
  v.src = a.href;
  $('result').append(v, a);
}

window.launchApp = () => {
  if (!project) project = defaultProject();
  showEditor();
};
window.getCurrentProjectId = () => projectId;
window.openLoadedConversation = (id, data) => {
  projectId = id;
  project = data;
  localStorage.setItem(ID_KEY, projectId);
  localStorage.setItem(KEY, JSON.stringify(project));
  showEditor();
};
window.syncProjectFromCloud = (cloudProject, cloudId) => {
  if (cloudProject) {
    if (cloudId) {
      projectId = cloudId;
      localStorage.setItem(ID_KEY, projectId);
    }
    project = cloudProject;
    localStorage.setItem(KEY, JSON.stringify(project));
  }
};
window.loadTemplateProject = tpl => {
  projectId = crypto.randomUUID();
  project = structuredClone(tpl);
  localStorage.setItem(ID_KEY, projectId);
  localStorage.setItem(KEY, JSON.stringify(project));
  window.saveProjectToCloud?.(project, projectId);
  showEditor();
};
