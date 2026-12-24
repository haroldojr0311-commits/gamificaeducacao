// Cifra um arquivo de DADOS (sem a ponte do portal), no mesmo formato dos jogos.
// Usado pelas partes do livro digital (livro-mn3-XX): node _ferramentas/proteger_dados.mjs <id> <arquivo> ...
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as C } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = JSON.parse(readFileSync(join(raiz, 'protegido', 'chave-publica.json'), 'utf8'));
const b64 = u => Buffer.from(u).toString('base64');
const chavePub = await C.subtle.importKey('jwk', pub, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['wrapKey']);
const a = process.argv.slice(2);
for (let i = 0; i < a.length; i += 2) {
  const id = a[i]; if (!/^[a-z0-9-]{2,60}$/.test(id)) throw new Error('id inválido: ' + id);
  const txt = readFileSync(a[i + 1], 'utf8');
  const k = await C.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  const iv = C.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await C.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(txt)));
  const wk = new Uint8Array(await C.subtle.wrapKey('raw', k, chavePub, { name: 'RSA-OAEP' }));
  writeFileSync(join(raiz, 'protegido', id + '.json'), JSON.stringify({ v: 1, k: b64(wk), iv: b64(iv), ct: b64(ct) }));
  console.log('protegido:', id, (txt.length / 1024).toFixed(0) + ' KB');
}
