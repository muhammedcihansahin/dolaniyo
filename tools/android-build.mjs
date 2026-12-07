import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const versionFile = path.join(rootDir, 'packages', 'shared', 'src', 'version.ts');
const distDir = path.join(rootDir, 'packages', 'client', 'dist');
const androidDir = path.join(rootDir, 'android');
const wwwDir = path.join(androidDir, 'app', 'src', 'main', 'assets', 'www');
const apklerDir = path.join(rootDir, 'apkler');
const releaseApk = path.join(
  androidDir,
  'app',
  'build',
  'outputs',
  'apk',
  'release',
  'app-release.apk',
);

const syncOnly = process.argv.includes('--sync-only');

function readVersionInfo() {
  const src = fs.readFileSync(versionFile, 'utf8');
  const verMatch = /export\s+const\s+GAME_VERSION\s*=\s*['"]([^'"]+)['"]/.exec(src);
  const codeMatch = /export\s+const\s+APP_VERSION_CODE\s*=\s*(\d+)/.exec(src);
  if (!verMatch || !codeMatch) {
    throw new Error(`Could not parse GAME_VERSION / APP_VERSION_CODE from ${versionFile}`);
  }
  return {
    version: verMatch[1],
    versionCode: Number(codeMatch[1]),
  };
}

function run(cmd, args, cwd) {
  const res = spawnSync(cmd, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

const { version, versionCode } = readVersionInfo();
console.log(`[android-build] Yılan.io v${version} (versionCode=${versionCode})`);

console.log('[android-build] Building web client...');
run('npm', ['run', 'build'], rootDir);

console.log('[android-build] Syncing packages/client/dist -> android/app/src/main/assets/www');
fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(wwwDir, { recursive: true });
fs.cpSync(distDir, wwwDir, { recursive: true });

if (syncOnly) {
  console.log('[android-build] Sync complete (--sync-only).');
  process.exit(0);
}

const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
console.log('[android-build] Building release APK via Gradle...');
if (process.platform === 'win32') {
  run(
    gradlew,
    ['assembleRelease', `-PappVersion=${version}`, `-PappVersionCode=${versionCode}`],
    androidDir,
  );
} else {
  execFileSync(
    gradlew,
    ['assembleRelease', `-PappVersion=${version}`, `-PappVersionCode=${versionCode}`],
    { cwd: androidDir, stdio: 'inherit' },
  );
}

if (!fs.existsSync(releaseApk)) {
  throw new Error(`Expected APK not found at ${releaseApk}`);
}

fs.mkdirSync(apklerDir, { recursive: true });
const outApkName = `dolaniyo-v${version}.apk`;
const outApkPath = path.join(apklerDir, outApkName);
fs.copyFileSync(releaseApk, outApkPath);

const sizeMb = (fs.statSync(outApkPath).size / (1024 * 1024)).toFixed(2);
console.log(`[android-build] Done: apkler/${outApkName} (${sizeMb} MB)`);
