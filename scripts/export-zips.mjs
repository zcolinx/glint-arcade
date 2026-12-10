import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const gamesRoot = path.resolve('public/games');
const outDir = path.resolve('dist-zips');
fs.mkdirSync(outDir, { recursive: true });

let count = 0;
for (const entry of fs.readdirSync(gamesRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === 'shared') continue;
  const srcDir = path.join(gamesRoot, entry.name);
  const zipPath = path.join(outDir, `${entry.name}.zip`);
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

  // Use PowerShell Compress-Archive on Windows, zip on POSIX
  if (process.platform === 'win32') {
    execFileSync('powershell', [
      '-NoProfile',
      '-Command',
      `Compress-Archive -Path '${srcDir}\\*' -DestinationPath '${zipPath}' -Force`,
    ]);
  } else {
    execFileSync('zip', ['-r', '-q', zipPath, '.'], { cwd: srcDir });
  }
  count++;
}
console.log(`Exported ${count} standalone game zip packages to ${outDir}`);
