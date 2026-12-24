// Runs every code example and every solution in the course. Run it after editing lessons: node test.mjs
import { createRequire } from 'node:module';
import { mkdtempSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dir = mkdtempSync(join(tmpdir(), 'aqoon-')), require = createRequire(import.meta.url);
for (const f of ['py', 'lessons']) copyFileSync(`public/${f}.js`, join(dir, f + '.cjs'));
const Py = require(join(dir, 'py.cjs')), UNITS = require(join(dir, 'lessons.cjs'));
let steps = 0; const bad = [];
for (const u of UNITS) for (const l of u.l) l.s.forEach((s, i) => {
  steps++; const where = `${u.t[1]} > ${l.t[1]} > step ${i + 1}`;
  if (s.x.length !== 2 || !s.x[0] || !s.x[1]) bad.push(`${where}: needs Somali and English text`);
  if (s.k === 'T' && s.code && Py.run(s.code).err) bad.push(`${where}: the example has an error`);
  if (s.k === 'Q' && !(s.a in s.o)) bad.push(`${where}: the right answer isn't one of the options`);
  if (s.k === 'W') { const r = Py.run(s.sol); if (r.err || r.out.trim() !== s.want || (s.must && !new RegExp(s.must).test(s.sol))) bad.push(`${where}: the solution doesn't give the expected result`) }
});
console.log(bad.length ? bad.join('\n') : `All ${steps} lesson steps pass.`); process.exit(bad.length ? 1 : 0);
