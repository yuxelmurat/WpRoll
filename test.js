// node test.js
const a = require('node:assert/strict');
const { fmt, parse, times, removeAt, paginate, liveTimeline, scrollTimeline, scrollAt } = require('./core.js');
const msgs = (n, t = {}) => Array.from({ length: n }, (_, i) => ({ who: 0, text: 'x', time: t[i] ?? null }));
const clock = (start, m) => times(parse(start), m).map(fmt);

// Her 6 mesajda 1 dk
a.deepEqual(clock('15:02', msgs(13)), [...Array(6).fill('15:02'), ...Array(6).fill('15:03'), '15:04']);

// 7. mesaj 15:03 iken 16:20 yapılırsa: 6 mesaj 16:20, sonraki 16:21
const m = msgs(13, { 6: parse('16:20') });
a.deepEqual(clock('15:02', m).slice(5), ['15:02', ...Array(6).fill('16:20'), '16:21']);

// Gece yarısı dönüşü
a.equal(clock('23:59', msgs(7))[6], '00:00');

// Çapa silinince saat sıradakine geçer; sıradaki de çapaysa ona dokunulmaz
a.deepEqual(clock('15:02', removeAt(m, 6)).slice(5), ['15:02', ...Array(6).fill('16:20')]);
a.equal(removeAt(msgs(3, { 0: 5, 1: 9 }), 0)[0].time, 9);
a.equal(removeAt(m, 12).length, 12);

// Sayfalar: her balon tam olarak bir sayfada bütün, boş sayfa yok
let y = 100;
const items = Array.from({ length: 40 }, (_, i) => { const top = y, bottom = y + 80 + (i * 37) % 200; y = bottom + 20; return { top, bottom, text: 'x'.repeat(30) }; });
const total = y, view = 1000, pages = paginate(items, total, view);
for (const it of items) a.ok(pages.some(p => it.top >= p.start && it.bottom <= p.end && it.bottom <= p.start + view), `bölünen balon ${it.top}`);
a.equal(pages.at(-1).start + view, total);
a.equal(paginate(items.slice(0, 2), 400, view).length, 1);
const tall = paginate([{ top: 100, bottom: 2700 }], 2724, view); // ekrandan uzun tek balon
a.equal(tall.length, 3);
a.ok(tall.slice(0, -1).every((p, i) => p.start + view >= tall[i + 1].start), 'uzun balonda atlanan bölge');

// Canlı video: uzun mesaj ekranda daha çok kalır; hız süreyi böler
const live = liveTimeline(['kısa', 'x'.repeat(140), 'son'], 1);
a.ok(live.appear[2] - live.appear[1] > 5 * (live.appear[1] - live.appear[0]));
a.ok(liveTimeline(['x'.repeat(140)], 2).dur < liveTimeline(['x'.repeat(140)], 1).dur);

// Kaydırma: baştan başlar, hep aşağı iner, tam sonda biter
const tl = scrollTimeline(items, total, view, 1);
let prev = scrollAt(tl, 0);
a.equal(prev, 0);
for (let t = 0; t <= tl.dur; t += 0.1) { const s = scrollAt(tl, t); a.ok(s >= prev - 1e-6); prev = s; }
a.ok(Math.abs(prev - (total - view)) < 1e-6);
const gaps = tl.segs.slice(1).map((g, i) => g.t - tl.segs[i].t - tl.segs[i].dur);
a.ok(tl.segs.every(g => g.to - g.from <= view * 0.6) && Math.max(...gaps) < 25, 'uzun süre hareketsiz kalıyor');
const short = scrollTimeline(items.slice(0, 2), 400, view, 1); // tek ekrana sığan sohbet
a.equal(short.segs.length, 0);
a.equal(scrollAt(short, 1), 400 - view);

console.log('tamam');
