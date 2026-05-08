import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';

const CONFIG_DIR = join(homedir(), '.config', 'anycrap');
const KEY_FILE = join(CONFIG_DIR, 'key');

export function getApiKey(): string | null {
  if (process.env.ANYCRAP_API_KEY) return process.env.ANYCRAP_API_KEY;
  if (existsSync(KEY_FILE)) return readFileSync(KEY_FILE, 'utf8').trim();
  return null;
}

export function saveApiKey(key: string): void {
  if (!existsSync(CONFIG_DIR)) mkdirSync(CONFIG_DIR, { recursive: true });
  writeFileSync(KEY_FILE, key.trim(), { mode: 0o600 });
}

export function removeApiKey(): void {
  if (existsSync(KEY_FILE)) {
    import('fs').then(fs => fs.unlinkSync(KEY_FILE));
  }
}
