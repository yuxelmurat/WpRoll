// Tek çizici: önizleme, ekran görüntüsü ve video aynı fonksiyondan çıkar. Ölçüler 1080 px genişliğe göre (360dp x3).
const W = 1080, STATUS = 84, TOP = STATUS + 171, BOTTOM = 162, FIRST = 126, PAD = 24;
const FAMILY = '"Roboto Variable", Roboto, "Segoe UI", "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
const font = (px, weight = 400) => `${weight} ${px}px ${FAMILY}`;
const NAMES = ['#d6336c', '#1f7aec', '#0a8f3c', '#b05a00', '#7f5af0', '#c4532d', '#00857a', '#8a6d00'];
const BIG_EMOJI = /^\p{RGI_Emoji}{1,3}$/v;
const viewHeight = H => H - TOP - BOTTOM;

const ICON = {
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  call: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
  video: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z',
  more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  group: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  mic: 'M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
  ticks: 'M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z',
  smile: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z',
  clip: 'M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z',
  camera: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z',
  wifi: 'M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z',
  signal: 'M2 22h20V2z',
  battery: 'M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  send: 'M2.01 21L23 12 2.01 3 2 10l15 2-15 2z',
};

function icon(ctx, name, cx, cy, size, color, angle = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(size / 24, size / 24);
  ctx.translate(-12, -12);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(ICON[name]));
  ctx.restore();
}

// --- Profil fotoğrafları (data URL -> çözülmüş görsel) ---
const photos = new Map();
async function loadPhotos(p) {
  await Promise.all([p.group.photo, ...p.people.map(x => x.photo)].filter(u => u && !photos.has(u)).map(async u => {
    const img = new Image();
    img.src = u;
    await img.decode();
    photos.set(u, img);
  }));
}

function avatar(ctx, photo, fallback, x, y, d) {
  const img = photos.get(photo);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + d / 2, y + d / 2, d / 2, 0, 7);
  ctx.clip();
  if (img) ctx.drawImage(img, x, y, d, d);
  else {
    ctx.fillStyle = '#ccd3d6';
    ctx.fillRect(x, y, d, d);
    icon(ctx, fallback, x + d / 2, y + d / 2, d * 0.7, '#fff');
  }
  ctx.restore();
}

// --- Metin ---
const graphemes = new Intl.Segmenter('tr', { granularity: 'grapheme' });

function wrap(ctx, text, max) {
  const out = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const word of para.split(/(?<=\s)/)) {
      if (ctx.measureText(line + word.trimEnd()).width <= max) { line += word; continue; }
      if (line) { out.push(line.trimEnd()); line = ''; }
      for (const { segment } of graphemes.segment(word)) { // satıra sığmayan uzun kelime harf harf bölünür
        if (line && ctx.measureText(line + segment.trimEnd()).width > max) { out.push(line); line = ''; }
        line += segment;
      }
    }
    out.push(line.trimEnd());
  }
  return out;
}

function fit(ctx, text, max) {
  if (ctx.measureText(text).width <= max) return text;
  const g = [...graphemes.segment(text)].map(s => s.segment);
  while (g.length && ctx.measureText(g.join('') + '…').width > max) g.pop();
  return g.join('').trimEnd() + '…';
}

// --- Yerleşim: her balonun içerik koordinatı ---
function layout(ctx, p) {
  const group = p.type === 'group', ts = times(p.start, p.messages);
  let y = FIRST;
  const items = p.messages.map((m, i) => {
    const me = m.who === 0, first = p.messages[i - 1]?.who !== m.who, person = me ? null : p.people[m.who - 1];
    const big = BIG_EMOJI.test(m.text), size = big ? 108 : 48, lh = big ? 132 : 63;
    const max = group && !me ? 710 : 780, time = fmt(ts[i]);
    ctx.font = font(33);
    const timeW = ctx.measureText(time).width + (me ? 57 : 0);
    let name = null, nameW = 0;
    if (group && !me && first) {
      ctx.font = font(39, 500);
      name = fit(ctx, person.name, max);
      nameW = ctx.measureText(name).width;
    }
    ctx.font = font(size);
    const lines = wrap(ctx, m.text, max), widths = lines.map(l => ctx.measureText(l).width);
    const inline = !big && widths.at(-1) + 24 + timeW <= max; // saat son satırın yanına sığıyor mu
    const w = Math.max(...widths, nameW, inline ? widths.at(-1) + 24 + timeW : timeW) + 54;
    const h = 30 + (name ? 54 : 0) + lines.length * lh + (inline ? 0 : 42);
    if (i) y += first ? 27 : 9;
    const it = { me, first, person, name, color: NAMES[(m.who - 1) % NAMES.length], lines, size, lh, time, text: m.text, w, x: me ? W - 45 - w : group ? 135 : 45, top: y, bottom: y + h };
    y = it.bottom;
    return it;
  });
  return { items, total: y + PAD, group };
}

function drawBubble(ctx, it, y) {
  const { x, w, me, first } = it, h = it.bottom - it.top, r = 33;
  ctx.save();
  ctx.shadowColor = 'rgba(11,20,26,.16)';
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = me ? '#d9fdd3' : '#fff';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, !first ? r : me ? [r, 0, r, r] : [0, r, r, r]);
  if (first && me) { ctx.moveTo(x + w - 2, y); ctx.lineTo(x + w + 22, y); ctx.lineTo(x + w - 2, y + 30); }
  if (first && !me) { ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + 30); ctx.lineTo(x - 22, y); }
  ctx.fill();
  ctx.restore();

  let ty = y + 15;
  if (it.name) {
    ctx.font = font(39, 500);
    ctx.fillStyle = it.color;
    ctx.fillText(it.name, x + 27, ty + 39);
    ty += 54;
  }
  ctx.font = font(it.size);
  ctx.fillStyle = '#111b21';
  it.lines.forEach((l, i) => ctx.fillText(l, x + 27, ty + i * it.lh + it.lh * 0.75));

  ctx.font = font(33);
  ctx.fillStyle = '#667781';
  ctx.textAlign = 'right';
  ctx.fillText(it.time, x + w - 24 - (me ? 54 : 0), y + h - 18);
  ctx.textAlign = 'left';
  if (me) icon(ctx, 'ticks', x + w - 45, y + h - 30, 45, '#53bdeb');
}

let paper; // duvar kâğıdı bir kez çizilir
function wallpaper() {
  if (paper) return paper;
  paper = new OffscreenCanvas(W, 1920);
  const c = paper.getContext('2d'), set = ['smile', 'camera', 'mic', 'clock', 'call', 'video', 'clip', 'send'];
  c.fillStyle = '#efeae2';
  c.fillRect(0, 0, W, 1920);
  for (let r = 0, n = 0; r < 17; r++) for (let q = 0; q < 10; q++, n++) {
    const h = (n * 7919) % 101; // sabit "rastgele": her karede aynı desen
    icon(c, set[(q * 3 + r * 5) % 8], q * 118 + (r % 2) * 59 + h % 17, r * 118 + h % 23, 54 + h % 20, '#e4ddd1', h / 16);
  }
  return paper;
}

// scroll: görünür alanın üst kenarının içerik koordinatı. upto: kaç balon görünsün. clip: bu koordinattan sonrası çizilmez.
function drawChat(ctx, p, L, { H, scroll, upto = L.items.length, clip = Infinity, clock, typing }) {
  const view = viewHeight(H);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.drawImage(wallpaper(), 0, 0);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, TOP, W, Math.min(view, clip - scroll));
  ctx.clip();
  ctx.font = font(36, 500);
  const chip = ctx.measureText('Bugün').width + 60, cy = TOP + 33 - scroll;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.roundRect((W - chip) / 2, cy, chip, 66, 24);
  ctx.fill();
  ctx.fillStyle = '#54656f';
  ctx.fillText('Bugün', (W - chip) / 2 + 30, cy + 46);
  for (const it of L.items.slice(0, upto)) {
    const y = TOP + it.top - scroll;
    if (y > H || y + it.bottom - it.top < TOP) continue;
    drawBubble(ctx, it, y);
    if (L.group && !it.me && it.first) avatar(ctx, it.person.photo, 'person', 21, y, 84);
  }
  ctx.restore();

  // Durum çubuğu + başlık
  const dark = '#111b21', mid = STATUS + 85;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, TOP);
  ctx.fillStyle = '#e9edef';
  ctx.fillRect(0, TOP - 2, W, 2);
  ctx.font = font(39, 500);
  ctx.fillStyle = dark;
  ctx.fillText(clock, 48, 57);
  icon(ctx, 'wifi', W - 156, 43, 42, dark);
  icon(ctx, 'signal', W - 108, 43, 39, dark);
  icon(ctx, 'battery', W - 60, 43, 45, dark);

  icon(ctx, 'back', 51, mid, 72, dark);
  const who = L.group ? p.group : p.people[0];
  avatar(ctx, who.photo, L.group ? 'group' : 'person', 96, mid - 54, 108);
  icon(ctx, 'video', W - 312, mid, 72, dark);
  icon(ctx, 'call', W - 186, mid, 66, dark);
  icon(ctx, 'more', W - 63, mid, 72, dark);
  const room = W - 372 - 231;
  ctx.font = font(51, 500);
  ctx.fillStyle = dark;
  ctx.fillText(fit(ctx, who.name, room), 231, mid - 6);
  ctx.font = font(37);
  ctx.fillStyle = typing ? '#1daa61' : '#667781';
  ctx.fillText(fit(ctx, typing || (L.group ? [...p.people.map(x => x.name), 'Siz'].join(', ') : 'çevrimiçi'), room), 231, mid + 45);

  // Mesaj kutusu
  const by = H - BOTTOM + 9, bh = 135;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.roundRect(21, by, W - 21 - 180, bh, bh / 2);
  ctx.fill();
  icon(ctx, 'smile', 87, by + bh / 2, 72, '#54656f');
  ctx.font = font(48);
  ctx.fillStyle = '#667781';
  ctx.fillText('Mesaj', 147, by + 85);
  icon(ctx, 'clip', W - 330, by + bh / 2, 69, '#54656f', -0.8);
  icon(ctx, 'camera', W - 231, by + bh / 2, 72, '#54656f');
  ctx.fillStyle = '#1daa61';
  ctx.beginPath();
  ctx.arc(W - 87, by + bh / 2, bh / 2, 0, 7);
  ctx.fill();
  icon(ctx, 'mic', W - 87, by + bh / 2, 72, '#fff');
}
