(() => {
const D = window.D, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], html = document.documentElement;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let lang = html.lang === 'ar' ? 'ar' : 'en';
const L = o => o == null ? '' : typeof o === 'object' && 'en' in o ? (o[lang] ?? o.en) : o, t = k => D.T[lang][k] ?? D.T.en[k] ?? k, T2 = k => ({ en: D.T.en[k], ar: D.T.ar[k] });
const touch = matchMedia('(hover:none)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, thrift = !!(navigator.connection && navigator.connection.saveData);
const G = {
  en: { nmF: 'Films', nmS: 'Series', nmR: 'Shorts', nmK: 'Stills', onmind: 'On my mind', more: 'Show all 31', less: 'Show fewer', skip: 'Skip to the films', who: 'Mostafa Elsayaad', sound: 'Watch with sound', wSub: touch ? 'The line that started it sits beside each film. Tap to watch with sound.' : 'The line that started it sits beside each film. Click to watch with sound.', serH: 'Seven series. Pick a lead.', serP: 'Micro-dramas written, designed and directed with AI. Choose one to open its file: episodes, story and deck.', kSub: 'Key visuals for cars, shoes and one very early race. Open any of them full size.', close: 'Close', prev: 'Previous', next: 'Next', eps: 'Episodes', deck: 'Deck pages', cans: 'The five cans', all: 'All' },
  ar: { nmF: 'أفلام', nmS: 'مسلسلات', nmR: 'قصيرة', nmK: 'صور', onmind: 'ما يدور في رأسي', more: 'اعرض الصور الـ31', less: 'اعرض أقل', skip: 'انتقل إلى الأفلام', who: 'مصطفى الصياد', sound: 'شاهد بالصوت', wSub: touch ? 'السطر الذي بدأ منه كل فيلم مكتوب بجانبه. اضغط لتشاهده بالصوت.' : 'السطر الذي بدأ منه كل فيلم مكتوب بجانبه. انقر لتشاهده بالصوت.', serH: 'سبعة مسلسلات. اختر البطل.', serP: 'دراما قصيرة مكتوبة ومصمّمة ومُخرجة بالذكاء الاصطناعي. اختر واحدًا ليفتح ملفه: الحلقات والقصة والعرض.', kSub: 'صور رئيسية لسيارات وأحذية وسباق مبكر جدًا. افتح أيًا منها بالحجم الكامل.', close: 'إغلاق', prev: 'السابق', next: 'التالي', eps: 'الحلقات', deck: 'صفحات العرض', cans: 'العلب الخمس', all: 'الكل' }
};
const g = k => G[lang][k] ?? G.en[k], two = n => String(n).padStart(2, '0');
const TABS = [['films', { en: 'Films', ar: 'الأفلام' }], ['series', { en: 'Series', ar: 'المسلسلات' }], ['shorts', { en: 'Shorts', ar: 'القصيرة' }], ['stills', { en: 'Key visuals', ar: 'الصور الرئيسية' }], ['about', T2('nAbout')], ['services', T2('nServices')], ['process', T2('nProcess')], ['packages', T2('nPackages')], ['contact', T2('ctEye')]];

/* ---------- the work ---------- */
const film = f => ({ id: f.id, client: f.client, title: f.title, line: f.seed, r: D.R[f.id], poster: `x/t/${f.id}.webp`, clip: `x/c/${f.id}.mp4?v=3`, src: `m/${f.id}.mp4`, cat: f.cat });
const FILMS = D.FILMS.map(f => ({ ...film(f), poster: `x/p/${f.id}.webp?v=3` })), SHORTS = D.REELS.map(film);
const STILLS = D.STILLS.map(([id, c, ti, w, h]) => ({ id, client: c, title: ti, r: w / h, poster: `x/t/${id}.webp`, full: `i/${id}.jpg` }));
const eps = l => l.map(x => ({ id: x.id, client: x.client, title: x.title, line: x.seed, n: x.n, poster: `p/${x.id}.jpg`, src: `m/${x.id}.mp4` })), deck = (p, n) => Array.from({ length: n }, (_, i) => `d/${p}-${two(i + 1)}.jpg`), mix = (a, b, s = ' ') => ({ en: D.T.en[a] + s + D.T.en[b], ar: D.T.ar[a] + s + D.T.ar[b] });
const SERIES = [
  { id: 'superstar', col: '#E0BC72', title: mix('sbH1', 'sbH2'), eye: ['sbEye', 'sbPP'], tag: 'sbTag', p: 'sbP', facts: [['15', 'st1'], ['70', 'sbSec'], ['5', 'sbOut'], ['1', 'sbCar']], c2: 'sbC2', note: 'sbNote', eps: eps(D.SB), soon: D.SBSOON, deck: deck('sb', 38), hook: 'sb-hook', beats: ['sbMh', 'sbMp', D.SBM] },
  { id: 'tenthousand', col: '#FFB25A', title: T2('tdH'), eye: ['tdEye', 'tdPP'], tag: 'tdTag', p: 'tdP', facts: [['10', 'st1'], ['~2 min', 'st2'], ['2', 'tdOut'], ['5', 'tdFl']], c2: 'tdC2', note: 'tdNote', eps: eps(D.TD), soon: D.TDSOON, deck: deck('td', 38), hook: 'td-hook', beats: ['tdMh', 'tdMp', D.TDM], cans: 1 },
  { id: 'dragonking', col: '#FF8A4F', title: mix('ebPre', 'ebH'), eye: ['ebEye'], tag: 'ebTag', p: 'ebP', facts: [['10', 'st1'], ['~60s', 'st2'], [String(D.EB.length), 'eb3'], ['9:16', 'st3']], c2: 'ebC2', eps: eps(D.EB), deck: deck('eb', 21), hook: 'eb-hook', later: ['ebSoonN', 'ebSoonT'] },
  { id: 'stormprince', col: '#9CC6FF', title: mix('spH', 'spSub'), eye: ['spEye'], tag: 'spTag', p: 'spP', facts: [['40', 'st1'], ['70s', 'st2'], ['5', 'sp3'], ['9:16', 'st3']], c2: 'spC2', eps: eps(D.STORM), deck: deck('sp', 28), hook: 'sp-hook' },
  { id: 'sixseconds', col: '#FF7088', title: T2('ssH'), eye: ['ssEye'], tag: 'ssTag', p: 'ssP', facts: [['40', 'ss1'], ['60s', 'st2'], ['6', 'ss3'], ['9:16', 'st3']], c2: 'ssC2', eps: eps(D.SIX), deck: deck('ss', 29), hook: 'sixseconds' },
  { id: 'sevenlives', col: '#F2D65C', title: T2('slH'), eye: ['slEye'], sub: 'slLives', tag: 'slTag', p: 'slP', facts: [['40', 'st1'], ['60–90s', 'st2'], ['4', 'sl3'], ['9:16', 'st3']], c2: 'slC2', eps: eps(D.SEVEN), deck: deck('sl', 35), hook: 'sevenlives' },
  { id: 'onewish', col: '#E9C98B', title: T2('oH'), eye: ['oEye'], tag: 'oTag', p: 'oP', facts: [['30', 'st1'], ['60s', 'st2'], ['9:16', 'st3'], ['1', 'st4']], c2: 'c2', eps: [{ id: 'onewish', client: T2('oEye'), title: T2('oH'), line: T2('oTag'), n: T2('oCta'), poster: 'p/onewish.jpg', src: 'm/onewish.mp4' }], deck: deck('s', 34), hook: 'onewish', gs: 'https://docs.google.com/presentation/d/1mTpRGavv2RpFVtjkdSThhvzeegCCdZfCLZM_e4GEc9Y/view' }
];
const CATS = [['all', null], ['auto', { en: 'Automotive', ar: 'سيارات' }], ['sport', { en: 'Sport', ar: 'رياضة' }], ['heritage', { en: 'Heritage', ar: 'تراث' }], ['edu', { en: 'Education', ar: 'تعليم' }]];
const SHOW = ['d/td-08.jpg', 'i/rsheet.jpg', 'i/n11.jpg', 'x/c/qafila169.mp4', 'd/sb-04.jpg', 'd/sp-01.jpg'];
let all = false;
const LISTS = { wFilms: FILMS, wShorts: SHORTS, wStills: STILLS };

/* ---------- walls: rows that always fill the width, in the original order ---------- */
let cat = 'all';
const shown = id => id === 'wShorts' && cat !== 'all' ? SHORTS.filter(x => x.cat === cat) : LISTS[id];
function rows(list, W, want, gap) { // least squared distance from the wanted height
  const n = list.length, best = [0], from = [0], cap = want * 1.75;
  for (let j = 1; j <= n; j++) { best[j] = 1e18; let sum = 0; for (let i = j; i >= 1; i--) { sum += list[i - 1].r; const h = (W - gap * (j - i)) / sum; if (h < want * .42) break; const d = h > cap ? (h - want) * 9 : h - want, c = best[i - 1] + d * d; if (c < best[j]) { best[j] = c; from[j] = i - 1; } } }
  const o = []; for (let j = n; j > 0; j = from[j]) o.unshift([from[j], j]); return o;
}
const tile = (id, x, st = '', w = 640, h = 360, extra = '') => `<button type="button" class="w" data-l="${id}" data-i="${LISTS[id].indexOf(x)}"${st ? ` style="${st}"` : ''}><span class="pic" style="aspect-ratio:${x.r}"><img src="${x.poster}" alt="" loading="lazy" decoding="async" width="${w}" height="${h}">${x.line ? '<span class="ret"></span>' : ''}</span><span class="cap"><em>${esc(L(x.client))}</em><strong>${esc(L(x.title))}</strong>${extra}</span></button>`;
/* films: one lead, then a short row, so the eye always has somewhere to rest */
const ORDER = [['lead', ['nahool']], ['r5', ['mainchar', 'mission', 'familyhall', 'doux', 'rarespawn']], ['lead flip', ['qafila169']], ['r3', ['suadwomen', 'anthem', 'adcb']], ['lead', ['loveena']], ['r2', ['raffa', 'rawaa']], ['r3', ['horses', 'skechers', 'ladies']]];
function films() { $('#wFilms').innerHTML = ORDER.map(([c, ids]) => `<div class="fr ${c}">${ids.map(i => { const x = FILMS.find(f => f.id === i); return tile('wFilms', x, '', 640, Math.round(640 / x.r), `<span class="line">${esc(L(x.line))}</span>`); }).join('')}</div>`).join(''); }
function rail() { const l = shown('wShorts'); $('#wShorts').innerHTML = l.map(x => tile('wShorts', x, '', 360, 640, `<span class="line">${esc(L(x.line))}</span>`)).join(''); $('#wShorts').scrollLeft = 0; count(); }
const dir = () => lang === 'ar' ? -1 : 1;
function count() { const r = $('#wShorts'), b = r.children[0]; if (!b) return; const step = b.offsetWidth + 24, a = Math.round(Math.abs(r.scrollLeft) / step), v = Math.max(1, Math.round((r.clientWidth + 24) / step)), n = r.children.length; $('#rN').textContent = v >= n ? `${n}` : `${a + 1}\u2013${Math.min(n, a + v)} / ${n}`; $('#rP').disabled = a <= 0; $('#rX').disabled = a + v >= n; }
const slide = d => { const r = $('#wShorts'); r.scrollBy({ left: d * dir() * Math.max(200, r.clientWidth * .8), behavior: calm ? 'auto' : 'smooth' }); };
$('#rP').onclick = () => slide(-1); $('#rX').onclick = () => slide(1); { let q; $('#wShorts').addEventListener('scroll', () => { cancelAnimationFrame(q); q = requestAnimationFrame(count); }, { passive: true }); }
function wall(id) {
  if (id === 'wFilms') return films(); if (id === 'wShorts') return rail();
  const el = $('#' + id), small = innerWidth <= 900, full = shown(id), W = Math.floor(el.clientWidth), gap = small ? 10 : 22, want = small ? 210 : 330; let rs = rows(full, W, want, gap); const cutAt = all ? full.length : (small ? 6 : 9), keep = []; for (const r of rs) { if (!all && r[1] > cutAt && keep.length) break; keep.push(r); }
  el.style.gap = gap + 'px'; let o = '';
  keep.forEach(([a, b]) => { const part = full.slice(a, b), sum = part.reduce((s, x) => s + x.r, 0), h = Math.min((W - gap * (b - a - 1)) / sum, want * 1.75); let left = W - gap * (b - a - 1); part.forEach((x, k) => { const w = k === part.length - 1 && h < want * 1.75 ? left : Math.floor(h * x.r); left -= w; o += `<button type="button" class="w" data-l="${id}" data-i="${LISTS[id].indexOf(x)}" style="width:${w}px"><span class="pic" style="height:${Math.round(h)}px"><img src="${x.poster}" alt="" loading="lazy" decoding="async" width="${w}" height="${Math.round(h)}"></span><span class="cap"><em>${esc(L(x.client))}</em><strong>${esc(L(x.title))}</strong></span></button>`; }); });
  el.innerHTML = o; el.dataset.w = W; $('#more').textContent = g(all ? 'less' : 'more'); $('#more').setAttribute('aria-expanded', all);
}
$('#more').onclick = () => { all = !all; wall('wStills'); if (!all) $('#stills').scrollIntoView(); };

/* ---------- one preview at a time ---------- */
const pv = document.createElement('video'); pv.muted = true; pv.loop = true; pv.playsInline = true; pv.preload = 'auto'; let live = null;
function scan(b) {
  if (b === live) return; if (live) { live.classList.remove('on'); pv.pause(); } live = b; if (!b) { pv.remove(); return; }
  const x = LISTS[b.dataset.l][+b.dataset.i]; if (!x.clip) return;
  b.classList.add('on'); if (calm || thrift) return; pv.style.opacity = 0; pv.src = x.clip; const pic = b.querySelector('.pic'); pic.insertBefore(pv, pic.children[1]); pv.onplaying = () => { pv.style.opacity = 1; }; pv.play().catch(() => {});
}
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('.w'); if (b) scan(b); else if (live) scan(null); });
document.addEventListener('focusin', e => { const b = e.target.closest('.w'); if (b && b.matches(':focus-visible')) scan(b); });
document.addEventListener('pointermove', e => { if (!live || e.pointerType !== 'mouse') return; const k = live.querySelector('.ret'), r = live.querySelector('.pic').getBoundingClientRect(); if (k) k.style.transform = `translate(${Math.max(48, Math.min(r.width - 48, e.clientX - r.left))}px,${Math.max(48, Math.min(r.height - 48, e.clientY - r.top))}px)`; }, { passive: true });
if (touch) { let q = 0; const near = () => { q = 0; let best = null, bd = innerHeight * .3; $$('#wFilms .w,#wShorts .w').forEach(b => { const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const d = Math.abs(r.top + r.height / 2 - innerHeight * .5) + (Math.abs(r.left + r.width / 2 - innerWidth / 2)) * .12; if (d < bd) { bd = d; best = b; } }); scan(best); }; let h; addEventListener('scroll', () => { clearTimeout(h); h = setTimeout(near, 160); }, { passive: true }); }

/* ---------- opening screen ---------- */
const MINE = { ...film(D.MINE), r: 16 / 9, poster: 'x/p/myfilm.webp?v=3', clip: 'x/c/myfilm.mp4?v=3', src: '../media/film/the-guy-who-figures-it-out.mp4?v=4' };
const PICK = [MINE, ...['nahool', 'qafila169', 'rawaa', 'anthem', 'skechers'].map(i => FILMS.find(f => f.id === i))], sv = $('#scV'); let pi = 0, seen = true;
function pick(i, by) {
  pi = (i + PICK.length) % PICK.length; const x = PICK[pi], s = $('#screen'); s.classList.remove('on', 'sw'); void s.offsetWidth; if (i !== 0 || by) s.classList.add('sw'); $('#scP').src = x.poster; $('#scP').alt = L(x.title); $('#scC').textContent = L(x.client); $('#scT').textContent = L(x.title); $('#scS').textContent = L(x.line);
  $('#picks').innerHTML = PICK.map((p, k) => `<button type="button" data-k="${k}" aria-pressed="${k === pi}">${k === pi ? '<i></i>' : ''}${esc(L(p.title))}</button>`).join(''); if (by && innerWidth <= 900) { const b = $('#picks').children[pi]; $('#picks').scrollTo({ left: b.offsetLeft - 20, behavior: 'smooth' }); }
  if (calm || thrift) return; sv.src = x.clip; sv.onplaying = () => s.classList.add('on'); if (seen) sv.play().catch(() => {});
}
sv.ontimeupdate = () => { const i = $('#picks i'); if (i && sv.duration) i.style.transform = `scaleX(${sv.currentTime / sv.duration})`; }; sv.onended = () => pick(pi + 1);
$('#picks').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.k, 1); }; $('#screen').onclick = () => PICK[pi] === MINE ? play([MINE], 0) : play(FILMS, FILMS.indexOf(PICK[pi]));
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (calm || thrift) return; seen ? sv.play().catch(() => {}) : sv.pause(); }, { threshold: .15 }).observe($('#screen'));

/* ---------- series ---------- */
let si = 0, view = 'eps'; const cv = document.createElement('video'); cv.muted = cv.loop = cv.playsInline = true;
function cast() { $('#cast').innerHTML = SERIES.map((s, i) => `<button type="button" role="tab" id="s-${s.id}" aria-controls="file" aria-selected="${i === si}" data-i="${i}"><img src="x/t/${s.hook}.webp" alt="" loading="lazy" width="405" height="720"><span>${esc(L(s.title))}</span></button>`).join(''); }
function lead() { if (calm || thrift) return; const b = $('#cast').children[si]; if (cv.parentNode === b) { cv.play().catch(() => {}); return; } $$('#cast .on').forEach(x => x.classList.remove('on')); cv.src = `x/c/${SERIES[si].hook}.mp4`; b.insertBefore(cv, b.children[1]); cv.onplaying = () => b.classList.add('on'); cv.play().catch(() => {}); }
const PARTS = s => [['eps', g('eps')], s.beats && ['beats', t(s.beats[0])], s.cans && ['cans', g('cans')], ['deck', g('deck')]].filter(Boolean);
function part(s) {
  if (view === 'beats') return `<p>${esc(t(s.beats[1]))}</p><ol class="beats">${s.beats[2].map(b => `<li><small>${esc(b[0])}</small><b>${esc(L(b[1]))}</b><p>${esc(L(b[2]))}</p></li>`).join('')}</ol>`;
  if (view === 'cans') return `<p>${esc(t('tdCp'))}</p><div class="cans">${D.TDCANS.map(c => `<figure><img src="i/td-can-${c[0]}.jpg" alt="" loading="lazy" width="300" height="400"><b>${esc(c[1])}</b><p>${esc(L(c[2]))}</p><p>${esc(L(c[3]))}</p></figure>`).join('')}</div>`;
  if (view === 'deck') return `<div class="pages">${s.deck.map((p, k) => `<button type="button" data-dk="${k}" aria-label="${esc(g('deck'))} ${k + 1}"><img src="${p}" alt="" loading="lazy" width="320" height="180"></button>`).join('')}</div>`;
  return `<div class="eps">${s.eps.map((x, k) => `<button type="button" class="ep" data-ep="${k}"><span class="pic"><img src="${x.poster}" alt="" loading="lazy" width="206" height="366"></span><small>${esc(L(x.n))}</small><b>${esc(L(x.title))}</b><em>${esc(L(x.line))}</em></button>`).join('')}${(s.soon || []).map(x => `<div class="ep soon"><span class="pic"><img src="${x.img}" alt="" loading="lazy" width="206" height="366"></span><small>${esc(L(x.n))} · ${esc(t('tdSoon'))}</small><b>${esc(L(x.title))}</b><em>${esc(L(x.s))}</em></div>`).join('')}</div>${s.later ? `<p class="note">${esc(t(s.later[0]))}. ${esc(t(s.later[1]))}</p>` : ''}`;
}
function file() {
  const s = SERIES[si]; if (!PARTS(s).some(p => p[0] === view)) view = 'eps';
  $('#file').innerHTML = `<div class="ftop"><div><p class="kinds">${s.eye.map(k => `<span>${esc(t(k))}</span>`).join('')}</p><h3>${esc(L(s.title))}</h3><p class="lead">${s.sub ? esc(t(s.sub)) + '<br>' : ''}${esc(t(s.tag))}</p><div class="row"><button type="button" class="b hot" data-ep="0">${esc(s.id === 'onewish' ? t('oCta') : t('slCta'))}</button><button type="button" class="b" data-dk="0">${esc(s.note ? t('tdDeckB') : t('oDeck'))}</button></div></div><div><dl class="facts">${s.facts.map(([v, k]) => `<div><dt>${esc(t(k))}</dt><dd><bdi>${esc(v)}</bdi></dd></div>`).join('')}</dl><p>${esc(t(s.p))}</p><p class="meta"><b>${esc(t('c1t'))}</b> ${esc(t('c1'))}<br><b>${esc(t('c2t'))}</b> ${esc(t(s.c2))}</p>${s.note ? `<p class="note" style="margin-top:12px">${esc(t(s.note))}</p>` : ''}</div></div><div class="ft" role="tablist">${PARTS(s).map(([k, n]) => `<button type="button" role="tab" data-v="${k}" aria-selected="${k === view}">${esc(n)}</button>`).join('')}</div><div id="part">${part(s)}</div>`;
}
function series(i, scroll) { si = i; view = 'eps'; $$('#cast button').forEach((b, k) => b.setAttribute('aria-selected', k === i)); file(); lead(); if (innerWidth <= 900) { const b = $('#cast').children[i]; $('#cast').scrollTo({ left: b.offsetLeft - $('#cast').offsetLeft - 16, behavior: 'smooth' }); } if (scroll) $('#series').scrollIntoView(); }
$('#cast').onclick = e => { const b = e.target.closest('button'); if (b) series(+b.dataset.i); };
$('#cast').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); series((si + d * (lang === 'ar' ? -1 : 1) + SERIES.length) % SERIES.length); $('#cast').children[si].focus(); };
$('#file').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = SERIES[si], d = b.dataset; if (d.ep != null) play(s.eps, +d.ep); else if (d.dk != null) pages(s.deck, +d.dk, s.title, s.gs); else if (d.v) { view = d.v; $$('#file [data-v]').forEach(x => x.setAttribute('aria-selected', x === b)); $('#part').innerHTML = part(s); } };
new IntersectionObserver(([e]) => { e.isIntersecting ? lead() : cv.pause(); }, { threshold: .1 }).observe($('#cast'));

/* ---------- services and process ---------- */
let vi = 0, st = 0;
function services() { $('#svc').innerHTML = D.SERVICES.map((s, i) => `<button type="button" data-i="${i}" aria-expanded="${i === vi}"><b>${esc(L(s[1]))}</b><span class="in"><span>${esc(L(s[2]))}</span><span>${L(s[3]).map(x => `<i>${esc(x)}</i>`).join('')}</span></span></button>`).join(''); shot(); }
function shot() { const f = SHOW[vi]; $('#svcShot').innerHTML = f.endsWith('.mp4') ? `<video src="${f}" poster="x/p/qafila169.webp" muted loop playsinline ${calm || thrift ? '' : 'autoplay'}></video>` : `<img src="${f}" alt="" loading="lazy" width="900" height="560">`; }
const svcTo = i => { if (i === vi) return; vi = i; $$('#svc button').forEach((b, k) => b.setAttribute('aria-expanded', k === i)); shot(); }; $('#svc').onclick = e => { const b = e.target.closest('button'); if (b) svcTo(+b.dataset.i); };
function process() {
  $('#steps').innerHTML = D.STEPS.map((s, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === st}" class="${i < st ? 'past' : ''}"><span>${i + 1}</span>${esc(L(s[0]))}</button>`).join('');
  const s = D.STEPS[st], art = [`<div class="doc">${D.DOCS[lang][0]}</div>`, `<div class="doc">${D.DOCS[lang][1]}</div>`, `<figure><img src="i/rsheet.jpg" alt="" width="1200" height="675"><figcaption>${esc(t('lbl2'))}</figcaption></figure>`, `<figure><img src="i/r2.jpg" alt="" width="1200" height="675"><figcaption>${esc(t('lbl3'))}</figcaption></figure>`, `<figure><video src="x/c/rawaa.mp4" poster="x/p/rawaa.webp" muted loop playsinline ${calm || thrift ? '' : 'autoplay'}></video><figcaption>${esc(t('lbl4'))}</figcaption></figure>`, `<figure><img src="x/p/rawaa.webp" alt="" width="1280" height="720"><figcaption>${esc(t('super'))}</figcaption></figure>`][st];
  $('#stage').innerHTML = `<div><h3>${esc(L(s[0]))}</h3><p>${esc(L(s[1]))}</p>${st < 5 ? `<button type="button" class="b" data-n>${esc(g('next'))}: ${esc(L(D.STEPS[st + 1][0]))}</button>` : `<button type="button" class="b hot" data-w>${esc(t('watch'))}: ${esc(L(FILMS.find(f => f.id === 'rawaa').title))}</button>`}</div>${art}`;
}
$('#steps').onclick = e => { const b = e.target.closest('button'); if (b) { st = +b.dataset.i; process(); $('#steps').children[st].focus({ preventScroll: true }); } }; $('#stage').onclick = e => { if (e.target.closest('[data-n]')) { st++; process(); if (innerWidth <= 900) $('#steps').scrollTo({ left: $('#steps').children[st].offsetLeft - 16, behavior: 'smooth' }); $('#stage button').focus({ preventScroll: true }); } else if (e.target.closest('[data-w]')) play(FILMS, FILMS.findIndex(f => f.id === 'rawaa')); };

/* ---------- about: his films play inside his own silhouette ---------- */
const MIND = ['qafila169', 'suadwomen', 'rawaa', 'horses'].map(i => FILMS.find(f => f.id === i)), mv = $('#mV'); let mi = 0, desk = false;
function mind(i) { mi = i; const f = MIND[i]; $('#head').classList.remove('on'); $('#mP').src = f.poster; $('#head').setAttribute('aria-label', `${t('watch')}: ${L(f.title)}`); $$('#mind button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); if (calm || thrift) return; mv.dataset.src = `x/c/${f.id}.mp4`; if (desk) think(true); }
const think = on => { desk = on; if (calm || thrift) return; if (on) { if (mv.getAttribute('src') !== mv.dataset.src) mv.src = mv.dataset.src; mv.play().catch(() => {}); } else mv.pause(); }; mv.onplaying = () => $('#head').classList.add('on');
$('#head').onclick = () => play(FILMS, FILMS.indexOf(MIND[mi])); $('#mind').onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.k !== mi) mind(+b.dataset.k); };
$('#mind').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse' && +b.dataset.k !== mi) mind(+b.dataset.k); });
new IntersectionObserver(([e]) => think(e.isIntersecting), { threshold: .12 }).observe($('#head'));

/* ---------- player ---------- */
let list = [], li = 0, mode = 'v', back = null; const dlg = $('#view');
function play(l, i) { list = l; li = i; mode = 'v'; show(); } function pages(l, i, title, gs) { list = l.map(full => ({ full, title })); list.gs = gs; li = i; mode = 'i'; show(); }
function show() {
  const x = list[li], s = $('#vS'); s.innerHTML = ''; if (mode === 'v') { const v = document.createElement('video'); v.controls = v.playsInline = v.autoplay = true; v.src = x.src; v.poster = x.poster; s.append(v); v.play().catch(() => {}); if (x.n) v.onended = () => { if (li + 1 < list.length) { li++; show(); } }; } else { const m = new Image(); m.src = x.full; m.alt = L(x.title); s.append(m); }
  $('#vC').textContent = L(x.client); $('#vT').textContent = L(x.title); $('#vL').textContent = L(x.line); $('#vN').textContent = list.length > 1 ? `${li + 1} / ${list.length}` : ''; $('#vP').hidden = $('#vX').hidden = list.length < 2; $('#vG').hidden = !(mode === 'i' && list.gs); if (list.gs) { $('#vG').href = list.gs; $('#vG').textContent = t('dkGs'); }
  if (!dlg.open) { back = document.activeElement; dlg.showModal(); document.body.style.overflow = 'hidden'; scan(null); sv.pause(); cv.pause(); mv.pause(); }
}
const step = d => { li = (li + d + list.length) % list.length; show(); }; $('#vP').onclick = () => step(-1); $('#vX').onclick = () => step(1); $('#vZ').onclick = () => dlg.close();
dlg.addEventListener('close', () => { $('#vS').innerHTML = ''; document.body.style.overflow = ''; if (seen && !calm && !thrift) sv.play().catch(() => {}); if (desk) think(true); if (back) back.focus({ preventScroll: true }); });
document.addEventListener('click', e => { const b = e.target.closest('.w'); if (!b) return; const l = LISTS[b.dataset.l], i = +b.dataset.i; if (l === STILLS) { list = l; li = i; mode = 'i'; list.gs = null; show(); } else play(l, i); });

/* ---------- menu: tabs, Q and E ---------- */
let cur = -1; const secs = () => $$('[data-tab]');
function where() { const y = innerHeight * .38; let c = -1; secs().forEach((s, i) => { if (s.getBoundingClientRect().top < y) c = i; }); if (c === cur) return; cur = c; $$('#tabs a').forEach((a, i) => i === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); const a = $$('#tabs a')[c], w = $('#tabs'); if (a) w.scrollTo({ left: a.offsetLeft - w.offsetLeft - (w.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
const grounds = $$('[data-ground]'), ground = () => { const y = $('.bar').offsetHeight / 2; let c = 'y'; grounds.forEach(s => { if (s.getBoundingClientRect().top <= y) c = s.dataset.ground; }); if (document.body.dataset.g0 !== c) document.body.dataset.g0 = c; };
let wr = 0; addEventListener('scroll', () => { if (!wr) { wr = 1; requestAnimationFrame(() => { wr = 0; where(); ground(); }); } }, { passive: true }); ground();
document.addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (dlg.open) { const r = lang === 'ar' ? -1 : 1; if (e.target.tagName !== 'VIDEO') { if (e.key === 'ArrowRight') step(r); if (e.key === 'ArrowLeft') step(-r); } return; } if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const d = { KeyQ: -1, KeyE: 1 }[e.code]; if (!d) return; const n = cur + d; if (n < 0) scrollTo({ top: 0 }); else if (secs()[n]) secs()[n].scrollIntoView(); });

/* ---------- headings decode once, when you reach them ---------- */
const GL = 'XK0/7#NV4%HZ'; if (!calm) { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); if (lang === 'ar') return; const sp = [...e.target.childNodes].filter(n => n.nodeType === 3).concat(...[...e.target.children].map(c => [...c.childNodes].filter(n => n.nodeType === 3))), full = sp.map(n => n.data), len = full.join('').length, t0 = performance.now(); e.target.setAttribute('aria-label', full.join('').trim()); const run = now => { const k = Math.min(1, (now - t0) / 520), upto = Math.floor(k * len); let c = 0; sp.forEach((n, i) => { n.data = [...full[i]].map(ch => { const at = c++; return at < upto || ch === ' ' ? ch : at < upto + 7 ? GL[(at * 7 + Math.floor(now / 45)) % GL.length] : '\u2007'; }).join(''); }); if (k < 1) requestAnimationFrame(run); else { sp.forEach((n, i) => { n.data = full[i]; }); e.target.removeAttribute('aria-label'); } }; requestAnimationFrame(run); }), { threshold: .6 }); $$('.s h2').forEach(h => { h.style.minHeight = '.8em'; io.observe(h); }); }

/* ---------- brief ---------- */
const MAIL = ['hello', 'mostafaelsayaad.com'].join('@'), WA = '971506479730', val = i => ($(i).value || '').trim();
function brief() { const n = $$('#needs input:checked').map(c => L(D.NEEDS.find(x => x[0] === c.value)[1])).join(', ') || t('tbd'), x = `${t('briefHead')}\n\n${t('bLine')}: ${val('#bLine') || t('tbd')}\n${t('bNeed')}: ${n}\n${t('bWhen')}: ${$('#bWhen').value}\n${t('bCo')}: ${val('#bCo') || t('tbd')}\n${t('bFrom')}: ${[val('#bNm'), val('#bEm')].filter(Boolean).join(', ') || t('tbd')}`; $('#bWa').href = `https://wa.me/${WA}?text=${encodeURIComponent(x)}`; $('#bMail').href = `mailto:${MAIL}?subject=${encodeURIComponent(t('briefHead'))}&body=${encodeURIComponent(x)}`; return x; }
$('#brief').addEventListener('input', brief); $('#brief').addEventListener('submit', e => e.preventDefault());
$('#bCopy').onclick = () => { const b = $('#bCopy'), say = k => { b.textContent = t(k); setTimeout(() => { b.textContent = t('oCopy'); }, 2200); }; (navigator.clipboard ? navigator.clipboard.writeText(brief()) : Promise.reject()).then(() => say('copied'), () => say('copyFail')); };

/* ---------- words ---------- */
function words() {
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr'; $$('[data-t]').forEach(n => { n.textContent = t(n.dataset.t); }); $$('[data-g]').forEach(n => { n.textContent = g(n.dataset.g); });
  $('#tabs').innerHTML = TABS.map(([id, n]) => `<a href="#${id}">${esc(L(n))}</a>`).join(''); cur = -2; const need = new Set($$('#needs input:checked').map(c => c.value)); if (!need.size) need.add('film'); const w = $('#bWhen').selectedIndex;
  $('#chips').innerHTML = CATS.map(([k, n]) => `<button type="button" data-c="${k}" aria-pressed="${k === cat}">${esc(n ? L(n) : g('all'))}</button>`).join('');
  $('#mind').innerHTML = `<b>${esc(g('onmind'))}</b>` + MIND.map((x, k) => `<button type="button" data-k="${k}">${esc(L(x.title))}</button>`).join(''); mind(mi); $$('[data-ga]').forEach(n => n.setAttribute('aria-label', g(n.dataset.ga))); $('#stats').innerHTML = [['14', 'f1'], ['40+', 'f2'], ['3', 'f3'], ['AR / EN', 'f4']].map(([v, k]) => `<div><dt>${esc(t(k))}</dt><dd><bdi>${v}</bdi></dd></div>`).join(''); $('#brands').innerHTML = D.BRANDS.map(b => `<li translate="no">${esc(b)}</li>`).join('');
  $('#cmp').innerHTML = D.COMPARE.map((r, i) => `<div${i ? '' : ' class="h"'}><b>${esc(L(r[0]))}</b><span>${esc(L(r[1]))}</span><span>${esc(L(r[2]))}</span></div>`).join('');
  $('#packs').innerHTML = D.PACKS.map(p => `<article class="pk${p.hot ? ' hot' : ''}"><small>${esc(L(p.for))}</small><h3>${esc(L(p.t))}</h3><p>${esc(L(p.d))}</p><ul>${L(p.li).map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="note">${esc(L(p.time))}</p><a class="b${p.hot ? ' hot' : ''}" href="#contact">${esc(t('nCta'))}</a></article>`).join('');
  $('#faqs').innerHTML = D.FAQS.map(q => `<details name="faq"><summary>${esc(L(q[0]))}</summary><p>${esc(L(q[1]))}</p></details>`).join('');
  $('#needs').innerHTML = D.NEEDS.map(([k, v]) => `<label class="ck"><input type="checkbox" value="${k}" ${need.has(k) ? 'checked' : ''}><span>${esc(L(v))}</span></label>`).join(''); $('#bWhen').innerHTML = D.WHENS.map((x, i) => `<option ${i === (w < 0 ? 1 : w) ? 'selected' : ''}>${esc(L(x))}</option>`).join(''); $('#bLine').placeholder = D.PROMPTS[lang][0] + '…';
  $('#addr').innerHTML = `<a href="mailto:${MAIL}">${MAIL}</a><a href="https://wa.me/${WA}" target="_blank" rel="noopener"><bdi>+971 50 647 9730</bdi></a>`;
  Object.keys(LISTS).forEach(wall); cast(); file(); services(); process(); pick(pi); brief(); where();
}
$('#chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); scan(null); wall('wShorts'); };
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lang', lang); } catch (e) {} const y = scrollY / document.body.scrollHeight; words(); scrollTo({ top: y * document.body.scrollHeight, behavior: 'instant' }); };
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { count(); if (+$('#wStills').dataset.w !== Math.floor($('#wStills').clientWidth)) wall('wStills'); }, 160); });
words();
/* links shared from the previous site keep working */
const OLD = { work: 'films', short: 'shorts', original: 'onewish' };
const jump = () => { const raw = location.hash.slice(1), h = OLD[raw] || raw, k = SERIES.findIndex(s => s.id === h); if (k >= 0) series(k, 1); else if (h === 'why' || h === 'faq') $('.' + h).scrollIntoView(); else if (h && $('#' + CSS.escape(h))) $('#' + CSS.escape(h)).scrollIntoView(); }; addEventListener('hashchange', () => { const h = location.hash.slice(1); if (OLD[h] || h === 'why' || h === 'faq' || SERIES.some(s => s.id === h)) jump(); }); jump();
})();
