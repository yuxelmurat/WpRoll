// Saf mantık: DOM ve canvas bilmez. Kontrol: node test.js
const STEP = 6; // her 6 mesajda saat 1 dk ilerler

const fmt = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const parse = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

// time'ı dolu mesaj "çapa"dır: sayaç oradan yeniden başlar. Boş olanlar otomatik hesaplanır.
function times(start, messages) {
  let base = start, n = 0;
  return messages.map(m => {
    if (m.time != null) { base = m.time; n = 0; }
    return (base + Math.floor(n++ / STEP)) % 1440;
  });
}

// Elle saat verilmiş mesaj silinirse saatini sıradakine devreder; yoksa sonraki saatler geri sıçrar.
function removeAt(messages, i) {
  const gone = messages[i];
  return messages.flatMap((m, k) =>
    k === i ? [] : k === i + 1 && m.time == null ? [{ ...m, time: gone.time }] : [m]);
}

// Balonları bölmeden sayfalara ayırır. Ekrandan uzun tek balon mecburen bölünür.
function paginate(items, total, viewH) {
  if (total <= viewH) return [{ start: total - viewH, end: total }];
  const starts = [0];
  items.forEach((it, i) => {
    if (it.bottom - starts.at(-1) > viewH && i && items[i - 1].bottom > starts.at(-1))
      starts.push((items[i - 1].bottom + it.top) / 2);
    while (it.bottom - starts.at(-1) > viewH) starts.push(starts.at(-1) + viewH);
  });
  const pages = starts.map((start, i) => ({ start, end: starts[i + 1] ?? total }));
  pages.at(-1).start = total - viewH; // son sayfa, gerçek telefondaki gibi en alta yaslı
  return pages;
}

// Sesli okuma süresi (sn). 14 karakter/sn ortalama Türkçe okuma hızı; arayüzdeki "hız" bunu ölçekler.
const readSec = (text, speed) => (0.7 + text.length / 14) / speed;

function liveTimeline(texts, speed) {
  let t = 0.8;
  const appear = texts.map(x => { const at = t; t += readSec(x, speed); return at; });
  return { appear, dur: t + 1 };
}

// Parmakla kaydırma: göz ekranın %60'ına inene kadar oku, küçük bir fiske at, tekrar oku.
function scrollTimeline(items, total, viewH, speed) {
  const max = Math.max(0, total - viewH), swipe = [0.36, 0.46, 0.28, 0.4], segs = [];
  let s = Math.min(0, total - viewH), t = 0, seen = 0;
  for (let k = 0; ; k++) {
    const end = total <= viewH || s >= max;
    let hold = 0;
    while (seen < items.length && (end || items[seen].bottom <= s + viewH * 0.6)) hold += readSec(items[seen++].text, speed);
    t += Math.max(hold, 0.5);
    if (end) break;
    let to = Math.min(max, s + viewH * swipe[k % 4]);
    if (max - to < viewH * 0.12) to = max; // sonda minik fiske olmasın
    const dur = 0.6 + 0.7 * (to - s) / viewH;
    segs.push({ t, dur, from: s, to });
    t += dur; s = to;
  }
  return { segs, from: Math.min(0, total - viewH), dur: t + 1 };
}

const flick = x => 1 - (1 - x ** 1.4) ** 3.2; // hızlı kalkış, uzun süzülme

function scrollAt({ segs, from }, t) {
  const g = segs.findLast(g => g.t <= t);
  return g ? g.from + (g.to - g.from) * flick(Math.min(1, (t - g.t) / g.dur)) : from;
}

if (typeof module === 'object') module.exports = { fmt, parse, times, removeAt, paginate, liveTimeline, scrollTimeline, scrollAt };
