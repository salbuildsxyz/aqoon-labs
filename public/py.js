// A small Python interpreter for beginners. Covers what the lessons teach:
// print, variables, maths, f-strings, if/elif/else, for, while, lists, dicts, def.
// Errors come back as a key plus a line, so the page can explain them in Somali or English.
const Py = (() => {
  class Err { constructor(key, line, a = '', b = '') { Object.assign(this, { key, line, a, b }) } }
  class Fl { constructor(v) { this.v = v } }
  class Sig { constructor(t, v) { this.t = t; this.v = v } }
  const KW = new Set('if elif else for while in not and or def return break continue pass True False None import from'.split(' '));

  function lex(src) {
    const out = [], ind = [0], put = (t, v, line, f) => out.push({ t, v, line, f });
    let depth = 0, n = 0, open = 0;
    for (const ln of src.replace(/\r/g, '').replace(/\t/g, '    ').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").split('\n')) {
      n++;
      if (!depth) {
        if (!ln.trim() || ln.trim()[0] === '#') continue;
        const w = ln.match(/^ */)[0].length;
        if (w > ind.at(-1)) { ind.push(w); put('IN', '', n) }
        while (w < ind.at(-1)) { ind.pop(); put('OUT', '', n) }
        if (w !== ind.at(-1)) throw new Err('indent', n);
      }
      const re = /\s+|#.*|([fF]?)("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\d+(?:\.\d+)?)|([A-Za-z_]\w*)|(\*\*|\/\/=?|[-+*\/%<>=!]=|[-+*\/%<>=()[\]{},:.])/y;
      while (re.lastIndex < ln.length) {
        const at = re.lastIndex, m = re.exec(ln);
        if (!m) throw new Err(/["']/.test(ln[at]) ? 'quote' : 'char', n, ln[at]);
        if (m[2]) put('S', m[2].slice(1, -1).replace(/\\(.)/g, (_, c) => c === 'n' ? '\n' : c === 't' ? '\t' : c), n, !!m[1]);
        else if (m[3]) put('N', m[3].includes('.') ? new Fl(+m[3]) : +m[3], n);
        else if (m[4]) put(KW.has(m[4]) ? m[4] : 'ID', m[4], n);
        else if (m[5]) {
          if ('([{'.includes(m[5])) { depth++; open = n }
          if (')]}'.includes(m[5]) && --depth < 0) throw new Err('paren', n);
          put(m[5], m[5], n);
        }
      }
      if (!depth) put('NL', '', n);
    }
    if (depth) throw new Err('paren', open);
    while (ind.length > 1) { ind.pop(); put('OUT', '', n) }
    put('END', '', n);
    return out;
  }

  function parse(toks) {
    let p = 0;
    const is = (...t) => t.includes(toks[p].t), line = () => toks[p].line;
    const take = t => is(t) ? toks[p++] : null;
    const need = (t, key = 'syntax') => take(t) || (() => { throw new Err(key, (toks[p].t === 'NL' || !p ? toks[p] : toks[p - 1]).line, toks[p].v) })();
    const bin = (next, ...ops) => () => { let l = next(); while (is(...ops)) { const o = toks[p++]; l = { k: 'bin', o: o.t, l, r: next(), line: o.line } } return l };

    function atom() {
      const t = toks[p++];
      switch (t.t) {
        case 'N': return { k: 'val', v: t.v };
        case 'S': return t.f ? { k: 'fstr', parts: fparts(t.v, t.line), line: t.line } : { k: 'val', v: t.v };
        case 'True': return { k: 'val', v: true };
        case 'False': return { k: 'val', v: false };
        case 'None': return { k: 'val', v: null };
        case 'ID': return { k: 'id', n: t.v, line: t.line };
        case '(': { if (take(')')) return { k: 'list', a: [] }; const e = expr(); if (is(',')) { const a = [e]; while (take(',')) if (!is(')')) a.push(expr()); need(')', 'comma'); return { k: 'list', a } } need(')', 'comma'); return e }
        case '[': { const a = []; while (!is(']')) { a.push(expr()); if (!take(',')) break } need(']', 'comma'); return { k: 'list', a } }
        case '{': { const a = []; while (!is('}')) { const x = expr(); need(':'); a.push([x, expr()]); if (!take(',')) break } need('}', 'comma'); return { k: 'dict', a } }
      }
      throw new Err('syntax', t.t === 'END' || t.t === 'IN' ? t.line : t.line, t.v);
    }
    function fparts(s, ln) {
      const parts = []; let last = 0;
      for (const m of s.matchAll(/\{([^{}]*)\}/g)) {
        parts.push(s.slice(last, m.index)); last = m.index + m[0].length;
        const f = m[1].match(/^(.*?)(?::\.(\d)f)?$/);
        if (!f[1].trim()) throw new Err('syntax', ln, '{}');
        const inner = lex(f[1].trim()); inner.forEach(t => t.line = ln);
        parts.push({ e: parse(inner).one(), d: f[2] });
      }
      parts.push(s.slice(last)); return parts;
    }
    function post() {
      let e = atom();
      for (;;) {
        const ln = line();
        if (take('(')) {
          const a = [], kw = {};
          while (!is(')')) { if (is('ID') && toks[p + 1].t === '=') { const n = toks[p].v; p += 2; kw[n] = expr() } else a.push(expr()); if (!take(',')) break }
          need(')', 'comma'); e = { k: 'call', f: e, a, kw, line: ln };
        } else if (take('[')) {
          let i = is(':') ? null : expr();
          if (take(':')) { const j = is(']') ? null : expr(); need(']'); e = { k: 'slice', o: e, i, j, line: ln } }
          else { need(']'); e = { k: 'idx', o: e, i, line: ln } }
        } else if (take('.')) e = { k: 'attr', o: e, n: need('ID').v, line: ln };
        else return e;
      }
    }
    const pow = () => { const l = post(); if (is('**')) { const o = toks[p++]; return { k: 'bin', o: '**', l, r: unary(), line: o.line } } return l };
    const unary = () => { const ln = line(); return take('-') ? { k: 'neg', e: unary(), line: ln } : take('+') ? unary() : pow() };
    const mul = bin(unary, '*', '/', '//', '%'), add = bin(mul, '+', '-');
    function cmp() {
      const l = add(), c = [];
      for (;;) {
        const ln = line(); let o;
        if (is('==', '!=', '<', '>', '<=', '>=', 'in')) o = toks[p++].t;
        else if (is('not') && toks[p + 1].t === 'in') { p += 2; o = 'nin' } else break;
        c.push([o, add(), ln]);
      }
      return c.length ? { k: 'cmp', l, c } : l;
    }
    const not = () => take('not') ? { k: 'not', e: not() } : cmp();
    const and = () => { let l = not(); while (take('and')) l = { k: 'and', l, r: not() }; return l };
    const or = () => { let l = and(); while (take('or')) l = { k: 'or', l, r: and() }; return l };
    const expr = () => { const a = or(); if (!is('if')) return a; p++; const c = or(); need('else'); return { k: 'tern', c, a, b: expr() } };

    function block(ln) {
      if (is('=')) throw new Err('eqeq', ln);
      need(':', 'colon');
      if (!take('NL')) return [stmt()];
      if (!take('IN')) throw new Err('block', toks[p].t === 'END' ? ln : line());
      const b = []; while (!take('OUT')) b.push(stmt()); return b;
    }
    function stmt() {
      const ln = line();
      if (is('IN')) throw new Err('indent', ln);
      if (take('if')) return iff(ln);
      if (take('while')) return { k: 'while', c: expr(), b: block(ln), line: ln };
      if (take('for')) { const v = [need('ID').v]; while (take(',')) v.push(need('ID').v); need('in'); return { k: 'for', v, e: expr(), b: block(ln), line: ln } }
      if (take('def')) {
        const n = need('ID').v, a = []; need('(');
        while (!is(')')) { const x = need('ID').v; a.push([x, take('=') ? expr() : undefined]); if (!take(',')) break }
        need(')'); return { k: 'def', n, a, b: block(ln), line: ln };
      }
      if (is('import', 'from')) throw new Err('import', ln);
      if (is('else', 'elif')) throw new Err('else', ln);
      let s;
      if (take('return')) s = { k: 'ret', e: is('NL') ? null : expr() };
      else if (is('break', 'continue', 'pass')) s = { k: toks[p++].t };
      else {
        const e = expr();
        if (is('=', '+=', '-=', '*=', '/=', '//=', '%=')) {
          const o = toks[p++].t; if (e.k !== 'id' && e.k !== 'idx') throw new Err('syntax', ln, o);
          const r = expr(); s = { k: 'set', to: e, e: o === '=' ? r : { k: 'bin', o: o.slice(0, -1), l: e, r, line: ln } };
        } else s = { k: 'expr', e };
      }
      s.line = ln;
      if (!take('NL')) throw new Err(e2(s) ? 'printparen' : 'syntax', ln, toks[p].v);
      return s;
    }
    const e2 = s => s.k === 'expr' && s.e.k === 'id' && s.e.n === 'print';
    function iff(ln) {
      const c = expr(), b = block(ln); let e = [];
      const l2 = line();
      if (take('elif')) e = [iff(l2)]; else if (take('else')) e = block(l2);
      return { k: 'if', c, b, e, line: ln };
    }
    return { all() { const a = []; while (!is('END')) a.push(stmt()); return a }, one() { const e = expr(); if (!is('NL')) throw new Err('syntax', line(), toks[p].v); return e } };
  }

  const num = x => x instanceof Fl ? x.v : typeof x === 'boolean' ? +x : typeof x === 'number' ? x : undefined;
  const str = v => typeof v === 'string' ? v : repr(v);
  function repr(v) {
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True'; if (v === false) return 'False';
    if (v instanceof Fl) return Number.isInteger(v.v) ? v.v + '.0' : String(v.v);
    if (typeof v === 'string') return "'" + v + "'";
    if (Array.isArray(v)) return '[' + v.map(repr).join(', ') + ']';
    if (v instanceof Map) return '{' + [...v].map(([a, b]) => repr(a) + ': ' + repr(b)).join(', ') + '}';
    return typeof v === 'number' ? String(v) : '<function>';
  }
  const truthy = v => num(v) !== undefined ? num(v) !== 0 : v === null ? false : v instanceof Map ? v.size > 0 : v.length !== undefined ? v.length > 0 : true;
  const kind = v => typeof v === 'string' ? 'str' : v === null ? 'None' : typeof v === 'boolean' ? 'bool' : typeof v === 'number' ? 'int' : v instanceof Fl ? 'float' : Array.isArray(v) ? 'list' : v instanceof Map ? 'dict' : 'function';
  const eq = (a, b) => num(a) !== undefined && num(b) !== undefined ? num(a) === num(b) : kind(a) === kind(b) && repr(a) === repr(b);

  function run(src) {
    let out = '', steps = 0, L = 1, deep = 0;
    const fail = (key, a, b) => { throw new Err(key, L, a, b) };
    const wantN = v => num(v) !== undefined ? num(v) : fail('type', kind(v), 'int');
    const less = (a, b) => num(a) !== undefined && num(b) !== undefined ? num(a) < num(b) : typeof a === 'string' && typeof b === 'string' ? a < b : fail('type', kind(a), kind(b));
    const items = v => v instanceof Map ? [...v.keys()] : typeof v === 'string' ? [...v] : Array.isArray(v) ? v : fail('iter', kind(v));
    const at = (o, i) => { i = wantN(i); if (i < 0) i += o.length; return i >= 0 && i < o.length ? i : fail('index', o.length) };
    const sorted = v => [...items(v)].sort((a, b) => less(a, b) ? -1 : less(b, a) ? 1 : 0);
    const wrap = (r, ...v) => v.some(x => x instanceof Fl) ? new Fl(r) : r;
    const B = {
      print: (a, k) => { out += a.map(str).join('sep' in k ? str(k.sep) : ' ') + ('end' in k ? str(k.end) : '\n'); if (out.length > 20000) fail('loop'); return null },
      len: ([v]) => num(v) !== undefined || v === null ? fail('iter', kind(v)) : v instanceof Map ? v.size : v.length,
      str: ([v]) => str(v),
      int: ([v]) => { const n = typeof v === 'string' ? (/^\s*-?\d+\s*$/.test(v) ? +v : NaN) : num(v); return Number.isFinite(n) ? Math.trunc(n) : fail('value', str(v)) },
      float: ([v]) => { const n = typeof v === 'string' ? (v.trim() ? +v : NaN) : num(v); return Number.isFinite(n) ? new Fl(n) : fail('value', str(v)) },
      range: a => { let [s, e, d = 1] = a.map(wantN); if (e === undefined) { e = s ?? fail('args', 'range'); s = 0 } if (!d) fail('value', '0'); if (Math.abs((e - s) / d) > 1e5) fail('loop'); const r = []; for (let i = s; d > 0 ? i < e : i > e; i += d) r.push(i); return r },
      list: ([v = []]) => [...items(v)], sorted: ([v]) => sorted(v),
      sum: ([v]) => items(v).reduce((a, b) => bin('+', a, b), 0),
      min: a => sorted(a.length > 1 ? a : a[0])[0] ?? fail('value', '[]'), max: a => sorted(a.length > 1 ? a : a[0]).at(-1) ?? fail('value', '[]'),
      abs: ([v]) => wrap(Math.abs(wantN(v)), v),
      round: ([v, d]) => { const n = wantN(v); return d === undefined ? Math.round(n) : new Fl(+n.toFixed(wantN(d))) },
      input: () => fail('noinput'),
    };
    const M = {
      str: { upper: s => s.toUpperCase(), lower: s => s.toLowerCase(), strip: s => s.trim(), title: s => s.toLowerCase().replace(/[a-z]+/g, w => w[0].toUpperCase() + w.slice(1)), replace: (s, a, b) => s.split(str(a)).join(str(b)), split: (s, a) => a === undefined ? s.trim().split(/\s+/).filter(Boolean) : s.split(a), join: (s, a) => items(a).map(x => typeof x === 'string' ? x : fail('type', 'str', kind(x))).join(s), count: (s, a) => s.split(a).length - 1, startswith: (s, a) => s.startsWith(a), endswith: (s, a) => s.endsWith(a) },
      list: { append: (l, v) => (l.push(v), null), pop: (l, i) => l.splice(at(l, i === undefined ? -1 : i), 1)[0], insert: (l, i, v) => (l.splice(wantN(i), 0, v), null), remove: (l, v) => { const i = l.findIndex(x => eq(x, v)); if (i < 0) fail('value', str(v)); l.splice(i, 1); return null }, index: (l, v) => { const i = l.findIndex(x => eq(x, v)); return i < 0 ? fail('value', str(v)) : i }, count: (l, v) => l.filter(x => eq(x, v)).length, sort: l => (l.splice(0, l.length, ...sorted(l)), null), reverse: l => (l.reverse(), null) },
      dict: { keys: d => [...d.keys()], values: d => [...d.values()], items: d => [...d].map(x => [...x]), get: (d, k, v = null) => d.has(k) ? d.get(k) : v },
    };
    function bin(o, a, b) {
      const x = num(a), y = num(b);
      if (x !== undefined && y !== undefined) {
        if (!y && '/%//'.includes(o)) fail('zero');
        const r = o === '+' ? x + y : o === '-' ? x - y : o === '*' ? x * y : o === '/' ? x / y : o === '//' ? Math.floor(x / y) : o === '%' ? x - y * Math.floor(x / y) : x ** y;
        return o === '/' || (o === '**' && y < 0) ? new Fl(r) : wrap(r, a, b);
      }
      if (o === '+' && typeof a === 'string' && typeof b === 'string') return a + b;
      if (o === '+' && Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
      if (o === '*') {
        const [s, n] = y !== undefined ? [a, y] : [b, x];
        if (n !== undefined && s !== null && s.length !== undefined) { if (s.length * n > 1e5) fail('loop'); return typeof s === 'string' ? s.repeat(Math.max(0, n)) : Array.from({ length: Math.max(0, n) }, () => s).flat() }
      }
      fail(o === '+' && [a, b].some(v => typeof v === 'string') ? 'strnum' : 'type', kind(a), kind(b));
    }
    const has = (o, v) => typeof o === 'string' ? o.includes(str(v)) : items(o).some(x => eq(x, v));
    const find = (n, env) => { for (let s = env; s; s = s.up) if (Object.hasOwn(s.v, n)) return s.v[n]; return Object.hasOwn(B, n) ? { b: B[n] } : fail('name', n, Object.hasOwn(B, n.toLowerCase()) ? n.toLowerCase() : '') };
    function call(f, a, kw, ln) {
      if (f && f.b) return f.b(a, kw);
      if (!f || !f.def) fail('call', kind(f ?? null));
      const v = {}; if (a.length > f.def.a.length) fail('args', f.def.n);
      f.def.a.forEach(([n, d], i) => { v[n] = i < a.length ? a[i] : n in kw ? kw[n] : d ? ev(d, f.env) : fail('args', f.def.n) });
      if (++deep > 150) fail('loop');
      try { body(f.def.b, { v, up: f.env }) } catch (s) { if (s instanceof Sig && s.t === 'ret') return s.v; throw s } finally { deep--; }
      L = ln; return null;
    }
    function ev(e, env) {
      if (++steps > 2e5) fail('loop');
      if (e.line) L = e.line;
      switch (e.k) {
        case 'val': return e.v;
        case 'id': return find(e.n, env);
        case 'fstr': return e.parts.map(p => typeof p === 'string' ? p : p.d !== undefined ? wantN(ev(p.e, env)).toFixed(+p.d) : str(ev(p.e, env))).join('');
        case 'list': return e.a.map(x => ev(x, env));
        case 'dict': return new Map(e.a.map(([a, b]) => [ev(a, env), ev(b, env)]));
        case 'neg': { const v = ev(e.e, env); return wrap(-wantN(v), v) }
        case 'not': return !truthy(ev(e.e, env));
        case 'and': { const l = ev(e.l, env); return truthy(l) ? ev(e.r, env) : l }
        case 'or': { const l = ev(e.l, env); return truthy(l) ? l : ev(e.r, env) }
        case 'tern': return ev(truthy(ev(e.c, env)) ? e.a : e.b, env);
        case 'bin': { const l = ev(e.l, env), r = ev(e.r, env); L = e.line; return bin(e.o, l, r) }
        case 'cmp': {
          let a = ev(e.l, env);
          for (const [o, x, ln] of e.c) {
            const b = ev(x, env); L = ln;
            if (!(o === '==' ? eq(a, b) : o === '!=' ? !eq(a, b) : o === '<' ? less(a, b) : o === '>' ? less(b, a) : o === '<=' ? !less(b, a) : o === '>=' ? !less(a, b) : o === 'in' ? has(b, a) : !has(b, a))) return false;
            a = b;
          }
          return true;
        }
        case 'idx': { const o = ev(e.o, env), i = ev(e.i, env); L = e.line; if (o instanceof Map) return o.has(i) ? o.get(i) : fail('key', str(i)); if (o === null || o.length === undefined) fail('iter', kind(o)); return o[at(o, i)] }
        case 'slice': { const o = ev(e.o, env); if (o === null || !o.slice) fail('iter', kind(o)); return o.slice(e.i ? wantN(ev(e.i, env)) : 0, e.j ? wantN(ev(e.j, env)) : undefined) }
        case 'attr': { const o = ev(e.o, env), m = M[kind(o)]; if (!m || !Object.hasOwn(m, e.n)) fail('attr', e.n, kind(o)); return { b: a => m[e.n](o, ...a) } }
        case 'call': { const f = ev(e.f, env), a = e.a.map(x => ev(x, env)), kw = {}; for (const k in e.kw) kw[k] = ev(e.kw[k], env); L = e.line; return call(f, a, kw, e.line) }
      }
    }
    function put(t, v, env) {
      if (t.k === 'id') return void (env.v[t.n] = v);
      const o = ev(t.o, env), i = ev(t.i, env);
      if (o instanceof Map) o.set(i, v); else if (Array.isArray(o)) o[at(o, i)] = v; else fail('type', kind(o), 'list');
    }
    const loop = (b, env) => { try { body(b, env) } catch (s) { if (s instanceof Sig && s.t === 'break') return true; if (!(s instanceof Sig && s.t === 'continue')) throw s } };
    function body(b, env) {
      for (const s of b) {
        L = s.line; if (++steps > 2e5) fail('loop');
        switch (s.k) {
          case 'expr': ev(s.e, env); break;
          case 'set': put(s.to, ev(s.e, env), env); break;
          case 'if': body(truthy(ev(s.c, env)) ? s.b : s.e, env); break;
          case 'while': while (truthy(ev(s.c, env))) if (loop(s.b, env)) break; break;
          case 'for': for (const v of items(ev(s.e, env))) { if (s.v.length === 1) env.v[s.v[0]] = v; else s.v.forEach((n, i) => env.v[n] = (v && v[i] !== undefined) ? v[i] : fail('value', str(v))); if (loop(s.b, env)) break } break;
          case 'def': env.v[s.n] = { def: s, env }; break;
          case 'ret': throw new Sig('ret', s.e ? ev(s.e, env) : null);
          case 'break': case 'continue': throw new Sig(s.k);
        }
      }
    }
    try { body(parse(lex(src)).all(), { v: {}, up: null }) }
    catch (e) { return { out, err: e instanceof Err ? e : new Err(e instanceof RangeError ? 'loop' : 'syntax', L) } }
    return { out, err: null };
  }

  // [Somali, English]
  const MSG = {
    name: e => e.b ? [`\`${e.a}\` lama garanayo. Ma waxaad ka waddaa \`${e.b}\`? Python wuu kala saaraa xarfaha waaweyn iyo kuwa yaryar.`, `\`${e.a}\` isn't known. Did you mean \`${e.b}\`? Python treats capital and small letters as different.`] : [`\`${e.a}\` lama garanayo. Haddii uu qoraal yahay, geli calaamadaha "...". Haddii uu doorsoome yahay, marka hore samee.`, `\`${e.a}\` isn't known. If it's text, put it in quotes "...". If it's a variable, create it first.`],
    quote: () => ['Calaamadda qoraalka ayaa ka maqan. Qoraal kastaa wuxuu ku bilaabmaa kuna dhammaadaa ".', 'A quote mark is missing. Text starts and ends with ".'],
    paren: () => ['Qaansooyinka isma dheellitirna. ( kasta wuxuu u baahan yahay ).', "The brackets don't match. Every ( needs a )."],
    comma: () => ['Waxaa laga yaabaa in hakad , ama qaanso ) ka maqan tahay.', 'A comma , or a closing bracket ) may be missing.'],
    colon: () => ['Laba dhibcood : ayaa ka maqan dhammaadka sadarkan.', 'This line needs a colon : at the end.'],
    eqeq: () => ['Isbarbardhigga u isticmaal ==, maaha =.', 'Use == to compare, not =.'],
    block: () => ['Sadarka xiga : gudaha u riix. Ku bilow 4 meel oo bannaan.', 'Indent the line after the colon. Start it with 4 spaces.'],
    indent: () => ['Meelaha bannaan ee bilowga sadarkan sax maaha.', "The spaces at the start of this line don't line up."],
    else: () => ['else wuxuu u baahan yahay if ka horreeya oo isku toosan.', 'else needs an if before it, lined up with it.'],
    printparen: () => ['Waxa aad soo bandhigayso geli qaansooyin: print(...)', 'Put what you want to show in brackets: print(...)'],
    strnum: () => ['Qoraal iyo tiro iskuma dari kartid +. Isticmaal str(...) ama f"...".', "You can't join text and a number with +. Use str(...) or f\"...\"."],
    type: e => [`Labadan nooc isma qaadan karaan: ${e.a} iyo ${e.b}.`, `These two types don't work together: ${e.a} and ${e.b}.`],
    zero: () => ['Tiro looma qaybin karo eber.', "You can't divide by zero."],
    index: e => [`Liisku wuxuu leeyahay ${e.a} shay. Tirintu waxay ka bilaabataa 0.`, `The list has ${e.a} items. Counting starts at 0.`],
    key: e => [`Furaha ${e.a} kuma jiro.`, `The key ${e.a} isn't in there.`],
    value: e => [`Qiimahan halkan kama shaqaynayo: ${e.a}`, `This value doesn't work here: ${e.a}`],
    iter: e => [`Tan waxay u baahan tahay liis ama qoraal, maaha ${e.a}.`, `This needs a list or text, not ${e.a}.`],
    attr: e => [`${e.b} ma laha \`.${e.a}\`.`, `${e.b} has no \`.${e.a}\`.`],
    call: e => [`Tani maaha hawl la wici karo: ${e.a}.`, `This isn't a function you can call: ${e.a}.`],
    args: e => [`Hawsha \`${e.a}\` tirada qiimayaasha la siiyay sax maaha.`, `\`${e.a}\` was given the wrong number of values.`],
    loop: () => ['Barnaamijku aad buu u dheeraaday. Hubi in wareeggaagu dhammaado.', 'The program ran for too long. Check that your loop ends.'],
    import: () => ['import halkan weli kama shaqeeyo.', "import doesn't work here yet."],
    noinput: () => ['input() halkan weli kama shaqeeyo. Qiimaha doorsoome ku qor.', "input() doesn't work here yet. Write the value in a variable."],
    char: e => [`Astaantan lama fahmin: ${e.a}`, `This symbol isn't understood: ${e.a}`],
    syntax: e => [`Sadarkan lama fahmin${e.a ? `, meel u dhow ${typeof e.a === 'object' ? e.a.v : e.a}` : ''}.`, `This line isn't understood${e.a ? `, near ${typeof e.a === 'object' ? e.a.v : e.a}` : ''}.`],
  };
  const explain = e => { const m = MSG[e.key](e); return [`Sadarka ${e.line}: ${m[0]}`, `Line ${e.line}: ${m[1]}`] };
  return { run, explain };
})();
if (typeof module !== 'undefined') module.exports = Py;
