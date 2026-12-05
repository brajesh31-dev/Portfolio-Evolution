import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const tag = process.argv[2];
assert(/^v\d+\.\d+\.\d+$/.test(tag ?? ''), 'Supply an exact release tag.');
const base = 'https://cdn.jsdelivr.net/gh/brajesh31-dev/Portfolio-Evolution@' + tag + '/';
for (const [path, mime] of [['public/favicon.svg', 'image/svg+xml'], ['public/banner.svg', 'image/svg+xml']]) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(20000) });
  assert(response.ok, path + ' returned ' + response.status);
  assert(response.headers.get('content-type')?.includes(mime), 'Wrong MIME type for ' + path);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(path), 'Bytes differ for ' + path);
  console.log(base + path);
}
