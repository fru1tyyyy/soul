// npm run deploy: build the site, then publish the build folder to the gh-pages branch.
// The commit message on gh-pages is "deploy: <short id of your latest source commit>".
import { execSync } from 'node:child_process';

// Your repo name on GitHub. The site lives at https://fru1tyyyy.github.io/<repo>/
const repo = 'soul';

const run = (command, env = {}) => execSync(command, { stdio: 'inherit', env: { ...process.env, ...env } });

const hash = execSync('git rev-parse --short HEAD').toString().trim();

run('node scripts/fetch-achievements.mjs'); // refresh Steam achievement numbers (skips itself if there is no key)
run('npm run build', { BASE_PATH: `/${repo}` });
run(`npx gh-pages -d build -t -m "deploy: ${hash}"`);
