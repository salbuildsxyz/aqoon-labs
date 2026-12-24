{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- saved progress ---------- */
const KEY = 'xiddig1';
let P = { lang: 'en', done: {}, xp: 0, day: '', streak: 0, snd: true, code: '' };
try { P = { ...P, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch {} };
const dayStr = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` };

/* ---------- language ---------- */
let li = Math.max(0, LANGS.findIndex(l => l[0] === P.lang));
const t = k => S[k][li];
const tx = p => typeof p === 'string' ? p : p[li === 1 ? 0 : 1];               // lesson text: Somali, otherwise English
const name = p => li < 2 ? tx(p) : NAMES[p[1]]?.[li - 2] ?? p[1];               // unit and lesson names: every language
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const hl = c => esc(c).replace(/(#(?![0-9]+;).*)|(&#34;.*?&#34;)|\b(print|if|elif|else|for|in|def|return|and|or|True|False|range|len)\b/g, (m, a, b) => a ? `<em>${m}</em>` : b ? `<s>${m}</s>` : `<u>${m}</u>`);

/* ---------- drawing: the star and Geeley ---------- */
const pt = (r, d) => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)].map(n => n.toFixed(1)).join();
const starPts = Array.from({ length: 10 }, (_, i) => pt(i % 2 ? 40 : 100, -90 + i * 36)).join(' ');
const STAR = `<svg viewBox="-104 -104 208 200" aria-hidden="true"><polygon points="${starPts}" stroke-linejoin="round"/></svg>`;
// ten facets: two for each point, in order round the star
const facet = i => { const k = -90 + 72 * (i >> 1); return `0,0 ${pt(100, k)} ${pt(40, k + (i % 2 ? 36 : -36))}` };
const facets = () => Array.from({ length: 10 }, (_, i) => { const a = -90 + 72 * (i >> 1) + (i % 2 ? 18 : -18), l = (Math.cos((a + 130) * Math.PI / 180) + 1) / 2, c = (x, y) => Math.round(x + (y - x) * l); return `<polygon style="--n:${i}" points="${facet(i)}" fill="rgb(${c(160, 255)},${c(202, 255)},${c(247, 255)})"/>` }).join('');
$$('[data-star]').forEach(e => e.innerHTML = facets());
const CAMEL = `<svg class="camel" viewBox="0 0 220 304" aria-hidden="true"><ellipse class="sh" cx="110" cy="296" rx="56" ry="6.500" fill="#0a2549" opacity=".2"/><g class="all">
<g class="tl"><path d="M142 236q24 4 26 26" fill="none" stroke="#d99a40" stroke-width="6" stroke-linecap="round"/><path d="M168 256q9 8 3 22-11-6-8-21Z" fill="#8a5a1c"/></g>
<path d="M88 262h19l-1 28H90ZM114 262h19l-2 28h-16Z" fill="#f4bd62"/><path d="M82 296q-1-12 14-12 14 0 13 12ZM112 296q-1-12 13-12 15 0 14 12Z" fill="#d99a40"/><path d="M95.500 290v6M125.500 290v6" stroke="#8a5a1c" stroke-width="2" stroke-linecap="round"/>

<path d="M90 82C93 112 92 138 82 174H140C130 140 129 112 132 82Z" fill="#f4bd62"/><path d="M118 82C117 116 120 146 128 174H140C130 140 129 112 132 82Z" fill="#d99a40" opacity=".75"/><path d="M95 128q3 9 10 11M97 144q4 9 12 11M103 117q3 7 9 9" fill="none" stroke="#d99a40" stroke-width="3.2" stroke-linecap="round"/>

<path d="M75 212h70l1 72q-36 9-72 0Z" fill="#2468bd"/><path d="M112 212h33l1 72q-14 4-27 4.500Z" fill="#1a55a3"/>
<path d="M75 231q36 6 70 0M75 250q36 7 71 0M74 269q36 7 72 0" fill="none" stroke="#8cc3ff" stroke-width="5" opacity=".55"/><path d="M85 213v73M103 214v74M131 214v73" stroke="#8cc3ff" stroke-width="5" opacity=".32"/>
<path d="M75 240.500q36 7 70 0M75 259.500q36 7 71 0" fill="none" stroke="#f4bd62" stroke-width="1.600"/><path d="M94 214v73.500M140 213v72" stroke="#f4bd62" stroke-width="1.600" opacity=".9"/>
<path d="M112 213q-2 38 7 75" fill="none" stroke="#0a2e66" stroke-width="2.600" opacity=".6"/><path d="M74 278q36 9 72 0v6q-36 9-72 0Z" fill="#fff"/><path d="M74 280.500q36 9 72 0" fill="none" stroke="#4189dd" stroke-width="1.600" stroke-dasharray="4 3"/>
<path d="M84 168Q110 158 136 168L146 216H74Z" fill="#fff"/><path d="M110 164l26 4 10 48h-34Z" fill="#dfeafb"/>
<path d="M84 168l14-4 8 52H73ZM136 168l-14-4-6 52h31Z" fill="#0a2e66"/><path d="M97 163l13 14 13-14 5 6-11 17-7-8-7 8-11-17Z" fill="#fff"/><path d="M110 190v.1M110 201v.1" stroke="#8cc3ff" stroke-width="4" stroke-linecap="round"/>
<polygon transform="translate(131 187) scale(.075)" points="${starPts}" fill="#fff"/>
<path d="M73 208q37 9 74 0l2 11q-39 10-78 0Z" fill="#8cc3ff"/><path d="M104 212q9-5 14 1 2 8-6 10-9-1-8-11Z" fill="#5fa5ec"/>
<g><path d="M66 190l38 8-7 33-38-8Z" fill="#f4bd62"/><path d="M69 194l33 7-5.500 26-33-7Z" fill="#ffd27f"/><path d="M78 206l-6 3 4 6M91 209l4 5-7 3M86 205l-5 13" fill="none" stroke="#0a2e66" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M85 168C70 170 62 184 58 204l14 5C76 196 82 190 90 184Z" fill="#fff"/><path d="M58 203l14 5-3 6q9 3 16 5 6 3 4 9-3 5-10 3L62 226q-9-5-7-14Z" fill="#f4bd62"/><path d="M78 218q13 0 14 8-2 9-15 6-4-7 1-14Z" fill="#d99a40"/><path d="M85 225h6" stroke="#8a5a1c" stroke-width="1.800" stroke-linecap="round"/></g>
<g class="ar"><path d="M181 150L207 92" stroke="#8a5a1c" stroke-width="4.500" stroke-linecap="round"/><circle cx="207.500" cy="91" r="4.500" fill="#fff"/>
<path d="M135 168C146 168 156 176 163 184L152 196C146 192 140 190 134 190Z" fill="#fff"/><path d="M151 195l11-12q8 0 13-6l5-17 11 4-5 20q-9 15-24 15-7 0-11-4Z" fill="#f4bd62"/><path d="M176 166q-4-14 7-18 13 0 13 11-1 9-8 11Z" fill="#d99a40"/><path d="M186 150l-1 7" stroke="#8a5a1c" stroke-width="1.800" stroke-linecap="round"/></g>
<g class="hd"><g class="hw"><path class="el" d="M38 36Q18 12 9 22 6 40 34 47Z" fill="#f4bd62"/><path class="er" d="M98 36Q118 12 127 22 130 40 102 47Z" fill="#f4bd62"/><path class="el" d="M33 37Q20 23 15 27 15 36 32 42Z" fill="#f59a7a"/><path class="er" d="M103 37Q116 23 121 27 121 36 104 42Z" fill="#f59a7a"/>
<path d="M28 50C28 12 108 12 108 50 108 66 103 73 107 88 112 114 92 125 68 125 44 125 24 114 29 88 33 73 28 66 28 50Z" fill="#f4bd62"/>
<path d="M31 94C30 76 50 72 68 77 86 72 106 76 105 94 106 114 88 121 68 121 48 121 30 114 31 94Z" fill="#ffe6b8"/>
<path d="M33 37q-5-8 4-13h62q9 5 4 13-6 2-9-3-26-9-52 0-3 5-9 3Z" fill="#8a5a1c"/><path d="M50 116q4 15 18 21 14-6 18-21-18 7-36 0Z" fill="#8a5a1c"/><path d="M61 124q2 5 5 8M75 124q-2 5-5 8" fill="none" stroke="#6b4312" stroke-width="2.200" stroke-linecap="round"/><path d="M38 34L41 7Q68-4 95 7L98 34Q68 20 38 34Z" fill="#fff"/><path d="M41 7Q68-4 95 7 68 15 41 7Z" fill="#dfeafb"/><path d="M39.500 22q28-13 57 0l.8 7Q68 16 38.700 29Z" fill="#1f66bd"/><path d="M43 23.500l4-3.500 4 1.500 4-3.500 4.500 1.500 4-3 4.500 2 4.500-2 4 3 4.500-1.500 4 3.500 4-1.500 4 3.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linejoin="round"/><path d="M53 13l2.500 2.500L53 18l-2.500-2.500ZM68 10.500l2.500 2.500-2.500 2.500-2.500-2.500ZM83 13l2.500 2.500L83 18l-2.500-2.500Z" fill="#4189dd"/>
<g class="eye"><ellipse cx="50" cy="54" rx="13" ry="14.500" fill="#fff"/><ellipse cx="86" cy="54" rx="13" ry="14.500" fill="#fff"/><g class="pu"><circle cx="52" cy="55" r="9" fill="#0a2549"/><circle cx="84" cy="55" r="9" fill="#0a2549"/><circle cx="55" cy="51.500" r="3.300" fill="#fff"/><circle cx="87" cy="51.500" r="3.300" fill="#fff"/><circle cx="49" cy="59" r="1.600" fill="#fff"/><circle cx="81" cy="59" r="1.600" fill="#fff"/></g></g>
<g fill="none" stroke="#0a2e66" stroke-width="3.400"><circle cx="50" cy="54" r="16.500"/><circle cx="86" cy="54" r="16.500"/><path d="M66 51q2-2.500 4 0M33.500 52l-4-2M102.500 52l4-2" stroke-linecap="round"/></g>
<path d="M54 86q6 6 10 1M82 86q-6 6-10 1" fill="none" stroke="#8a5a1c" stroke-width="3.400" stroke-linecap="round"/><path d="M68 90v8" stroke="#c98a33" stroke-width="2.600" stroke-linecap="round"/><ellipse cx="38" cy="82" rx="6" ry="4.500" fill="#f59a7a" opacity=".3"/><ellipse cx="98" cy="82" rx="6" ry="4.500" fill="#f59a7a" opacity=".3"/>
<path d="M35 38.500Q46 29 61 36.500M101 38.500Q90 29 75 36.500" fill="none" stroke="#5e3b10" stroke-width="5.500" stroke-linecap="round"/><g class="mo"><path class="m1" d="M66 113q21 16 42 0" fill="none" stroke="#8a5a1c" stroke-width="5" stroke-linecap="round"/><g class="m2"><path d="M62 109h50q-3 25-25 25t-25-25Z" fill="#8a3a22"/><path d="M73 128q14-11 28 0-6 6-14 6t-14-6Z" fill="#f59a7a"/></g><g class="v va"><ellipse cx="87" cy="118" rx="16" ry="13" fill="#8a3a22"/><path d="M75 124q12-9 24 0-4 7-12 7t-12-7Z" fill="#f59a7a"/></g><g class="v ve"><rect x="66" y="109" width="42" height="15" rx="7.5" fill="#8a3a22"/><rect x="70" y="109" width="34" height="6" rx="2" fill="#fff"/></g><g class="v vo"><ellipse cx="87" cy="118" rx="9" ry="10.5" fill="#8a3a22" stroke="#d98f3c" stroke-width="3"/></g><path class="v vm" d="M70 117q17 4 34 0" fill="none" stroke="#8a5a1c" stroke-width="5.5" stroke-linecap="round"/><g class="v vf"><path d="M69 113h36q-2 11-18 11t-18-11Z" fill="#8a3a22"/><rect x="76" y="111" width="22" height="8" rx="2" fill="#fff"/></g><g class="v vl"><ellipse cx="87" cy="117" rx="15" ry="9" fill="#8a3a22"/><path d="M78 115q9-8 18 0-3 8-9 8t-9-8Z" fill="#f59a7a"/></g><path class="m3" d="M70 122q17-13 34 0" fill="none" stroke="#8a5a1c" stroke-width="5" stroke-linecap="round"/></g></g></g></g></svg>`;
$$('[data-camel]').forEach(e => { e.style.display = 'block'; e.innerHTML = CAMEL });

/* ---------- Geeley's state machine ----------
   act(el, state) is the only way his state changes. A new state always ends the old one,
   so answering early stops him mid-sentence. */
const STATES = ['happy', 'dance', 'sad', 'talk', 'sleep'];
let talkId = 0;
// Gestures have no first or last keyframe, so the browser blends from wherever he is and back into his breathing.
// One gesture always finishes before the next begins: that is what keeps him from teleporting.
const T3 = (y, r, sx = 1, sy = 1) => `translateY(${y}%) rotate(${r}deg) scale(${sx},${sy})`, K = (offset, transform, easing = 'ease-in-out') => ({ offset, transform, easing });
const GEST = {
  happy: { ms: 820, '.all': [K(.17, T3(0, 0, 1.06, .91), 'cubic-bezier(.15,.65,.35,1)'), K(.46, T3(-20, 2, .98, 1.03), 'cubic-bezier(.65,0,.85,.35)'), K(.75, T3(0, 0, 1.05, .93), 'ease-out'), K(.88, T3(-1.5, 0, .99, 1.01))], '.ar': [K(.2, 'rotate(8deg)'), K(.5, 'rotate(-24deg)'), K(.8, 'rotate(4deg)')], '.sh': [K(.17, 'scale(1.05)'), K(.46, 'scale(.68)'), K(.75, 'scale(1.05)')] },
  dance: { ms: 1700, '.all': [K(.1, T3(0, 0, 1.05, .93)), K(.25, T3(-6, -7)), K(.4, T3(0, 0, 1.04, .95)), K(.55, T3(-6, 7)), K(.7, T3(0, 0, 1.04, .95)), K(.84, T3(-4, -4))], '.hd': [K(.25, 'rotate(5deg)'), K(.55, 'rotate(-5deg)'), K(.84, 'rotate(3deg)')], '.ar': [K(.15, 'rotate(-20deg)'), K(.35, 'rotate(8deg)'), K(.55, 'rotate(-20deg)'), K(.75, 'rotate(8deg)')], '.sh': [K(.25, 'scale(.88)'), K(.4, 'scale(1.03)'), K(.55, 'scale(.88)'), K(.7, 'scale(1.03)')] },
  sad: { ms: 1500, '.hd': [K(.2, T3(4, -6)), K(.45, T3(5, 6)), K(.7, T3(4, -4))], '.el': [K(.2, 'rotate(-26deg)'), K(.8, 'rotate(-26deg)')], '.er': [K(.2, 'rotate(26deg)'), K(.8, 'rotate(26deg)')] },
};
const LOOPS = { talk: [900, [K(.3, T3(-1.5, -2.6)), K(.7, T3(1, 2.6))]], sleep: [4200, [K(.25, T3(4, 6)), K(.55, T3(7, 8)), K(.8, T3(4, 6))]] };
const busy = new WeakMap(), looping = new WeakSet();
function gesture(el, st) {
  if (calm || !GEST[st]) return Promise.resolve(); if (busy.has(el)) return busy.get(el);
  const { ms, ...parts } = GEST[st];
  const p = Promise.allSettled(Object.entries(parts).map(([s, f]) => el.querySelector(s)?.animate(f, ms).finished)).then(() => { busy.delete(el) }); busy.set(el, p); return p;
}
function loopHead(el) {
  const st = ['talk', 'sleep'].find(s => el.classList.contains(s)), hd = el.querySelector('.hd');
  if (!st || calm || !hd || !el.isConnected) return void looping.delete(el);
  looping.add(el); if (st === 'talk') el.querySelector('.ar')?.animate([K(.35, 'rotate(-9deg)'), K(.7, 'rotate(5deg)')], 900); hd.animate(LOOPS[st][1], LOOPS[st][0]).onfinish = () => loopHead(el);
}
function act(el, st) {
  talkId++; hush(); if (!el) return; for (const s of STATES) el.classList.toggle(s, s === st);
  gesture(el, st); if (!looping.has(el)) loopHead(el); return talkId;
}
// each letter maps to a mouth shape
const VIS = { a: 'aاأإآعى', e: 'eiyéèíïäæيئ', o: 'ouwöåóùوؤ', m: 'mbpمب', f: 'fvف' };
const viseme = c => { for (const k in VIS) if (VIS[k].includes(c)) return k; return /[\s.,!?:;"'()،؟…]/.test(c) || !c ? 'm' : 'l' };
// pos() says which letter he has reached; end() says when to stop
function talk(el, text, pos, end) {
  const id = act(el, 'talk'), s = text.toLowerCase(), t0 = performance.now(); if (calm) return act(el);
  pos ??= () => (performance.now() - t0) / 26; end ??= i => i >= s.length;
  (function tick() { if (id !== talkId || !el.isConnected) return; const i = pos(); if (end(i)) return act(el); el.dataset.v = viseme(s[Math.floor(i) % s.length]); setTimeout(tick, 85) })();
  return id;
}
// letters come into focus as he says them
const words = html => { let n = 0; return html.replace(/<code>.*?<\/code>|&#\d+;|[^\s<]+?|\s/g, c => { if (c === ' ') return n++, c; const at = n; n += c[0] === '<' ? c.replace(/<.*?>/g, '').length : 1; return `<span class="ch" style="--at:${at * 26}ms">${c}</span>` }) };
const plain = s => s.replace(/`/g, '');
const sys = () => window.speechSynthesis?.getVoices().find(v => v.lang.startsWith('en'));
const canHear = () => li !== 1 && !!sys();   // no good Somali voice yet, so Somali stays silent
const hush = () => { try { window.speechSynthesis?.cancel() } catch {} };
function say(el, text) {
  const voice = sys(); if (!voice) return;
  const u = new SpeechSynthesisUtterance(text); let base = 0, at = performance.now(); u.voice = voice; u.rate = .95;
  const id = talk(el, text, () => base + (performance.now() - at) / 66, () => false);
  u.onboundary = e => { base = e.charIndex; at = performance.now() }; u.onend = u.onerror = () => { if (id === talkId) act(el) };
  speechSynthesis.speak(u);
}
const hearBtn = () => { const b = $('.hear'); if (b) b.hidden = !canHear() };
window.speechSynthesis?.addEventListener?.('voiceschanged', () => hearBtn());
// his eyes follow the pointer, and on a phone, the last thing tapped
const look = e => { if (calm) return; for (const p of $$('.pu')) { const r = p.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) continue; const d = Math.atan2(e.clientY - r.y, e.clientX - r.x), k = Math.min(4, Math.hypot(e.clientY - r.y, e.clientX - r.x) / 20); p.style.transform = `translate(${Math.cos(d) * k}px,${Math.sin(d) * k}px)` } };
addEventListener('pointermove', look, { passive: true }); addEventListener('pointerdown', look, { passive: true });
// he dozes off in a lesson if nothing happens for a while
let nap; const wake = () => { clearTimeout(nap); const m = $('.say [data-m]'); if (m?.classList.contains('sleep')) act(m); if (m) nap = setTimeout(() => { const n = $('.say [data-m]'); if (n && L?.st === 'ask' && !n.classList.contains('talk')) act(n, 'sleep') }, 25000) };
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => wake(), true);

/* ---------- sound ---------- */
let ac; const tone = notes => { if (!P.snd) return; try { ac ??= new AudioContext(); ac.resume(); notes.forEach(([f, at, len = .16]) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.16, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + len); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + len + .02) }) } catch {} };
const YES = [[660, 0], [990, .09, .25]], NO = [[240, 0], [190, .12, .25]], WIN = [[523, 0], [659, .1], [784, .2], [1047, .3, .5]];
function stars(n = 26) {
  if (calm) return; const cols = ['#4189dd', '#f4bd62', '#8cc3ff', '#1f66bd'];
  for (let i = 0; i < n; i++) { const d = document.createElement('div'); d.innerHTML = STAR; const s = d.firstChild, x = Math.random() * innerWidth, z = .5 + Math.random(); s.style.cssText = `left:${x}px;top:-40px;fill:${cols[i % 4]}`; $('#fx').append(s); s.animate([{ transform: `scale(${z})` }, { transform: `translate(${(Math.random() - .5) * 220}px,${innerHeight + 90}px) rotate(${Math.random() * 900 - 450}deg) scale(${z})` }], { duration: 1700 + Math.random() * 1500, delay: Math.random() * 500, easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'backwards' }).onfinish = () => s.remove() }
}

/* ---------- code editor ---------- */
const typeIn = (a, s, back = 0) => { a.focus(); a.setRangeText(s, a.selectionStart, a.selectionEnd, 'end'); if (back) a.selectionStart = a.selectionEnd -= back; a.dispatchEvent(new Event('input', { bubbles: true })) };
function editor(a, run) {
  Object.assign(a, { spellcheck: false, autocapitalize: 'off', autocomplete: 'off' }); a.setAttribute('autocorrect', 'off');
  a.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run() }
    else if (e.key === 'Enter') { e.preventDefault(); const l = a.value.slice(0, a.selectionStart).split('\n').at(-1); typeIn(a, '\n' + l.match(/^ */)[0] + (/:\s*$/.test(l) ? '    ' : '')) }
  });
  const k = document.createElement('div'); k.className = 'keys';
  k.innerHTML = [['( )', '()', 1], ['" "', '""', 1], ['=', '='], [':', ':'], ['+', '+'], ['*', '*'], ['>', '>'], ['[ ]', '[]', 1], ['{ }', '{}', 1], ['⇥', '    ']].map(x => `<button type="button" data-s="${esc(x[1])}" data-b="${x[2] || 0}"${x[0] === '⇥' ? ' aria-label="Tab"' : ''}>${esc(x[0])}</button>`).join('');
  k.onclick = e => { const b = e.target.closest('button'); if (b) typeIn(a, b.dataset.s, +b.dataset.b) };
  a.after(k);
}

/* ---------- smooth scroll ---------- */
const lenis = !calm && window.Lenis ? new Lenis({ autoRaf: true, lerp: .09, wheelMultiplier: 1, prevent: n => !!n.closest?.('dialog,textarea') }) : null;
const glide = (el, offset = 0) => el && (lenis ? lenis.scrollTo(el, { offset, duration: 1.3, easing: x => 1 - (1 - x) ** 4 }) : scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: calm ? 'auto' : 'smooth' }));
document.addEventListener('click', e => { const l = e.target.closest('a[href^="#"]'), to = l && $(l.getAttribute('href')); if (to) { e.preventDefault(); glide(to) } });
let due = false;
function onScroll() {
  due = false; const y = scrollY; if (y < innerHeight * 1.3 && !calm) { $('#hstar').style.transform = `translateY(${y * .28}px)`; $('#dhow').style.marginLeft = y * .12 + 'px' }
  let at = null; for (const id of ['learn', 'play', 'about']) if ($('#' + id).getBoundingClientRect().top < innerHeight * .5) at = id;
  $$('#tabs a').forEach(l => l.toggleAttribute('aria-current', l.getAttribute('href') === '#' + at));
}
addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(onScroll) } }, { passive: true });

/* ---------- water ----------
   Each wave is a row of points on springs. A touch pushes the nearest points down,
   they pull on their neighbours, and the ripple travels. The boat sits on the back wave. */
if (!calm) {
  const N = 90, sea = $('#sea'), hero = $('#hero'), boat = $('#dhow'), hull = $('#dhow svg');
  const W = [{ el: $('#w1'), base: 50, amp: 24, sp: .75 }, { el: $('#w2'), base: 132, amp: 21, sp: -.55 }].map(w => ({ ...w, h: new Float32Array(N), v: new Float32Array(N) }));
  sea.classList.add('live');
  const swell = (w, i, t) => w.base + w.amp * Math.sin(i * .095 + t * w.sp) + w.amp * .22 * Math.sin(i * .17 - t * w.sp * 1.3);
  const push = (w, x, f, r = 4) => { const c = x * (N - 1); for (let i = Math.max(0, Math.ceil(c - r)); i <= Math.min(N - 1, c + r); i++) w.v[i] += f * Math.cos((i - c) / r * Math.PI / 2) ** 2 };
  let seen = false, last = 0, left = 0, px, py;
  function calc(w) {
    for (let i = 0; i < N; i++) w.v[i] = (w.v[i] - .009 * w.h[i] + .34 * ((w.h[i - 1] ?? w.h[i]) + (w.h[i + 1] ?? w.h[i]) - 2 * w.h[i])) * .978;
    for (let i = 0; i < N; i++) w.h[i] = Math.max(-46, Math.min(46, w.h[i] + w.v[i]));
  }
  function frame(now) {
    if (!seen) return;
    left = Math.min(left + (now - (last || now)) / 16.7, 4); last = now;            // same speed on 60 and 120 Hz screens
    for (; left >= 1; left--) W.forEach(calc);
    const t = now / 1000;
    for (const w of W) { let d = 'M0 320'; for (let i = 0; i < N; i++) d += `L${(i / (N - 1) * 1200).toFixed(1)} ${(swell(w, i, t) + ((w.h[i - 1] ?? w.h[i]) + 2 * w.h[i] + (w.h[i + 1] ?? w.h[i])) / 4).toFixed(1)}`; w.el.setAttribute('d', d + 'L1200 320Z') }
    const b = W[0], i = Math.max(2, Math.min(N - 3, Math.round((boat.offsetLeft + boat.offsetWidth / 2) / sea.clientWidth * (N - 1)))), y = k => (swell(b, k, t) + b.h[k]) * sea.clientHeight / 300;
    hull.style.transform = `translateY(${(y(i) - b.base * sea.clientHeight / 300).toFixed(1)}px) rotate(${(Math.atan2(y(i + 2) - y(i - 2), 4 * sea.clientWidth / (N - 1)) * 40).toFixed(1)}deg)`;
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = 0; requestAnimationFrame(frame) } }).observe(hero);
  function splash(x, y, n) {
    for (let k = 0; k < n; k++) {
      const d = document.createElement('i'), s = 5 + Math.random() * 9, dx = (Math.random() - .5) * 150, up = 50 + Math.random() * 90; d.className = 'drop'; d.style.cssText = `width:${s}px;height:${s}px;left:${x}px;top:${y}px`; sea.append(d);
      d.animate([{ transform: 'translate(0,0) rotate(135deg)', easing: 'cubic-bezier(.2,.7,.5,1)' }, { transform: `translate(${dx * .55}px,${-up}px) rotate(135deg)`, easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: `translate(${dx}px,30px) rotate(-45deg) scale(.6)`, opacity: .3 }], { duration: 650 + Math.random() * 350 }).onfinish = () => d.remove();
    }
  }
  const inSea = e => { const r = sea.getBoundingClientRect(), x = (e.clientX - r.x) / r.width, y = (e.clientY - r.y) / r.height * 300; return y > 15 && y < 270 && !e.target.closest('button,a') ? { x, y, left: e.clientX - r.x, top: e.clientY - r.y } : null };
  hero.addEventListener('pointermove', e => {
    const p = inSea(e), dx = e.clientX - (px ?? e.clientX), dy = e.clientY - (py ?? e.clientY); px = e.clientX; py = e.clientY; if (!p) return;
    const f = Math.min(7, Math.hypot(dx, dy) * .1) * (dy < -1 ? -1 : 1);
    W.forEach(w => push(w, p.x, f * Math.max(.15, 1 - Math.abs(p.y - w.base) / 130), 8));
  }, { passive: true });
  hero.addEventListener('pointerdown', e => {
    px = e.clientX; py = e.clientY; const p = inSea(e); if (!p) return;
    push(W[0], p.x, p.y < 110 ? 13 : 7, 11); push(W[1], p.x, p.y < 110 ? 7 : 13, 11); splash(p.left, p.top, 12); tone([[520, 0, .09], [310, .05, .16]]);
  });
}

/* ---------- night sky behind the path ----------
   One canvas the size of the screen sticks while the section scrolls, so it stays light.
   The last dune is the colour of the playground, which is where the sky ends. */
{
  const box = $('#learn'), cv = $('#sky canvas'), g = cv.getContext('2d'), dunes = $('#dunes'), herd = $('#cv');
  const P5 = Array.from({ length: 10 }, (_, i) => { const d = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? .42 : 1; return [r * Math.cos(d), r * Math.sin(d)] });
  let w = 0, ht = 0, col = '', seen = false, sky = [], shots = [], next = 0, n = 0, mx = -999, my = -999, dw = 0, dh = 0;
  // smooth hills, as a function so the camels can stand on them
  const hill = [x => .30 + .13 * Math.sin(x * 5.2 + .6) + .05 * Math.sin(x * 11), x => .52 + .12 * Math.sin(x * 4.1 + 3.4) + .035 * Math.sin(x * 9 + 1), x => .84 + .09 * Math.sin(x * 3.4 + 1.2)];
  const CAMEL = `<g class="cml"><path class="leg far" d="M-15-24h5l-1 24h-4Z"/><path class="leg o far" d="M12-24h5l-1 24h-4Z"/><path d="M-22-31C-22-44-12-41-8-46-3-59 6-59 10-46 16-43 20-40 24-42 28-46 29-56 32-63 34-69 41-69 45-66L52-63Q54-59 49-58L40-57C38-44 34-29 22-26 8-19-20-18-22-31Z"/><path class="rug" d="M-9-45C-3-59 6-59 11-45L10-33H-8Z"/><path class="leg o" d="M-20-26h6l-1 26h-4Z"/><path class="leg" d="M16-26h6l-1 26h-4Z"/><path d="M-21-36q-7 5-5 14l3-1q-1-6 3-9Z" class="far"/></g>`;
  const HERD = [[0, 1], [-92, .92], [-178, .98], [-240, .52]];           // gap behind the leader, size: the last one is a calf
  herd.innerHTML = HERD.map(() => `<g>${CAMEL}</g>`).join('');
  function size() {
    const r = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; ht = cv.clientHeight; cv.width = w * r; cv.height = ht * r; g.setTransform(r, 0, 0, r, 0, 0);
    sky = Array.from({ length: Math.min(260, Math.round(w * ht / 5800)) }, (_, i) => ({ x: Math.random() * w, y: Math.random() * ht, z: .15 + Math.random() ** 2 * .85, p: Math.random() * 6.3, five: i % 6 === 0, dx: 0, dy: 0 }));
    dw = dunes.clientWidth; dh = dunes.clientHeight;
    hill.forEach((f, k) => { let d = `M0 ${dh + 2}`; for (let i = 0; i <= 80; i++) d += `L${(i / 80 * dw).toFixed(1)} ${(f(i / 80) * dh).toFixed(1)}`; $('#d' + (k + 1)).setAttribute('d', d + `L${dw} ${dh + 2}Z`) });
    march(performance.now()); if (calm) draw(0);
  }
  function march(now) {
    const s = Math.max(.62, Math.min(1.05, dw / 1300)), len = dw + 420 * s, x0 = (now / 1000 * 26 + dw * .62) % len;
    HERD.forEach(([gap, k], i) => { const x = x0 + gap * s, u = x / dw, y = hill[1](u) * dh, a = Math.atan2((hill[1](u + .01) - hill[1](u - .01)) * dh, .02 * dw) * 57.3; herd.children[i].setAttribute('transform', `translate(${x.toFixed(1)} ${(y + 2).toFixed(1)}) rotate(${a.toFixed(1)}) scale(${(k * s).toFixed(3)})`) });
  }
  const shoot = (x, y) => shots.push({ x, y, vx: 9 + Math.random() * 5, vy: 3.5 + Math.random() * 2.5, l: 1 });
  function draw(now) {
    if (n++ % 40 === 0) col = getComputedStyle(cv).color;                 // follows light and dark theme
    g.clearRect(0, 0, w, ht); g.fillStyle = g.strokeStyle = col;
    const off = scrollY, t = now / 1000, near = [];
    for (const s of sky) {
      const x = (s.x + t * s.z * 5) % w, y = (((s.y - off * s.z * .35) % ht) + ht) % ht, dx = x - mx, dy = y - my, d = Math.hypot(dx, dy) || 1, f = d < 150 ? (1 - d / 150) * 22 : 0;
      s.dx += (dx / d * f - s.dx) * .1; s.dy += (dy / d * f - s.dy) * .1;
      const X = x + s.dx, Y = y + s.dy, r = (s.five ? 3.2 : .8) + s.z * (s.five ? 5 : 1.7); if (d < 190) near.push([X, Y]);
      g.globalAlpha = (.28 + .6 * s.z) * (.6 + .4 * Math.sin(t * (.8 + s.z) + s.p)); g.beginPath();
      if (s.five) { const c = Math.cos(t * .25 + s.p), q = Math.sin(t * .25 + s.p); P5.forEach(([a, b]) => g.lineTo(X + (a * c - b * q) * r, Y + (a * q + b * c) * r)) } else g.arc(X, Y, r, 0, 6.3);
      g.fill();
    }
    // stars near the pointer join into a constellation
    g.lineWidth = 1.2;
    for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) { const d = Math.hypot(near[i][0] - near[j][0], near[i][1] - near[j][1]); if (d < 125) { g.globalAlpha = (1 - d / 125) * .7; g.beginPath(); g.moveTo(...near[i]); g.lineTo(...near[j]); g.stroke() } }
    g.lineWidth = 2.4; g.lineCap = 'round';
    for (const s of shots) { s.x += s.vx; s.y += s.vy; s.l -= .016; for (let k = 0; k < 8; k++) { g.globalAlpha = Math.max(0, s.l) * (1 - k / 8) * .9; g.beginPath(); g.moveTo(s.x - s.vx * k * 1.3, s.y - s.vy * k * 1.3); g.lineTo(s.x - s.vx * (k + 1) * 1.3, s.y - s.vy * (k + 1) * 1.3); g.stroke() } }
    shots = shots.filter(s => s.l > 0); g.globalAlpha = 1;
  }
  let prev = 0;
  function frame(now) {
    if (!seen) return; requestAnimationFrame(frame); if (now - prev < 15) return; prev = now;
    if (now > next) { if (next) shoot(Math.random() * w * .7, Math.random() * ht * .4); next = now + 3500 + Math.random() * 4000 }
    draw(now); march(now);
  }
  const skyRO = new ResizeObserver(size); skyRO.observe(cv); skyRO.observe(dunes);
  if (!calm) {
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) requestAnimationFrame(frame) }).observe(box);
    const at = e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.x; my = e.clientY - r.y };
    box.addEventListener('pointermove', at, { passive: true });
    box.addEventListener('pointerdown', e => { at(e); if (!e.target.closest('button')) shoot(mx, my) });
    for (const e of ['pointerleave', 'pointercancel']) box.addEventListener(e, () => mx = my = -999);
  }
}

/* ---------- home ---------- */
const all = UNITS.flatMap((u, i) => u.l.map((_, j) => [i, j])), isDone = (u, l) => !!P.done[`${u}-${l}`];
const nextOpen = () => all.find(([u, l]) => !isDone(u, l));
const XS = [0, -62, 48], lit = (i) => { const u = i >> 1, n = UNITS[u].l.filter((_, l) => isDone(u, l)).length; return n >= 3 || (n && !(i % 2)) };
function drawPath() {
  const cur = nextOpen();
  $('#path').innerHTML = UNITS.map((u, i) => `<div class="unit"><div><svg class="u" viewBox="-104 -104 208 200" aria-hidden="true">${Array.from({ length: 10 }, (_, f) => `<polygon points="${facet(f)}" fill="${f >> 1 === i ? '#fff' : '#5c9be4'}"/>`).join('')}</svg><div><h3 data-k>${esc(name(u.t))}</h3><p data-k>${esc(name(u.d))}</p></div></div><div class="way">${u.l.map((l, j) => { const c = cur && cur[0] === i && cur[1] === j; return `<button class="node ${isDone(i, j) ? 'ok' : c ? 'cur' : ''}" data-l="${i}-${j}" style="--x:${XS[j] * (i % 2 ? -1 : 1)}px">${c ? `<span class="tip">${t('go')}</span>` : ''}<span class="c" style="position:relative">${STAR}</span><small data-k>${esc(name(l.t))}</small></button>` }).join('')}${(cur ? cur[0] : 4) === i ? `<span class="pal" style="--p:${i % 2 ? '-190px' : '70px'}">${CAMEL}</span>` : ''}</div></div>`).join('');
  $('#pstar').innerHTML = Array.from({ length: 10 }, (_, i) => `<polygon points="${facet(i)}" style="${lit(i) ? `fill:${i % 2 ? '#e9a94b' : '#f4bd62'};stroke:#c98a33` : ''}"/>`).join('');
  $('#s1').textContent = `${all.filter(a => isDone(...a)).length}/${all.length}`; $('#s2').textContent = [dayStr(), dayStr(1)].includes(P.day) ? P.streak : 0; $('#s3').textContent = P.xp;
  $('#go').textContent = t(Object.keys(P.done).length ? 'cont' : 'start');
}
$('#path').onclick = e => { const b = e.target.closest('.node'); if (b) open(...b.dataset.l.split('-').map(Number)); const n = e.target.closest('.pal'); if (n) { act(n, 'happy'); setTimeout(() => act(n), 1300) } };
$('#go').onclick = () => open(...(nextOpen() || [0, 0]));
let hiAt = li;
$('#mas').onclick = () => { const m = $('#mas'), b = $('#hi'); hiAt = (hiAt + 1) % LANGS.length; const s = S.hi[hiAt]; b.textContent = s; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = 'pop .5s var(--spring)'; tone(YES); const id = act(m, 'happy'); (busy.get(m) || Promise.resolve()).then(() => { if (id !== talkId) return; const t0 = performance.now(); talk(m, s, () => (performance.now() - t0) / 62) }) };

const PROG = [['magac ', '=', ' "Hodan"'], ['if', ' magac == "Hodan":'], ['    ', 'print', '("Setahay!")'], ['else', ':'], ['    ', 'print', '("Waa kuma?")'], ['for', ' i ', 'in', ' ', 'range', '(3):'], ['    ', 'print', '("Xiddig")']];
let wi = 1;
function drawWords() {
  let n = 0; const p = $('#prog');
  p.innerHTML = PROG.map(l => l.map(w => WORDS[w] ? `<b style="--n:${n++}" title="${esc(w)}">${esc(wi < 0 ? w : WORDS[w][wi])}</b>` : esc(w).replace(/&#34;.*?&#34;/g, '<i>$&</i>')).join('')).join('\n');
  p.classList.remove('sw'); void p.offsetWidth; p.classList.add('sw');
  $('#wpick').innerHTML = [[-1, t('code')], ...LANGS.map((l, i) => [i, l[1]])].map(([i, x]) => `<button data-w="${i}" aria-pressed="${i === wi}">${x}</button>`).join('');
}
$('#wpick').onclick = e => { const b = e.target.closest('button'); if (b) { wi = +b.dataset.w; drawWords(); $(`#wpick [data-w="${wi}"]`).focus() } };

/* ---------- playground ---------- */
const EX = { ex1: 'magac = "Hodan"\nprint(f"Setahay {magac}!")\nprint("Hello, Hej, Ciao, Moi")', ex2: 'suuq = {"hilib": 8, "caano": 2, "bariis": 5}\nwadar = 0\nfor shay, qiimo in suuq.items():\n    print(shay, qiimo)\n    wadar += qiimo\nprint("Wadarta:", wadar)', ex3: 'for i in range(1, 6):\n    print(" " * (5 - i) + "* " * i)' };
const code = $('#code'); if (P.code === EX.ex1.replace('Setahay', 'Sal' + 'aan')) P.code = ''; code.value = P.code || EX.ex1; editor(code, () => runPlay());
code.oninput = () => { P.code = code.value; save() };
let ran = false;
function runPlay() {
  ran = true; const r = Py.run(code.value), o = $('#pout'); o.textContent = r.out || (r.err ? '' : t('nothing')); o.classList.remove('enter'); void o.offsetWidth; o.classList.add('enter');
  $('#perr').hidden = !r.err; if (r.err) $('#perr').innerHTML = md(tx(Py.explain(r.err))); tone(r.err ? NO : YES);
}
$('#run').onclick = runPlay;
$('#exs').onclick = e => { const b = e.target.closest('button'); if (b) { code.value = EX[b.dataset.x]; code.oninput(); runPlay() } };

/* ---------- lessons ---------- */
let L = null; // { u, l, q: steps left, n: answered, total, miss, tries, st: ask|good|bad, pick }
const body = () => $('#stage>div'), dlg = $('#dlg');
function open(u, l) { $('#fx').innerHTML = ''; L = { u, l, q: [...UNITS[u].l[l].s.keys()], n: 0, total: UNITS[u].l[l].s.length, miss: 0, tries: 0 }; if (!dlg.open) { dlg.showModal(); lenis?.stop() } $('#ck').hidden = false; step() }
const cur = () => UNITS[L.u].l[L.l].s[L.q[0]];
const shuffle = a => { for (let i = a.length; i--;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
function foot(cls, head, text) {
  $('#foot').className = cls || ''; const f = $('#fb'); f.hidden = !head; f.innerHTML = head ? `<strong>${esc(head)}</strong><p>${text}</p>` : ''; f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; if (head) decode(f.firstChild);
}
function step() {
  if (!L.q.length) return finish();
  const s = cur(); L.st = 'ask'; L.pick = s.k === 'B' ? [] : null; L.tries = 0;
  $('#pg i').style.width = L.n / L.total * 100 + '%'; $('#pg').setAttribute('aria-valuenow', Math.round(L.n / L.total * 100));
  const cd = s.code ? `<pre class="cd">${hl(s.code)}</pre>` : '';
  let h = `<div class="go"><div class="say"><span data-m>${CAMEL}</span><div class="bub"><p dir="ltr">${words(md(tx(s.x)))}</p><button class="hear" aria-label="${t('hear')}" ${canHear() ? '' : 'hidden'}><svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9ZM16 9q2 3 0 6M19 6q4 6 0 12"/></svg></button></div></div>`;
  if (s.k === 'T' && s.code) h += `${cd}<div class="lab">${t('out')}</div><pre class="ot">${esc(Py.run(s.code).out.trimEnd())}</pre>`;
  if (s.k === 'Q') h += `${cd}<div class="ops">${shuffle(s.o.map((o, i) => [o, i])).map(([o, i]) => `<button class="op" aria-pressed="false" data-o="${i}" dir="auto">${/[(=]/.test(tx(o)) && typeof o === 'string' ? `<code>${esc(o)}</code>` : md(tx(o))}</button>`).join('')}</div>`;
  if (s.k === 'B') { L.tiles = shuffle([...s.ans, ...s.extra]); h += `<div class="lab">${t('tiles')}</div><div class="slot"></div><div class="pool"></div>` }
  if (s.k === 'W') h += `<div class="ed"><textarea id="wr" rows="6" aria-label="Python">${esc(s.start)}</textarea></div><div class="lab">${t('out')}</div><pre class="ot" id="wo"> </pre>`;
  if (L.n === 0 && t('only')) h += `<p class="lab" style="margin-top:20px">${t('only')}</p>`;
  body().innerHTML = h + '</div>'; $('#stage').scrollTop = 0; foot(); $('#sol').hidden = true;
  if (s.k === 'B') tiles();
  if (s.k === 'W') { const a = $('#wr'); editor(a, check); a.oninput = () => { if (L.st === 'bad') { L.st = 'ask'; foot(); btn() } } }
  talk($('.say [data-m]'), plain(tx(s.x))); wake();
  btn(); if (s.k === 'T') $('#ck').focus({ preventScroll: true });
}
function btn() { const k = cur().k, c = $('#ck'); c.textContent = t(L.st === 'ask' ? (k === 'T' ? 'next' : k === 'W' ? 'run' : 'check') : L.st === 'bad' && k === 'W' ? 'retry' : 'next'); c.disabled = L.st === 'ask' && (k === 'Q' && L.pick === null || k === 'B' && !L.pick.length) }
// tiles slide between the pool and the line
function tiles() {
  const was = {}; $$('.tile').forEach(e => was[e.dataset.n] = e.getBoundingClientRect());
  const T = i => `<button class="tile" data-n="${i}">${esc(L.tiles[i])}</button>`;
  $('.slot').innerHTML = L.pick.map(T).join(''); $('.pool').innerHTML = L.tiles.map((_, i) => L.pick.includes(i) ? '' : T(i)).join('');
  if (!calm) $$('.tile').forEach(e => { const a = was[e.dataset.n], b = e.getBoundingClientRect(); if (a && (a.x !== b.x || a.y !== b.y)) e.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3,1.35,.5,1)' }) });
}
$('#stage').onclick = e => {
  const m = $('.say [data-m]'); if (m && L.st === 'ask') { if (e.target.closest('.hear')) return say(m, plain(tx(cur().x))); if (e.target.closest('[data-m]')) return talk(m, plain(tx(cur().x))) }
  if (!L || L.st !== 'ask') return; const o = e.target.closest('.op'), n = e.target.closest('.tile');
  if (o) { L.pick = +o.dataset.o; $$('.op').forEach(b => b.setAttribute('aria-pressed', b === o)); btn() }
  if (n) { const i = +n.dataset.n; L.pick = L.pick.includes(i) ? L.pick.filter(x => x !== i) : [...L.pick, i]; tiles(); $(`.tile[data-n="${i}"]`).focus({ preventScroll: true }); btn() }
};
function good(text) { L.st = 'good'; const y = t('yes'); foot('y', y[Math.random() * y.length | 0], text); L.run = (L.run || 0) + 1; act($('.say [data-m]'), L.run % 3 ? 'happy' : 'dance'); tone(YES); L.n++; $('#pg i').style.width = L.n / L.total * 100 + '%'; btn() }
function bad(text) { L.st = 'bad'; L.miss++; L.run = 0; foot('n', t('no'), text); act($('.say [data-m]'), 'sad'); tone(NO); btn() }
function check() {
  if (!L || !L.q.length) return; const s = cur();
  if (L.st === 'good') { L.q.shift(); return step() }
  if (s.k === 'T') { L.n++; L.q.shift(); return step() }
  if (L.st === 'bad') { if (s.k === 'W') { L.st = 'ask'; foot(); btn(); return $('#wr').focus() } L.q.push(L.q.shift()); return step() }
  if (s.k === 'Q') { const ok = L.pick === s.a; $(`.op[data-o="${L.pick}"]`).classList.add(ok ? 'y' : 'n'); if (!ok) $(`.op[data-o="${s.a}"]`).classList.add('y'); ok ? good(md(tx(s.why))) : bad(`${md(tx(s.why))} ${t('later')}`) }
  if (s.k === 'B') { const ok = L.pick.map(i => L.tiles[i]).join() === s.ans.join(); if (!ok) $('.slot').classList.add('n'); ok ? good(md(tx(s.why))) : bad(`<code>${esc(s.ans.join(' '))}</code><br>${md(tx(s.why))} ${t('later')}`) }
  if (s.k === 'W') {
    const a = $('#wr'), r = Py.run(a.value); $('#wo').textContent = r.out.trimEnd() || ' ';
    const same = !r.err && r.out.trim().replace(/ +\n/g, '\n') === s.want;
    if (same && (!s.must || new RegExp(s.must).test(a.value.replace(/#.*/g, '')))) return good('');
    L.tries++; bad(r.err ? md(tx(Py.explain(r.err))) : same ? t('method') : `${t('want')}<br><code style="white-space:pre-wrap">${esc(s.want)}</code>`);
    if (L.tries > 1) { $('#sol').hidden = false; $('#sol').textContent = t('show') }
  }
}
$('#ck').onclick = check;
$('#sol').onclick = () => { $('#wr').value = cur().sol; $('#sol').hidden = true; L.st = 'ask'; foot(); btn() };
function finish() {
  const id = `${L.u}-${L.l}`, first = !P.done[id], pts = (first ? 10 : 5) + (L.miss ? 0 : 5), before = Array.from({ length: 10 }, (_, i) => lit(i));
  P.done[id] = 1; P.xp += pts; if (P.day !== dayStr()) { P.streak = P.day === dayStr(1) ? P.streak + 1 : 1; P.day = dayStr() } save(); drawPath();
  $('#pg i').style.width = '100%'; const nx = nextOpen(); L.over = nx || [];
  body().innerHTML = `<div class="fin go"><span data-m>${CAMEL}</span><h2>${t('doneH')}</h2><svg class="big" viewBox="-104 -104 208 200" aria-hidden="true">${before.map((b, i) => `<polygon points="${facet(i)}" ${lit(i) ? `class="lit" style="--n:${b ? 0 : i % 2 + 4}"` : ''}/>`).join('')}</svg><p class="pt">+${pts} ${t('points')}</p><div style="display:flex;flex-wrap:wrap;gap:16px;justify-content:center">${nx ? `<button class="btn blue" id="nl">${t('nextL')}</button>` : ''}<button class="btn" id="bk" style="--b:var(--soft);--c:var(--ink);--s:var(--line)">${t('back')}</button></div></div>`;
  decode($('.fin h2'), undefined, 250); foot(); $('#foot').hidden = true; act($('.fin [data-m]'), 'dance'); tone(WIN); stars();
  $('#bk').onclick = () => dlg.close(); if (nx) { $('#nl').onclick = () => { $('#foot').hidden = false; open(...nx) }; $('#nl').focus({ preventScroll: true }) }
}
dlg.addEventListener('close', () => { act(); L = null; lenis?.start(); setTimeout(() => glide($('.node.cur') || $('#learn'), -innerHeight / 3), 60); $('#foot').hidden = false; $('#fx').innerHTML = '' });
$('#x').onclick = () => dlg.close();
const drawSnd = () => { $('#snd').setAttribute('aria-pressed', P.snd); $('#snd .on').style.display = P.snd ? '' : 'none' };
$('#snd').onclick = () => { P.snd = !P.snd; save(); drawSnd(); tone(YES) };
dlg.addEventListener('keydown', e => { if (e.key === 'Enter' && !/TEXTAREA|BUTTON/.test(e.target.tagName) && !$('#ck').disabled && !$('#foot').hidden) check() });

/* ---------- apply language ---------- */
function setLang() {
  const [id] = LANGS[li]; document.documentElement.lang = id; document.documentElement.dir = id === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i]').forEach(e => { const s = t(e.dataset.i); if (e.textContent === s) return; const r = e.getBoundingClientRect(); if (e.matches('h1,h2,p') && r.width && r.top < innerHeight && r.bottom > 0) decode(e, s); else { clearTimeout(e._dc); e.textContent = s } });
  $('#exs').innerHTML = Object.keys(EX).map(k => `<button data-x="${k}">${t(k)}</button>`).join(''); $('#exs').setAttribute('aria-label', t('examples'));
  $('#x').setAttribute('aria-label', t('close')); $('#snd').setAttribute('aria-label', t('sound')); $('#lang').setAttribute('aria-label', t('language'));
  if (!ran) $('#pout').textContent = t('empty'); else { const r = Py.run(code.value); $('#perr').hidden = !r.err; if (r.err) $('#perr').innerHTML = md(tx(Py.explain(r.err))) }
  drawPath(); drawWords(); drawSnd();
}
$('#lang').innerHTML = LANGS.map((l, i) => `<option value="${i}">${l[1]}</option>`).join(''); $('#lang').value = li;
$('#lang').onchange = e => { li = +e.target.value; P.lang = LANGS[li][0]; save(); if (li) wi = li; setLang(); document.body.classList.remove('swap'); void document.body.offsetWidth; document.body.classList.add('swap') };
setLang();

/* sections come into focus as they arrive; they are readable even if this never runs */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); const hs = e.target.querySelectorAll('h2,p[data-i]'); if (!hs.length || e.target.matches('.unit')) return e.target.classList.add('enter'); hs.forEach((x, i) => decode(x, undefined, i * 350)); for (const c of e.target.querySelectorAll('.pick,.who')) { c.style.setProperty('--n', 6); c.classList.add('enter') } } }));
if (!calm) $$('[data-e],.unit,#side').forEach(e => io.observe(e));


}
