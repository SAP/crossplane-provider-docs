// Runs the real github-script blocks from update-submodule.yaml the way the
// runner does: expand ${{ }} into the source first, then execute it.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');

const file = process.env.WORKFLOW
  ?? path.join(__dirname, '../workflows/update-submodule.yaml');
const { steps } = yaml.load(fs.readFileSync(file, 'utf8')).jobs['check-and-update'];
const AsyncFunction = (async () => {}).constructor;

const SHA = 'b'.repeat(40);
const matrix = {
  'matrix.provider.name': 'crossplane-provider-btp',
  'matrix.provider.repo': 'SAP/crossplane-provider-btp',
  'matrix.provider.submodule_path': 'docs/crossplane-provider-btp',
};

async function runStep(id, values, github) {
  const step = steps.find(s => s.id === id);
  const expand = text => text.replace(/\$\{\{\s*(.*?)\s*\}\}/g, (_, key) => {
    assert.ok(key in values, `no test value for ${key}`);
    return values[key];
  });
  const env = Object.fromEntries(
    Object.entries(step.env ?? {}).map(([k, v]) => [k, expand(v)]));
  const outputs = {};
  const logs = [];
  const scope = {
    github,
    context: { repo: { owner: 'SAP', repo: 'crossplane-provider-docs' } },
    core: { setOutput: (k, v) => { outputs[k] = String(v); } },
    console: { log: m => logs.push(m) },
    process: { env },
    require: () => ({ execSync: () => Buffer.from('a'.repeat(40)) }),
  };
  await new AsyncFunction(...Object.keys(scope), expand(step.with.script))(...Object.values(scope));
  return { outputs, logs };
}

async function openPr(filenames) {
  const check = await runStep('check', matrix, { rest: { repos: {
    getBranch: async () => ({ data: { commit: { sha: SHA } } }),
    compareCommitsWithBasehead: async () => ({
      data: { files: filenames.map(filename => ({ filename })) },
    }),
  } } });
  const values = {
    ...matrix,
    'steps.build.outputs.conclusion': 'success',
    'steps.build.outputs.run_url': 'https://example.com/run',
  };
  for (const [k, v] of Object.entries(check.outputs)) values[`steps.check.outputs.${k}`] = v;
  let pr;
  await runStep('open_pr', values, { rest: { pulls: {
    create: async p => { pr = p; return { data: { number: 1 } }; },
  } } });
  return { pr, logs: check.logs };
}

const listed = body => body.split('\n').filter(l => l.startsWith('- `'));

test('ordinary file names are listed unchanged', async () => {
  const { pr } = await openPr(['docs/a.md', 'docs/b c.md']);
  assert.deepEqual(listed(pr.body), ['- `docs/a.md`', '- `docs/b c.md`']);
});

for (const [name, filename] of Object.entries({
  'backtick': 'docs/`;globalThis.pwned=true;`.md',
  'template expression': 'docs/${globalThis.pwned=true}.md',
  'single quote': "docs/';globalThis.pwned=true;'.md",
  'double quote': 'docs/";globalThis.pwned=true;".md',
  'backslash': 'docs/\\u0060\\.md',
  'newline': 'docs/a\n::error::x\n## Test results\n.md',
})) {
  test(`hostile file name is data: ${name}`, async () => {
    delete globalThis.pwned;
    const { pr, logs } = await openPr([filename]);
    assert.equal(globalThis.pwned, undefined, 'file name was executed');
    assert.deepEqual(listed(pr.body), [`- \`${filename.replace(/[`\n]/g, '?')}\``]);
    assert.equal(pr.body.match(/^## Test results$/gm).length, 1);
    assert.ok(logs.every(l => !/^\s*::/m.test(l)), 'workflow command in log');
  });
}