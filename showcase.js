// Hayali sohbet senaryoları (doğrudan render.js + app.js motorunu kullanır) ve 20 S.S.S.

const avatarSvg = (initials, bg) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">` +
      `<rect width="256" height="256" fill="${bg}"/>` +
      `<text x="128" y="144" text-anchor="middle" font-family="system-ui,sans-serif" font-size="92" font-weight="700" fill="#ffffff">${initials}</text>` +
    `</svg>`
  );

const SCENARIOS = [
  {
    id: 'ev-sahibi',
    label: 'Ev Sahibi',
    kind: 'İkili Sohbet · Gerçek Zamanlı',
    summary: 'Kira zammı pazarlığının efsanevi WhatsApp diyaloğu.',
    project: {
      type: 'dm',
      group: { name: '', photo: '' },
      people: [{ name: 'Kemal Bey (Ev Sahibi)', photo: avatarSvg('KB', '#2b4570') }],
      start: 10 * 60 + 14,
      messages: [
        { who: 1, text: 'Selam Mert, müsait misin? Kira dönemi yaklaşıyor da.', time: null },
        { who: 0, text: 'Merhabalar Kemal Bey, buyurun dinliyorum.', time: null },
        { who: 1, text: 'Malum piyasa çok arttı, bu ay 28 bin yapalım diyorum.', time: null },
        { who: 0, text: 'Kemal Bey geçen ay 15 bindi, iki katına yakın oldu bu 😅', time: null },
        { who: 1, text: 'Benim oğlan da evleniyor, düğün masrafı çok...', time: null },
        { who: 0, text: 'Ben de evlenemiyorum kiradan dolayı, ortak bir noktada buluşsak?', time: null },
        { who: 1, text: 'Senin hatırına 22.500 olsun, son sözüm.', time: 10 * 60 + 18 },
        { who: 0, text: 'Anlaştık Kemal Bey, hayırlı olsun şimdiden 🤝', time: null },
      ],
    },
  },
  {
    id: 'hali-saha',
    label: 'Halı Saha',
    kind: 'Grup Konuşması · 4 Kişi',
    summary: 'Maça 2 saat kala kaleci krizi ve klasik yağmur bahaneleri.',
    project: {
      type: 'group',
      group: { name: 'Perşembe 22:00 Halı Saha', photo: avatarSvg('HS', '#157f3d') },
      people: [
        { name: 'Burak', photo: avatarSvg('B', '#d6336c') },
        { name: 'Emre', photo: avatarSvg('E', '#1f7aec') },
        { name: 'Caner', photo: avatarSvg('C', '#b05a00') },
      ],
      start: 19 * 60 + 42,
      messages: [
        { who: 1, text: 'Beyler 2 saat kaldı, herkes tam mı?', time: null },
        { who: 2, text: 'Ben yoldayım ama sağ dizim hafif sızlıyor, kalede durabilirim.', time: null },
        { who: 3, text: 'Geçen hafta da dizin ağrıyordu, 3 gol yedin ilk 5 dakikada 😂', time: null },
        { who: 0, text: 'Dışarıda yağmur çiseliyor, iptal etmeyelim sakın saha kapalı.', time: null },
        { who: 1, text: 'Eldivenleri unutmayın, bu akşam rövanş var!', time: null },
        { who: 2, text: 'Tamam geliyorum, 21:45’te kapıdayım ⚽', time: null },
      ],
    },
  },
  {
    id: 'musteri-revize',
    label: 'Müşteri Revizesi',
    kind: 'İkili Sohbet · Ajans Klasiği',
    summary: '“Logoyu biraz büyütelim ama çok minimal kalsın” gerilimi.',
    project: {
      type: 'dm',
      group: { name: '', photo: '' },
      people: [{ name: 'Selin Hanım (Müşteri)', photo: avatarSvg('SH', '#7f5af0') }],
      start: 16 * 60 + 5,
      messages: [
        { who: 1, text: 'Tasarım harika olmuş elinize sağlık!', time: null },
        { who: 0, text: 'Çok sevindim Selin Hanım, onaya geçebiliriz o zaman.', time: null },
        { who: 1, text: 'Sadece minik bir dokunuş: logoyu %40 büyütsek, bir de arka planı daha canlı yapsak?', time: null },
        { who: 0, text: 'Tabii ama o zaman minimal görünüm biraz kaybolabilir.', time: null },
        { who: 1, text: 'Yok yok, hem çok büyük hem de çok sade dursun. Siz halledersiniz 🙏', time: null },
        { who: 0, text: 'Hemen “büyük ama sade” versiyonu hazırlayıp atıyorum...', time: null },
      ],
    },
  },
  {
    id: 'tatil-plani',
    label: 'Tatil Grubu',
    kind: 'Grup Konuşması · 4 Kişi',
    summary: 'Ekonomik tatil diye kurulup lüks otele bağlanan grup.',
    project: {
      type: 'group',
      group: { name: 'Temmuz Kaçamağı 🌴', photo: avatarSvg('TK', '#00857a') },
      people: [
        { name: 'Zeynep', photo: avatarSvg('Z', '#c4532d') },
        { name: 'Deniz', photo: avatarSvg('D', '#7f5af0') },
        { name: 'Arda', photo: avatarSvg('A', '#1f7aec') },
      ],
      start: 21 * 60 + 10,
      messages: [
        { who: 1, text: 'Kişi başı max 5 bin TL bütçeyle 4 günlük yer bakalım.', time: null },
        { who: 2, text: 'Çadır kampı yapalım hem doğayla iç içe olur!', time: null },
        { who: 3, text: 'Benim sırtım çadır kaldırmıyor, şöyle denize sıfır bir link attım bakın.', time: null },
        { who: 0, text: 'Arda attığın yerin geceliği 12 bin TL yazıyor farkında mısın 😅', time: null },
        { who: 3, text: 'Kahvaltı dahil ama, oradan kurtarıyor bence.', time: null },
        { who: 1, text: 'Sabah serpme kahvaltıda 12 bin liralık ne yiyeceğiz Arda?', time: null },
      ],
    },
  },
  {
    id: 'kargo-kuryesi',
    label: 'Kargo Kuryesi',
    kind: 'İkili Sohbet · Günlük Mizah',
    summary: '“Evde yoktunuz” notuyla efsaneleşen kargo teslimat diyaloğu.',
    project: {
      type: 'dm',
      group: { name: '', photo: '' },
      people: [{ name: 'Kargo Kuryesi', photo: avatarSvg('KK', '#c4532d') }],
      start: 13 * 60 + 20,
      messages: [
        { who: 1, text: 'Abi zile bastım açan olmadı, şubeye geri bırakıyorum paketi.', time: null },
        { who: 0, text: 'Kardeşim pencereden bakıyorum, sokağa bile girmemişsin henüz 😅', time: null },
        { who: 1, text: 'Yok abi sokağın başından hissettim evde olmadığını.', time: null },
        { who: 0, text: 'Kahve demledim gel yukarı çık, cidden evdeyim.', time: null },
        { who: 1, text: 'Tamam 2 dakikaya kapıdayım, şekersiz olsun lütfen ☕', time: null },
      ],
    },
  },
  {
    id: 'cuma-mesaisi',
    label: 'Cuma 17:55',
    kind: 'Grup Konuşması · Ofis Mizahı',
    summary: 'Mesai bitimine 5 dakika kala gelen “acil” toplantı bildirimi.',
    project: {
      type: 'group',
      group: { name: 'Proje Ekibi (Resmi)', photo: avatarSvg('PE', '#1f7aec') },
      people: [
        { name: 'Murat Bey (Müdür)', photo: avatarSvg('MB', '#171a2e') },
        { name: 'Ece', photo: avatarSvg('E', '#d6336c') },
        { name: 'Kaan', photo: avatarSvg('K', '#0a8f3c') },
      ],
      start: 17 * 60 + 55,
      messages: [
        { who: 1, text: 'Arkadaşlar çıkmadan 15 dakikalık hızlı bir beyin fırtınası yapalım mı?', time: null },
        { who: 2, text: 'Murat Bey benim internet az önce koptu, mobil veriye geçemiyorum 😢', time: null },
        { who: 3, text: 'Ben de tam metroya bindim, tüneldeyim şu an çekmiyor.', time: null },
        { who: 0, text: 'Benim bilgisayar kendi kendine güncelleme başlattı, %12’de kaldı.', time: null },
        { who: 1, text: 'Pazartesi sabah 09:00’da görüşürüz o zaman, iyi hafta sonları...', time: null },
      ],
    },
  },
];

// ---------- Hero Canlı Oynatıcı ----------
let heroIndex = 0;
let heroRaf = 0;
let heroStart = 0;
let heroLayout = null;
let heroPlan = null;

async function startHeroScenario(index) {
  heroIndex = index;
  const list = window.getActiveScenarios?.() || SCENARIOS;
  const sc = list[index];
  if (!sc) return;

  const tabs = document.querySelectorAll('#heroTabs button');
  tabs.forEach((b, i) => b.setAttribute('aria-selected', String(i === index)));
  $('heroScenarioTitle').textContent = sc.label;
  $('heroScenarioKind').textContent = sc.kind;

  await Promise.all([
    loadPhotos(sc.project),
    document.fonts.load('48px "Roboto Variable"', 'ağ'),
    document.fonts.load('500 48px "Roboto Variable"', 'ağ'),
  ]);

  heroLayout = layout(measure, sc.project);
  const viewH = viewHeight(1920);
  heroPlan = PLANS.live(sc.project, heroLayout, viewH, 1.15);
  heroStart = performance.now();

  cancelAnimationFrame(heroRaf);
  const canvas = $('heroCanvas');
  canvas.width = W;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  const tick = now => {
    if ($('landing').hidden) return;
    const elapsed = ((now - heroStart) / 1000) % (heroPlan.dur + 1.2);
    const t = Math.min(elapsed, heroPlan.dur);
    drawChat(ctx, sc.project, heroLayout, { H: 1920, ...heroPlan.at(t) });
    heroRaf = requestAnimationFrame(tick);
  };
  heroRaf = requestAnimationFrame(tick);
}

async function renderShowcaseGrid() {
  const grid = $('showcaseGrid');
  if (!grid) return;
  const list = window.getActiveScenarios?.() || SCENARIOS;
  await Promise.all([
    ...list.map(s => loadPhotos(s.project)),
    document.fonts.load('48px "Roboto Variable"', 'ağ'),
    document.fonts.load('500 48px "Roboto Variable"', 'ağ'),
  ]);

  grid.replaceChildren(
    ...list.map((sc, idx) => {
      const card = document.createElement('article');
      card.className = 'showcase-card';

      const wrap = document.createElement('div');
      wrap.className = 'showcase-phone';
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = 1920;
      wrap.append(canvas);

      const Lsc = layout(measure, sc.project);
      const viewH = viewHeight(1920);
      const scroll = Math.max(0, Lsc.total - viewH);
      const clock = Lsc.items.at(-1)?.time ?? fmt(sc.project.start);
      drawChat(canvas.getContext('2d'), sc.project, Lsc, { H: 1920, scroll, clock });

      const body = document.createElement('div');
      body.className = 'showcase-body';
      body.innerHTML = `<span class="badge">${sc.kind}</span><h3>${sc.label}</h3><p>${sc.summary}</p>`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-btn accent';
      btn.textContent = window.t ? window.t('Bu kurguyu editörde aç', 'Open this script in editor') : 'Bu kurguyu editörde aç';
      btn.onclick = () => window.openTemplateWithAuth((window.getActiveScenarios?.() || SCENARIOS)[idx].project);

      body.append(btn);
      card.append(wrap, body);
      return card;
    })
  );
}

function initShowcase(forceRebuild = false) {
  const tabs = $('heroTabs');
  const list = window.getActiveScenarios?.() || SCENARIOS;
  if (tabs && (forceRebuild || !tabs.children.length)) {
    tabs.replaceChildren(
      ...list.map((sc, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.role = 'tab';
        b.textContent = sc.label;
        b.setAttribute('aria-selected', String(i === heroIndex));
        b.onclick = () => startHeroScenario(i);
        return b;
      })
    );
  }
  $('heroReplay').onclick = () => { heroStart = performance.now(); };
  $('heroUseTemplate').onclick = () => window.openTemplateWithAuth((window.getActiveScenarios?.() || SCENARIOS)[heroIndex].project);
  startHeroScenario(heroIndex);
  renderShowcaseGrid();
}

// ---------- 20 Soruda Sık Sorulan Sorular ----------
const FAQS = [
  {
    cat: 'Genel',
    q: '1. WpRoll tam olarak nedir ve ne işe yarar?',
    a: 'WpRoll (Sohbetten Video Oluşturucu); hikâye anlatıcıları, içerik üreticileri, sosyal medya yöneticileri ve senaristler için gerçekçi ikili veya grup sohbeti videoları ve ekran görüntüleri üreten bir SaaS uygulamasıdır.',
  },
  {
    cat: 'Genel',
    q: '2. Hangi sohbet türlerini oluşturabilirim?',
    a: 'Kurulum ekranında “İkili sohbet” (sen ve bir kişi) ya da “Grup konuşması” (sen ve en az iki kişi) seçeneklerinden birini seçebilirsin.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '3. Bir grup konuşmasında en fazla kaç kişi olabilir?',
    a: 'Senin dışında 2 ile 30 kişi arasında katılımcı ekleyebilirsin. Her katılımcıya ayrı isim ve profil fotoğrafı tanımlanabilir; balonlarda isim renkleri otomatik ayrıştırılır.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '4. Profil fotoğraflarını nasıl yüklerim ve boyut sınırı var mı?',
    a: 'Kişi satırındaki kamera simgesine tıklayarak JPG veya PNG görsel seçebilirsin. Uygulama fotoğrafı otomatik olarak kare kırpıp 256×256 piksele küçültür; böylece tarayıcı depolamasına sığar.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '5. Mesaj saatleri nasıl hesaplanır? “Saat çapası” ne demek?',
    a: 'Konuşma başlangıç saatini seçtiğinde saat her 6 mesajda otomatik olarak 1 dakika ilerler. İstersen herhangi bir mesaja elle saat girebilirsin; o mesaj “çapa” olur ve sonraki mesajlar o saatten devam eder.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '6. Yazdıktan sonra araya mesaj ekleyebilir veya sırayı değiştirebilir miyim?',
    a: 'Evet. Önizleme ekranında herhangi bir balonun üzerine gelip “Altına mesaj ekle” (+) simgesine basarak tam o noktaya yeni mesajlar yerleştirebilirsin.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '7. Yanlışlıkla bir mesajı silersem geri alabilir miyim?',
    a: 'Evet. Bir mesajı sildiğinde ekranın altında “Mesaj silindi — Geri al” bildirimi çıkar ve tek tıkla sildiğin mesajı eski yerine döndürebilirsin.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '8. Sadece emoji gönderdiğimde görünüm değişiyor mu?',
    a: 'Evet. Tek başına 1 ila 3 adet emoji gönderdiğinde balon içindeki emojiler gerçek mesajlaşma uygulamalarındaki gibi büyük boyutta çizilir.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '9. Kişileri veya konuşma başlangıç saatini sonradan düzenleyebilir miyim?',
    a: 'Evet. Sağ paneldeki “Kişileri ve başlangıç saatini düzenle” bağlantısına tıklayarak kurulum ekranına dönebilir, mevcut mesajlarını kaybetmeden isim, fotoğraf veya saat güncelleyebilirsin.',
  },
  {
    cat: 'Video & Çıktı',
    q: '10. Hangi formatlarda çıktı alabilirim?',
    a: 'Üç farklı çıktı alabilirsin: Sayfa sayfa PNG ekran görüntüleri, baştan sona kaydırmalı MP4 video ve balonların sırayla açıldığı gerçek zamanlı yazışma MP4 videosu.',
  },
  {
    cat: 'Video & Çıktı',
    q: '11. “Gerçek zamanlı yazışma” videosu nasıl çalışır?',
    a: 'Her mesajın karakter uzunluğuna göre doğal bir okuma süresi hesaplanır. Balonlar sırayla ekrana gelirken, karşı tarafın mesajından hemen önce üst başlıkta “yazıyor…” (gruplarda “Kişi yazıyor…”) göstergesi belirir.',
  },
  {
    cat: 'Video & Çıktı',
    q: '12. “Kaydırmalı video”da kaydırma hareketi nasıl oluşur?',
    a: 'Bitmiş sohbetin en üstünden başlar; gözün ekranın %60’ına kadar okuma süresi kadar bekler, ardından gerçek parmak fiskesi fiziğiyle aşağı kaydırır ve sohbetin sonuna kadar ilerler.',
  },
  {
    cat: 'Video & Çıktı',
    q: '13. Ekran görüntüleri (PNG) uzun mesaj balonlarını ortadan böler mi?',
    a: 'Hayır. Sayfalama algoritması balon koordinatlarını kontrol ederek balonları bölmeden sayfalara ayırır. Yalnızca tek başına ekran boyundan uzun devasa bir balon varsa zorunlu olarak bölünür.',
  },
  {
    cat: 'Video & Çıktı',
    q: '14. Video ve ekran görüntüsü ölçüleri nedir?',
    a: 'Tüm PNG ve MP4 çıktılar Instagram Reels, TikTok ve YouTube Shorts ile birebir uyumlu 1080×1920 piksel dikey Full HD olarak üretilir.',
  },
  {
    cat: 'Video & Çıktı',
    q: '15. Okuma hızı ve FPS ayarları videoyu nasıl etkiler?',
    a: 'Okuma hızı (Yavaş 0.7×, Normal 1×, Hızlı 1.4×, Çok hızlı 2×) mesajların ekranda kalma ve belirme süresini ölçekler. Kare hızı (10, 30, 60 FPS) ise akıcılık ile dosya boyutu/üretim süresi arasındaki dengeyi belirler.',
  },
  {
    cat: 'Video & Çıktı',
    q: '16. MP4 dışa aktarma hangi tarayıcılarda sorunsuz çalışır?',
    a: 'Video kodlama işlemi tarayıcının donanım hızlandırmalı WebCodecs (AVC/H.264) API’sini kullanır. Güncel Google Chrome, Microsoft Edge veya Chromium tabanlı tarayıcılar önerilir.',
  },
  {
    cat: 'Hesap & Gizlilik',
    q: '17. Videolarım veya yazdığım sohbetler sunucuya yükleniyor mu?',
    a: 'Hayır. Tüm önizleme, PNG oluşturma ve MP4 video kodlama işlemleri %100 senin tarayıcında gerçekleşir; dosyaların hiçbir harici video sunucusuna gönderilmez.',
  },
  {
    cat: 'Hesap & Gizlilik',
    q: '18. Neden Google ile giriş yapmam gerekiyor?',
    a: 'Google ile giriş; uygulamaya yetkili erişim sağlamak, çalışma alanını kişiselleştirmek ve yakında eklenecek bulut senkronizasyonu ile projelerini farklı cihazlardan açabilmeni sağlamak içindir.',
  },
  {
    cat: 'Hesap & Gizlilik',
    q: '19. Tarayıcıyı kapatırsam kurguladığım sohbet silinir mi?',
    a: 'Hayır. Yaptığın her değişiklik anında tarayıcı hafızasına kaydedilir; tekrar giriş yaptığında kaldığın sohbetten devam edersin. Yeni bir sohbet için “Yeni sohbet” düğmesini kullanabilirsin.',
  },
  {
    cat: 'Genel',
    q: '20. Ürettiğim videoları sosyal medyada veya ticari projelerde paylaşabilir miyim?',
    a: 'Evet. Kendi yazdığın senaryolardan ürettiğin tüm PNG ve MP4 çıktıları Reels, TikTok, YouTube Shorts, eğitim materyalleri veya reklam kreatiflerinde özgürce kullanabilirsin.',
  },
  {
    cat: 'Büyüme & SEO',
    q: '21. Kısa sohbet videoları YouTube Shorts, TikTok ve Reels’te gerçekten izleniyor mu?',
    a: 'Evet. YouTube Shorts 2025 ortası itibarıyla günlük 200 milyarın üzerinde izlenmeye ulaşmış durumda. TikTok kullanıcıları ayda ortalama 35 saate yakın zaman geçiriyor ve kısa videolar toplam sosyal medya süresinin %58’inden fazlasını oluşturuyor.',
  },
  {
    cat: 'Büyüme & SEO',
    q: '22. Komik sohbet videolarının ideal süresi kaç saniye olmalıdır?',
    a: 'Sektör verilerine göre komedi ve eğlence odaklı kısa videolarda en yüksek tamamlama ve tekrar izlenme oranı 7–15 saniye ile 15–30 saniye aralığında yakalanır. Bunu yakalamak için Okuma Hızı ayarını “Hızlı (1.4×)” veya “Çok hızlı (2×)” seçebilirsin.',
  },
  {
    cat: 'Büyüme & SEO',
    q: '23. TikTok’ta “Texting Story” (yazışma hikâyesi) akımı için uygun mu?',
    a: 'Kesinlikle. WpRoll doğrudan 1080×1920 dikey Full HD formatta “yazıyor…” göstergeli gerçek zamanlı MP4 ürettiği için Türkiye’de ve globalde popüler olan Texting Story formatına birebir uyumludur.',
  },
  {
    cat: 'Kullanım Alanları',
    q: '24. Dijital ajanslar ve markalar WpRoll’u reklamlarda nasıl kullanabilir?',
    a: 'Performans pazarlamasında kullanıcı üretimi (UGC) tarzı, doğal görünümlü diyalog reklamları klasik kurumsal reklamlara kıyasla çok daha yüksek etkileşim alır. Müşteri–marka veya arkadaş grubu sohbetiyle ürün hikâyesi anlatılabilir.',
  },
  {
    cat: 'Kullanım Alanları',
    q: '25. Yabancı dil öğretmenleri veya eğitmenler bu aracı kullanabilir mi?',
    a: 'Evet. İngilizce, Almanca veya Türkçe günlük konuşma kalıplarını gerçekçi mesajlaşma senaryolarına döküp “Yavaş (0.7×)” okuma hızıyla öğrencilere dinleme/okuma videosu hazırlayabilirsiniz.',
  },
  {
    cat: 'Kullanım Alanları',
    q: '26. Instagram Carousel (kaydırmalı gönderi) için nasıl çıktı almalıyım?',
    a: 'Editörün sağ panelindeki “Ekran görüntüleri” düğmesini kullanın. Algoritma balonları ortadan kesmeden sohbeti sayfa sayfa PNG’ye böler ve tek tıkla indirmenizi sağlar.',
  },
  {
    cat: 'Editör & Kurgu',
    q: '27. Geçmişte yaptığım bir sohbeti günler sonra açıp düzenleyebilir miyim?',
    a: 'Evet. Google hesabınızla giriş yaptığınızda tüm konuşmalarınız Neon Postgres veritabanında saklanır. Sağ paneldeki veya kurulum ekranındaki “Geçmiş konuşmalar” listesinden 5–10 gün önceki sohbeti bile açıp revize edebilir, yeniden video alabilirsiniz.',
  },
  {
    cat: 'Video & Çıktı',
    q: '28. Çıktılarda filigran (watermark) oluyor mu?',
    a: 'Hayır. WpRoll ile ürettiğiniz 1080×1920 MP4 videolarda ve PNG ekran görüntülerinde herhangi bir köşe filigranı bulunmaz.',
  },
  {
    cat: 'Video & Çıktı',
    q: '29. Arka plana ses veya müzik nasıl ekleyebilirim?',
    a: 'WpRoll temiz, yüksek kaliteli 1080×1920 MP4 görüntüsü üretir. İndirdiğiniz MP4’ü CapCut, Reels veya TikTok editörüne atıp saniyeler içinde trend ses efekti veya bildirim sesi ekleyebilirsiniz.',
  },
  {
    cat: 'Genel',
    q: '30. Mobil cihazlardan da sohbet kurgulayabilir miyim?',
    a: 'Evet. Arayüz duyarlı (responsive) tasarıma sahiptir; telefon veya tabletten senaryo yazabilir, güncel mobil Chrome/Edge tarayıcılarında ekran görüntüsü ve video çıktısı alabilirsiniz.',
  },
];

let activeFaqCat = 'Tümü';

function renderFaq() {
  const list = $('faqList'), cats = $('faqCats'), search = $('faqSearch');
  if (!list || !cats) return;

  const faqs = window.getActiveFaqs?.() || FAQS;
  const allLabel = window.t ? window.t('Tümü', 'All') : 'Tümü';
  const allCats = [allLabel, ...new Set(faqs.map(f => f.cat))];
  if (!allCats.includes(activeFaqCat)) activeFaqCat = allLabel;

  cats.replaceChildren(
    ...allCats.map(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c;
      b.setAttribute('aria-selected', String(c === activeFaqCat));
      b.onclick = () => { activeFaqCat = c; renderFaq(); };
      return b;
    })
  );

  const q = (search?.value || '').trim().toLocaleLowerCase('tr');
  const filtered = faqs.filter(item =>
    (activeFaqCat === allLabel || item.cat === activeFaqCat) &&
    (!q || item.q.toLocaleLowerCase('tr').includes(q) || item.a.toLocaleLowerCase('tr').includes(q))
  );

  $('faqEmpty').hidden = filtered.length > 0;
  list.replaceChildren(
    ...filtered.map((item, idx) => {
      const det = document.createElement('details');
      det.className = 'faq-item';
      if (idx === 0 && !q) det.open = true;
      const sum = document.createElement('summary');
      sum.innerHTML = `<span class="faq-cat">${item.cat}</span><span>${item.q}</span>`;
      const p = document.createElement('p');
      p.textContent = item.a;
      det.append(sum, p);
      return det;
    })
  );
}

function initFaq() {
  const search = $('faqSearch');
  if (search && !search.dataset.bound) {
    search.dataset.bound = '1';
    search.oninput = renderFaq;
  }
  renderFaq();
}
