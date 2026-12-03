// Builds latest.json (the updater manifest) from the signature files that are already
// attached to the release, and uploads it.
//
// Every build job runs this after uploading its own files. Because the manifest is derived
// from the whole release instead of being patched by each job, two jobs finishing at the same
// time cannot lose each other's entries: the script re-reads the release after uploading and
// repeats until the uploaded manifest matches what the release contains.
//
// Usage: node update-manifest.mjs <tag> [--dry-run]
// Needs the GitHub CLI, GH_TOKEN and GITHUB_REPOSITORY (owner/name).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [tag, flag] = process.argv.slice(2);
const dryRun = flag === '--dry-run';
const repo = process.env.GITHUB_REPOSITORY;
if (!tag || !repo) {
  console.error('usage: GITHUB_REPOSITORY=owner/name node update-manifest.mjs <tag> [--dry-run]');
  process.exit(2);
}

// Which updater targets each signed file serves. The first match wins.
const RULES = [
  [/_x64-setup\.exe$/, ['windows-x86_64', 'windows-x86_64-nsis']],
  [/_x64_[A-Za-z-]+\.msi$/, ['windows-x86_64-msi']],
  [/_amd64\.AppImage$/, ['linux-x86_64', 'linux-x86_64-appimage']],
  [/_amd64\.deb$/, ['linux-x86_64-deb']],
  [/\.x86_64\.rpm$/, ['linux-x86_64-rpm']],
  [/_aarch64\.app\.tar\.gz$/, ['darwin-aarch64', 'darwin-aarch64-app']],
  [/_x64\.app\.tar\.gz$/, ['darwin-x86_64', 'darwin-x86_64-app']],
];

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function download(pattern) {
  const dir = mkdtempSync(join(tmpdir(), 'nr-manifest-'));
  try {
    gh('release', 'download', tag, '--repo', repo, '--pattern', pattern, '--dir', dir, '--clobber');
  } catch (_) {
    // no asset matches yet
  }
  const files = Object.fromEntries(readdirSync(dir).map((name) => [name, readFileSync(join(dir, name), 'utf8')]));
  rmSync(dir, { recursive: true, force: true });
  return files;
}

function build(current) {
  const platforms = {};
  for (const [sigName, signature] of Object.entries(download('*.sig'))) {
    const asset = sigName.replace(/\.sig$/, '');
    const rule = RULES.find(([pattern]) => pattern.test(asset));
    if (!rule) continue;
    for (const target of rule[1]) {
      platforms[target] = {
        signature: signature.trim(),
        url: `https://github.com/${repo}/releases/download/${tag}/${asset}`,
      };
    }
  }
  const sorted = Object.fromEntries(Object.keys(platforms).sort().map((key) => [key, platforms[key]]));
  return {
    version: tag.replace(/^v/, ''),
    notes: (current && current.notes) || 'See the release page for what changed.',
    // kept from the first upload so that later jobs produce an identical file
    pub_date: (current && current.pub_date) || new Date().toISOString(),
    platforms: sorted,
  };
}

function remote() {
  const text = download('latest.json')['latest.json'];
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (_) {
    return null;
  }
}

const canonical = (platforms) =>
  JSON.stringify(Object.keys(platforms || {}).sort().map((key) => [key, platforms[key].signature, platforms[key].url]));
const same = (a, b) => !!a && !!b && a.version === b.version && canonical(a.platforms) === canonical(b.platforms);

for (let attempt = 1; attempt <= 10; attempt += 1) {
  const current = remote();
  const wanted = build(current && current.version === tag.replace(/^v/, '') ? current : null);
  const targets = Object.keys(wanted.platforms);
  if (!targets.length) {
    console.error('no signature files on the release yet');
    process.exit(1);
  }
  if (same(current, wanted)) {
    console.log(`latest.json is up to date: ${targets.length} targets\n${targets.join('\n')}`);
    process.exit(0);
  }
  if (dryRun) {
    console.log(JSON.stringify(wanted, null, 2));
    process.exit(0);
  }
  const dir = mkdtempSync(join(tmpdir(), 'nr-manifest-'));
  const file = join(dir, 'latest.json');
  writeFileSync(file, JSON.stringify(wanted, null, 2) + '\n');
  try {
    gh('release', 'upload', tag, file, '--repo', repo, '--clobber');
    console.log(`attempt ${attempt}: uploaded latest.json with ${targets.length} targets`);
  } catch (error) {
    // another job replaced the file at the same moment; look again
    console.log(`attempt ${attempt}: upload failed, retrying (${String(error.stderr || error.message).trim().split('\n')[0]})`);
  }
  rmSync(dir, { recursive: true, force: true });
  // give a job that is uploading right now time to finish, then check the result
  await sleep(4000 + Math.floor(Math.random() * 4000));
}
console.error('latest.json did not settle after 10 attempts');
process.exit(1);
