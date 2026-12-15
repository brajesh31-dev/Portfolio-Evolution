import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const updater = fileURLToPath(new URL('update-readme.mjs', import.meta.url));
const original = '# Portfolio\n\n## Selected projects\n\nCurated links.\n\n<!-- status:start -->\nold data\n<!-- status:end -->\n\nUnrelated content.\n';

async function fixture(t, { requiredStatus = 200, releaseStatus = 404 } = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'portfolio-readme-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const readme = join(dir, 'README.md');
  await writeFile(readme, original);
  await writeFile(join(dir, 'fixture.mjs'), `
    import assert from 'node:assert/strict';
    globalThis.fetch = async (input, options) => {
      const url = new URL(input);
      assert.equal(url.origin, 'https://api.github.com');
      assert.equal(options.headers.Authorization, 'Bearer fixture');
      const base = '/repos/brajesh31-dev/Portfolio-Evolution';
      if (url.pathname === base) {
        return Response.json({ stargazers_count: 12, forks_count: 3 }, { status: ${requiredStatus} });
      }
      if (url.pathname === base + '/releases/latest') {
        return Response.json({ tag_name: 'v1.2.3', html_url: 'https://example.test/release' }, { status: ${releaseStatus} });
      }
      const names = ['ci.yml', 'deploy-pages.yml', 'cdn-check.yml'];
      assert(names.some(name => url.pathname === base + '/actions/workflows/' + name + '/runs'), 'Unexpected GitHub lookup');
      assert.equal(url.searchParams.get('branch'), 'main');
      assert.equal(url.searchParams.get('status'), 'completed');
      return Response.json({ workflow_runs: [{ conclusion: 'success', html_url: 'https://example.test/run', head_sha: '0123456789abcdef' }] });
    };
  `);
  return { readme, run: () => spawnSync(process.execPath, ['--import', './fixture.mjs', updater], {
    cwd: dir,
    env: { ...process.env, GITHUB_REPOSITORY: 'brajesh31-dev/Portfolio-Evolution', GH_TOKEN: 'fixture' },
    encoding: 'utf8',
  }) };
}

test('refresh updates only the generated status and safely handles no release', async t => {
  const { readme, run } = await fixture(t);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const text = await readFile(readme, 'utf8');
  assert.match(text, /repository stars 12, forks 3/);
  assert.match(text, /Release pending/);
  assert.match(text, /CI and documentation \[success\].*0123456789ab/);
  assert.equal(text.replace(/(<!-- status:start -->\n)[\s\S]*?(<!-- status:end -->)/, '$1old data\n$2'), original);
  assert.equal(run().status, 0);
  assert.equal(await readFile(readme, 'utf8'), text);
});

test('refresh records an existing release without consulting linked repositories', async t => {
  const { readme, run } = await fixture(t, { releaseStatus: 200 });
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(await readFile(readme, 'utf8'), /Release \[v1\.2\.3\]/);
});

test('own-repository API failures leave published evidence intact', async t => {
  const { readme, run } = await fixture(t, { requiredStatus: 403 });
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /returned 403/);
  assert.equal(await readFile(readme, 'utf8'), original);
});
