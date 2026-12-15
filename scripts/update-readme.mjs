import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';

const repository = process.env.GITHUB_REPOSITORY;
assert.equal(repository, 'brajesh31-dev/Portfolio-Evolution');
assert(process.env.GH_TOKEN, 'Missing GitHub workflow token');
const base = 'https://api.github.com/repos/' + repository;
async function get(path, optional = false) {
  const response = await fetch(base + path, {
    headers: { Authorization: 'Bearer ' + process.env.GH_TOKEN, Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(20000),
  });
  if (response.status === 404 && optional) return null;
  assert(response.ok, path + ' returned ' + response.status);
  return response.json();
}
// Project links live in README's curated Selected projects table, not in this
// generated block. Refresh only metadata from this repository.
const [repo, release, ...runs] = await Promise.all([
  get(''), get('/releases/latest', true),
  ...['ci.yml', 'deploy-pages.yml', 'cdn-check.yml'].map(name => get('/actions/workflows/' + name + '/runs?branch=main&status=completed&per_page=1', true)),
]);
const state = (run, label) => {
  const last = run?.workflow_runs[0];
  return last ? '- ' + label + ' [' + last.conclusion + '](' + last.html_url + ') for `' + last.head_sha.slice(0, 12) + '`' : '- ' + label + ' pending';
};
const content = [
  '- GitHub repository stars ' + repo.stargazers_count + ', forks ' + repo.forks_count,
  '- Release ' + (release ? '[' + release.tag_name + '](' + release.html_url + ')' : 'pending'),
  ...runs.map((run, i) => state(run, ['CI and documentation', 'Pages', 'CDN'][i])),
].join('\n');
const readme = await readFile('README.md', 'utf8');
const markers = /<!-- status:start -->[\s\S]*?<!-- status:end -->/;
assert(markers.test(readme), 'Missing README status markers');
const updated = readme.replace(markers, '<!-- status:start -->\n' + content + '\n<!-- status:end -->');
if (updated !== readme) await writeFile('README.md', updated);

