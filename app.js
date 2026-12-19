// প্রতিদিনের ইমাম/আলেমের জীবনী — তারিখ অনুযায়ী নিজে থেকে বদলায়
const biographies = [
  { name: "শায়খ আব্দুর রহমান আস-সুদাইস", meta: "মসজিদুল হারামের প্রধান ইমাম ও খতিব", study: "রিয়াদে শরিয়াহ বিষয়ে পড়াশোনা করেছেন এবং উচ্চতর ডিগ্রি অর্জন করেছেন। ছোট বয়স থেকেই কুরআন হিফজ ও তিলাওয়াতে অসাধারণ ছিলেন।", lesson: "ছোট বয়সে হিফজ + নিয়মিত তিলাওয়াতের অভ্যাসই বড় ইমাম হওয়ার ভিত্তি।" },
  { name: "শায়খ মাহের আল-মুআইক্লি", meta: "মসজিদুল হারামের ইমাম", study: "মক্কায় পড়াশোনা ও শিক্ষকতা করেছেন; কুরআন ও শরিয়াহতে উচ্চশিক্ষা নিয়েছেন।", lesson: "শিক্ষকতা করতে করতে নিজের জ্ঞান আরও গভীর হয়।" },
  { name: "শায়খ বান্দার বালিলা", meta: "মসজিদুল হারামের ইমাম", study: "মক্কায় জন্ম ও পড়াশোনা; উম্মুল কুরা বিশ্ববিদ্যালয়ে শরিয়াহ পড়েছেন বলে পরিচিত।", lesson: "নিজের শহরের বিশ্ববিদ্যালয় থেকেও বিশ্বমানের আলেম হওয়া যায়।" },
  { name: "শায়খ ইয়াসির আদ-দোসারি", meta: "মসজিদুল হারামের ইমাম", study: "রিয়াদে শরিয়াহ পড়েছেন এবং কুরআনের তিলাওয়াতে বিশেষ খ্যাতি অর্জন করেছেন।", lesson: "সুন্দর তিলাওয়াতের পেছনে থাকে বছরের পর বছর অনুশীলন।" },
  { name: "শায়খ আব্দুল্লাহ আল-জুহানি", meta: "মসজিদুল হারামের ইমাম", study: "মদিনায় পড়াশোনা করেছেন; মদিনা বিশ্ববিদ্যালয়ের পরিবেশে বেড়ে উঠেছেন।", lesson: "মদিনার পরিবেশ ও সঙ্গ মানুষকে গড়ে তোলে।" },
  { name: "শায়খ মিশারি রাশিদ আল-আফাসি", meta: "কুয়েতের বিখ্যাত ক্বারী", study: "মদিনা বিশ্ববিদ্যালয়ে কুরআন ও ইসলামী শিক্ষা পড়েছেন।", lesson: "মদিনা বিশ্ববিদ্যালয়ের ছাত্র হয়েও সারা বিশ্বে তিলাওয়াত পৌঁছে দেওয়া যায়।" },
  { name: "শায়খ উসামা খাইয়াত", meta: "মসজিদুল হারামের ইমাম ও খতিব", study: "মক্কায় পড়াশোনা করেছেন এবং দীর্ঘদিন খুতবা ও শিক্ষকতায় নিয়োজিত।", lesson: "ধারাবাহিকতা ও ধৈর্যই দীর্ঘ খেদমতের রহস্য।" },
  { name: "শায়খ সালেহ বিন হুমাইদ", meta: "মসজিদুল হারামের ইমাম", study: "মক্কায় শরিয়াহতে উচ্চশিক্ষা নিয়েছেন; ফিকহে বিশেষজ্ঞ হিসেবে পরিচিত।", lesson: "কুরআনের পাশাপাশি ফিকহ গভীরভাবে শিখতে হয়।" },
  { name: "শায়খ সালাহ আল-বুদাইর", meta: "মসজিদে নববীর ইমাম", study: "মদিনায় পড়াশোনা ও ইমামতি করেছেন; আবেগময় তিলাওয়াতের জন্য পরিচিত।", lesson: "তিলাওয়াতে খুশু (মনোযোগ) আসে অর্থ বুঝে পড়লে।" },
  { name: "শায়খ আহমদ আল-হুযাইফি", meta: "মসজিদে নববীর ইমাম", study: "মদিনার আলেম পরিবারে বেড়ে উঠেছেন এবং সেখানেই পড়াশোনা করেছেন।", lesson: "পরিবারের দ্বীনি পরিবেশ সন্তানের সবচেয়ে বড় সম্পদ।" },
  { name: "শায়খ বদর আত-তুর্কি", meta: "মসজিদুল হারামের ইমাম", study: "সৌদি আরবে শরিয়াহ ও কুরআনে পড়াশোনা করেছেন; তারাবির ইমাম হিসেবে পরিচিত।", lesson: "রমজানের তারাবি হাফেজদের জন্য বড় মঞ্চ।" },
  { name: "শায়খ আব্দুল্লাহ আল-বুআইজান", meta: "মসজিদে নববীর ইমাম", study: "সৌদি আরবে ইসলামী শিক্ষায় পড়াশোনা করেছেন এবং মদিনায় ইমামতি করছেন।", lesson: "নিয়মিত মেহনত করলে আল্লাহ মর্যাদা দেন।" }
];

let bioIndex = Math.floor(Date.now() / 86400000) % biographies.length;
const bioCard = document.getElementById('bioCard');
const bioCount = document.getElementById('bioCount');

function renderBio() {
  const b = biographies[bioIndex];
  bioCard.innerHTML =
    '<div class="bio-avatar" aria-hidden="true">🕌</div>' +
    '<div><h3 class="bio-name">' + b.name + '</h3>' +
    '<p class="bio-meta">' + b.meta + '</p>' +
    '<p><strong>কোথায় পড়াশোনা করেছেন:</strong> ' + b.study + '</p>' +
    '<p><strong>মুসাবের জন্য শিক্ষা:</strong> ' + b.lesson + '</p></div>';
  bioCount.textContent = (bioIndex + 1) + ' / ' + biographies.length;
}
document.getElementById('bioPrev').addEventListener('click', () => {
  bioIndex = (bioIndex - 1 + biographies.length) % biographies.length; renderBio();
});
document.getElementById('bioNext').addEventListener('click', () => {
  bioIndex = (bioIndex + 1) % biographies.length; renderBio();
});
renderBio();

// মোবাইল মেনু
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// খোঁজ (search/filter) — কার্ড ও টেবিলের সারি ফিল্টার করে
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim();
  document.querySelectorAll('.card, tbody tr').forEach(el => {
    el.classList.toggle('hidden-by-search', q !== '' && !el.textContent.includes(q));
  });
});

// ===== লাইভ সালাত ট্র্যাকার (ঢাকা সবার আগে, আহলে হাদীস সময়সূচী — school=0) =====
const bnDigits = s => String(s).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const hijriMonthsBn = { Muharram:'মুহাররম', Safar:'সফর', 'Rabiʻ I':'রবিউল আউয়াল', 'Rabiʻ II':'রবিউস সানি', 'Jumada I':'জুমাদাল উলা', 'Jumada II':'জুমাদাস সানি', Rajab:'রজব', 'Shaʻban':'শাবান', Ramadan:'রমজান', Shawwal:'শাওয়াল', 'Dhuʻl-Qiʻdah':'জিলকদ', 'Dhuʻl-Hijjah':'জিলহজ' };
const bnMonths = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const bnDays = { Sunday:'রবিবার', Monday:'সোমবার', Tuesday:'মঙ্গলবার', Wednesday:'বুধবার', Thursday:'বৃহস্পতিবার', Friday:'শুক্রবার', Saturday:'শনিবার' };

function partsInTz(tz, date) {
  const p = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour12: false, weekday:'long', day:'numeric', month:'numeric', year:'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit' })
    .formatToParts(date).forEach(x => { p[x.type] = x.value; });
  p.hour = Number(p.hour) % 24; p.minute = Number(p.minute); p.second = Number(p.second);
  return p;
}
function hijriInTz(tz, date) {
  try {
    const p = {};
    new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: tz, day:'numeric', month:'long', year:'numeric' })
      .formatToParts(date).forEach(x => { p[x.type] = x.value; });
    const m = hijriMonthsBn[p.month] || p.month;
    return bnDigits(p.day) + ' ' + m + ' ' + bnDigits(p.year) + ' হিজরি';
  } catch (e) { return 'হিজরি তারিখ পাওয়া যাচ্ছে না'; }
}
function fmt12(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return bnDigits(h12) + ':' + bnDigits(String(m).padStart(2, '0'));
}
const toMin = hhmm => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

const CITIES = {
  dhaka:   { tz:'Asia/Dhaka',  url:'https://api.aladhan.com/v1/timingsByCity?city=Dhaka&country=Bangladesh&method=1&school=0' },
  makkah:  { tz:'Asia/Riyadh', url:'https://api.aladhan.com/v1/timingsByCity?city=Makkah&country=Saudi%20Arabia&method=4&school=0' },
  madinah: { tz:'Asia/Riyadh', url:'https://api.aladhan.com/v1/timingsByCity?city=Madinah&country=Saudi%20Arabia&method=4&school=0' }
};
const prayerState = {}; // city -> { list:[{key,name,time}], fetchedDay }

async function fetchPrayers(city) {
  const cfg = CITIES[city];
  try {
    const res = await fetch(cfg.url);
    if (!res.ok) throw new Error('api');
    const data = await res.json();
    const t = data.data.timings;
    const clean = v => String(v).slice(0, 5);
    const list = [
      { key:'Fajr', name:'ফজর', time:clean(t.Fajr) },
      { key:'Sunrise', name:'সূর্যোদয়', time:clean(t.Sunrise) },
      { key:'Dhuhr', name:'যোহর', time:clean(t.Dhuhr) },
      { key:'Asr', name:'আসর', time:clean(t.Asr) },
      { key:'Maghrib', name:'মাগরিব', time:clean(t.Maghrib) },
      { key:'Isha', name:'এশা', time:clean(t.Isha) }
    ];
    prayerState[city] = { list, day: partsInTz(cfg.tz, new Date()).day, error:false };
  } catch (e) {
    prayerState[city] = { list:null, day:null, error:true };
  }
  renderPrayers(city);
}

function nextAndCurrent(city) {
  const st = prayerState[city];
  if (!st || !st.list) return null;
  const now = partsInTz(CITIES[city].tz, new Date());
  const nowSec = now.hour * 3600 + now.minute * 60 + now.second;
  const salats = st.list.filter(x => x.key !== 'Sunrise');
  let next = null, current = null;
  for (const s of salats) {
    const sec = toMin(s.time) * 60;
    if (sec > nowSec && !next) next = { ...s, inSec: sec - nowSec };
    if (sec <= nowSec) current = s;
  }
  if (!next) { const f = salats[0]; next = { ...f, inSec: toMin(f.time) * 60 + 86400 - nowSec }; }
  if (!current) current = salats[salats.length - 1];
  return { next, current };
}
function countdownText(sec) {
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  return bnDigits(h) + ' ঘণ্টা ' + bnDigits(String(m).padStart(2,'0')) + ' মিনিট ' + bnDigits(String(s).padStart(2,'0')) + ' সেকেন্ড';
}
function waktoHtml(city) {
  const st = prayerState[city];
  if (!st) return '<p class="loading-note">সালাতের সময় লোড হচ্ছে…</p>';
  if (st.error || !st.list) return '<p class="loading-note">সালাতের সময় এখন পাওয়া যাচ্ছে না — ইন্টারনেট সংযোগ দেখে পেজ রিফ্রেশ করুন। বানানো সময় দেখানো হয় না।</p>';
  const nc = nextAndCurrent(city);
  return st.list.map(s => {
    const cls = nc && s.key === nc.current.key ? ' current' : (nc && s.key === nc.next.key ? ' next' : '');
    return '<div class="wakto' + cls + '"><span class="w-name">' + s.name + '</span><span class="w-time">' + fmt12(s.time) + '</span></div>';
  }).join('');
}
function nextHtml(city) {
  const st = prayerState[city];
  if (!st) return 'পরবর্তী ওয়াক্তের হিসাব লোড হচ্ছে…';
  if (st.error || !st.list) return 'পরবর্তী ওয়াক্তের হিসাব এখন পাওয়া যাচ্ছে না।';
  const nc = nextAndCurrent(city);
  return '⏳ পরবর্তী ওয়াক্ত: <strong>' + nc.next.name + '</strong> — ' + fmt12(nc.next.time) +
         ' · বাকি <span class="countdown">' + countdownText(nc.next.inSec) + '</span>';
}
function renderPrayers(city) {
  if (city === 'dhaka') {
    document.getElementById('dhakaWakto').innerHTML = waktoHtml('dhaka');
    document.getElementById('dhakaNext').innerHTML = nextHtml('dhaka');
  }
  const card = document.querySelector('.live-city[data-city="' + city + '"]');
  if (card) {
    card.querySelector('[data-wakto]').innerHTML = waktoHtml(city);
    card.querySelector('[data-next]').innerHTML = nextHtml(city);
  }
}
function tickClocks() {
  const now = new Date();
  for (const city of Object.keys(CITIES)) {
    const tz = CITIES[city].tz, p = partsInTz(tz, now);
    const h12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
    const clock = bnDigits(h12) + ':' + bnDigits(String(p.minute).padStart(2,'0')) + ':' + bnDigits(String(p.second).padStart(2,'0')) +
                  ' ' + (p.hour < 12 ? 'সকাল' : (p.hour < 18 ? 'বিকেল' : 'রাত'));
    const greg = (bnDays[p.weekday] || p.weekday) + ', ' + bnDigits(p.day) + ' ' + bnMonths[Number(p.month) - 1] + ' ' + bnDigits(p.year);
    const hijri = hijriInTz(tz, now);
    if (city === 'dhaka') {
      document.getElementById('dhakaClock').textContent = clock;
      document.getElementById('dhakaGregorian').textContent = greg;
      document.getElementById('dhakaHijri').textContent = hijri;
    }
    const card = document.querySelector('.live-city[data-city="' + city + '"]');
    if (card) {
      card.querySelector('[data-clock]').textContent = clock;
      card.querySelector('[data-gregorian]').textContent = greg;
      card.querySelector('[data-hijri]').textContent = hijri;
    }
    // দিন বদলালে নতুন ওয়াক্ত আনো; না হলে শুধু countdown/highlight হালনাগাদ
    const st = prayerState[city];
    if (st && st.list && st.day !== p.day) fetchPrayers(city);
    else if (st) renderPrayers(city);
  }
}
Object.keys(CITIES).forEach(fetchPrayers);
tickClocks();
setInterval(tickClocks, 1000);

// ===== আপডেট লগ — প্রতিদিনের এজেন্ট নতুন entry সবার উপরে যোগ করবে =====
// নতুন আপডেট যোগের নিয়ম: এই array-র শুরুতে { date, tag, items:[...] } বসাও।
// tag: 'যাচাই করা' (অফিসিয়াল সূত্র) অথবা 'Lead — যাচাই বাকি' (গ্রুপ/কমিউনিটি)।
const updateLog = [
  { date: '১৯ ডিসেম্বর ২০২৬', tag: 'যাচাই করা', items: [
    'আজ শনিবার ১৯ ডিসেম্বর ২০২৬ (১০ রজব ১৪৪৮ হিজরি) — আজ নতুন বড় যাচাই করা ভর্তি/বৃত্তির উইন্ডো খোলেনি। Study in Saudi অফিসিয়াল সাইটে (studyinsaudi.sa, ১৯ ডিসেম্বর ২০২৬ যাচাই) দ্বিতীয় সেমিস্টার ২০২৬-এর টাইমলাইন: ছাত্র ভিসার প্রক্রিয়া শুরু ২৭ ডিসেম্বর, সেমিস্টার শুরু ১০ জানুয়ারি; ২০২৭/২০২৭–২৮ আন্তর্জাতিক বৃত্তির নতুন আবেদন উইন্ডো সেখানে ঘোষণা হয়নি। মদিনা ইসলামী বিশ্ববিদ্যালয়ের অফিসিয়াল হোমপেজেও (iu.edu.sa, সর্বশেষ খবর ১৭ ডিসেম্বর ২০২৬) নতুন বৃত্তি উইন্ডোর ঘোষণা পাওয়া যায়নি।',
    'হারামাইন ইমাম সূচি: বর্তমান সূচি ১৩–১৯ ডিসেম্বর ২০২৬ আজ শেষ হচ্ছে; পরের সপ্তাহের (২০–২৬ ডিসেম্বর) তারিখসহ অফিসিয়াল সূচি আজ পর্যন্ত প্রকাশ হয়নি — অফিসিয়াল prh.gov.sa পেজে তারিখ ছাড়া সাপ্তাহিক ট্যাব আছে, মুয়াজ্জিনের তালিকাও সেখানে তারিখ ছাড়া; তাই তারিখসহ সূচি বানানো হয়নি। আগামী শুক্রবার ২৫ ডিসেম্বর জুমার খতিবদের ঘোষণাও পাওয়া যায়নি। রমজান ২০২৭ তারাবি/তাহাজ্জুদ ইমাম তালিকা এখনো অফিসিয়ালি প্রকাশ হয়নি।',
    'বাংলাদেশ হজ পোর্টাল (hajj.gov.bd, ১৯ ডিসেম্বর ২০২৬ যাচাই): হোমপেজে চূড়ান্ত নিবন্ধনের সময় বাড়ানোর নতুন বিজ্ঞপ্তি দেখা যায়নি; হেল্পলাইন ১৬১৩৬। জামিয়া সালাফিয়া, আল-জামি‘আহ আস-সালাফিয়্যাহ, দারুল হুদা, মাদরাসাতুল হাদীস, মাদরাসা মুহাম্মদিয়া আরাবিয়ার ১৮–১৯ ডিসেম্বরের নতুন ভর্তি খবর পাওয়া যায়নি; দারুল হুদার মদিনা মু‘আদালা আজও স্বাধীন অফিসিয়াল সূত্রে যাচাই হয়নি। কুরআন প্রতিযোগিতা বা বাংলাদেশি শিক্ষার্থীদের নতুন বৃত্তি পাওয়ার ১৮–১৯ ডিসেম্বরের প্রকাশিত খবরও পাওয়া যায়নি।',
    'আজকের ইমাম জীবনী (সাইটের rotation): শায়খ বদর আত-তুর্কি, মসজিদুল হারামের ইমাম — সৌদি আরবে শরিয়াহ ও কুরআনে পড়াশোনা করেছেন, তারাবির ইমাম হিসেবে পরিচিত; শিক্ষা: রমজানের তারাবি হাফেজদের জন্য বড় মঞ্চ। মুসাবের (বয়স প্রায় ১ বছর ৮ মাস) আজকের ছোট কাজ: ৫ মিনিট সূরা আল-ইখলাসের তিলাওয়াত শোনা ও ‘আল্লাহু আকবার’ বলা অনুশীলন। ঢাকার আজকের আহলে হাদীস ওয়াক্ত: ফজর ৫:১৪, যোহর ১১:৫৫, আসর ২:৫৬ (একটাই), মাগরিব ৫:১৬, এশা ৬:৩৬।'
  ] },
  { date: '১৯ ডিসেম্বর ২০২৬', tag: 'Lead — যাচাই বাকি', items: [
    'মাধ্যমিক সূত্র Haramain.Live-এ শুধু রবিবার ২০ ডিসেম্বর ২০২৬-এর ইমাম তালিকা দেখা গেছে (মক্কা: ফজর সালেহ বিন হুমাইদ, যোহর উসামা খাইয়াত, আসর ওয়ালিদ আশ-শামসান, মাগরিব মাহের আল-মুআইক্লি, এশা বান্দার বালিলা; মদিনা: ফজর খালিদ আল-মুহান্না, যোহর আব্দুল্লাহ আল-কারাফি, আসর আব্দুল্লাহ আল-বুআইজান, মাগরিব আহমদ আল-হুযাইফি, এশা মুহাম্মদ বারহাজি) — এটি অফিসিয়াল ঘোষণা নয়, ২১–২৬ ডিসেম্বরের তালিকাও পাওয়া যায়নি; অফিসিয়াল সূচি এলে মিলিয়ে নেওয়া হবে।'
  ] },
  { date: '১৮ ডিসেম্বর ২০২৬', tag: 'যাচাই করা', items: [
    'আজ শুক্রবার ১৮ ডিসেম্বর ২০২৬ (৯ রজব ১৪৪৮ হিজরি) হারামাইনে জুমার খুতবা: মসজিদুল হারামে শায়খ ড. সালেহ বিন আব্দুল্লাহ বিন হুমাইদ এবং মসজিদে নববীতে শায়খ ড. আলী বিন আব্দুর রহমান আল-হুযাইফি ইমাম ও খতিব থাকবেন — হারামাইন ধর্মবিষয়ক প্রেসিডেন্সির ঘোষণা ১৬ ডিসেম্বর ২০২৬ একাধিক আরবি সংবাদমাধ্যমে প্রকাশিত (alkifahnews.com, tafaol.sa)। সাপ্তাহিক ওয়াক্তের ইমাম সূচি ১৩–১৯ ডিসেম্বর ২০২৬ আগের মতোই; মুয়াজ্জিনের দৈনিক সূচি অফিসিয়ালি পাওয়া যায়নি, বানানো হয়নি।',
    'দুবাই আন্তর্জাতিক কুরআন অ্যাওয়ার্ড (অফিসিয়াল সাইট quran.gov.ae, ১৮ ডিসেম্বর ২০২৬ যাচাই): বর্তমান আসরের আবেদন ও প্রাথমিক বাছাই শেষ; পরের ধাপ সবচেয়ে সুন্দর তিলাওয়াতের ভোট ৮–১৬ ফেব্রুয়ারি ২০২৭, পুরস্কার বিতরণী রমজানের দ্বিতীয় সপ্তাহে। ক্যাটাগরি: ১৬+ পুরুষ পূর্ণ হিফজ ও ১৬-এর নিচে ছেলে-মেয়ে তিলাওয়াত। মুসাবের জন্য ভবিষ্যৎ লক্ষ্য হিসেবে নোট করা হলো।',
    'আজ নতুন বড় ভর্তি/বৃত্তির উইন্ডো খোলেনি: মদিনা বিশ্ববিদ্যালয় / Study in Saudi পরের রাউন্ড এখনো ঘোষণা হয়নি (শেষ রাউন্ড ১৯ এপ্রিল–২১ মে ২০২৬, SPA ও মাধ্যমিক গাইড); রমজান ২০২৭ (সম্ভাব্য ৮ ফেব্রুয়ারি ২০২৭, চাঁদ দেখা সাপেক্ষে) তারাবির ইমাম তালিকা এখনো অফিসিয়ালি প্রকাশ হয়নি। আল-জামি‘আহ আস-সালাফিয়্যাহ ভর্তি আবেদন ৩০ ডিসেম্বর ২০২৬ পর্যন্ত চলছে (আগের যাচাই করা তথ্য)।',
    'আজকের ইমাম জীবনী (সাইটের rotation): শায়খ আহমদ আল-হুযাইফি, মসজিদে নববীর ইমাম — মদিনার আলেম পরিবারে বেড়ে উঠেছেন, বাবা শায়খ আলী আল-হুযাইফি আজ মসজিদে নববীতে জুমার খতিব; শিক্ষা: পরিবারের দ্বীনি পরিবেশ সন্তানের সবচেয়ে বড় সম্পদ। মুসাবের আজকের ছোট কাজ: জুমার দিন ৫ মিনিট সূরা আল-কাহফের তিলাওয়াত শোনা ও একসাথে ‘বিসমিল্লাহ’ বলা অনুশীলন।'
  ] },
  { date: '১৮ ডিসেম্বর ২০২৬', tag: 'Lead — যাচাই বাকি', items: [
    'হজ ২০২৭: চূড়ান্ত নিবন্ধনের বর্ধিত শেষ তারিখ ছিল গতকাল ১৭ ডিসেম্বর ২০২৬ (ধর্মবিষয়ক মন্ত্রণালয়ের ১৩ ডিসেম্বরের বিজ্ঞপ্তি উদ্ধৃত করে একাধিক সংবাদ) — আজ নতুন করে সময় বাড়ানোর অফিসিয়াল বিজ্ঞপ্তি পাওয়া যায়নি; কারো বাকি থাকলে hajj.gov.bd / হেল্পলাইন ১৬১৩৬-এ যাচাই করুন, এজেন্টকে টাকা দেবেন না। দারুল হুদার মদিনা মু‘আদালা আজও স্বাধীন অফিসিয়াল সূত্রে যাচাই হয়নি।'
  ] },
  { date: '১৭ ডিসেম্বর ২০২৬', tag: 'যাচাই করা', items: [
    'মাদরাসাতুল হুদা আল-ইসলামিয়্যাহ আস-সালাফিয়্যাহ, ঠাকুরগাঁও (প্রতিষ্ঠানের নিজস্ব ওয়েবসাইট madrasatulhuda.com, ১৭ ডিসেম্বর ২০২৬ যাচাই): ২০২৭ শিক্ষাবর্ষে শিশু থেকে দাওরায়ে হাদীস ও নূরানী-হিফজ বিভাগে আবাসিক/অনাবাসিক ভর্তি চলছে; ফরম পূরণ ১–২৫ ডিসেম্বর ২০২৬, ভর্তি পরীক্ষা ২৬ ডিসেম্বর ২০২৬ শনিবার সকাল ৯টা, ভর্তি ১–৩ জানুয়ারি ২০২৭ (বিলম্ব ফিসহ ৫ জানুয়ারি)। সাইটে ফি: অনাবাসিক ভর্তি (জানুয়ারির বেতনসহ) শিশু–৪র্থ ৩,৯০০ টাকা, ৫ম–কুল্লিয়া ৪,০০০ টাকা, পরের মাস থেকে ৮০০ টাকা; আবাসিক ৬,৬০০–৬,৭৫০ টাকা, পরের মাস থেকে ৩,৫০০ টাকা। মুসাবের বয়স এখন প্রায় ১ বছর ৮ মাস — এখন ভর্তি নয়, ভবিষ্যতের রেফারেন্স; থাকা-খাওয়ার মান সরেজমিনে যাচাই বাকি।',
    'আজ নতুন বড় যাচাই করা ভর্তি/বৃত্তির উইন্ডো খোলেনি: মদিনা বিশ্ববিদ্যালয় / Study in Saudi ২০২৭–২৮ উইন্ডো এখনো ঘোষণা হয়েছে বলে যাচাই করা সূত্রে পাওয়া যায়নি; রমজান ২০২৭-এর তারাবি/তাহাজ্জুদ ইমাম তালিকাও এখনো অফিসিয়ালি প্রকাশ হয়নি (রমজান সম্ভাব্য শুরু ৮ ফেব্রুয়ারি ২০২৭, চাঁদ দেখা সাপেক্ষে — মাধ্যমিক গাইড)। হারামাইন ইমাম সূচি ১৩–১৯ ডিসেম্বর ২০২৬ আগের মতোই আছে; মুয়াজ্জিনের দৈনিক সূচি অফিসিয়ালি পাওয়া যায়নি, বানানো হয়নি।',
    'আজকের ইমাম জীবনী (সাইটের rotation): শায়খ সালাহ আল-বুদাইর, মসজিদে নববীর ইমাম — মদিনায় পড়াশোনা ও ইমামতি করেছেন; শিক্ষা: তিলাওয়াতে খুশু আসে অর্থ বুঝে পড়লে। মুসাবের আজকের ছোট কাজ: ঘুমানোর আগে ৫ মিনিট সূরা আল-ফাতিহা শোনা ও একসাথে ‘আলহামদুলিল্লাহ’ বলা।'
  ] },
  { date: '১৭ ডিসেম্বর ২০২৬', tag: 'Lead — যাচাই বাকি', items: [
    'হজ ২০২৭: আজ ১৭ ডিসেম্বর ২০২৬ চূড়ান্ত নিবন্ধনের বর্ধিত শেষ দিন বলে একাধিক সংবাদ/মাধ্যমিক সূত্রে এসেছে (ধর্মবিষয়ক মন্ত্রণালয়ের ১৩ ডিসেম্বরের বিজ্ঞপ্তি উদ্ধৃত) — আজ hajj.gov.bd পোর্টালের হোমপেজে সরাসরি সেই বিজ্ঞপ্তি পড়া যায়নি, তাই টাকা দেওয়ার আগে পোর্টাল/হেল্পলাইন ১৬১৩৬-এ মিলিয়ে নিন। এটি শুধু প্রাথমিক নিবন্ধন করা হজযাত্রীদের জন্য, নতুন নিবন্ধন নয়।',
    'Nusuk: ডিসেম্বর ২০২৬-এ Direct Umrah প্যাকেজে ফ্লাইট রিজার্ভেশনসহ সেবা যোগ হয়েছে বলে Gulf News-এর বরাতে মাধ্যমিক গাইডে এসেছে — অফিসিয়াল Nusuk/মন্ত্রণালয়ের বিজ্ঞপ্তি আজ সরাসরি যাচাই হয়নি, প্যাকেজ কেনার আগে nusuk.sa-তে মিলিয়ে নিন। দারুল হুদার মদিনা মু‘আদালা আজও স্বাধীন অফিসিয়াল সূত্রে যাচাই হয়নি।'
  ] },
  { date: '১৬ ডিসেম্বর ২০২৬', tag: 'যাচাই করা', items: [
    'আল-জামি‘আহ আস-সালাফিয়্যাহ (শায়খ আব্দুর রাজ্জাক বিন ইউসুফ) ভর্তি: অফিসিয়াল নির্দেশিকা অনুযায়ী অনলাইন আবেদন ১–৩০ ডিসেম্বর ২০২৬, ভর্তি পরীক্ষা ১ জানুয়ারি ২০২৭ সকাল ৯টা, আবেদন ফি ৩০০ টাকা (৭২ ঘণ্টার মধ্যে)। আবাসিক সর্বনিম্ন বয়স ৯ বছর, অনাবাসিক ৬ বছর — মুসাবের বয়স এখন প্রায় ১ বছর ৮ মাস, তাই এখন ভর্তি নয়, ভবিষ্যতের রেফারেন্স। সূত্র: jamiahsalafiyah.com/admission_instruction (১৬ ডিসেম্বর ২০২৬ যাচাই)।',
    'হারামাইন ইমাম সূচি ১৩–১৯ ডিসেম্বর ২০২৬ সাইটে আগের মতোই আছে (মক্কা: ফজর মাহের আল-মুআইক্লি, যোহর উসামা খাইয়াত, আসর সালেহ বিন হুমাইদ, মাগরিব বান্দার বালিলা, এশা ওয়ালিদ আশ-শামসান; মদিনা: ফজর আব্দুল্লাহ আল-বুআইজান, যোহর সালাহ আল-বুদাইর, আসর খালিদ আল-মুহান্না, মাগরিব আহমদ আল-হুযাইফি, এশা আব্দুল্লাহ আল-কারাফি) — দুটি মাধ্যমিক সূত্রে মিলেছে, অফিসিয়াল হারামাইন পেজে আজ সরাসরি পাওয়া যায়নি; মুয়াজ্জিনের দৈনিক সূচি অফিসিয়ালি পাওয়া যায়নি, বানানো হয়নি।',
    'মদিনা বিশ্ববিদ্যালয় / Study in Saudi: ২০২৭–২৮ নতুন আবেদন উইন্ডো এখনো ঘোষণা হয়েছে বলে যাচাই করা সূত্রে পাওয়া যায়নি (শেষ যাচাই ৫–১৫ ডিসেম্বর ২০২৬, মাধ্যমিক গাইড)। রমজান ২০২৭ তারাবির ইমাম তালিকাও এখনো অফিসিয়ালি প্রকাশ হয়নি।'
  ] },
  { date: '১৬ ডিসেম্বর ২০২৬', tag: 'Lead — যাচাই বাকি', items: [
    'হজ ২০২৭: সংবাদে (TBS, ১৩ ডিসেম্বর ২০২৬, PID হ্যান্ডআউট উদ্ধৃত) বলা হয়েছে চূড়ান্ত নিবন্ধনের সময় ১৭ ডিসেম্বর ২০২৬ পর্যন্ত বাড়ানো হয়েছে — অফিসিয়াল hajj.gov.bd বিজ্ঞপ্তি আজ সরাসরি পড়া যায়নি, তাই টাকা দেওয়ার আগে পোর্টালে মিলিয়ে নিন।',
    'দারুল হুদা ইসলামী কমপ্লেক্স, বাঘা: ৯ ডিসেম্বর ২০২৬ এক শিক্ষার্থীর বিদ্যুৎস্পৃষ্টে মৃত্যুর খবর দুটি পত্রিকায় এসেছে (আজকের পত্রিকা, যায়যায়দিন) — পরিবেশ/নিরাপত্তা যাচাইয়ের সময় সরেজমিনে খোঁজ নেওয়া জরুরি; প্রতিষ্ঠানের বক্তব্য ও তদন্তের ফল যাচাই বাকি। দারুল হুদার মদিনা মু‘আদালা আজও স্বাধীন অফিসিয়াল সূত্রে যাচাই হয়নি।'
  ] },
  { date: '১৫ ডিসেম্বর ২০২৬', tag: 'যাচাই করা', items: [
    'সালাত ট্র্যাকার আপডেট: এখন শুধু আহলে হাদীস সময়সূচী অনুযায়ী ঢাকার ওয়াক্ত দেখানো হয় — আসর একটাই, countdown ও চলমান ওয়াক্তও একই সূচী অনুযায়ী।'
  ] },
  { date: '১৫ ডিসেম্বর ২০২৬', tag: 'Lead — যাচাই বাকি', items: [
    'মাদ্রাসার মান অংশে ২টি নতুন প্রতিষ্ঠান যোগ: আল-জামি‘আহ আস-সালাফিয়্যাহ (শায়খ আব্দুর রাজ্জাক বিন ইউসুফ; তথ্য: nirf.org.bd) ও দারুল হুদা ইসলামী কমপ্লেক্স, বাঘা, রাজশাহী (ড. মুযাফফর বিন মুহসিন; তথ্য: muzaffarbinmohsin.com) — দুটোই আহলে হাদিস/সালাফি ধারার, থাকা-খাওয়া সরেজমিনে যাচাই বাকি।'
  ] },
  { date: '১৫ ডিসেম্বর ২০২৬', tag: 'যাচাই করা', items: [
    'লাইভ সালাত ট্র্যাকার চালু: ঢাকার ওয়াক্ত সবার আগে, মক্কা-মদিনার লাইভ ঘড়ি, হিজরি তারিখ ও পরবর্তী ওয়াক্তের countdown — Aladhan API থেকে সরাসরি।',
    'নতুন অংশ যোগ: হজ ও উমরাহ সেবা চার্ট (বাংলাদেশ + সৌদি), বয়স অনুযায়ী কারিকুলাম, বাংলাদেশের মাদ্রাসার মান যাচাই তালিকা।',
    'প্ল্যাটফর্ম লাইভ: musab-madinah-platform.vercel.app — ছবিসহ বাংলা ডিজাইনে সাজানো হয়েছে।'
  ] }
];
(function renderLog() {
  const el = document.getElementById('updateLogList');
  el.innerHTML = updateLog.map(e =>
    '<article class="log-entry"><span class="log-date">' + e.date + '</span>' +
    '<span class="log-tag' + (e.tag.indexOf('Lead') === 0 ? ' lead' : '') + '">' + e.tag + '</span>' +
    '<ul>' + e.items.map(i => '<li>' + i + '</li>').join('') + '</ul></article>'
  ).join('');
  if (updateLog.length) {
    document.querySelectorAll('.last-update-date').forEach(x => { x.textContent = updateLog[0].date; });
  }
})();
