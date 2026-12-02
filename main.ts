// Star Sprout entry program for make.fun: copies POST.json to the output folder.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
if (!existsSync(source)) {
  console.error('POST.json is missing from ' + botDir);
  process.exit(1);
}
try {
  copyFileSync(source, target);
} catch (error) {
  console.error('POST.json could not be copied: ' + error.message);
  process.exit(1);
}
