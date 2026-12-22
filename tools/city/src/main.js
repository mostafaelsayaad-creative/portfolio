import { createWorld, END, PAL } from './world.js';
import D from '../data.json';
import RATIO from '../ratios.json';

const $ = s => document.querySelector(s), html = document.documentElement;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
let lang = /[?&]lang=ar/.test(location.search) || store.get('lang') === 'ar' ? 'ar' : 'en';
const L = o => o == null ? '' : typeof o === 'object' && ('en' in o) ? (o[lang] ?? o.en) : o;
const t = k => D.T[lang][k] ?? D.T.en[k] ?? k;
const pad = n => String(n).padStart(2, '0');
const mobile = matchMedia('(hover:none),(max-width:820px)').matches, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const saveData = !!(navigator.connection && navigator.connection.saveData);

/* ---------- words that belong to the game, not to the portfolio ---------- */
const G = {
  en: { title: 'Khor 99', place: 'Dubai Creek, a few updates from now', who: 'Mostafa Elsayaad', role: 'Creative Producer & AI Creative Director', intro: 'You arrive with one sentence. In this city, sentences turn into films.', yours: 'Your sentence', roll: 'Suggest another', enter: 'Enter the city', enterS: 'Enter with sound', classic: 'Classic view', film: 'Film work', loading: 'Building the street', job: 'Main job', jobT: 'Get your sentence rendered', map: 'Map', close: 'Close', sound: 'Sound', open: 'Open', key: 'E', walk: mobile ? 'Swipe up to walk, or hold the button' : 'Scroll or W to walk. S to go back. Click anything that glows.', hold: 'Walk', travel: 'Fast travel', all: 'Everything on this street', eps: 'Episodes out', next: 'Written, waiting', deck: 'Inside the deck', full: 'Open full size', prev: 'Previous', nxt: 'Next', done: 'Job complete', role2: 'Role', status: 'Status', talk: 'Talk to Mostafa', nogl: 'This browser cannot draw the city. The classic view has everything.', stats: 'Character sheet', play: 'Play' },
  ar: { title: 'خور ٩٩', place: 'خور دبي، بعد تحديثات قليلة من الآن', who: 'مصطفى الصياد', role: 'منتج إبداعي ومخرج إبداعي بالذكاء الاصطناعي', intro: 'تصل ومعك جملة واحدة. في هذه المدينة، الجمل تتحوّل إلى أفلام.', yours: 'جملتك', roll: 'اقترح غيرها', enter: 'ادخل المدينة', enterS: 'ادخل مع الصوت', classic: 'العرض التقليدي', film: 'أعمالي المصوّرة', loading: 'نبني الشارع', job: 'المهمة الرئيسية', jobT: 'حوّل جملتك إلى فيلم', map: 'الخريطة', close: 'إغلاق', sound: 'الصوت', open: 'افتح', key: 'E', walk: mobile ? 'اسحب لأعلى لتمشي، أو اضغط الزر مطوّلًا' : 'مرّر أو اضغط W لتمشي، وS للرجوع. انقر على أي شيء يضيء.', hold: 'امشِ', travel: 'تنقّل سريع', all: 'كل ما في هذا الشارع', eps: 'حلقات متاحة الآن', next: 'مكتوبة وتنتظر', deck: 'من داخل العرض', full: 'افتح بالحجم الكامل', prev: 'السابق', nxt: 'التالي', done: 'اكتملت المهمة', role2: 'الدور', status: 'الحالة', talk: 'تحدّث إلى مصطفى', nogl: 'هذا المتصفح لا يستطيع رسم المدينة. كل شيء موجود في العرض التقليدي.', stats: 'بطاقة الشخصية', play: 'شغّل' }
};
const g = k => G[lang][k] ?? G.en[k];
const e2 = (en, ar) => ({ en, ar });

/* ---------- the street, stop by stop ---------- */
const DIST = [
  { id: 'arrival', s: 0, name: e2('ARRIVALS', 'الوصول'), sub: e2('mind the puddles', 'انتبه للبِرَك'), goal: e2('Walk down the street and find the fixer', 'امشِ في الشارع وابحث عن الوسيط'), say: e2('You made it. Mind the puddles, some are deeper than the budget.', 'وصلت أخيرًا. انتبه للبِرَك، بعضها أعمق من الميزانية.') },
  { id: 'fixer', s: 40.2, name: e2('THE FIXER', 'الوسيط'), sub: e2('Mostafa Elsayaad', 'مصطفى الصياد'), goal: e2('Talk to the man with the camera', 'تحدّث إلى صاحب الكاميرا'), say: e2('Fourteen years on real sets. Then the city learned to dream, so I started directing it.', 'أربعة عشر عامًا في مواقع التصوير. ثم تعلّمت المدينة أن تحلم، فبدأت أخرج أحلامها.') },
  { id: 'cinema', s: 54, name: e2('CINEMA ROW', 'شارع السينما'), sub: e2('thirteen films', 'ثلاثة عشر فيلمًا'), goal: e2('Watch what a sentence can become', 'شاهد ما يمكن أن تصبح عليه الجملة'), say: e2('Thirteen films. Each one started as a sentence, same as yours.', 'ثلاثة عشر فيلمًا. كل واحد منها بدأ بجملة، مثل جملتك تمامًا.') },
  { id: 'drama', s: 124, name: e2('DRAMA BLOCK', 'حي الدراما'), sub: e2('seven series, floor to roof', 'سبعة مسلسلات من الأرض إلى السطح'), goal: e2('Pick a tower and meet its characters', 'اختر برجًا وتعرّف إلى شخصياته'), say: e2('Seven series. Nobody on this block sleeps before the next episode.', 'سبعة مسلسلات. لا أحد في هذا الحي ينام قبل الحلقة التالية.') },
  { id: 'reels', s: 184, name: e2('REEL ALLEY', 'زقاق الريلز'), sub: e2('nine by sixteen', 'تسعة في ستة عشر'), goal: e2('Stop one scroll', 'أوقف تمريرة واحدة'), say: e2('Short attention spans live here. I like them, they are honest.', 'هنا يعيش أصحاب الانتباه القصير. أحبّهم، فهم صادقون.') },
  { id: 'posters', s: 202, name: e2('STICK NO BILLS', 'ممنوع اللصق'), sub: e2('key visuals', 'صور رئيسية'), goal: e2('Read the walls', 'اقرأ الجدران'), say: e2('They said stick no bills. So these are key visuals.', 'قالوا ممنوع لصق الإعلانات. لذلك هذه صور رئيسية.') },
  { id: 'workshop', s: 241.5, name: e2('THE WORKSHOP', 'الورشة'), sub: e2('six upgrades, no surgery', 'ست ترقيات بلا جراحة'), goal: e2('Choose an upgrade for your brand', 'اختر ترقية لعلامتك'), say: e2('Six upgrades for your brand. No surgery, very little blinking.', 'ست ترقيات لعلامتك. بلا جراحة، وبلا أضواء تومض كثيرًا.') },
  { id: 'line', s: 261, name: e2('THE LINE', 'خط الإنتاج'), sub: e2('one sentence in, one film out', 'تدخل جملة ويخرج فيلم'), goal: e2('Carry your sentence through six stations', 'مرّر جملتك عبر ست محطات'), say: e2('Six stations. Walk through them, your sentence comes out as a film.', 'ست محطات. امشِ عبرها، وتخرج جملتك فيلمًا.') },
  { id: 'contracts', s: 295, name: e2('CONTRACTS', 'العقود'), sub: e2('four ways to start', 'أربع طرق للبدء'), goal: e2('Pick a contract', 'اختر عقدًا'), say: e2('Four contracts on the board. Pick one, we talk numbers after the brief.', 'أربعة عقود على اللوحة. اختر واحدًا، ونتحدث عن الأرقام بعد الموجز.') },
  { id: 'contact', s: 328, name: e2('LAST CALL', 'النداء الأخير'), sub: e2('karak is on me', 'الكرك على حسابي'), goal: e2('Sit down and hand over your sentence', 'اجلس وسلّم جملتك'), say: e2('Sit. Karak is on me. Now, that sentence of yours.', 'اجلس، الكرك على حسابي. والآن، هات جملتك.') }
];

/* ---------- things you can open ---------- */
const FILMS = D.FILMS.map(f => ({ kind: 'film', id: f.id, client: f.client, title: f.title, line: f.seed, poster: `city/t/${f.id}.webp`, clip: `m/${f.id}.mp4`, src: `m/${f.id}.mp4`, ratio: RATIO[f.id], dur: f.dur, type: f.type }));
const REELS = D.REELS.map(f => ({ kind: 'film', id: f.id, client: f.client, title: f.title, line: f.seed, poster: `city/t/${f.id}.webp`, clip: `m/${f.id}.mp4`, src: `m/${f.id}.mp4`, ratio: RATIO[f.id] }));
const STILLS = D.STILLS.map(([id, c, ti], i) => ({ kind: 'still', i, id, client: c, title: ti, poster: `city/t/${id}.webp`, full: `i/${id}.jpg`, ratio: RATIO[id] }));
const ep = (list, soon) => ({ list: list.map(x => ({ kind: 'film', id: x.id, client: x.client, title: x.title, line: x.seed, n: x.n, poster: `p/${x.id}.jpg`, src: `m/${x.id}.mp4`, ratio: .5625 })), soon: soon || [] });
const T2 = k => ({ en: D.T.en[k], ar: D.T.ar[k] });
const deck = (p, n) => Array.from({ length: n }, (_, i) => `d/${p}-${pad(i + 1)}.jpg`);
const SERIES = [
  { id: 'superstar', color: '#D4AF63', title: e2(`${D.T.en.sbH1} ${D.T.en.sbH2}`, `${D.T.ar.sbH1} ${D.T.ar.sbH2}`), eye: ['sbEye', 'sbPP'], tag: 'sbTag', p: 'sbP', facts: [['15', 'st1'], ['70', 'sbSec'], ['5', 'sbOut'], ['1', 'sbCar']], c2: 'sbC2', note: 'sbNote', eps: ep(D.SB, D.SBSOON), deck: deck('sb', 38), deckT: 'tdDeckB', hook: 'sb-hook', beats: ['sbMh', 'sbMp', D.SBM.map(b => [b[0], b[1], b[2]])] },
  { id: 'tenthousand', color: '#FFA12B', title: T2('tdH'), eye: ['tdEye', 'tdPP'], tag: 'tdTag', p: 'tdP', facts: [['10', 'st1'], ['~2 min', 'st2'], ['2', 'tdOut'], ['5', 'tdFl']], c2: 'tdC2', note: 'tdNote', eps: ep(D.TD, D.TDSOON), deck: deck('td', 38), deckT: 'tdDeckB', hook: 'td-hook', beats: ['tdMh', 'tdMp', D.TDM.map(b => [b[0], b[1], b[2]])], cans: true },
  { id: 'dragonking', color: '#FF6A2B', title: e2(`${D.T.en.ebPre} ${D.T.en.ebH}`, `${D.T.ar.ebPre} ${D.T.ar.ebH}`), eye: ['ebEye'], tag: 'ebTag', p: 'ebP', facts: [['10', 'st1'], ['~60s', 'st2'], [String(D.EB.length), 'eb3'], ['9:16', 'st3']], c2: 'ebC2', eps: ep(D.EB), deck: deck('eb', 21), hook: 'eb-hook', soonText: ['ebSoonN', 'ebSoonT'] },
  { id: 'stormprince', color: '#7FB6FF', title: e2(`${D.T.en.spH} ${D.T.en.spSub}`, `${D.T.ar.spH} ${D.T.ar.spSub}`), eye: ['spEye'], tag: 'spTag', p: 'spP', facts: [['40', 'st1'], ['70s', 'st2'], ['5', 'sp3'], ['9:16', 'st3']], c2: 'spC2', eps: ep(D.STORM), deck: deck('sp', 28), hook: 'sp-hook' },
  { id: 'sixseconds', color: '#FF3355', title: T2('ssH'), eye: ['ssEye'], tag: 'ssTag', p: 'ssP', facts: [['40', 'ss1'], ['60s', 'st2'], ['6', 'ss3'], ['9:16', 'st3']], c2: 'ssC2', eps: ep(D.SIX), deck: deck('ss', 29), hook: 'sixseconds' },
  { id: 'sevenlives', color: '#F4E409', title: T2('slH'), eye: ['slEye'], tag: 'slTag', p: 'slP', sub: 'slLives', facts: [['40', 'st1'], ['60–90s', 'st2'], ['4', 'sl3'], ['9:16', 'st3']], c2: 'slC2', eps: ep(D.SEVEN), deck: deck('sl', 35), hook: 'sevenlives' },
  { id: 'onewish', color: '#2BE4E8', title: T2('oH'), eye: ['oEye'], tag: 'oTag', p: 'oP', facts: [['30', 'st1'], ['60s', 'st2'], ['9:16', 'st3'], ['1', 'st4']], c2: 'c2', eps: ep([{ id: 'onewish', client: T2('oEye'), title: T2('oH'), seed: T2('oTag'), n: T2('oCta') }]), deck: deck('s', 34), hook: 'onewish', gs: 'https://docs.google.com/presentation/d/1mTpRGavv2RpFVtjkdSThhvzeegCCdZfCLZM_e4GEc9Y/view' }
].map(s => ({ ...s, kind: 'series', client: T2(s.eye[0]), line: T2(s.tag), poster: `city/t/${s.hook}.webp`, clip: `m/${s.hook}.mp4`, ratio: .5625 }));
const SERV = D.SERVICES.map((s, i) => ({ kind: 'panel', panel: 'workshop', i, title: s[1], client: DIST[6].name, line: s[2] }));
const STEPS = D.STEPS.map((s, i) => ({ kind: 'panel', panel: 'line', i, title: s[0], client: DIST[7].name, line: s[1] }));
const PACKS = D.PACKS.map((p, i) => ({ kind: 'panel', panel: 'contracts', i, title: p.t, client: p.for, line: p.d }));
const FIXER = { kind: 'panel', panel: 'fixer', title: e2('Mostafa Elsayaad', 'مصطفى الصياد'), client: DIST[1].name, line: e2(D.T.en.aRole, D.T.ar.aRole) };
const CONTACT = { kind: 'panel', panel: 'contact', title: e2(`${D.T.en.ctH1} ${D.T.en.ctH2}`, `${D.T.ar.ctH1} ${D.T.ar.ctH2}`), client: DIST[9].name, line: DIST[9].say };

let sentence = store.get('sentence') || '', pi = 0;
const theSentence = () => sentence ? e2(sentence, sentence) : { en: D.PROMPTS.en[pi], ar: D.PROMPTS.ar[pi] };

/* ---------- static words ---------- */
function words() {
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-g]').forEach(n => { n.textContent = g(n.dataset.g); });
  document.querySelectorAll('[data-gl]').forEach(n => { n.setAttribute('aria-label', g(n.dataset.gl)); });
  $('#lang').textContent = $('#lang2').textContent = lang === 'ar' ? 'English' : 'العربية';
  const f = $('#sent'); f.placeholder = D.PROMPTS[lang][pi]; if (sentence) f.value = sentence;
  rail(); if (cur >= 0) stop(cur, true); mapFill(); if (panelNow) openPanel(...panelNow);
}
function setLang() { lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); if (world) world.setLang(lang); words(); }

/* ---------- the map: one line, ten stops, all of them doors ---------- */
/* stops sit at even steps, the marker stretches between them */
const along = s => { let i = 0; while (i < DIST.length - 2 && s >= DIST[i + 1].s) i++; const a = DIST[i].s, b = DIST[i + 1].s; return (i + Math.min(1, (s - a) / (b - a))) / (DIST.length - 1) * 100; };
function rail() { $('#rail').innerHTML = DIST.map((d, i) => `<button type="button" data-i="${i}" style="inset-inline-start:${(i / (DIST.length - 1) * 100).toFixed(2)}%"><i></i><span>${esc(L(d.name))}</span></button>`).join('') + '<b id="here" aria-hidden="true"></b>'; }
function mapFill() {
  const ent = { fixer: [FIXER], cinema: FILMS, drama: SERIES, reels: REELS, posters: STILLS, workshop: SERV, line: STEPS, contracts: PACKS, contact: [CONTACT] };
  $('#mapBody').innerHTML = '<div>' + DIST.map((d, i) => `<section><h3><button type="button" data-go="${i}">${i + 1}. ${esc(L(d.name))}</button></h3><ul>${(ent[d.id] || []).map((x, k) => `<li><button type="button" data-d="${d.id}" data-k="${k}">${esc(L(x.title))}</button></li>`).join('')}</ul></section>`).join('') + '</div>';
  $('#mapBody').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.go) { close('#map'); travel(+b.dataset.go); } else { close('#map'); act(ent[b.dataset.d][+b.dataset.k]); } };
}

/* ---------- radio: Mostafa talks you down the street ---------- */
let cur = -1, typing = 0; const seen = new Set();
function stop(i, quiet) {
  cur = i; const d = DIST[i]; seen.add(i); $('#goal').textContent = L(d.goal); $('#rail').querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('seen', seen.has(k)); });
  $('#where').textContent = L(d.name); clearInterval(typing); const tx = L(d.say), n = $('#line'); $('#radio').classList.add('on');
  if (quiet || reduce) n.textContent = tx; else { let k = 0; n.textContent = ''; typing = setInterval(() => { k += 1; n.textContent = tx.slice(0, k); if (k % 3 === 0) blip(); if (k >= tx.length) clearInterval(typing); }, 24); }
  clearTimeout(stop.h); stop.h = setTimeout(() => $('#radio').classList.remove('on'), 5200 + tx.length * 40);
}

/* ---------- panels ---------- */
let panelNow = null, last = null, world = null;
const btn = (label, data, cls = '') => `<button type="button" class="b ${cls}" ${data}>${esc(label)}</button>`;
const epCard = (x, k) => `<button type="button" class="ep" data-ep="${k}"><img src="${x.poster}" alt="" loading="lazy" width="180" height="320"><span>${esc(L(x.n))}</span><b>${esc(L(x.title))}</b><em>${esc(L(x.line))}</em></button>`;
const P = {
  fixer: () => [DIST[1].name, `<div class="fx"><img src="city/me-portrait.webp" alt="${esc(g('who'))}" width="900" height="1200"><div><h2>${esc(t('aHi1'))} ${esc(t('aHi2'))}</h2><p class="lead">${esc(t('aRole'))}</p><dl class="stats"><div><dt>${esc(t('f1'))}</dt><dd>14</dd></div><div><dt>${esc(t('f2'))}</dt><dd>40+</dd></div><div><dt>${esc(t('f3'))}</dt><dd>3</dd></div><div><dt>${esc(t('f4'))}</dt><dd>AR / EN</dd></div></dl></div></div><p>${esc(t('a1'))}</p><p>${esc(t('a2'))}</p><p>${esc(t('a3'))}</p><p class="lead">${esc(t('a4a'))} ${esc(t('a4b'))} ${esc(t('a4c'))}</p><p class="brands">${D.BRANDS.map(esc).join(' <i></i> ')}</p><div class="row">${btn(t('aCta'), 'data-p="contact"', 'hot')}${btn(t('cta1'), 'data-go="2"')}</div>`],
  series: id => { const s = SERIES.find(x => x.id === id); return [DIST[3].name, `<p class="tags">${s.eye.map(k => `<span>${esc(t(k))}</span>`).join('')}</p><h2 style="color:${s.color}">${esc(L(s.title))}</h2>${s.sub ? `<p class="lead">${esc(t(s.sub))}</p>` : ''}<p class="lead">${esc(t(s.tag))}</p><p>${esc(t(s.p))}</p><dl class="stats">${s.facts.map(([v, k]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="meta"><b>${esc(t('c1t'))}</b> ${esc(t('c1'))}<br><b>${esc(t('c2t'))}</b> ${esc(t(s.c2))}</p><div class="row">${btn(s.id === 'onewish' ? t('oCta') : t('slCta'), 'data-ep="0"', 'hot')}${btn(t(s.deckT || 'oDeck'), 'data-dk="0"')}</div>${s.note ? `<p class="small">${esc(t(s.note))}</p>` : ''}<h3>${esc(g('eps'))}</h3><div class="eps">${s.eps.list.map(epCard).join('')}</div>${s.eps.soon.length ? `<h3>${esc(g('next'))}</h3><ul class="soon">${s.eps.soon.map(x => `<li><img src="${x.img}" alt="" loading="lazy" width="72" height="128"><div><span>${esc(L(x.n))}</span><b>${esc(L(x.title))}</b><em>${esc(L(x.s))}</em></div></li>`).join('')}</ul>` : ''}${s.soonText ? `<p class="lead">${esc(t(s.soonText[0]))}. ${esc(t(s.soonText[1]))}</p>` : ''}${s.beats ? `<h3>${esc(t(s.beats[0]))}</h3><p>${esc(t(s.beats[1]))}</p><ol class="beats">${s.beats[2].map(b => `<li><span>${esc(b[0])}</span><b>${esc(L(b[1]))}</b><em>${esc(L(b[2]))}</em></li>`).join('')}</ol>` : ''}${s.cans ? `<h3>${esc(t('tdCh'))}</h3><p>${esc(t('tdCp'))}</p><div class="cans">${D.TDCANS.map(c => `<figure><img src="i/td-can-${c[0]}.jpg" alt="${esc(L(c[2]))}" loading="lazy"><figcaption><b>${esc(c[1])}</b><span>${esc(L(c[2]))}</span><em>${esc(L(c[3]))}</em></figcaption></figure>`).join('')}</div>` : ''}<h3>${esc(g('deck'))}</h3><div class="pages">${s.deck.map((p, k) => `<button type="button" data-dk="${k}" aria-label="${k + 1}"><img src="${p}" alt="" loading="lazy" width="240" height="135"></button>`).join('')}</div>`, s]; },
  workshop: () => [DIST[6].name, `<h2>${esc(t('vH'))}</h2><p>${esc(t('vSub'))}</p><ol class="cards">${D.SERVICES.map((s, i) => `<li id="it${i}"><b>${esc(L(s[1]))}</b><p>${esc(L(s[2]))}</p><p class="tags">${L(s[3]).map(x => `<span>${esc(x)}</span>`).join('')}</p></li>`).join('')}</ol><div class="row">${btn(t('nCta'), 'data-p="contact"', 'hot')}</div>`],
  line: () => [DIST[7].name, `<h2>${esc(t('pH'))}</h2><p>${esc(t('pSub'))}</p><ol class="cards num">${D.STEPS.map((s, i) => `<li id="it${i}"><b>${esc(L(s[0]))}</b><p>${esc(L(s[1]))}</p>${[`<div class="doc">${L({ en: D.DOCS.en[0], ar: D.DOCS.ar[0] })}</div>`, `<div class="doc">${L({ en: D.DOCS.en[1], ar: D.DOCS.ar[1] })}</div>`, `<figure><img src="i/rsheet.jpg" alt="" loading="lazy"><figcaption>${esc(t('lbl2'))}</figcaption></figure>`, `<figure><img src="i/r2.jpg" alt="" loading="lazy"><figcaption>${esc(t('lbl3'))}</figcaption></figure>`, `<figure><video src="m/rawaa.mp4" poster="p/rawaa.jpg" muted loop playsinline preload="none" data-auto></video><figcaption>${esc(t('lbl4'))}</figcaption></figure>`, btn(t('watch') + ': ' + L(FILMS[4].title), 'data-film="4"', 'hot')][i]}</li>`).join('')}</ol>`],
  contracts: () => [DIST[8].name, `<h2>${esc(t('kgH'))}</h2><p>${esc(t('kgSub'))}</p><ol class="cards">${D.PACKS.map((p, i) => `<li id="it${i}"><span class="for">${esc(L(p.for))}</span><b>${esc(L(p.t))}</b><p>${esc(L(p.d))}</p><ul>${L(p.li).map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="small">${esc(L(p.time))}</p>${btn(t('nCta'), 'data-p="contact"')}</li>`).join('')}</ol><h3>${esc(t('yEye'))}</h3><p class="lead">${esc(t('q1'))} ${esc(t('q2'))}</p><div class="cmp">${D.COMPARE.map((r, i) => `<div${i ? '' : ' class="h"'}><b>${esc(L(r[0]))}</b><span>${esc(L(r[1]))}</span><span>${esc(L(r[2]))}</span></div>`).join('')}</div><h3>${esc(t('qEye'))}</h3>${D.FAQS.map(q => `<details><summary>${esc(L(q[0]))}</summary><p>${esc(L(q[1]))}</p></details>`).join('')}`],
  contact: () => [DIST[9].name, `<h2>${esc(t('ctH1'))} ${esc(t('ctH2'))}</h2><form id="brief" novalidate><label>${esc(t('fLine'))}<textarea id="bLine" rows="3">${esc(sentence || theSentence()[lang])}</textarea></label><fieldset><legend>${esc(t('fNeed'))}</legend>${D.NEEDS.map(([k, v]) => `<label class="ck"><input type="checkbox" value="${k}" ${k === 'film' ? 'checked' : ''}><span>${esc(L(v))}</span></label>`).join('')}</fieldset><label>${esc(t('fWhen'))}<select id="bWhen">${D.WHENS.map((w, i) => `<option ${i === 1 ? 'selected' : ''}>${esc(L(w))}</option>`).join('')}</select></label><label>${esc(t('fCo'))}<input id="bCo" autocomplete="organization"></label><label>${esc(t('fName'))}<input id="bNm" autocomplete="name"></label><label>${esc(t('fMail'))}<input id="bEm" autocomplete="email"></label></form><h3>${esc(t('oBrief'))}</h3><pre id="bOut"></pre><div class="row"><a class="b hot" id="bWa" target="_blank" rel="noopener">${esc(t('oWa'))}</a><a class="b" id="bMail">${esc(t('oMail'))}</a>${btn(t('oCopy'), 'data-copy')}</div><p class="small">${esc(t('oNote'))}</p><p class="meta"><a href="mailto:${MAIL}">${MAIL}</a><br><a href="https://wa.me/971506479730" target="_blank" rel="noopener">WhatsApp <bdi>+971 50 647 9730</bdi></a></p><p class="small">${esc(t('foot2'))}</p>`]
};
const MAIL = ['mostafa.elsayaad', 'gmail.com'].join('@');
function brief() {
  const v = id => ($(id).value || '').trim(), tb = t('tbd'), needs = [...document.querySelectorAll('#brief input:checked')].map(c => L(D.NEEDS.find(n => n[0] === c.value)[1])).join(' · ') || tb;
  const tx = `${t('briefHead')}\n\n${t('bLine')}: ${v('#bLine') || tb}\n${t('bNeed')}: ${needs}\n${t('bWhen')}: ${$('#bWhen').value}\n${t('bCo')}: ${v('#bCo') || tb}\n${t('bFrom')}: ${[v('#bNm'), v('#bEm')].filter(Boolean).join(' · ') || tb}`;
  $('#bOut').textContent = tx; $('#bWa').href = 'https://wa.me/971506479730?text=' + encodeURIComponent(tx); $('#bMail').href = `mailto:${MAIL}?subject=${encodeURIComponent(t('briefHead'))}&body=${encodeURIComponent(tx)}`; return tx;
}
function openPanel(name, arg, item) {
  const [title, body, s] = P[name](arg); panelNow = [name, arg, item]; const el = $('#panel'); $('#pT').textContent = L(title); const b = $('#pB'); b.innerHTML = body; show('#panel'); b.scrollTop = 0;
  if (name === 'contact') { $('#brief').addEventListener('input', brief); $('#brief').addEventListener('submit', ev => ev.preventDefault()); brief(); }
  if (item != null) { const n = $('#it' + item); if (n) { n.classList.add('hit'); n.scrollIntoView({ block: 'center' }); } }
  b.querySelectorAll('video[data-auto]').forEach(v => { if (!reduce) v.play().catch(() => { }); });
  b.onclick = ev => { const x = ev.target.closest('button'); if (!x) return; const d = x.dataset; if (d.ep != null) play(s.eps.list, +d.ep); else if (d.dk != null) pages(s.deck, +d.dk, L(s.title), s.gs); else if (d.film != null) play(FILMS, +d.film); else if (d.p) { close('#panel'); travel(9); openPanel(d.p); } else if (d.go) { close('#panel'); travel(+d.go); } else if ('copy' in d) { const tx = brief(); const ok = () => { x.textContent = t('copied'); setTimeout(() => { x.textContent = t('oCopy'); }, 2000); }; (navigator.clipboard ? navigator.clipboard.writeText(tx) : Promise.reject()).then(ok, () => { const r = document.createRange(); r.selectNodeContents($('#bOut')); const se = getSelection(); se.removeAllRanges(); se.addRange(r); x.textContent = t('copyFail'); }); } };
}
/* one player for films, one viewer for pictures and deck pages */
let list = [], li = 0, mode = 'v';
function play(l, i) { list = l; li = i; mode = 'v'; view(); }
function pages(l, i, title, gs) { list = l.map(src => ({ full: src, title })); list.gs = gs; li = i; mode = 'i'; view(); }
function view() {
  const x = list[li], st = $('#vS'); st.innerHTML = '';
  if (mode === 'v') { const v = document.createElement('video'); v.controls = true; v.playsInline = true; v.autoplay = true; v.src = x.src; v.poster = x.poster; st.append(v); v.play().catch(() => { }); v.onended = () => { if (li + 1 < list.length && x.n) { li++; view(); } }; }
  else { const im = document.createElement('img'); im.src = x.full; im.alt = L(x.title); st.append(im); }
  $('#vC').textContent = x.client ? L(x.client) : ''; $('#vT').textContent = L(x.title); $('#vL').textContent = x.line ? L(x.line) : ''; $('#vN').textContent = list.length > 1 ? `${li + 1} / ${list.length}` : ''; $('#vP').hidden = $('#vX').hidden = list.length < 2; $('#vG').hidden = !(mode === 'i' && list.gs); if (list.gs) { $('#vG').href = list.gs; $('#vG').textContent = t('dkGs'); }
  show('#view');
}
const step = d => { li = (li + d + list.length) % list.length; view(); };

const stack = [];
function show(id) { const el = $(id); if (!el.open) { if (!stack.length) last = document.activeElement; el.showModal(); stack.push(id); blip(220); } if (world) { world.stopVideos(); world.pause(true); } }
function close(id) { const el = $(id); if (el.open) el.close(); }
['#panel', '#view', '#map'].forEach(id => { const el = $(id); el.addEventListener('close', () => { const i = stack.indexOf(id); if (i >= 0) stack.splice(i, 1); if (id === '#view') $('#vS').innerHTML = ''; if (id === '#panel') { panelNow = null; $('#pB').innerHTML = ''; } if (!stack.length) { if (world) { world.pause(false); world.resumeVideos(); } if (last && last.focus) last.focus({ preventScroll: true }); } }); el.addEventListener('click', ev => { if (ev.target === el) close(id); }); el.querySelector('.x').onclick = () => close(id); });
$('#vP').onclick = () => step(-1); $('#vX').onclick = () => step(1);

/* ---------- what happens when you touch something ---------- */
function act(it) {
  if (!it) return; if (it.kind === 'film') { const l = FILMS.includes(it) ? FILMS : REELS.includes(it) ? REELS : [it]; play(l, l.indexOf(it)); } else if (it.kind === 'still') { list = STILLS; li = it.i; mode = 'i'; view(); } else if (it.kind === 'series') openPanel('series', it.id); else openPanel(it.panel, null, it.i);
}
function travel(i) { const d = DIST[i]; if (!world) return; const far = Math.abs(d.s - world.S.s) > 40; if (far) { document.body.classList.remove('cut'); void document.body.offsetWidth; document.body.classList.add('cut'); zap(); } world.go(d.s); }

/* ---------- sound: rain, a low hum, footsteps. Off until you ask ---------- */
let ac = null, out = null, on = false, foot = 0;
function audio(v) {
  on = v; $('#snd').setAttribute('aria-pressed', v); if (v && !ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination); const n = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = .97 * b + .03 * w; d[i] = w * .35 + b * 2.2; }
    const r = ac.createBufferSource(); r.buffer = n; r.loop = true; const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 700; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500; const rg = ac.createGain(); rg.gain.value = .11; r.connect(hp).connect(lp).connect(rg).connect(out); r.start();
    [[55, 'sawtooth', .035], [55.35, 'sawtooth', .035], [82.4, 'triangle', .05], [110.2, 'sine', .04]].forEach(([f, ty, a], i) => { const o = ac.createOscillator(); o.type = ty; o.frequency.value = f; const gn = ac.createGain(); gn.gain.value = a; const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 240; const lf = ac.createOscillator(); lf.frequency.value = .05 + i * .021; const lg = ac.createGain(); lg.gain.value = 110; lf.connect(lg).connect(fl.frequency); lf.start(); o.connect(fl).connect(gn).connect(out); o.start(); });
  }
  if (ac) { ac.resume(); out.gain.cancelScheduledValues(ac.currentTime); out.gain.linearRampToValueAtTime(v ? .8 : 0, ac.currentTime + .6); }
}
function tone(f, d, a, ty = 'square') { if (!on || !ac) return; const o = ac.createOscillator(), q = ac.createGain(); o.type = ty; o.frequency.value = f; q.gain.setValueAtTime(a, ac.currentTime); q.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(q).connect(out); o.start(); o.stop(ac.currentTime + d); }
const blip = (f = 640) => tone(f + Math.random() * 60, .05, .018); const zap = () => { tone(90, .35, .09, 'sawtooth'); tone(1800, .12, .03); }; const thud = () => tone(68 + Math.random() * 14, .09, .13, 'sine');

/* ---------- start ---------- */
const isLow = mobile || (navigator.hardwareConcurrency || 8) <= 4 && !/[?&]hq/.test(location.search);
function hoverUI(it, b) { const el = $('#scan'); if (!it || !b) { el.classList.remove('on'); return; } el.classList.add('on'); const m = 10, x = Math.max(6, b.x - m), y = Math.max(6, b.y - m), w = Math.min(innerWidth - x - 6, b.w + m * 2), h = Math.min(innerHeight - y - 6, b.h + m * 2); el.style.transform = `translate(${x}px,${y}px)`; el.style.width = w + 'px'; el.style.height = h + 'px'; if (el._it !== it || el._l !== lang) { el._it = it; el._l = lang; $('#scT').textContent = L(it.title); $('#scC').textContent = L(it.client); } el.classList.toggle('below', y < 74); }
let tickN = 0, near = null;
function boot() {
  try {
    world = createWorld($('#gl'), { base: '', low: isLow, reduce, saveData, lang, sentence: theSentence, start: 0, adapt: !/[?&]hq/.test(location.search), items: { dist: DIST, films: FILMS, reels: REELS, stills: STILLS, series: SERIES, services: SERV, steps: STEPS, packs: PACKS, fixer: FIXER, contact: CONTACT }, onProgress: (a, b) => { $('#bar').style.transform = `scaleX(${a / b})`; if (a >= b) ready(); }, onHover: hoverUI,
      onTick(s, v, dt) {
        $('#here').style.insetInlineStart = along(s).toFixed(2) + '%'; foot += Math.abs(v) * dt; if (foot > 1.35) { foot = 0; thud(); }
        let i = 0; DIST.forEach((d, k) => { if (s >= d.s - 3) i = k; }); if (i !== cur && document.body.classList.contains('in')) stop(i);
        if (tickN % 5 === 0 && !mobile) look();
        if (++tickN % 9 === 0) { if (mobile && !stack.length) { near = world.ahead(); world.hover(near); } const it = $('#scan').classList.contains('on') ? $('#scan')._it : null; const D2 = ['fixer', 'workshop', 'line', 'contracts', 'contact'].includes(DIST[i].id) ? DIST[i].id : null; const p = $('#use'); p.hidden = !(D2 || (mobile && it)); if (!p.hidden) { p._a = mobile && it ? () => act(it) : () => openPanel(D2); $('#useT').textContent = mobile && it && it !== FIXER ? (it.kind === 'film' ? g('play') : g('open')) + ': ' + L(it.title) : i === 1 ? g('talk') : g('open') + ': ' + L(DIST[i].name); } }
      } });
  } catch (err) { console.error(err); document.body.classList.add('nogl'); $('#msg').textContent = g('nogl'); return; }
  window.__city = { world, travel, act, SERIES, FILMS, items: { fixer: FIXER, workshop: SERV[0], line: STEPS[0], contracts: PACKS[0], contact: CONTACT, still: STILLS[3] } };
}
let isReady = false; function ready() { if (isReady) return; isReady = true; document.body.classList.add('ready'); $('#go').disabled = $('#goS').disabled = false; const m = +(/[?&]at=(\d+)/.exec(location.search) || [])[1]; if (!isNaN(m)) { enter(false); world.S.s = m; } }
function enter(snd) { sentence = $('#sent').value.trim(); store.set('sentence', sentence); world.redraw(); if (snd) audio(true); document.body.classList.add('in'); $('#start').setAttribute('inert', ''); $('#hud').removeAttribute('inert'); world.start(); world.G.glitch = reduce ? 0 : 1; zap(); $('#gl').focus({ preventScroll: true }); setTimeout(() => document.body.classList.add('hint'), 1200); setTimeout(() => document.body.classList.remove('hint'), 9000); }
$('#go').onclick = () => enter(false); $('#goS').onclick = () => enter(true); $('#startF').addEventListener('submit', ev => { ev.preventDefault(); if (isReady) enter(false); });
$('#rollB').onclick = () => { pi = (pi + 1) % D.PROMPTS.en.length; $('#sent').value = ''; $('#sent').placeholder = D.PROMPTS[lang][pi]; };
$('#lang').onclick = $('#lang2').onclick = setLang; $('#snd').onclick = () => audio(!on); $('#mapB').onclick = () => show('#map'); $('#use').onclick = () => $('#use')._a && $('#use')._a();
$('#rail').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) travel(+b.dataset.i); });

/* moving */
const inCity = () => document.body.classList.contains('in') && !stack.length;
addEventListener('wheel', ev => { if (!inCity() || !world) return; world.S.to = null; world.S.v += Math.max(-140, Math.min(140, ev.deltaY)) * .02; document.body.classList.remove('hint'); }, { passive: true });
addEventListener('keydown', ev => { if (!inCity() || /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return; const k = ev.code; if (k === 'KeyW' || k === 'ArrowUp') { world.S.walk = 1; world.S.to = null; ev.preventDefault(); } else if (k === 'KeyS' || k === 'ArrowDown') { world.S.walk = -1; world.S.to = null; ev.preventDefault(); } else if (k === 'KeyA') world.S.ty = .7; else if (k === 'KeyD') world.S.ty = -.7; else if (k.startsWith('Shift')) world.S.run = true; else if (k === 'KeyM') show('#map'); else if (k === 'KeyE') { const h = $('#scan'); if (h.classList.contains('on')) act(h._it); else if (!$('#use').hidden) $('#use').click(); } else if (/^Digit\d$/.test(k)) travel((+k.slice(5) + 9) % 10); });
addEventListener('keyup', ev => { if (!world) return; const k = ev.code; if (/KeyW|KeyS|ArrowUp|ArrowDown/.test(k)) world.S.walk = 0; if (/KeyA|KeyD/.test(k)) world.S.ty = 0; if (k.startsWith('Shift')) world.S.run = false; });
document.addEventListener('keydown', ev => { if ($('#view').open) { const r = lang === 'ar' ? -1 : 1; if (ev.key === 'ArrowRight') step(r); if (ev.key === 'ArrowLeft') step(-r); } });
const gl = $('#gl'); let dn = null, mouse = null;
/* the street keeps moving under a still mouse, so what it points at is checked all the time */
function look() { if (!mouse || !inCity()) return; const m = world.pick(...mouse); world.hover(m); gl.style.cursor = m ? 'pointer' : ''; }
gl.addEventListener('pointerleave', () => { mouse = null; if (world && !mobile) world.hover(null); });
gl.addEventListener('pointerdown', ev => { dn = { x: ev.clientX, y: ev.clientY, lx: ev.clientX, ly: ev.clientY, m: 0, t: performance.now() }; if (ev.pointerType !== 'mouse') gl.setPointerCapture(ev.pointerId); });
gl.addEventListener('pointermove', ev => { if (!world || !inCity()) return; if (ev.pointerType === 'mouse') { world.S.ty = -(ev.clientX / innerWidth - .5) * .62; world.S.tp = -(ev.clientY / innerHeight - .5) * .3; mouse = [ev.clientX, ev.clientY]; look(); } else if (dn) { const dy = dn.ly - ev.clientY, dx = ev.clientX - dn.lx; dn.m += Math.abs(dx) + Math.abs(dy); world.S.to = null; world.S.v = Math.max(-9, Math.min(9, world.S.v + dy * .05)); world.S.ty = Math.max(-.8, Math.min(.8, world.S.ty + dx * .0035)); dn.lx = ev.clientX; dn.ly = ev.clientY; document.body.classList.remove('hint'); } });
gl.addEventListener('pointerup', ev => { if (!world || !dn || !inCity()) { dn = null; return; } if (Math.hypot(ev.clientX - dn.x, ev.clientY - dn.y) < 9 && dn.m < 24) { const m = world.pick(ev.clientX, ev.clientY); if (m) act(m.userData.it); } if (ev.pointerType !== 'mouse') setTimeout(() => { if (!dn) world.S.ty *= .35; }, 500); dn = null; });
const wb = $('#walk'); ['pointerdown'].forEach(n => wb.addEventListener(n, ev => { ev.preventDefault(); if (world) { world.S.walk = 1; world.S.to = null; document.body.classList.remove('hint'); } })); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => wb.addEventListener(n, () => { if (world) world.S.walk = 0; }));
document.addEventListener('visibilitychange', () => { if (world) { if (document.hidden) { world.stopVideos(); if (ac && on) ac.suspend(); } else if (!stack.length) { world.resumeVideos(); if (ac && on) ac.resume(); } } });

if (mobile) document.body.classList.add('touch');
words();
Promise.race([Promise.all(['700 80px "Chakra Petch"', '700 80px "Changa"'].map(f => document.fonts.load(f, f.includes('Changa') ? 'خور' : 'Khor'))), new Promise(r => setTimeout(r, 3500))]).then(boot);
