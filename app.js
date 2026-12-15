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
