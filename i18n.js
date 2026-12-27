// WpRoll TR / EN Dil Desteği (i18n)
const LANG_KEY = 'wproll-lang';
let currentLang = new URLSearchParams(location.search).get('lang') === 'en'
  ? 'en'
  : (localStorage.getItem(LANG_KEY) || 'tr');

window.getLang = () => currentLang;

const UI_EN = {
  titleTag: 'WpRoll — Chat to Video Generator (1080×1920 MP4 & PNG)',
  brandSub: 'CHAT TO VIDEO GENERATOR',
  navHome: 'Home',
  navFeatures: 'Features',
  navExamples: 'Examples',
  navBlog: 'Blog & Guides',
  navFaq: 'FAQ',
  navLogin: 'Sign In',
  navApp: 'Open App',
  logout: 'Sign Out',

  heroPill: '1080p MP4 for Reels · Shorts · TikTok',
  heroH1: 'Create realistic chat videos in minutes.',
  heroLead: 'Write 1-on-1 or group conversations, auto-advance timestamps, and export <strong>real-time typing videos</strong>, <strong>scrolling videos</strong>, or <strong>page-by-page PNGs</strong> in one click. 100% in your browser, zero editing hassle.',
  heroCta: 'Start with Google',
  heroFaqBtn: '30 Q&As on WpRoll',
  stat1Title: '1080×1920 Full HD',
  stat1Sub: 'Vertical Reels & Shorts MP4',
  stat2Title: 'Up to 30 People',
  stat2Sub: 'Group & 1-on-1 chat support',
  stat3Title: '100% In-Browser',
  stat3Sub: 'No video uploads to servers',
  heroReplay: 'Replay',
  heroUseTemplate: 'Open in Editor',

  featPill: 'One Engine, Three Exports',
  featH2: 'Write your chat once, export in any format.',
  featLead: 'Preview, screenshots, and MP4 video come from the exact same rendering engine; every frame you see matches your download pixel-for-pixel.',
  feat1Badge: 'Real-Time Video',
  feat1Title: 'Live flow with “typing…” indicator',
  feat1Desc: 'Bubbles appear sequentially based on reading speed. A realistic “typing…” indicator shows in the header before the other person replies.',
  feat2Badge: 'Scroll Video',
  feat2Title: 'Natural finger-scroll physics',
  feat2Desc: 'Long chats start from the top, pause naturally for reading, and scroll smoothly to the end as an MP4.',
  feat3Badge: 'Screenshots',
  feat3Title: 'Bubble-safe page PNGs',
  feat3Desc: 'Smartly splits long conversations into pages without slicing message bubbles in half—ready for Instagram Carousels.',

  exPill: 'Made with WpRoll',
  exH2: 'Fictional chats rendered by our own engine',
  exLead: 'Every preview below is generated live in your browser using WpRoll’s actual canvas engine—not static mockups.',
  openInEditorBtn: 'Open this script in editor',

  usePill: 'Use Cases',
  useH2: 'Where can you use WpRoll?',
  useLead: 'From comedy skits and UGC performance ads to language learning and podcast clips.',

  blogPrevPill: 'Data-Backed Insights & SEO Guide',
  blogPrevH2: 'Short-form video economy & chat format by the numbers',
  blogPrevLead: 'Explore real platform data on why funny chat videos rack up millions of views on YouTube Shorts, TikTok, and Instagram Reels.',
  blogPrevBtn: 'View All Blog Posts & Keyword Guide',

  stepsPill: 'Ready in 3 Steps',
  stepsH2: 'From setup to publish in two minutes',
  step1Title: 'Pick people & start time',
  step1Desc: 'Create a 1-on-1 chat or a group of up to 30 people. Set names, avatars, and the starting clock.',
  step2Title: 'Write dialogue fast',
  step2Desc: 'Press Enter to send, insert messages in between, or pin custom timestamps. Time auto-advances every 6 messages.',
  step3Title: 'Choose settings & export',
  step3Desc: 'Export 1080×1920 vertical Full HD MP4 or PNG at 10/30/60 FPS and 4 reading speeds.',

  ctaH2: 'Create your first chat video now.',
  ctaLead: 'Sign in with Google in seconds, open the editor, and export your first video.',
  ctaBtn1: 'Sign In with Google',
  ctaBtn2: 'FAQ',

  faqPill: 'Help Center',
  faqH1: 'Frequently Asked Questions',
  faqLead: '30 answers covering how WpRoll works, MP4/PNG export, privacy, growth tips, and cloud history.',
  faqSearchPh: 'Search questions (e.g. MP4, group, time, Google, privacy…)',
  faqEmpty: 'No questions matched your search.',

  blogPill: 'Blog · Data Analysis · Guides',
  blogH1: 'WpRoll Academy & Short-Form Video Data',
  blogLead: 'Viewership dynamics of comedy and chat videos on YouTube Shorts, TikTok, and Instagram Reels backed by real industry metrics.',
  m1Desc: 'YouTube Shorts daily views (Cannes Lions 2025)',
  m2Desc: 'TikTok monthly time per user (DataReportal)',
  m3Desc: 'Share of short-form in total social media time',
  m4Desc: 'Engagement multiplier vs. long-form video',
  kwTitle: 'Search Trends & Creator Keywords',
  kwLead: 'Top topics searched by creators and marketers discovering WpRoll:',

  loginH1: 'Sign In to WpRoll',
  loginLead: 'Continue with your Google account to open the editor, save conversation history, and export Full HD MP4 / PNGs.',
  loginBack: 'Back to home',

  wbSubtitle: 'Add people, write messages, preview, and export 1080×1920 MP4 on one screen.',
  editSetup: 'Advanced setup',
  resetBtn: '+ New chat',
  partTitle: 'Participants',
  startTimeLbl: 'Start',
  addPersonBtn: '+ Add person',
  partHint: 'Click photo to change, edit name directly.',
  msgTitle: 'Messages',
  toggleImport: 'Import from Text / AI',
  importLbl: 'Paste dialogue script (e.g. Me: Hi / Alex: Hello)',
  runImport: 'Import to Chat',
  copyAiPrompt: 'Copy ChatGPT Prompt',
  closeImport: 'Close',
  speakerLbl: 'Speaking as:',
  msgPh: 'Type a message (Enter sends, Shift+Enter new line)',
  sendBtn: 'Add Message',
  outTitle: 'Playback & Export (1080×1920)',
  fpsLbl: 'Frame rate',
  speedLbl: 'Reading speed',
  spSlow: 'Slow',
  spNorm: 'Normal',
  spFast: 'Fast',
  spVFast: 'Very fast',
  expLiveTitle: 'Real-time chat (MP4)',
  expLiveSub: 'Bubbles appear sequentially with “typing…” indicator',
  expScrollTitle: 'Scroll video (MP4)',
  expScrollSub: 'Completed chat scrolls from top to bottom',
  expShotsTitle: 'Screenshots (PNG)',
  expShotsSub: 'Page-by-page images without splitting bubbles',
  stopBtn: 'Stop',
  histTitle: 'Conversation history',
  histEmpty: 'No saved conversations yet.',
  stageEmpty: 'Write your first message on the left or use “Import from Text / AI”.',
  playPreview: '▶ Play Animation',
  quickExport: 'Download MP4',
  stopPreview: 'Stop',
  toastMsg: 'Message deleted.',
  undoBtn: 'Undo',
};

const SCENARIOS_EN = [
  {
    id: 'ev-sahibi',
    label: 'Landlord',
    kind: '1-on-1 Chat · Real-Time',
    summary: 'The classic rent-increase negotiation over WhatsApp.',
    project: {
      type: 'dm',
      group: { name: '', photo: '' },
      people: [{ name: 'Mr. Vance (Landlord)', photo: '' }],
      start: 10 * 60 + 14,
      messages: [
        { who: 1, text: 'Hey Sam, got a minute? Lease renewal is coming up.', time: null },
        { who: 0, text: 'Morning Mr. Vance, sure—what’s up?', time: null },
        { who: 1, text: 'Market went crazy, so I’m thinking $2,800/mo starting next month.', time: null },
        { who: 0, text: 'It was $1,500 last month, that’s almost double 😅', time: null },
        { who: 1, text: 'My son’s getting married, wedding bills are brutal...', time: null },
        { who: 0, text: 'I can’t get married because of the rent—meet me halfway?', time: null },
        { who: 1, text: 'Alright, $2,250 final offer since you pay on time.', time: 10 * 60 + 18 },
        { who: 0, text: 'Deal! Congrats on the wedding 🤝', time: null },
      ],
    },
  },
  {
    id: 'hali-saha',
    label: '5-a-Side',
    kind: 'Group Chat · 4 People',
    summary: 'Two hours before kickoff: goalie crisis and classic excuses.',
    project: {
      type: 'group',
      group: { name: 'Thursday 9PM Football', photo: '' },
      people: [{ name: 'Jake', photo: '' }, { name: 'Leo', photo: '' }, { name: 'Chris', photo: '' }],
      start: 19 * 60 + 42,
      messages: [
        { who: 1, text: 'Lads 2 hours to kickoff, everyone still in?', time: null },
        { who: 2, text: 'My right knee is acting up, might have to play in goal.', time: null },
        { who: 3, text: 'You said that last week and conceded 3 in 5 minutes 😂', time: null },
        { who: 0, text: 'It’s drizzling outside—don’t anyone dare cancel, pitch is covered.', time: null },
        { who: 1, text: 'Bring gloves, tonight is payback!', time: null },
        { who: 2, text: 'Fine, see you at 8:45 sharp ⚽', time: null },
      ],
    },
  },
  {
    id: 'musteri-revize',
    label: 'Client Feedback',
    kind: '1-on-1 Chat · Agency Life',
    summary: '“Make the logo 40% bigger, but keep it super minimal.”',
    project: {
      type: 'dm',
      group: { name: '', photo: '' },
      people: [{ name: 'Sarah (Client)', photo: '' }],
      start: 16 * 60 + 5,
      messages: [
        { who: 1, text: 'The new landing page looks amazing, love it!', time: null },
        { who: 0, text: 'So glad to hear that Sarah! Ready to sign off?', time: null },
        { who: 1, text: 'Just one tiny tweak: make the logo 40% bigger and the background way brighter?', time: null },
        { who: 0, text: 'Sure, though that might break the minimal look we agreed on.', time: null },
        { who: 1, text: 'No worries, make it huge AND ultra minimal. You’re the experts 🙏', time: null },
        { who: 0, text: 'Sending over the “huge yet minimal” v2 right away...', time: null },
      ],
    },
  },
  {
    id: 'tatil-plani',
    label: 'Trip Group',
    kind: 'Group Chat · 4 People',
    summary: 'Started as a budget camping trip, ended at a 5-star resort.',
    project: {
      type: 'group',
      group: { name: 'July Getaway 🌴', photo: '' },
      people: [{ name: 'Maya', photo: '' }, { name: 'Noah', photo: '' }, { name: 'Liam', photo: '' }],
      start: 21 * 60 + 10,
      messages: [
        { who: 1, text: 'Let’s keep the 4-day trip under $300 per person.', time: null },
        { who: 2, text: 'Camping! Cheap and right in nature.', time: null },
        { who: 3, text: 'My back can’t handle tents, check this beachfront spot I just found.', time: null },
        { who: 0, text: 'Liam that hotel is $950 a night, did you read the price 😅', time: null },
        { who: 3, text: 'Yeah but breakfast is included, so it basically pays for itself.', time: null },
        { who: 1, text: 'What are we eating for breakfast Liam, gold bars?', time: null },
      ],
    },
  },
  {
    id: 'kargo-kuryesi',
    label: 'Courier',
    kind: '1-on-1 Chat · Daily Humor',
    summary: 'The legendary “nobody was home” delivery text.',
    project: {
      type: 'dm',
      group: { name: '', photo: '' },
      people: [{ name: 'Delivery Driver', photo: '' }],
      start: 13 * 60 + 20,
      messages: [
        { who: 1, text: 'Rang your bell, no answer. Taking the parcel back to depot.', time: null },
        { who: 0, text: 'Bro I’m literally looking out the window, you haven’t even entered the street 😅', time: null },
        { who: 1, text: 'Could tell from the corner you weren’t home.', time: null },
        { who: 0, text: 'Fresh coffee’s ready, come on up.', time: null },
        { who: 1, text: 'Be there in 2 mins, no sugar please ☕', time: null },
      ],
    },
  },
  {
    id: 'cuma-mesaisi',
    label: 'Friday 4:55 PM',
    kind: 'Group Chat · Office Humor',
    summary: 'The “quick 15-min brainstorm” sent 5 minutes before the weekend.',
    project: {
      type: 'group',
      group: { name: 'Project Team (Official)', photo: '' },
      people: [{ name: 'Mark (Manager)', photo: '' }, { name: 'Chloe', photo: '' }, { name: 'Ryan', photo: '' }],
      start: 16 * 60 + 55,
      messages: [
        { who: 1, text: 'Hey team, quick 15-min brainstorm before we log off?', time: null },
        { who: 2, text: 'Mark my Wi-Fi just died, zero signal 😢', time: null },
        { who: 3, text: 'Just stepped onto the subway, going underground now.', time: null },
        { who: 0, text: 'My laptop just forced a Windows update, stuck at 12%.', time: null },
        { who: 1, text: 'Monday 9:00 AM it is then. Have a great weekend...', time: null },
      ],
    },
  },
];

const USE_CASES_EN = [
  { badge: 'Comedy & Memes', title: 'Viral Reels, TikTok & Shorts Skits', desc: 'Turn landlord, courier, football, or office humor dialogues into punchy 15-second MP4s.' },
  { badge: 'Agencies & Ads', title: 'UGC-Style Performance Ads', desc: 'Boost CTR and watch time with natural customer-brand chat stories instead of stiff banners.' },
  { badge: 'Storytelling', title: 'Texting Story & Thriller Series', desc: 'Build binge-worthy episodic chat dramas with “typing…” indicators and pinned timestamps.' },
  { badge: 'Education', title: 'Language Learning Dialogues', desc: 'Present everyday English or foreign-language phrases at Slow (0.7×) reading speed for learners.' },
  { badge: 'Social Media', title: 'Instagram Carousel Stories', desc: 'Export bubble-safe page-by-page PNGs designed to maximize saves and shares.' },
  { badge: 'E-Commerce & SaaS', title: 'Customer Feedback & FAQ Clips', desc: 'Explain product questions through a lively two-person chat instead of dry text walls.' },
  { badge: 'Podcast & Media', title: 'Episode Teasers & Highlights', desc: 'Visualize the funniest banter from your show as vertical Shorts to drive new subscribers.' },
  { badge: 'Gaming & Communities', title: 'RP Servers & Clan Announcements', desc: 'Script hilarious multi-character scenes for your Discord or gaming crew with up to 30 members.' },
];

const BLOG_POSTS_EN = [
  {
    id: 'short-video-real-numbers',
    cat: 'Data Analysis',
    readTime: '4 min read',
    date: 'Dec 2026',
    title: 'Why Funny Chat Videos Get Millions of Views on YouTube Shorts, TikTok & Reels (Real Numbers)',
    excerpt: 'With YouTube Shorts surpassing 200 billion daily views and TikTok averaging ~35 hours/month per user, short comedy dialogues have become the fastest-growing format.',
    keywords: ['youtube shorts views', 'tiktok comedy stats', 'short-form video economy', 'chat video engagement'],
    paragraphs: [
      'Short-form vertical video now commands over 58% of all time spent on social media and delivers roughly 2.5× higher engagement than long-form formats.',
      'Official disclosures confirm the scale: YouTube Shorts passed 70 billion daily views in March 2024 and surged past 200 billion daily views by mid-2025 (announced by CEO Neal Mohan at Cannes Lions). Meanwhile, DataReportal mobile intelligence shows global Android users spend nearly 35 hours/month on TikTok (~1h 37m/day across ~12 sessions) and ~1h 13m/day on Instagram.',
      'Comedy chat stories win in this feed because they hook viewers in the first 3 seconds with instant curiosity and trigger loopable replays in the 7–15s and 15–30s sweet spots—where TikTok engagement spikes up to 5%–6%.',
      'WpRoll is built around that exact pacing: set reading speed to 1.4× or 2× and watch your dialogue snap into a tight 15–25 second vertical MP4.',
    ],
  },
  {
    id: 'how-to-make-fake-chat-video',
    cat: 'How-To',
    readTime: '3 min read',
    date: 'Dec 2026',
    title: 'How to Make a Fake WhatsApp Chat Video in 1080×1920 Vertical Full HD',
    excerpt: 'Skip dual phones and screen-recording headaches—generate watermark-free MP4s and bubble-safe PNGs directly in your browser.',
    keywords: ['fake whatsapp video maker', 'chat to video generator', '1080x1920 vertical mp4', 'texting story'],
    paragraphs: [
      'Traditionally, making a chat video meant juggling two phones, screen recording, and trimming dead air in a desktop editor. One typo meant starting over.',
      'With WpRoll, you add participants inline, switch speakers with one-click pills (or paste a full script via “Import from Text / AI”), and hit Export MP4. Your browser’s WebCodecs engine renders hardware-accelerated 1080×1920 H.264 MP4s with zero server uploads.',
    ],
  },
  {
    id: 'wproll-use-cases',
    cat: 'Strategy',
    readTime: '4 min read',
    date: 'Dec 2026',
    title: '8 Practical Ways Creators, Agencies & Educators Use WpRoll',
    excerpt: 'Chat interfaces bypass “ad blindness” because viewers instinctively read message bubbles.',
    keywords: ['ugc ad creatives', 'texting story', 'language learning video', 'instagram carousel'],
    paragraphs: [
      'Because people check messaging apps dozens of times a day, a chat bubble immediately lowers viewer resistance compared to polished corporate ads.',
      'Creators use WpRoll for comedy skits and episodic texting stories; agencies build UGC-style testimonial ads; educators craft slow-paced (0.7×) language dialogues; and social media managers export bubble-safe PNGs for high-save Instagram Carousels.',
    ],
  },
];

const FAQS_EN = [
  { cat: 'General', q: '1. What is WpRoll and what does it do?', a: 'WpRoll (Chat to Video Generator) is a browser-based SaaS app that turns 1-on-1 or group chat scripts into 1080×1920 Full HD MP4 videos and page-by-page PNG screenshots.' },
  { cat: 'General', q: '2. What chat types can I create?', a: 'You can create 1-on-1 chats (you + 1 person) or group chats with up to 30 additional participants.' },
  { cat: 'Editor', q: '3. How many people can join a group chat?', a: 'Up to 30 people besides yourself. Each person gets a distinct name color and custom avatar.' },
  { cat: 'Editor', q: '4. How do profile photos work?', a: 'Click any participant’s avatar circle to upload a JPG/PNG. WpRoll automatically crops it to a 256×256 square.' },
  { cat: 'Editor', q: '5. How are message timestamps calculated?', a: 'Time advances automatically by 1 minute every 6 messages. You can also set a custom time on any message to anchor the clock from there.' },
  { cat: 'Editor', q: '6. Can I insert messages in the middle?', a: 'Yes. Hover or tap any bubble in the phone preview and click “+” to insert messages right below it.' },
  { cat: 'Editor', q: '7. Can I undo a deleted message?', a: 'Yes. Deleting a message shows an instant Undo toast at the bottom of the screen.' },
  { cat: 'Editor', q: '8. Can I paste a whole script from ChatGPT?', a: 'Yes! Click “Import from Text / AI” in the workbench, paste lines like “Me: Hi / Alex: Hello”, and WpRoll turns them into bubbles in one click.' },
  { cat: 'Video & Export', q: '9. What export formats are supported?', a: 'Real-time typing MP4 (with “typing…” indicator), smooth finger-scroll MP4, and bubble-safe page PNG screenshots.' },
  { cat: 'Video & Export', q: '10. What resolution are the exports?', a: 'All PNG and MP4 exports are rendered at 1080×1920 vertical Full HD—pixel-matched for Reels, TikTok, and YouTube Shorts.' },
  { cat: 'Video & Export', q: '11. Is there a watermark?', a: 'No. All WpRoll MP4 and PNG exports are 100% watermark-free.' },
  { cat: 'Privacy & Cloud', q: '12. Are my videos uploaded to a server?', a: 'No. Video encoding runs 100% locally in your browser via WebCodecs (AVC/H.264). Only your text/project JSON is synced when signed in with Neon DB.' },
  { cat: 'Privacy & Cloud', q: '13. Can I revisit and edit chats from 5–10 days ago?', a: 'Yes. Your conversation history is saved so you can reopen any past chat, tweak the ending, and re-export.' },
  { cat: 'Growth & SEO', q: '14. How long should a comedy chat video be?', a: 'Industry benchmarks show peak completion and replay rates in the 7–15s and 15–30s range. Use the “Fast” (1.4×) or “Very fast” (2×) reading speed to nail that pacing.' },
  { cat: 'General', q: '15. Can I use exported videos commercially?', a: 'Yes. You own the scripts you write and can publish exports freely on YouTube, TikTok, Instagram, or paid ad campaigns.' },
];

const KW_EN = [
  'wproll', 'chat to video generator', 'fake whatsapp video maker', 'texting story maker',
  '1080x1920 vertical chat video', 'tiktok chat story', 'youtube shorts dialogue video',
  'reels chat skit', 'group chat video generator', 'watermark free chat video',
  'ugc chat ad creative', 'typing indicator video', 'chat screenshot generator',
];

const TR_TEXTS = {};
function captureTrDefaults() {
  if (Object.keys(TR_TEXTS).length) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    TR_TEXTS[el.dataset.i18n] = el.dataset.i18nHtml ? el.innerHTML : el.textContent;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    TR_TEXTS['ph:' + el.dataset.i18nPh] = el.placeholder;
  });
  TR_TEXTS.__title = document.title;
}

function applyLang(lang) {
  captureTrDefaults();
  currentLang = lang === 'en' ? 'en' : 'tr';
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;

  const isEn = currentLang === 'en';
  document.title = isEn ? UI_EN.titleTag : TR_TEXTS.__title;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    const val = isEn ? UI_EN[k] : TR_TEXTS[k];
    if (val == null) return;
    if (el.dataset.i18nHtml) el.innerHTML = val;
    else el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.dataset.i18nPh;
    const val = isEn ? UI_EN[k] : TR_TEXTS['ph:' + k];
    if (val != null) el.placeholder = val;
  });

  document.querySelectorAll('#langSwitch button').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === currentLang));
  });

  // Aktif görünümleri tazele
  if (!$('landing').hidden) {
    window.initShowcase?.(true);
    window.initSeoContent?.();
  }
  if (!$('blog').hidden) window.initBlog?.();
  if (!$('faq').hidden) window.initFaq?.();
  if (!$('editor').hidden) {
    window.renderSpeakerPills?.();
    window.refreshHistoryUI?.();
  }
}

window.getActiveScenarios = () => {
  if (currentLang !== 'en') return SCENARIOS;
  return SCENARIOS_EN.map((s, i) => ({
    ...s,
    project: {
      ...s.project,
      group: { ...s.project.group, photo: SCENARIOS[i]?.project.group.photo || '' },
      people: s.project.people.map((p, pi) => ({
        ...p,
        photo: SCENARIOS[i]?.project.people[pi]?.photo || avatarSvg(p.name.slice(0, 2).toUpperCase(), '#1f7aec'),
      })),
    },
  }));
};
window.getActiveUseCases = () => (currentLang === 'en' ? USE_CASES_EN : USE_CASES);
window.getActiveBlogs = () => (currentLang === 'en' ? BLOG_POSTS_EN : BLOG_POSTS);
window.getActiveFaqs = () => (currentLang === 'en' ? FAQS_EN : FAQS);
window.getActiveKeywords = () => (currentLang === 'en' ? KW_EN : SEO_KEYWORDS);
window.t = (tr, en) => (currentLang === 'en' ? en : tr);

document.addEventListener('DOMContentLoaded', () => {
  const sw = $('langSwitch');
  if (sw) {
    sw.onclick = e => {
      const btn = e.target.closest('button[data-lang]');
      if (btn) applyLang(btn.dataset.lang);
    };
  }
  applyLang(currentLang);
});
