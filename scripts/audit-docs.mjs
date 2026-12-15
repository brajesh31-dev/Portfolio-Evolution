import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const docs = ['README.md', 'CHANGELOG.md', 'CDN.md', 'CONTRIBUTING.md', 'SECURITY.md', '.github/pull_request_template.md', ...(await readdir('docs')).filter(name => name.endsWith('.md')).map(name => 'docs/' + name)];
for (const path of docs) {
  const source = await readFile(path, 'utf8');
  const sections = [...source.matchAll(/^#{1,6} (.+)$/gm)].map(match => match[1]);
  assert(sections.length >= 3, path + ' is missing substantive sections');
  const slug = text => text.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-');
  const local = [...source.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)].map(match => match[1]).filter(url => !/^https?:\/\//.test(url));
  for (const target of local) {
    const [name, fragment] = target.split('#');
    const file = name ? join(dirname(path), decodeURIComponent(name)) : path;
    await access(file);
    if (fragment && file.endsWith('.md')) {
      const linked = await readFile(file, 'utf8');
      const headings = [...linked.matchAll(/^#{1,6} (.+)$/gm)].map(match => slug(match[1]));
      assert(headings.includes(fragment), path + ' has an unresolved anchor ' + target);
    }
  }
  assert.equal(source.match(/^```/gm)?.length % 2 || 0, 0, 'Unclosed code fence in ' + path);
  console.log(path + ' | ' + sections.length + ' headings | ' + source.split('\n').length + ' lines | ' + local.length + ' local links checked');
}


