// SEO odaklı kullanım alanları, gerçek veriye dayalı blog makaleleri ve anahtar kelime rehberi

const USE_CASES = [
  {
    badge: 'Komedi & Mizah',
    title: 'Viral Reels, TikTok ve Shorts Skeçleri',
    desc: 'Ev sahibi–kiracı, kargo kuryesi, halı saha veya ofis mizahı diyaloglarını 15 saniyelik tempolu MP4 videolara dönüştürün.',
  },
  {
    badge: 'Ajans & Reklam',
    title: 'UGC Tarzı Performans Reklamları',
    desc: 'Klasik kurumsal banner’lar yerine doğal müşteri–marka sohbeti kurgularıyla tıklama ve izlenme oranlarını artırın.',
  },
  {
    badge: 'Hikâye Anlatımı',
    title: 'Texting Story & Gerilim Serileri',
    desc: '“Yazıyor…” efekti ve zaman damgası çapalarıyla bölümler halinde süren sürükleyici sohbet hikâyeleri üretin.',
  },
  {
    badge: 'Eğitim & Dil',
    title: 'Yabancı Dil Diyalog Dersleri',
    desc: 'İngilizce, Almanca veya Türkçe günlük konuşma kalıplarını yavaş okuma hızıyla (0.7×) öğrencilere görsel olarak sunun.',
  },
  {
    badge: 'Sosyal Medya',
    title: 'Instagram Carousel Hikâyeleri',
    desc: 'Balonları ortadan kesmeyen sayfa sayfa PNG çıktılarıyla yüksek kaydetme (save) alan kaydırmalı gönderiler hazırlayın.',
  },
  {
    badge: 'E-Ticaret & SaaS',
    title: 'Müşteri Geri Bildirimi & SSS Videoları',
    desc: 'Sık sorulan ürün sorularını sıkıcı metinler yerine iki kişilik akıcı bir sohbet videosuyla açıklayın.',
  },
  {
    badge: 'Podcast & Medya',
    title: 'Bölüm Tanıtım ve Kesit Videoları',
    desc: 'Podcast veya YouTube kanalınızdaki en komik diyalog anlarını görselleştirip Shorts üzerinden trafik çekin.',
  },
  {
    badge: 'Oyun & Topluluk',
    title: 'RP Sunucuları ve Klan Duyuruları',
    desc: '30 kişiye kadar grup konuşması desteğiyle Discord/oyun ekibiniz için eğlenceli senaryo videoları kurgulayın.',
  },
];

const BLOG_POSTS = [
  {
    id: 'kisa-video-gercek-rakamlar',
    cat: 'Veri Analizi',
    readTime: '4 dk okuma',
    date: 'Aralık 2026',
    title: 'YouTube Shorts, TikTok ve Instagram Reels’te Komik Sohbet Videoları Neden Milyonlarca İzleniyor?',
    excerpt: 'YouTube Shorts’un günlük 200 milyar izlenmeyi aşması ve TikTok’ta aylık 35 saate yaklaşan kullanım süresi, kısa komedi diyaloglarını sosyal medyanın en hızlı büyüyen formatına dönüştürdü.',
    keywords: ['youtube shorts izlenme rakamları', 'tiktok komik içerik istatistikleri', 'kısa video ekonomisi', 'sohbet videosu izlenme'],
    paragraphs: [
      'Kısa dikey video artık yalnızca bir trend değil, dijital tüketimin ana omurgası. Sektör derlemelerine göre kısa biçimli videolar (YouTube Shorts, TikTok ve Instagram Reels) bugün sosyal medyada geçirilen toplam sürenin %58’inden fazlasını tek başına domine ediyor ve uzun videolara kıyasla ortalama 2,5 kat daha yüksek etkileşim üretiyor.',
      'Resmî platform açıklamaları bu ölçeği net biçimde doğruluyor: YouTube Shorts Mart 2024’te günlük 70 milyar izlenmeyi geride bırakmıştı; 2025 ortasında Cannes Lions’ta YouTube CEO’su Neal Mohan tarafından açıklanan verilere göre Shorts artık günlük 200 milyar izlenmenin üzerine çıkmış durumda. DataReportal’ın mobil kullanım analizlerinde ise küresel Android kullanıcılarının TikTok’ta ayda ortalama yaklaşık 35 saat (günde ~1 saat 37 dakika ve günde ~12 oturum), Instagram’da ise günde ortalama 1 saat 13 dakika vakit geçirdiği görülüyor.',
      'Peki bu devasa izlenme havuzunda neden özellikle komik sohbet kurguları öne çıkıyor? Çünkü sosyal medya algoritmaları iki sinyale ödül verir: ilk 3 saniyede tutma (retention) ve paylaşma/tekrar izleme (replay). İki kişinin ya da bir arkadaş grubunun mesajlaşması, izleyicide anında “acaba devamında ne yazacak?” merakı uyandırır. Üstelik 7–15 saniyelik tempolu bir diyalog bittiğinde izleyici farkında olmadan videoyu ikinci kez izler; bu da TikTok ve Reels algoritmalarında organik keşfet patlamasını tetikler.',
      'WpRoll, tam olarak bu ritmi yakalamak için tasarlandı: Okuma hızını 1.4× veya 2× seçtiğinizde balonlar 15–30 saniyelik altın etkileşim penceresine oturur; “yazıyor…” göstergesi ise izleyicinin dikkatini son mesaja kadar ekranda tutar.',
    ],
  },
  {
    id: 'sahte-whatsapp-konusmasi-rehberi',
    cat: 'Nasıl Yapılır?',
    readTime: '3 dk okuma',
    date: 'Aralık 2026',
    title: 'Sahte WhatsApp Konuşması Videosu Nasıl Yapılır? 1080×1920 Dikey Reels Rehberi',
    excerpt: 'Ekran kaydı alıp kesip biçmekle uğraşmadan, tarayıcıda doğrudan Full HD 1080×1920 MP4 ve balon bölmeyen PNG ekran görüntüsü üretmenin en hızlı yolu.',
    keywords: ['sahte whatsapp konuşması yapma', 'whatsapp video oluşturucu', '1080x1920 dikey video', 'reels sohbet videosu'],
    paragraphs: [
      'Geleneksel yöntemlerle sohbet videosu hazırlamak için iki ayrı telefon kullanmak, sahte hesaplar açmak, ekran kaydı alıp saatlerce kurgu programında hızlandırmak gerekirdi. Üstelik en ufak bir yazım hatasında tüm ekran kaydını baştan almak zorunda kalırdınız.',
      'WpRoll ile bu süreç 2 dakikaya iner. İlk adımda İkili Sohbet veya 30 kişiye kadar Grup Konuşması seçip isimleri ve profil fotoğraflarını belirlersiniz. Konuşmanın başlangıç saatini girdiğinizde sistem her 6 mesajda saati otomatik 1 dakika ilerletir; isterseniz tek bir mesaja özel saat vererek “saat çapası” oluşturabilirsiniz.',
      'Diyaloğu yazarken arada unuttuğunuz bir cümle olursa “Altına mesaj ekle” düğmesiyle tam araya yeni balon yerleştirebilirsiniz. Hazır olduğunuzda sağ panelden Kare Hızı (10, 30 veya 60 FPS) ve Okuma Hızını seçip “Gerçek zamanlı yazışma” düğmesine basmanız yeterlidir. Tarayıcınız donanım hızlandırmalı WebCodecs motoruyla filigransız 1080×1920 MP4 dosyasını saniyeler içinde üretir.',
    ],
  },
  {
    id: 'wproll-kullanim-alanlari',
    cat: 'Strateji',
    readTime: '4 dk okuma',
    date: 'Aralık 2026',
    title: 'WpRoll Nerelerde Kullanılır? İçerik Üreticilerinden Ajanslara 8 Farklı Alan',
    excerpt: 'Sadece komedi kanalları değil; performans pazarlamacıları, dil eğitmenleri ve podcast yayıncıları da diyalog formatıyla yüksek dönüşüm elde ediyor.',
    keywords: ['wproll kullanım alanları', 'ugc reklam kreatifleri', 'texting story türkçe', 'eğitim diyalog videosu'],
    paragraphs: [
      'Mesajlaşma arayüzü, modern insanın günde onlarca kez baktığı en tanıdık görsel dildir. Bu yüzden izleyicinin beyni sohbet balonlarını gördüğünde “bu bir reklam veya sunum” savunmasını indirir ve doğrudan metni okumaya başlar.',
      '1) Komedi & Mizah Kanalları: Ev sahibi–kiracı, kargo kuryesi, halı saha veya ofis grubu skeçleri. 2) Dijital Ajanslar & UGC Reklamları: Marka–müşteri diyaloğu üzerinden ürünün faydasını doğal biçimde anlatan performans reklamları. 3) Instagram Carousel Gönderileri: Balonları ortadan kesmeyen sayfa sayfa PNG çıktılarıyla yüksek kaydetme oranları.',
      '4) Yabancı Dil Eğitimi: Günlük İngilizce veya Almanca kalıplarını “Yavaş (0.7×)” okuma hızıyla video derslere dönüştürme. 5) Podcast ve YouTube Kesitleri: Sesli veya yazılı eğlenceli anları dikey videoya çevirip yeni abone kazanma. 6) Hikâye & Gerilim Serileri: Devamlılığı olan “Texting Story” bölümleriyle sadık takipçi kitlesi oluşturma.',
    ],
  },
  {
    id: '7-15-saniye-komedi-kurali',
    cat: 'Büyüme İpuçları',
    readTime: '3 dk okuma',
    date: 'Aralık 2026',
    title: '7–15 Saniye Kuralı: Komedi ve Diyalog Videolarında İzlenme Tamamlama Oranı',
    excerpt: 'TikTok ve Reels algoritmalarında komedi içeriklerinin neden kısa tutulduğunu ve okuma hızı ayarının keşfet performansına etkisini keşfedin.',
    keywords: ['tiktok etkileşim oranı', 'reels izlenme artırma', 'komedi videosu süresi', 'kısa video tamamlama oranı'],
    paragraphs: [
      'Sosyal medya analiz raporları, TikTok’ta genel organik etkileşim oranının %2,0–%2,8 bandında seyrettiğini, ancak 15–30 saniyelik optimize edilmiş içeriklerde ve özellikle komedi nişinde bu oranın %5–%6 seviyelerine kadar çıktığını gösteriyor. YouTube Shorts tarafında ise kanal büyüklüğüne göre ortalama %3–%5 etkileşim oranları yakalanıyor.',
      'Komedi videolarında başarıyı belirleyen en kritik metrik “izlenme tamamlama oranı”dır. Uzun bir giriş yerine ilk balonda çatışmayı verip (örneğin “Bu ay kirayı 28 bin yapalım”), 5–6 mesaj içinde esprili finali (punchline) patlatmak izleyicinin videoyu sonuna kadar izlemesini garantiler.',
      'WpRoll’un editöründe bu süreyi tahmin etmenize gerek yok: Sağ paneldeki “Gerçek zamanlı yazışma” düğmesinin yanında videonun kaç saniye süreceği anlık olarak hesaplanır. Süre 20 saniyeyi aşıyorsa Okuma Hızını “Hızlı”ya çekerek tempoyu anında sıkılaştırabilirsiniz.',
    ],
  },
  {
    id: 'grup-sohbeti-senaryo-yazimi',
    cat: 'Senaryo Rehberi',
    readTime: '3 dk okuma',
    date: 'Aralık 2026',
    title: 'Grup Sohbeti Kurgu Taktikleri: Çoklu Karakterli Komik Diyalog Yazma Rehberi',
    excerpt: '30 kişiye kadar desteklenen grup konuşmalarında karakter renkleri, profil fotoğrafları ve zamanlama akışıyla karmaşasız mizah kurgulama ipuçları.',
    keywords: ['grup sohbeti videosu', 'sahte whatsapp grubu', 'çoklu karakter diyalog', 'halı saha whatsapp kurgusu'],
    paragraphs: [
      'İkili sohbetler hızlı şaka ve gerilim için idealdir; ancak grup konuşmaları kaotik komedinin zirvesidir. Halı saha grubu, tatil planı grubu, apartman yöneticisi grubu veya cuma akşamı ofis grubu gibi senaryolar izleyicinin kendi arkadaş çevresini etiketlemesine (tag) yol açar.',
      'Grup kurgularken en önemli nokta karakterlerin anında ayırt edilmesidir. WpRoll her katılımcı için farklı bir isim rengi atar ve ilk mesajda profil avatarını gösterir. Kısa ve net isimler (“Murat Bey (Müdür)”, “Caner”) kullanmak mobil ekranda okunabilirliği artırır.',
      'Ayrıca gerçekçi bir akış için art arda aynı kişiden iki kısa balon göndermek, ardından başka bir karakterin araya girmesini sağlamak gerçek WhatsApp grup dinamiğini birebir yansıtır.',
    ],
  },
  {
    id: 'gecmis-konusmalar-revize-is-akisi',
    cat: 'Ürün Rehberi',
    readTime: '2 dk okuma',
    date: 'Aralık 2026',
    title: 'Seri İçerik Üretimi: Geçmiş Sohbetleri Neon Bulutta Saklama ve Revize Etme',
    excerpt: '5–10 gün önce hazırladığınız bir sohbet senaryosunu tek tıkla geri açın, final mesajını değiştirip yeni bir Reels videosu olarak dışa aktarın.',
    keywords: ['sohbet geçmişi kaydetme', 'texting story serisi', 'bulut senkronizasyonu', 'neon postgres wproll'],
    paragraphs: [
      'Bir sohbet videosu serisi yaptığınızda izleyiciler genellikle “Part 2 gelsin!” veya “Alternatif sonu ne olurdu?” yorumları yapar. Önceki konuşmayı sıfırdan tekrar yazmak yerine mevcut kurguyu revize etmek büyük zaman kazandırır.',
      'Google hesabınızla WpRoll’a giriş yaptığınızda oluşturduğunuz her konuşma Neon Postgres bulut veritabanında otomatik olarak saklanır. Editördeki “Geçmiş konuşmalar” listesinden 5–10 gün önceki bir sohbeti tek tıkla açabilir, araya yeni mesaj ekleyebilir ve anında yeni MP4 çıktısı alabilirsiniz.',
    ],
  },
];

const SEO_KEYWORDS = [
  'wproll',
  'sohbetten video oluşturucu',
  'sahte whatsapp konuşması yapma',
  'sohbet videosu oluşturucu',
  'whatsapp kurgu videosu',
  '1080x1920 dikey sohbet videosu',
  'reels sohbet videosu yapma',
  'tiktok texting story türkçe',
  'youtube shorts diyalog videosu',
  'yazıyor efektli video yapma',
  'grup konuşması kurgulama',
  'sahte mesajlaşma ekran görüntüsü',
  'kaydırmalı sohbet videosu',
  'komik whatsapp diyalogları',
  'ev sahibi kiracı sohbet kurgusu',
  'halı saha whatsapp grubu',
  'ugc reklam diyalog videosu',
  'filigransız sohbet videosu',
  'tarayıcıda mp4 oluşturucu',
  'balon bölmeyen png ekran görüntüsü',
  'ingilizce diyalog videosu hazırlama',
  'hikaye anlatımı sohbet formatı',
  'whatsapp mesaj saati ayarlama',
  'sosyal medya içerik üretici aracı',
  'gerçekçi mesajlaşma animasyonu',
];

let activeBlogCat = 'Tümü';

function renderUseCases() {
  const grid = $('useCasesGrid');
  if (!grid) return;
  const items = window.getActiveUseCases?.() || USE_CASES;
  grid.replaceChildren(
    ...items.map(u => {
      const card = document.createElement('article');
      card.className = 'usecase-card';
      card.innerHTML = `<span class="badge">${u.badge}</span><h3></h3><p></p>`;
      card.querySelector('h3').textContent = u.title;
      card.querySelector('p').textContent = u.desc;
      return card;
    })
  );
}

function renderLandingBlogs() {
  const grid = $('landingBlogGrid');
  if (!grid) return;
  const posts = window.getActiveBlogs?.() || BLOG_POSTS;
  const readMore = window.t ? window.t('Yazıyı oku →', 'Read article →') : 'Yazıyı oku →';
  grid.replaceChildren(
    ...posts.slice(0, 3).map(post => {
      const card = document.createElement('article');
      card.className = 'blog-card';
      card.innerHTML = `<div class="blog-card-top"><span class="badge ink"></span><small></small></div><h3></h3><p></p><a href="#/blog" class="link">${readMore}</a>`;
      card.querySelector('.badge').textContent = post.cat;
      card.querySelector('small').textContent = post.readTime;
      card.querySelector('h3').textContent = post.title;
      card.querySelector('p').textContent = post.excerpt;
      return card;
    })
  );
}

function renderBlogPage() {
  const cats = $('blogCats');
  const list = $('blogList');
  const kwWrap = $('seoKeywordTags');
  if (!cats || !list) return;

  const posts = window.getActiveBlogs?.() || BLOG_POSTS;
  const allLabel = window.t ? window.t('Tümü', 'All') : 'Tümü';
  const allCats = [allLabel, ...new Set(posts.map(p => p.cat))];
  if (!allCats.includes(activeBlogCat)) activeBlogCat = allLabel;
  cats.replaceChildren(
    ...allCats.map(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c;
      b.setAttribute('aria-selected', String(c === activeBlogCat));
      b.onclick = () => { activeBlogCat = c; renderBlogPage(); };
      return b;
    })
  );

  const items = posts.filter(p => activeBlogCat === allLabel || p.cat === activeBlogCat);
  list.replaceChildren(
    ...items.map(post => {
      const art = document.createElement('article');
      art.className = 'blog-article';
      const head = document.createElement('header');
      head.innerHTML = `<div class="blog-card-top"><span class="badge ink"></span><small></small></div><h2></h2><p class="blog-excerpt"></p>`;
      head.querySelector('.badge').textContent = post.cat;
      head.querySelector('small').textContent = `${post.date} · ${post.readTime}`;
      head.querySelector('h2').textContent = post.title;
      head.querySelector('.blog-excerpt').textContent = post.excerpt;

      const body = document.createElement('div');
      body.className = 'blog-body';
      for (const text of post.paragraphs) {
        const p = document.createElement('p');
        p.textContent = text;
        body.append(p);
      }

      const tags = document.createElement('div');
      tags.className = 'blog-tags';
      for (const kw of post.keywords) {
        const span = document.createElement('span');
        span.textContent = `#${kw}`;
        tags.append(span);
      }

      art.append(head, body, tags);
      return art;
    })
  );

  if (kwWrap) {
    const kws = window.getActiveKeywords?.() || SEO_KEYWORDS;
    kwWrap.replaceChildren(
      ...kws.map(k => {
        const s = document.createElement('span');
        s.className = 'kw-pill';
        s.textContent = k;
        return s;
      })
    );
  }
}

function initSeoContent() {
  renderUseCases();
  renderLandingBlogs();
}

function initBlog() {
  renderBlogPage();
}
