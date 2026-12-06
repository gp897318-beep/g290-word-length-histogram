import { openSync, readSync, readdirSync, writeFileSync, fstatSync, closeSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const name = readdirSync(inDir)[0];
const fd = openSync(inDir + '/' + name, 'r');
const size = fstatSync(fd).size;
const buf = Buffer.allocUnsafe(size);
let got = 0;
while (got < size) { const r = readSync(fd, buf, got, size - got, got); if (r <= 0) break; got += r; }
closeSync(fd);
const T = new Uint8Array(256);
for (let i = 65; i <= 90; i++) T[i] = 1;
for (let i = 97; i <= 122; i++) T[i] = 1;
let len = 0, max = 0;
const cnt = [];
for (let i = 0; i < got; i++) {
  if (T[buf[i]]) len++;
  else if (len) { cnt[len] = (cnt[len] | 0) + 1; if (len > max) max = len; len = 0; }
}
if (len) { cnt[len] = (cnt[len] | 0) + 1; if (len > max) max = len; }
let out = '';
for (let i = 1; i <= max; i++) { const c = cnt[i]; if (c) out += i + ' ' + c + '\n'; }
writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), out);
