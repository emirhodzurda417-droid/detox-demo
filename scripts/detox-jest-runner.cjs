const path = require('node:path');
const { spawnSync } = require('node:child_process');

const testArgs = JSON.parse(process.env.TEST_ARGS || '[]');

if (!Array.isArray(testArgs) || !testArgs.every(arg => typeof arg === 'string')) {
  throw new Error('Invalid TEST_ARGS');
}

const jestPath = path.resolve(
  __dirname,
  '../node_modules/jest/bin/jest.js'
);

const result = spawnSync(
  process.execPath,
  [jestPath, ...process.argv.slice(2), ...testArgs],
  { stdio: 'inherit', shell: false }
);

if (result.error) throw result.error;

process.exitCode = result.status ?? 1;