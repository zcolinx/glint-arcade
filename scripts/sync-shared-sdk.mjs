import fs from 'node:fs';
import path from 'node:path';

const gamesRoot = path.resolve('public/games');
const sharedSdk = path.join(gamesRoot, 'shared', 'glint-sdk.js');

if (!fs.existsSync(sharedSdk)) {
  console.error('Missing shared glint-sdk.js');
  process.exit(1);
}

let copied = 0;
const sdkBytes = fs.readFileSync(sharedSdk);
for (const entry of fs.readdirSync(gamesRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === 'shared') continue;
  const target = path.join(gamesRoot, entry.name, 'glint-sdk.js');
  if (fs.existsSync(target) && fs.readFileSync(target).equals(sdkBytes)) continue;
  fs.copyFileSync(sharedSdk, target);
  copied++;
}
console.log(`Synced glint-sdk.js to ${copied} game directories.`);
